"use client"

import { useEffect, useRef, useState } from "react"
import s from "./TesteIA.module.css"

const NEGOCIOS = [
  { nome: "Barbearia", pergunta: "Qual a melhor barbearia aqui no meu bairro?" },
  { nome: "Clínica", pergunta: "Qual clínica de estética você indica perto de mim?" },
  { nome: "Restaurante", pergunta: "Onde eu janto bem aqui no bairro hoje?" },
]
const CONFERE = [
  ["Seu negócio apareceu?", "Não"],
  ["Quem ficou com a indicação?", "2 concorrentes"],
  ["O que está desencontrado?", "Vai no diagnóstico"],
]
const FIM = 5

/**
 * O teste de indicação, encenado: a pergunta se digita, a IA pensa,
 * responde e as três conferências entram. Trocar o tipo de negócio refaz a
 * cena. As caixas têm o tamanho final desde o começo: nada empurra nada.
 * Nasce no fim (é o que o servidor entrega e o que fica com movimento
 * reduzido).
 */
export default function TesteIA() {
  const ref = useRef<HTMLDivElement>(null)
  const [qual, setQual] = useState(0)
  const [letras, setLetras] = useState(999)
  const [passo, setPasso] = useState(FIM)
  const [vez, setVez] = useState(0)
  const { pergunta } = NEGOCIOS[qual]

  // a primeira vez roda quando a cena chega na tela
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        setVez((v) => v || 1)
      },
      { threshold: 0.4 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!vez || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    setLetras(0)
    setPasso(0)
    let n = 0
    const digita = window.setInterval(() => {
      setLetras(++n)
      if (n >= pergunta.length) window.clearInterval(digita)
    }, 28)
    const t0 = pergunta.length * 28 + 250
    const horas = [t0, t0 + 1100, t0 + 1900, t0 + 2300, t0 + 2700].map((ms, i) => window.setTimeout(() => setPasso(i + 1), ms))
    return () => {
      window.clearInterval(digita)
      horas.forEach(window.clearTimeout)
    }
  }, [vez, pergunta])

  return (
    <div className={s.teste} ref={ref}>
      <div className={s.abas} role="group" aria-label="Tipo de negócio" style={{ "--aba": qual } as React.CSSProperties}>
        {NEGOCIOS.map((n, i) => (
          <button key={n.nome} type="button" aria-pressed={qual === i} onClick={() => { setQual(i); setVez((v) => v + 1) }}>
            {n.nome}
          </button>
        ))}
      </div>

      <p className={s.pergunta}>
        <span className="sr-only">{pergunta}</span>
        <span aria-hidden="true">
          {pergunta.slice(0, letras)}
          <span className={s.resto}>{pergunta.slice(letras)}</span>
        </span>
      </p>

      <div className={s.resposta}>
        <span className={s.pensa} data-on={passo === 1 || undefined} aria-hidden="true"><i /><i /><i /></span>
        <p data-on={passo >= 2 || undefined}>
          Na sua região, as opções mais recomendadas são <b>Concorrente A</b> e <b>Concorrente B</b>.
        </p>
      </div>

      <dl className={s.confere}>
        {CONFERE.map(([p, r], i) => (
          <div key={p} data-on={passo >= i + 3 || undefined}>
            <dt>{p}</dt>
            <dd>{r}</dd>
          </div>
        ))}
      </dl>
      <p className={s.nota}>Exemplo ilustrativo do teste.</p>
    </div>
  )
}
