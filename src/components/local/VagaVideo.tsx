"use client"

import { useRef, useState } from "react"
import StripReveal from "@/components/StripReveal"
import YouTube from "@/components/YouTube"
import { VIDEO, VIDEO_ID } from "@/content/negocio-local"
import s from "./VagaVideo.module.css"

const TITULO = "Estrutura de Presença Local, por Rodrigo Bondioli"
/** celular em pé ou deitado: recebe o vídeo de 720p */
const CELULAR = "(max-width: 640px), (pointer: coarse) and (max-height: 500px)"

/** O vídeo da abertura: a capa com o play, que se inclina na direção do
 *  mouse, e o vídeo no lugar dela depois do toque. Com VIDEO_ID, o player
 *  do YouTube. */
export default function VagaVideo() {
  const video = useRef<HTMLVideoElement>(null)
  const [aberto, setAberto] = useState(false)

  if (VIDEO_ID) return <YouTube id={VIDEO_ID} title={TITULO} lang="pt" hideLabel />

  /* O endereço só entra aqui: antes do toque nenhum vídeo é baixado. E o
     play() sai de dentro do próprio clique, senão o Safari não libera o som. */
  function assistir() {
    const v = video.current
    if (!v) return
    v.src = window.matchMedia(CELULAR).matches ? VIDEO.celular : VIDEO.computador
    // se o navegador recusar, os controles já estão à vista pra tocar por eles
    v.play().catch(() => {})
    v.focus({ preventScroll: true })
    setAberto(true)
  }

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
      <video
        ref={video}
        className={s.video}
        aria-label={TITULO}
        poster={aberto ? VIDEO.capa : undefined}
        controls={aberto}
        tabIndex={aberto ? 0 : -1}
        preload="none"
        playsInline
      />
      {aberto ? null : (
        <>
          {/* só a capa abre em faixas: o play fica à vista desde o começo */}
          <StripReveal className={s.foto}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={VIDEO.capa} width={1920} height={1080} alt="Rodrigo Bondioli falando para a câmera, com um microfone à frente" fetchPriority="high" />
          </StripReveal>
          <button type="button" className={s.botao} onClick={assistir} aria-label="Assistir ao vídeo">
            <span className={s.play} aria-hidden="true">
              <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
            </span>
          </button>
        </>
      )}
    </div>
  )
}
