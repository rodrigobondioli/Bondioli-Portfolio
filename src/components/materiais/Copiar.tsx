"use client"

import { useState } from "react"
import s from "./Conteudo.module.css"

/** Copia o texto. Sem permissão pra área de transferência (alguns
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

/** O ícone no canto de cada prompt: copia só aquele. */
export default function CopiarPrompt({ texto }: { texto: string }) {
  const [estado, setEstado] = useState<"" | "Copiado" | "Não copiou">("")
  return (
    <>
      <button
        type="button"
        className={s.copiar}
        aria-label="Copiar prompt"
        title="Copiar"
        onClick={async () => {
          setEstado((await copiar(texto)) ? "Copiado" : "Não copiou")
          setTimeout(() => setEstado(""), 2000)
        }}
      >
        <svg aria-hidden viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5">
          {estado === "Copiado" ? (
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          ) : estado ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M9 9h11v11H9zM15 9V4H4v11h5" />
          )}
        </svg>
      </button>
      <span className="sr-only" role="status">{estado}</span>
    </>
  )
}
