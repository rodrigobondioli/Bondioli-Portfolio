"use client"

import StripReveal from "@/components/StripReveal"
import YouTube from "@/components/YouTube"
import { VIDEO_ID } from "@/content/negocio-local"
import s from "./VagaVideo.module.css"

/** O vídeo da abertura. Com VIDEO_ID, o player do site; sem, a vaga dele:
 *  a foto escurecida e o play, que se inclina na direção do mouse. */
export default function VagaVideo() {
  if (VIDEO_ID) return <YouTube id={VIDEO_ID} title="Estrutura de Presença Local, por Rodrigo Bondioli" lang="pt" hideLabel />
  return (
    <div
      className={s.vaga}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty("--x", String((e.clientX - r.left) / r.width - 0.5))
        e.currentTarget.style.setProperty("--y", String((e.clientY - r.top) / r.height - 0.5))
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.setProperty("--x", "0")
        e.currentTarget.style.setProperty("--y", "0")
      }}
    >
      {/* só a foto abre em faixas: o play e o aviso ficam à vista desde o começo */}
      <StripReveal className={s.foto}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/rodrigo-contato.webp" srcSet="/images/rodrigo-contato-760.webp 760w, /images/rodrigo-contato.webp 1000w" sizes="(max-width: 640px) 100vw, 1000px" alt="Rodrigo Bondioli trabalhando no computador" fetchPriority="high" />
      </StripReveal>
      <span className={s.play} aria-hidden="true">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
      </span>
      <p>Vídeo em breve</p>
    </div>
  )
}
