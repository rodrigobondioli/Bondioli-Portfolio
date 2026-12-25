"use client"

import { useEffect, useState } from "react"
import s from "./Campanha.module.css"

export type Oferta = {
  slug: string
  href: string
  marca: string
  logo: string | null
  selo: string
  texto: { antes: string; destaque: string; depois: string }
}

const CHAVE = "campanha-fechada"
const ler = () => {
  try {
    return sessionStorage.getItem(CHAVE)
  } catch {
    return null
  }
}

/**
 * A campanha no canto de baixo (25/12/2026). Nasceu como uma faixa no topo,
 * que o Rodrigo achou forte demais. No desktop é um card à direita; abaixo de
 * 1100, um bloco no fim do conteúdo, antes do anterior e próxima. O selo, obrigatório, e o X ficam do lado de
 * fora, em cima dele. Fechada, não volta na mesma visita.
 */
export default function Campanha({ oferta: o }: { oferta: Oferta }) {
  // só aparece depois de saber se já foi fechada: nada de piscar
  const [aberta, setAberta] = useState(false)
  useEffect(() => setAberta(ler() !== o.slug), [o.slug])
  if (!aberta) return null

  const fechar = () => {
    setAberta(false)
    try {
      sessionStorage.setItem(CHAVE, o.slug)
    } catch {
      // sem armazenamento, volta na próxima página
    }
  }
  return (
    <aside className={s.campanha} data-campanha="" aria-label={`${o.selo}: ${o.marca}`}>
      <div className={s.fora}>
        <span className={s.selo}>{o.selo}</span>
        <button type="button" className={s.fechar} aria-label="Fechar" onClick={fechar}>
          <svg aria-hidden viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M1 1l10 10M11 1L1 11" />
          </svg>
        </button>
      </div>
      <a className={`no-underline ${s.card}`} href={o.href} target="_blank" rel="sponsored noopener">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {o.logo ? <img className={s.logo} src={o.logo} alt={o.marca} /> : <span className={s.marca}>{o.marca}</span>}
        <span className={s.texto}>
          {o.texto.antes}
          {o.texto.destaque ? <span className={s.destaque}>{o.texto.destaque}</span> : null}
          {o.texto.depois}
        </span>
        <span className={s.ver}>
          <span>Ver oferta</span>
          <svg className={s.seta} aria-hidden viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M2 8h11M9 4l4 4-4 4" />
          </svg>
        </span>
      </a>
    </aside>
  )
}
