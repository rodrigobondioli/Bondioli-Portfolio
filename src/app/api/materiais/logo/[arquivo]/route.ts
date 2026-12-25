import { chaveDeLogo, TIPOS_LOGO } from "@/lib/materiais/logos"
import { lerDoR2 } from "@/lib/materiais/r2"

/** Os logos das campanhas e das ferramentas, que são públicos. Só eles: o
 *  resto do bucket continua pedindo cadastro. */

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function GET(_: Request, { params }: { params: Promise<{ arquivo: string }> }) {
  const chave = `logos/${(await params).arquivo}`
  const r = chaveDeLogo(chave)
    ? await lerDoR2(chave).catch((e) => {
        console.error("materiais: logo falhou", e)
        return null
      })
    : null
  if (!r) return new Response("Não encontrado.", { status: 404, headers: { "Cache-Control": "no-store" } })
  return new Response(r.body, {
    headers: {
      "Content-Type": TIPOS_LOGO[chave.split(".").pop()!],
      // o nome é único por envio: logo novo, endereço novo
      "Cache-Control": "public, max-age=31536000, immutable",
      // um SVG aberto direto não roda script
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox",
    },
  })
}
