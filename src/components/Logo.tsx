"use client"

import { useEffect, useRef } from "react"
import { CORPO, OLHOS, TRACO, quadro } from "./bonequinho"

/**
 * A marca — o bonequinho (31/12/2026, no lugar do monograma que girava).
 *
 * Usa `currentColor`: a mesma marca serve os dois temas só herdando a cor
 * do pai. O rosto e a boca são vazados, então o fundo da página aparece
 * por trás. Não existe versão branca separada pra manter em sincronia.
 *
 * `overflow: visible` porque ele pula pra fora da caixa.
 */

interface LogoProps {
  size?: number
  className?: string
  title?: string
}

/**
 * A marca viva: pula, troca de corpo e pisca (o desenho está em
 * bonequinho.ts). A capa e a barra das outras páginas usam esta versão.
 *
 * O HTML nasce com a marca parada; quem anima é o efeito, escrevendo
 * direto no path (sem passar pelo React a cada quadro). Fora da tela para,
 * e com movimento reduzido fica parada.
 */
export function LogoAnimado({ size = 40, className, title }: LogoProps) {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = ref.current
    if (!svg) return
    const [corpo, olhos] = svg.querySelectorAll("path")
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)")
    let raf = 0
    let visivel = false
    let antes = 0
    let t = 0

    const passo = (agora: number) => {
      // aba que volta do fundo não dá salto
      t += Math.min(0.05, (agora - (antes || agora)) / 1000)
      antes = agora
      const q = quadro(t)
      corpo.setAttribute("d", q.corpo)
      olhos.setAttribute("d", q.olhos)
      raf = requestAnimationFrame(passo)
    }
    const ajustar = () => {
      cancelAnimationFrame(raf)
      antes = 0
      if (reduzido.matches) {
        t = 0
        corpo.setAttribute("d", CORPO)
        olhos.setAttribute("d", OLHOS)
      } else if (visivel) raf = requestAnimationFrame(passo)
    }
    const io = new IntersectionObserver(([e]) => {
      visivel = e.isIntersecting
      ajustar()
    })
    io.observe(svg)
    reduzido.addEventListener("change", ajustar)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      reduzido.removeEventListener("change", ajustar)
    }
  }, [])

  return (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="-100 -100 200 200"
      className={className}
      style={{ overflow: "visible", flexShrink: 0 }}
      role={title ? "img" : "presentation"}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      fill="none"
    >
      <path d={CORPO} fill="currentColor" fillRule="evenodd" />
      <path d={OLHOS} stroke="currentColor" strokeWidth={TRACO} strokeLinecap="round" />
    </svg>
  )
}
