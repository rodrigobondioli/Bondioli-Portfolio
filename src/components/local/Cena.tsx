"use client"

import { useEffect, useRef, type HTMLAttributes } from "react"

/**
 * O gatilho das animações da /negocio-local. O HTML nasce no estado final;
 * só o que ainda está abaixo da tela recebe data-cena="espera", e vira
 * "visto" ao entrar (uma vez). data-perto liga e desliga os laços: nada
 * anima fora da tela. Sem JS ou com movimento reduzido, tudo já está lá.
 */
export default function Cena(props: HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    if (el.getBoundingClientRect().top > window.innerHeight * 0.85) el.dataset.cena = "espera"
    const io = new IntersectionObserver(
      ([e]) => {
        el.toggleAttribute("data-perto", e.isIntersecting)
        if (e.isIntersecting && el.dataset.cena === "espera") el.dataset.cena = "visto"
      },
      { rootMargin: "0px 0px -15% 0px" }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return <div ref={ref} {...props} />
}
