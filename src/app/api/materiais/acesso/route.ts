import { leadAtual } from "@/lib/materiais/acesso"
import { acharMaterial, lerOrigem, ligado, registrarAcesso } from "@/lib/materiais/dados"

/** Conta o acesso de quem abriu um material já liberado. Quem chama é o
 *  navegador, não a página: assim pré-carregamento e robô não contam. */

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function POST(req: Request) {
  if (!ligado) return new Response(null, { status: 503 })
  const corpo = (await req.json().catch(() => null)) as Record<string, unknown> | null
  try {
    const [lead, material] = await Promise.all([leadAtual(), acharMaterial(String(corpo?.slug ?? ""))])
    if (!corpo || !lead || !material) return new Response(null, { status: 403 })
    await registrarAcesso(lead, material.id, lerOrigem(corpo, material.slug))
    return new Response(null, { status: 204 })
  } catch (e) {
    console.error("materiais: acesso não registrado", e)
    return new Response(null, { status: 500 })
  }
}
