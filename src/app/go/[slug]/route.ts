import { after } from "next/server"
import { dentroDoLimite, ipDe, leadAtual } from "@/lib/materiais/acesso"
import { campanhaPeloSlug } from "@/lib/materiais/campanhas"
import { acharMaterial, ligado, sql } from "@/lib/materiais/dados"

/**
 * O link rastreado das campanhas: conta o clique e manda pro link de
 * afiliado. A contagem roda depois da resposta: ninguém espera por ela, e
 * se ela falhar o link continua funcionando.
 *
 * Campanha encerrada ou desativada leva de volta pro material, sem contar.
 */

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

// quem abre o link pra montar prévia ou varrer a página não é clique
const ROBO = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|lighthouse|headless|curl|wget|python|axios|node-fetch|go-http/i

export async function GET(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const ir = (Location: string) =>
    new Response(null, {
      status: 302,
      headers: { Location, "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow" },
    })
  if (!ligado) return ir("/")

  const m = new URL(req.url).searchParams.get("m") ?? ""
  const [campanha, material] = await Promise.all([
    campanhaPeloSlug(slug),
    /^[a-z0-9-]{1,100}$/.test(m) ? acharMaterial(m).catch(() => null) : null,
  ])
  if (!campanha) return ir(material ? `/materiais/${material.slug}` : "/materiais")

  const agente = req.headers.get("user-agent") ?? ""
  const adiantado = /prefetch|preview/i.test(`${req.headers.get("sec-purpose")} ${req.headers.get("purpose")}`)
  if (req.method === "GET" && agente && !ROBO.test(agente) && !adiantado) {
    after(async () => {
      try {
        // a mesma pessoa conta uma vez a cada 10 minutos. A chave é um hash
        // que vence sozinho: IP e navegador não ficam gravados.
        if (!(await dentroDoLimite("clique", `${campanha.id}.${ipDe(req)}.${agente}`, 1, 10))) return
        const lead = (await leadAtual()) !== null
        await sql`
          insert into campaign_clicks (campaign_id, material_id, is_lead)
          values (${campanha.id}, ${material?.id ?? null}, ${lead})`
      } catch (e) {
        console.error("materiais: clique não contado", e)
      }
    })
  }
  return ir(campanha.link)
}
