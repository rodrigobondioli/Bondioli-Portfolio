"use client"

import { useEffect, useState } from "react"
import PillButton from "@/components/PillButton"
import s from "./BotaoFixo.module.css"

/** O convite que acompanha a rolagem. Aparece só depois que a oferta (o
 *  data-convite de #preco) sai por cima e some onde já há outro à vista (data-convite). */
export default function BotaoFixo({ href, children }: { href: string; children: string }) {
  const [aberto, setAberto] = useState(false)
  useEffect(() => {
    const alvos = [...document.querySelectorAll<HTMLElement>("[data-convite]")]
    const oferta = document.querySelector("#preco [data-convite]")
    const vistos = new Set<Element>()
    let passou = false
    const decide = () => setAberto(passou && vistos.size === 0)
    const io = new IntersectionObserver((es) => {
      for (const e of es) {
        if (e.isIntersecting) vistos.add(e.target)
        else vistos.delete(e.target)
        if (e.target === oferta) passou = e.boundingClientRect.bottom < 0
      }
      decide()
    })
    alvos.forEach((a) => io.observe(a))
    // margem enorme pra cima: avisa também quando a pessoa pula direto do
    // topo pra baixo (link, End), sem o convite passar pela tela
    const acima = new IntersectionObserver(
      ([e]) => {
        passou = e.isIntersecting && e.boundingClientRect.bottom < 0
        decide()
      },
      { rootMargin: "99999px 0px 0px 0px", threshold: [0, 1] }
    )
    if (oferta) acima.observe(oferta)
    return () => {
      io.disconnect()
      acima.disconnect()
    }
  }, [])
  return (
    <div className={s.fixo} data-aberto={aberto || undefined} inert={!aberto}>
      <PillButton href={href}>{children}</PillButton>
    </div>
  )
}
