"use client"

import { useEffect, useRef, useState } from "react"
import PillButton from "@/components/PillButton"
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
    let ok = false
    try {
      ok = document.execCommand("copy")
    } catch {}
    t.remove()
    return ok
  }
}

/** O que a pessoa faz com o texto já selecionado. No celular não existe
 *  Ctrl+C: segurar a seleção abre o menu de copiar. */
const atalho = () =>
  window.matchMedia("(pointer: coarse)").matches
    ? "Segure e copie"
    : /Mac/.test(navigator.platform)
      ? "Aperta Cmd+C"
      : "Aperta Ctrl+C"

/** O texto que se copia. No bloco principal o botão é o do site, em cima;
 *  nos outros, um "Copiar" pequeno à direita da primeira linha. */
export default function Prompt({ texto, grande, children }: { texto: string; grande: boolean; children?: React.ReactNode }) {
  const pre = useRef<HTMLPreElement>(null)
  const volta = useRef<ReturnType<typeof setTimeout>>(undefined)
  const [estado, setEstado] = useState("")
  useEffect(() => () => clearTimeout(volta.current), [])

  const clicar = async () => {
    const ok = await copiar(texto)
    if (!ok && pre.current) window.getSelection()?.selectAllChildren(pre.current)
    setEstado(ok ? "Copiado" : atalho())
    clearTimeout(volta.current)
    volta.current = setTimeout(() => setEstado(""), ok ? 2000 : 6000)
  }

  return (
    <div className={`${s.prompt} ${grande ? s.promptGrande : ""}`}>
      {grande ? (
        <PillButton className={s.copiarGrande} onClick={clicar}>{estado || "Copiar prompt"}</PillButton>
      ) : (
        <button type="button" className={s.copiar} aria-label={estado || "Copiar prompt"} onClick={clicar}>
          {estado || "Copiar"}
        </button>
      )}
      <pre ref={pre}>{children ?? texto}</pre>
      <span className="sr-only" role="status">{estado}</span>
    </div>
  )
}
