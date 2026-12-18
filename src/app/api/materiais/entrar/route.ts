import { after, NextResponse } from "next/server"
import { caminhoDeAcesso, dentroDoLimite, ipDe } from "@/lib/materiais/acesso"
import { acharMaterial, ligado, sql } from "@/lib/materiais/dados"
import { enviarLinkMagico } from "@/lib/materiais/email"

/**
 * "Já me cadastrei": manda o link mágico. A resposta é sempre a mesma,
 * exista ou não o e-mail (não dá pra descobrir quem está na lista), e o
 * formulário mostra o outro caminho: preencher de novo também libera.
 */

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function POST(req: Request) {
  if (!ligado) return NextResponse.json({ erro: "config" }, { status: 503 })
  const corpo = (await req.json().catch(() => null)) as Record<string, unknown> | null
  const email = typeof corpo?.email === "string" ? corpo.email.trim().toLowerCase().slice(0, 200) : ""
  const slug = typeof corpo?.slug === "string" ? corpo.slug.slice(0, 100) : ""
  if (corpo?.website) return NextResponse.json({ ok: true })
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return NextResponse.json({ erro: "validacao" }, { status: 400 })
  }
  try {
    if (!(await dentroDoLimite("entrar", ipDe(req), 10, 10))) {
      return NextResponse.json({ erro: "limite" }, { status: 429 })
    }
    const material = await acharMaterial(slug)
    if (!material) return NextResponse.json({ erro: "material" }, { status: 404 })
    after(async () => {
      try {
        const [lead] = await sql`select id, name from material_leads where email = ${email}`
        // 3 por hora por e-mail: ninguém enche a caixa de outra pessoa
        if (!lead || !(await dentroDoLimite("link", email, 3, 60))) return
        await enviarLinkMagico({ nome: lead.name, email, caminho: caminhoDeAcesso(lead.id, material.slug, "magico") })
      } catch (e) {
        console.error("materiais: link mágico falhou", e)
      }
    })
    return NextResponse.json({ ok: true })
  } catch (e) {
    console.error("materiais: entrar falhou", e)
    return NextResponse.json({ erro: "servidor" }, { status: 500 })
  }
}
