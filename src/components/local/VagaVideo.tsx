"use client"

import { useEffect, useRef, useState } from "react"
import StripReveal from "@/components/StripReveal"
import YouTube from "@/components/YouTube"
import { VIDEO, VIDEO_ID } from "@/content/negocio-local"
import s from "./VagaVideo.module.css"

const TITULO = "Estrutura de Presença Local, por Rodrigo Bondioli"
/** celular em pé ou deitado: recebe o vídeo de 720p */
const CELULAR = "(max-width: 640px), (pointer: coarse) and (max-height: 500px)"

/** O vídeo da abertura: roda inteiro, mudo e em loop; no clique, volta pro
 *  começo com som e controles. Com VIDEO_ID, o player do YouTube. */
export default function VagaVideo() {
  return VIDEO_ID ? <YouTube id={VIDEO_ID} title={TITULO} lang="pt" hideLabel /> : <Vsl />
}

/** O endereço entra por aqui, e não no HTML: só depois de a página carregar
 *  dá pra baixar o vídeo sem atrasar o resto. */
function carregar(v: HTMLVideoElement) {
  if (!v.src) v.src = window.matchMedia(CELULAR).matches ? VIDEO.celular : VIDEO.computador
}

function Vsl() {
  const video = useRef<HTMLVideoElement>(null)
  const [rodando, setRodando] = useState(false)
  const [aberto, setAberto] = useState(false)

  /* O loop mudo: começa depois de a página carregar e só roda com o vídeo na
     tela. Fica só a capa com movimento reduzido, com economia de dados ou se
     o navegador recusar o início automático (iPhone poupando bateria). */
  useEffect(() => {
    const v = video.current
    if (!v || aberto) return
    const rede = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    if (rede?.saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let naTela = false
    const seguir = () => {
      if (!naTela || document.hidden || document.readyState !== "complete") return
      carregar(v)
      v.muted = true
      v.loop = true
      v.play().catch(() => {})
    }
    const io = new IntersectionObserver(([e]) => {
      naTela = e.isIntersecting
      if (naTela) seguir()
      else v.pause()
    })
    io.observe(v)
    window.addEventListener("load", seguir)
    document.addEventListener("visibilitychange", seguir)
    return () => {
      io.disconnect()
      window.removeEventListener("load", seguir)
      document.removeEventListener("visibilitychange", seguir)
    }
  }, [aberto])

  /* Tudo dentro do próprio clique, senão o Safari não libera o som. */
  function assistir() {
    const v = video.current
    if (!v) return
    carregar(v)
    v.loop = false
    v.currentTime = 0
    v.muted = false
    // se o navegador recusar, os controles já estão à vista pra tocar por eles
    v.play().catch(() => {})
    v.focus({ preventScroll: true })
    setAberto(true)
  }

  return (
    <div
      className={s.vaga}
      data-aberto={aberto || undefined}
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
      {/* só a imagem abre em faixas: o play fica à vista desde o começo */}
      <StripReveal className={s.midia}>
        <video
          ref={video}
          aria-label={TITULO}
          aria-hidden={!aberto}
          tabIndex={aberto ? 0 : -1}
          poster={aberto ? VIDEO.capa : undefined}
          controls={aberto}
          onPlaying={() => setRodando(true)}
          preload="none"
          playsInline
        />
        {aberto ? null : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={VIDEO.capa} width={1920} height={1080} alt="Rodrigo Bondioli falando para a câmera, com um microfone à frente" fetchPriority="high" data-fora={rodando || undefined} />
        )}
      </StripReveal>
      {aberto ? null : (
        <button type="button" className={s.botao} onClick={assistir} aria-label="Assistir ao vídeo">
          <span className={s.play} aria-hidden="true">
            <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
          </span>
        </button>
      )}
    </div>
  )
}
