"use client"

import { useEffect, useState } from "react"
import PillButton from "@/components/PillButton"
import s from "./BotaoFixo.module.css"

/** O convite que acompanha a rolagem no celular (no computador ele não
 *  aparece). Entra quando os botões da abertura saem por cima e fica até o
 *  fecho chegar, sem sumir no meio. */
export default function BotaoFixo({ href, children }: { href: string; children: string }) {
  const [aberto, setAberto] = useState(false)
  useEffect(() => {
    const topo = document.getElementById("convite-topo")
    const fim = document.getElementById("convite-fim")
    if (!topo || !fim) return
    let passou = false
    let chegou = false
    const io = new IntersectionObserver((es) => {
      for (const e of es) {
        if (e.target === topo) passou = !e.isIntersecting && e.boundingClientRect.bottom < 0
        else chegou = e.isIntersecting || e.boundingClientRect.top < 0
      }
      setAberto(passou && !chegou)
    })
    io.observe(topo)
    io.observe(fim)
    return () => io.disconnect()
  }, [])
  return (
    <div className={s.fixo} data-aberto={aberto || undefined} inert={!aberto}>
      <PillButton href={href}>{children}</PillButton>
    </div>
  )
}
