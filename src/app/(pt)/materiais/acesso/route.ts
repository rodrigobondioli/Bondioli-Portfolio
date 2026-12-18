import { conferirLink, gravarCookie } from "@/lib/materiais/acesso"
import { ligado, sql } from "@/lib/materiais/dados"

/** Onde os links dos e-mails chegam: confere a assinatura, põe o cookie e
 *  leva pro material já liberado. */

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function GET(req: Request) {
  const p = new URL(req.url).searchParams
  const m = p.get("m") ?? ""
  const pagina = /^[a-z0-9-]{1,100}$/.test(m) ? `/materiais/${m}` : "/materiais"
  /* Caminho relativo: atrás do proxy, o req.url traz o endereço interno. */
  const ir = (query: string) =>
    new Response(null, { status: 303, headers: { Location: `${pagina}?${query}`, "Cache-Control": "private, no-store" } })
  if (!ligado) return ir("")
  try {
    const id = conferirLink(p.get("t"))
    const [lead] = id ? await sql`select id from material_leads where id = ${id}` : []
    if (!lead) return ir("acesso=vencido")
    await gravarCookie(lead.id)
    return ir("utm_source=email&utm_medium=link")
  } catch (e) {
    console.error("materiais: link de acesso falhou", e)
    return ir("acesso=erro")
  }
}
