import type { ReactNode } from "react"
import { Certo } from "./Icone"
import s from "./Colagem.module.css"

/**
 * As colagens dos três passos da /negocio-local. A diagramação é a dos
 * cartões de "Feito para quem vive de criar", do site do Orbness: peças
 * soltas que sangram pela borda, ligadas por setas. O desenho é feito em
 * 400 × 372 e acompanha a largura do cartão. Entram na ordem de --o, com
 * o gatilho do Cena. Decorativas: quem usa põe aria-hidden.
 */
export const pos = (o: number, x: number, y: number, w: number, h?: number) =>
  ({ "--o": o, "--x": x, "--y": y, "--w": w, ...(h ? { "--h": h } : {}) }) as React.CSSProperties

function Lista({ itens, feitos = itens.length }: { itens: string[]; feitos?: number }) {
  return itens.map((t, n) => (
    <span key={t} className={s.tarefa} data-feita={n < feitos || undefined} style={{ "--n": n } as React.CSSProperties}>
      <i>{n < feitos ? <Certo /> : null}</i>{t}
    </span>
  ))
}

export function Seta({ d, ponta, style }: { d: string; ponta: string; style: React.CSSProperties }) {
  return <svg className={s.seta} viewBox="0 0 60 60" fill="none" style={style}><path d={d} pathLength={1} /><path d={ponta} /></svg>
}

export function Recado({ de, children, style }: { de: string; children: ReactNode; style: React.CSSProperties }) {
  return <div className={`${s.peca} ${s.recado}`} style={style}><i>{de[0]}</i><div><b>{de} · agora</b>{children}</div></div>
}

export function Foto({ nome, legenda, style }: { nome: string; legenda?: string; style: React.CSSProperties }) {
  return (
    <figure className={`${s.peca} ${s.foto}`} style={style}>
      <img src={`/images/exemplo-${nome}.webp`} alt="" loading="lazy" decoding="async" />
      {legenda ? <figcaption>{legenda}</figcaption> : null}
    </figure>
  )
}

export default function Colagem({ passo }: { passo: number }) {
  return (
    <div className={s.colagem} aria-hidden="true">
      {passo === 0 ? (
        <>
          <Foto nome="tigela" style={pos(0, 252, 0, 190, 196)} />
          <Recado de="Rodrigo" style={pos(1, 18, 10, 214)}>Oi! Vamos começar?</Recado>
          <Seta d="M8 2C8 24 20 34 40 38" ponta="M34 32l7 6.5-8.500 3" style={pos(2, 92, 82, 60)} />
          <div className={`${s.peca} ${s.verde}`} style={pos(3, 160, 114, 196)}><b>Diagnóstico nas IAs</b>Você aparece?</div>
          <div className={s.peca} style={pos(4, 18, 204, 196)}><b>Acessos</b><Lista itens={["Google", "Instagram", "Anúncios"]} feitos={2} /></div>
        </>
      ) : passo === 1 ? (
        <>
          <Foto nome="vasos" legenda="Fotos do seu perfil" style={pos(0, -30, 0, 258, 226)} />
          <div className={s.peca} style={pos(1, 18, 248, 196, 160)}><b>Seu Instagram</b>Bio nova e destaques organizados.</div>
          <Foto nome="tigela" style={pos(2, 234, 268, 210, 140)} />
          <Recado de="Você" style={pos(3, 184, 36, 198)}>Ficou ótimo, pode publicar.</Recado>
          <Seta d="M4 2C4 24 10 32 18 40" ponta="M11 37.5l8 3.5 0-9" style={pos(4, 304, 130, 60)} />
          <div className={`${s.peca} ${s.verde} ${s.selo}`} style={pos(5, 244, 200, 138)}><Certo />Aprovado</div>
        </>
      ) : (
        <>
          <Foto nome="vasos" style={pos(0, 244, 0, 200, 168)} />
          <div className={s.peca} style={pos(1, 18, 10, 206)}><b>Cinco itens no ar</b><Lista itens={["Diagnóstico nas IAs", "Google", "Instagram", "Link da bio", "Campanha"]} /></div>
          <Seta d="M8 2C8 24 20 34 40 38" ponta="M34 32l7 6.5-8.500 3" style={pos(6, 142, 236, 60)} />
          <div className={`${s.peca} ${s.verde}`} style={pos(7, 194, 262, 188)}><b>Seu resumo</b>Com a prova de cada item, pra guardar.</div>
        </>
      )}
    </div>
  )
}
