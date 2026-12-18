"use client"

import { useEffect } from "react"
import { lerOrigem } from "@/lib/materiais/origem"

/** Avisa o servidor que o material abriu. O servidor junta os repetidos da
 *  mesma hora, inclusive o que o cadastro acabou de gravar. */
export default function RegistrarAcesso({ slug }: { slug: string }) {
  useEffect(() => {
    fetch("/api/materiais/acesso", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, ...lerOrigem() }),
      keepalive: true,
    }).catch(() => {})
  }, [slug])
  return null
}
