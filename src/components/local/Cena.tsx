"use client"

import { useEffect, useRef, type HTMLAttributes } from "react"

/**
 * O gatilho das animações da /negocio-local. O HTML nasce no estado final;
 * só o que ainda está abaixo da tela recebe data-cena="espera", e vira
 * "visto" ao entrar (uma vez). data-perto liga e desliga os laços: nada
 * anima fora da tela. Sem JS ou com movimento reduzido, tudo já está lá.
 *
 * `luz`: publica a posição do mouse (--mx/--my) em cada filho com
 * data-luz, pro brilho que segue o cursor.
 */
export default function Cena({ luz = false, ...props }: HTMLAttributes<HTMLDivElement> & { luz?: boolean }) {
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

  return (
    <div
      ref={ref}
      onPointerMove={
        luz
          ? (e) => {
              for (const f of e.currentTarget.querySelectorAll<HTMLElement>("[data-luz]")) {
                const r = f.getBoundingClientRect()
                f.style.setProperty("--mx", `${e.clientX - r.left}px`)
                f.style.setProperty("--my", `${e.clientY - r.top}px`)
              }
            }
          : undefined
      }
      {...props}
    />
  )
}
