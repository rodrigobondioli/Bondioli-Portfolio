"use client"

import { useEffect, useRef, type HTMLAttributes } from "react"

/**
 * O gatilho das animações da /negocio-local. O HTML nasce no estado final;
 * só o que ainda está abaixo da tela recebe data-cena="espera", e vira
 * "visto" ao entrar (uma vez). data-perto liga e desliga os laços: nada
 * anima fora da tela. Com `quando`, espera essa fração do bloco aparecer
 * (os cartões que travam só começam quando já estão no lugar). Sem JS ou com movimento reduzido, tudo já está lá.
 */
export default function Cena({ quando = 0, ...props }: HTMLAttributes<HTMLDivElement> & { quando?: number }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    if (el.getBoundingClientRect().top > window.innerHeight * 0.85) el.dataset.cena = "espera"
    // bloco mais alto que a tela nunca mostraria a fração pedida
    const parte = Math.min(quando, (window.innerHeight * 0.8) / el.offsetHeight)
    const io = new IntersectionObserver(
      ([e]) => {
        el.toggleAttribute("data-perto", e.isIntersecting)
        if (e.isIntersecting && e.intersectionRatio >= parte && el.dataset.cena === "espera") el.dataset.cena = "visto"
      },
      quando ? { threshold: [0, parte] } : { rootMargin: "0px 0px -15% 0px" }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [quando])

  return <div ref={ref} {...props} />
}
