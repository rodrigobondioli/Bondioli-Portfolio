import { leadAtual } from "@/lib/materiais/acesso"
import { sql } from "@/lib/materiais/dados"
import { anexo, linkDoArquivo } from "@/lib/materiais/r2"

/** Baixa um bloco: o texto como .md, o arquivo por um link assinado que
 *  vence em 60 segundos. Sem cadastro, 403. */

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const PRIVADO = { "Cache-Control": "private, no-store" }
const aviso = (texto: string, status: number) =>
  new Response(texto, { status, headers: { ...PRIVADO, "Content-Type": "text/plain; charset=utf-8" } })

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!/^\d{1,9}$/.test(id)) return aviso("Não encontrado.", 404)
  try {
    if (!(await leadAtual())) return aviso("Faça o cadastro na página do material pra baixar.", 403)
    const [b] = await sql`
      select b.type, b.title, b.content, b.blob_key, b.file_name, m.slug
      from material_blocks b join materials m on m.id = b.material_id
      where b.id = ${Number(id)} and m.status = 'publicado'`
    if (b?.type === "text") {
      const nome = `${(b.title || b.slug).replace(/[\\/:*?"<>|\r\n]+/g, " ").trim().slice(0, 80) || b.slug}.md`
      return new Response(b.content, {
        headers: { ...PRIVADO, "Content-Type": "text/markdown; charset=utf-8", "Content-Disposition": anexo(nome) },
      })
    }
    if (b?.type === "file") {
      const link = await linkDoArquivo(b.blob_key, b.file_name || "arquivo")
      if (link) return new Response(null, { status: 302, headers: { ...PRIVADO, Location: link } })
      console.error("materiais: faltam as variáveis R2_*")
      return aviso("O arquivo não está disponível agora. Tenta de novo mais tarde.", 503)
    }
    return aviso("Não encontrado.", 404)
  } catch (e) {
    console.error("materiais: download falhou", e)
    return aviso("Não consegui baixar agora. Tenta de novo em instantes.", 500)
  }
}
