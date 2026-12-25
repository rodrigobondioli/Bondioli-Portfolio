"use client"

import { useCallback, useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react"
import { irPara } from "@/lib/lenis"
import s from "./Pack.module.css"

export type Secao = {
  ancora: string
  /** âncoras que ela já teve ou que se juntaram a ela */
  antigas: string[]
  nome: string
  menu: { grupo: string | null; numero: string | null; nome: string; sub: boolean }
  conteudo: ReactNode
}

/**
 * O material com 3 blocos ou mais: uma seção aberta por vez. No desktop, o
 * menu mora na barra da esquerda, no lugar do cargo, com o grupo do
 * WhatsApp embaixo; abaixo de 1100, a linha que rola de lado e fica
 * presa no topo. A seção aberta mora no endereço (#nome-da-secao), então dá
 * pra mandar o link de uma parte e o "voltar" do navegador funciona.
 */
export default function Pack({ endereco, secoes, topo, grupo, publi }: {
  endereco: string
  secoes: Secao[]
  topo: ReactNode
  grupo: string | null
  /** a campanha: no celular, depois do conteúdo da seção */
  publi: ReactNode
}) {
  // `vez`: cada pedido de troca anda até o título, mesmo pra seção já aberta
  const [{ aberta, vez, foco }, setEstado] = useState({ aberta: 0, vez: 0, foco: false })
  const inicio = useRef<HTMLDivElement>(null)
  const linha = useRef<HTMLElement>(null)
  const menu = useRef<HTMLElement>(null)
  const abrir = useCallback((i: number, foco = false) => setEstado((e) => ({ aberta: i, vez: e.vez + 1, foco })), [])
  const ancoras = JSON.stringify(secoes.map((x) => [x.ancora, ...x.antigas]))
  const achar = useCallback((hash: string) => {
    let nome = hash.slice(1)
    try {
      nome = decodeURIComponent(nome)
    } catch {}
    return (JSON.parse(ancoras) as string[][]).findIndex((l) => l.includes(nome))
  }, [ancoras])

  useEffect(() => {
    const seguir = () => {
      if (location.hash) abrir(Math.max(0, achar(location.hash)))
      else setEstado((e) => ({ ...e, aberta: 0 }))
    }
    seguir()
    // aberta por um #link: a capa e a fonte ainda chegam e empurram o título.
    // Confere de novo no fim do carregamento, se a pessoa não mexeu
    let mexeu = false
    const gestos = ["wheel", "touchstart", "keydown", "pointerdown"]
    const mexer = () => { mexeu = true }
    const conferir = () => { if (!mexeu && location.hash) requestAnimationFrame(seguir) }
    for (const g of gestos) window.addEventListener(g, mexer, { passive: true, once: true })
    if (document.readyState !== "complete") window.addEventListener("load", conferir, { once: true })
    window.addEventListener("popstate", seguir)
    window.addEventListener("hashchange", seguir)
    return () => {
      window.removeEventListener("popstate", seguir)
      window.removeEventListener("hashchange", seguir)
      window.removeEventListener("load", conferir)
      for (const g of gestos) window.removeEventListener(g, mexer)
    }
  }, [achar, abrir])

  // o título no topo, com a seção nova já na página. Outra vez no quadro
  // seguinte: no "voltar", o navegador devolve a rolagem antiga depois daqui
  useEffect(() => {
    const el = inicio.current
    if (!vez || !el) return
    const mostrar = () => {
      // o respiro de cima, com a linha das seções no celular
      const folga = parseFloat(getComputedStyle(el).scrollMarginTop) || 0
      irPara(el.getBoundingClientRect().top + window.scrollY - folga)
    }
    mostrar()
    if (foco) el.querySelector<HTMLElement>("section:not([hidden])")?.focus({ preventScroll: true })
    const q = requestAnimationFrame(mostrar)
    return () => cancelAnimationFrame(q)
  }, [vez, foco])

  // a seção aberta fica sempre à vista: na linha (celular) e no menu
  useEffect(() => {
    const l = linha.current
    const item = l?.querySelector<HTMLElement>("[aria-current]")
    if (l && item) l.scrollTo({ left: item.offsetLeft - (l.clientWidth - item.offsetWidth) / 2 })
    const m = menu.current
    const atual = m?.querySelector<HTMLElement>("[aria-current]")
    if (m && atual) m.scrollTo({ top: atual.offsetTop - (m.clientHeight - atual.offsetHeight) / 2 })
  }, [aberta])

  const ir = (i: number) => ({
    // com o caminho inteiro: o scroll suave só toma conta dos href="#…"
    href: `${endereco}#${secoes[i].ancora}`,
    onClick: (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return
      e.preventDefault()
      // a origem (?src=) continua no endereço
      if (i !== aberta) history.pushState(null, "", `${location.pathname}${location.search}#${secoes[i].ancora}`)
      abrir(i, true)
    },
  })
  // link do texto pra outra seção (a tabela dos passos)
  const seguirTexto = (e: MouseEvent) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>("a[data-secao]")
    const i = a ? achar(a.hash) : -1
    if (i >= 0) ir(i).onClick(e)
  }
  const grupos: { nome: string | null; de: number[] }[] = []
  secoes.forEach((x, i) => {
    if (grupos.at(-1)?.nome === x.menu.grupo) grupos.at(-1)!.de.push(i)
    else grupos.push({ nome: x.menu.grupo, de: [i] })
  })
  const itens = grupos.map((g, n) => (
    <div key={n} className={s.parte}>
      {g.nome ? <p>{g.nome}</p> : null}
      <ol aria-label={g.nome ?? undefined}>
        {g.de.map((i) => {
          const { numero, nome, sub } = secoes[i].menu
          return (
            <li key={secoes[i].ancora}>
              <a className={`no-underline ${numero ? s.comNumero : ""}`} aria-current={i === aberta ? "true" : undefined} {...ir(i)}>
                {numero ? <span className={s.num}>{sub ? <span className="sr-only">{numero}</span> : numero}</span> : null}
                <span>{nome}</span>
              </a>
            </li>
          )
        })}
      </ol>
    </div>
  ))
  const passar = (i: number, rotulo: string, classe = "") => secoes[i] ? (
    <a className={`no-underline ${classe}`} {...ir(i)}><span>{rotulo}</span>{secoes[i].nome}</a>
  ) : null

  return (
    <div className={s.pack}>
      <div className={s.lado}>
        {/* data-lenis-prevent: a roda do mouse rola a lista, não a página */}
        <nav ref={menu} className={s.menu} aria-label="Seções do material" data-lenis-prevent="">{itens}</nav>
        {grupo ? (
          <p className={s.grupo}>
            <span>Grupo do WhatsApp</span>
            <a href={grupo}>Entrar no grupo</a>
          </p>
        ) : null}
      </div>
      <div className={s.coluna} onClick={seguirTexto}>
        {topo}
        <nav ref={linha} className={s.linha} aria-label="Seções do material"><div>{itens}</div></nav>
        <div ref={inicio} className={s.secoes}>
          {secoes.map((x, i) => (
            <section key={x.ancora} id={x.ancora} tabIndex={-1} aria-label={x.nome} hidden={i !== aberta}>
              {x.conteudo}
            </section>
          ))}
          {publi}
          <div className={s.passar}>
            {passar(aberta - 1, "Anterior")}
            {passar(aberta + 1, "Próxima", s.proxima)}
          </div>
        </div>
      </div>
    </div>
  )
}
