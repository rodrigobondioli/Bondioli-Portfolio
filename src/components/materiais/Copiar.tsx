"use client"

import { useState } from "react"
import PillButton from "@/components/PillButton"

/** Copia o texto do bloco. Sem permissão pra área de transferência (alguns
 *  navegadores dentro de app), cai no jeito antigo. */
async function copiar(texto: string) {
  try {
    await navigator.clipboard.writeText(texto)
    return true
  } catch {
    const t = document.createElement("textarea")
    t.value = texto
    t.readOnly = true
    t.style.cssText = "position:fixed;top:0;opacity:0"
    document.body.append(t)
    t.select()
    const ok = document.execCommand("copy")
    t.remove()
    return ok
  }
}

export default function Copiar({ texto }: { texto: string }) {
  const [rotulo, setRotulo] = useState("Copiar")
  return (
    <span aria-live="polite">
      <PillButton
        onClick={async () => {
          setRotulo((await copiar(texto)) ? "Copiado" : "Não copiou")
          setTimeout(() => setRotulo("Copiar"), 2000)
        }}
      >
        {rotulo}
      </PillButton>
    </span>
  )
}
