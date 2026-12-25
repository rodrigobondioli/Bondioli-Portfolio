import { linkRastreado, type Campanha } from "@/lib/materiais/campanhas"
import s from "./Faixa.module.css"

/** A faixa de campanha, acima de tudo. No desktop fica presa no topo (a
 *  barra lateral é fixa e começa embaixo dela); abaixo de 1100 rola com a
 *  página. O selo de publicidade é obrigatório. */
export default function Faixa({ campanha: c, material }: { campanha: Campanha | null; material?: string }) {
  if (!c) return null
  return (
    <aside className={`on-accent ${s.faixa}`} data-faixa="" aria-label={`${c.selo}: ${c.marca}`}>
      <a className={`no-underline ${s.link}`} href={linkRastreado(c, material)} target="_blank" rel="sponsored noopener">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {c.logo ? <img className={s.logo} src={c.logo} alt={c.marca} /> : <span className={s.marca}>{c.marca}</span>}
        <span className={s.texto}>
          {c.texto.antes}
          {c.texto.destaque ? <span className={s.destaque}>{c.texto.destaque}</span> : null}
          {c.texto.depois}
          {/* o espaço que não quebra segura a seta na última palavra */}
          {"\u00a0"}
          <svg className={s.seta} aria-hidden viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M2 8h11M9 4l4 4-4 4" />
          </svg>
        </span>
        <span className={s.selo}>{c.selo}</span>
      </a>
    </aside>
  )
}
