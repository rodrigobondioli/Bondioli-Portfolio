"use client"

import { useEffect, useRef, useState } from "react"
import type { Vinheta } from "@/content/negocio-local"
import { Certo } from "./Icone"
import s from "./Vinhetas.module.css"

/* As cinco cenas do pacote, uma por item. Interface desenhada, com um
   negócio fictício ("Seu Negócio"): mostram o que é entregue, não um
   resultado. As entradas dependem do data-cena do <Cena> em volta. */

const Estrelas = () => (
  <span className={s.estrelas} role="img" aria-label="Avaliações em estrelas">
    {[0, 1, 2, 3, 4].map((i) => (
      <svg key={i} viewBox="0 0 24 24" width="16" height="16" style={{ "--i": i } as React.CSSProperties} aria-hidden="true">
        <path d="M12 2.5l2.9 6.2 6.8.8-5 4.6 1.3 6.7-6-3.3-6 3.3 1.3-6.7-5-4.6 6.8-.8z" />
      </svg>
    ))}
  </span>
)

function Google() {
  const linhas = ["Categoria e descrição", "Horários e fotos", "Serviços com preço", "Avaliações respondidas"]
  return (
    <div className={s.google}>
      <div className={s.topo}>
        <b>Seu Negócio</b>
        <Estrelas />
      </div>
      <div className={s.acoes} aria-hidden="true"><span>Ligar</span><span>Rotas</span><span>WhatsApp</span></div>
      <ul>
        {linhas.map((l, i) => (
          <li key={l} style={{ "--i": i } as React.CSSProperties}><Certo />{l}</li>
        ))}
      </ul>
      <div className={s.barra} aria-hidden="true"><i /></div>
    </div>
  )
}

function Instagram() {
  const [depois, setDepois] = useState(true)
  return (
    <div className={s.insta} data-depois={depois || undefined}>
      <div className={s.chave} role="group" aria-label="Perfil antes e depois">
        <button type="button" aria-pressed={!depois} onClick={() => setDepois(false)}>Antes</button>
        <button type="button" aria-pressed={depois} onClick={() => setDepois(true)}>Depois</button>
      </div>
      <div className={s.perfil}>
        <span className={s.avatar} aria-hidden="true">SN</span>
        <div className={s.bios}>
          <p aria-hidden={depois}><b>seunegocio_oficial2</b>Vivendo um dia de cada vez. Link nos destaques antigos.</p>
          <p aria-hidden={!depois}><b>Seu Negócio · Seu bairro</b>O que faz, pra quem e onde. Chame no link.</p>
        </div>
      </div>
      <div className={s.destaques} aria-hidden="true">
        {["Serviços", "Preços", "Chegar", "Avaliações"].map((d, i) => (
          <span key={d} style={{ "--i": i } as React.CSSProperties}><i />{d}</span>
        ))}
      </div>
      <div className={s.fixados} aria-hidden="true"><i /><i /><i /></div>
    </div>
  )
}

function Pagina() {
  return (
    <div
      className={s.palco}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 18}deg`)
        e.currentTarget.style.setProperty("--rx", `${((e.clientY - r.top) / r.height - 0.5) * -12}deg`)
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.setProperty("--ry", "0deg")
        e.currentTarget.style.setProperty("--rx", "0deg")
      }}
    >
      <div className={s.celular}>
        {[
          <span key="f" className={s.fachada}>Foto real do negócio</span>,
          <span key="w" className={s.zap}>Chamar no WhatsApp</span>,
          <span key="r" className={s.linha}>Como chegar</span>,
          <span key="s" className={s.linha}>Serviços e preços</span>,
          <span key="a" className={s.linha}>Avaliações <Estrelas /></span>,
        ].map((el, i) => (
          <div key={i} style={{ "--i": i } as React.CSSProperties}>{el}</div>
        ))}
      </div>
    </div>
  )
}

const CONVERSAS = [
  { p: "Que horas abre?", r: "Abrimos de terça a sábado, das 9h às 19h." },
  { p: "Quanto custa?", r: "Aqui está a tabela com os serviços e preços." },
  { p: "Onde fica?", r: "Este é o endereço. Toque pra abrir a rota no mapa." },
]
function WhatsApp() {
  const [qual, setQual] = useState(0)
  const [digitando, setDigitando] = useState(false)
  const espera = useRef(0)
  useEffect(() => () => window.clearTimeout(espera.current), [])
  const perguntar = (i: number) => {
    window.clearTimeout(espera.current)
    setQual(i)
    setDigitando(true)
    espera.current = window.setTimeout(() => setDigitando(false), 900)
  }
  return (
    <div className={s.zapp}>
      <div className={s.conversa} aria-live="polite">
        <p key={`p${qual}`} className={s.vem}>{CONVERSAS[qual].p}</p>
        {digitando ? (
          <span className={s.pontos} aria-label="Digitando"><i /><i /><i /></span>
        ) : (
          <p key={`r${qual}`} className={s.vai}>{CONVERSAS[qual].r}</p>
        )}
      </div>
      <div className={s.sugestoes}>
        <span>Toque numa pergunta</span>
        {CONVERSAS.map((c, i) => (
          <button key={c.p} type="button" aria-pressed={qual === i} onClick={() => perguntar(i)}>{c.p}</button>
        ))}
      </div>
    </div>
  )
}

/* as casas do mapa: posição fixa (nunca Math.random, por causa da hidratação) */
const CASAS = Array.from({ length: 70 }, (_, i) => {
  const c = i % 10
  const l = Math.floor(i / 10)
  return { x: 22 + c * 40 + ((i * 7) % 11), y: 20 + l * 42 + ((i * 5) % 9) }
})
function Campanha() {
  const [km, setKm] = useState(3)
  const raio = 28 + km * 24
  return (
    <div className={s.mapa}>
      <svg viewBox="0 0 420 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g className={s.ruas}><path d="M0 52h420M0 136l420 20M0 220h420M96 0v300M218 0l-12 300M336 0v300" /></g>
        <circle className={s.raio} cx="210" cy="150" r="100" style={{ transform: `scale(${raio / 100})` }} />
        {CASAS.map((c, i) => (
          <rect key={i} x={c.x} y={c.y} width="7" height="7" data-dentro={Math.hypot(c.x + 3.5 - 210, c.y + 3.5 - 150) < raio || undefined} />
        ))}
        <g className={s.pino}><path d="M210 152c-10-13-14-18-14-25a14 14 0 0 1 28 0c0 7-4 12-14 25z" /><circle cx="210" cy="127" r="5" /></g>
      </svg>
      <label>
        <span>Raio da campanha</span>
        <output>{km} km</output>
        <input type="range" min={1} max={5} step={1} value={km} onChange={(e) => setKm(Number(e.target.value))} style={{ "--p": `${(km - 1) * 25}%` } as React.CSSProperties} aria-valuetext={`${km} km`} />
      </label>
    </div>
  )
}

const CENAS: Record<Vinheta, () => React.JSX.Element> = { google: Google, instagram: Instagram, pagina: Pagina, whatsapp: WhatsApp, campanha: Campanha }

export default function VinhetaDoItem({ qual }: { qual: Vinheta }) {
  const C = CENAS[qual]
  return <div className={s.quadro}><C /></div>
}
