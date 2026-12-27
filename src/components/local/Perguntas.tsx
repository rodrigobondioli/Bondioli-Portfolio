"use client"

import { useState } from "react"
import { PERGUNTAS } from "@/content/negocio-local"
import s from "./Perguntas.module.css"

/** Uma aberta por vez; a altura desliza (grid 0fr → 1fr), como a lista de
 *  projetos da barra. As respostas estão sempre no HTML. */
export default function Perguntas() {
  const [aberta, setAberta] = useState<number | null>(null)
  return (
    <ul className={s.lista}>
      {PERGUNTAS.map(({ p, r }, i) => (
        <li key={p} data-aberta={aberta === i || undefined}>
          <h3>
            <button type="button" aria-expanded={aberta === i} aria-controls={`resposta-${i}`} onClick={() => setAberta(aberta === i ? null : i)}>
              {p}
              <i aria-hidden="true" />
            </button>
          </h3>
          <div className={s.caixa} id={`resposta-${i}`}>
            <div>
              <p>{r}</p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}
