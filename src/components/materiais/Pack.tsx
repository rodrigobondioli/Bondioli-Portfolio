"use client"

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react"
import { irPara } from "@/lib/lenis"
import s from "./Pack.module.css"

export type Secao = { ancora: string; nome: string; conteudo: ReactNode }

/**
 * O material com 3 blocos ou mais: uma seção aberta por vez. No desktop, o
 * menu numerado mora na barra da esquerda, no lugar do cargo, com o grupo do
 * WhatsApp embaixo; abaixo de 1100, a linha que rola de lado e fica
 * presa no topo. A seção aberta mora no endereço (#nome-da-secao), então dá
 * pra mandar o link de uma parte e o "voltar" do navegador funciona.
 */
export default function Pack({ endereco, secoes, topo, grupo }: {
  endereco: string
  secoes: Secao[]
  topo: ReactNode
  grupo: string | null
}) {
  const [aberta, setAberta] = useState(0)
  const inicio = useRef<HTMLDivElement>(null)
  const linha = useRef<HTMLElement>(null)
  const menu = useRef<HTMLElement>(null)
  const ancoras = secoes.map((x) => x.ancora).join()

  const mostrar = () => {
    if (!inicio.current) return
    // o espaço que a faixa (desktop) ou a linha das seções (celular) ocupa
    const folga = parseFloat(getComputedStyle(inicio.current).scrollMarginTop) || 0
    irPara(inicio.current.getBoundingClientRect().top + window.scrollY - folga)
  }

  useEffect(() => {
    const ler = () => Math.max(0, ancoras.split(",").indexOf(decodeURIComponent(location.hash.slice(1))))
    const seguir = () => {
      setAberta(ler())
      if (location.hash) requestAnimationFrame(mostrar)
    }
    seguir()
    window.addEventListener("popstate", seguir)
    window.addEventListener("hashchange", seguir)
    return () => {
      window.removeEventListener("popstate", seguir)
      window.removeEventListener("hashchange", seguir)
    }
  }, [ancoras])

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
      setAberta(i)
      requestAnimationFrame(() => {
        mostrar()
        document.getElementById(secoes[i].ancora)?.focus({ preventScroll: true })
      })
    },
  })
  const itens = secoes.map((x, i) => (
    <li key={x.ancora}>
      <a className="no-underline" aria-current={i === aberta ? "true" : undefined} {...ir(i)}>
        <span className={s.num}>{i + 1}</span> {x.nome}
      </a>
    </li>
  ))

  return (
    <div className={s.pack}>
      <div className={s.lado}>
        {/* data-lenis-prevent: a roda do mouse rola a lista, não a página */}
        <nav ref={menu} className={s.menu} aria-label="Seções do material" data-lenis-prevent=""><ol>{itens}</ol></nav>
        {grupo ? (
          <p className={s.grupo}>
            <span>Grupo do WhatsApp</span>
            <a href={grupo}>Entrar no grupo</a>
          </p>
        ) : null}
      </div>
      <div className={s.coluna}>
        {topo}
        <nav ref={linha} className={s.linha} aria-label="Seções do material"><ol>{itens}</ol></nav>
        <div ref={inicio} className={s.secoes}>
          {secoes.map((x, i) => (
            <section key={x.ancora} id={x.ancora} tabIndex={-1} aria-label={x.nome} hidden={i !== aberta}>
              {x.conteudo}
              <div className={s.passar}>
                {i > 0 ? <a className="no-underline" {...ir(i - 1)}><span>Anterior</span>{secoes[i - 1].nome}</a> : null}
                {i < secoes.length - 1 ? (
                  <a className={`no-underline ${s.proxima}`} {...ir(i + 1)}><span>Próxima</span>{secoes[i + 1].nome}</a>
                ) : null}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
