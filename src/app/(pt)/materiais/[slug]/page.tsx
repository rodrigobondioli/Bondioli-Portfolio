import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Material from "@/views/Material"
import { SITE } from "@/i18n"
import { leadAtual } from "@/lib/materiais/acesso"
import { acharMaterial, conteudoDo, ligado } from "@/lib/materiais/dados"

export const dynamic = "force-dynamic"

type Props = {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ acesso?: string | string[] }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = ligado ? await acharMaterial((await params).slug) : null
  if (!m) return { title: { absolute: "Rodrigo Bondioli · Materiais" }, robots: { index: false } }
  const titulo = `${m.titulo} · Material do vídeo`
  const descricao = m.resumo || `O material do vídeo "${m.titulo}", do canal @falabondioli.`
  return {
    title: { absolute: titulo },
    description: descricao,
    alternates: { canonical: `${SITE}/materiais/${m.slug}` },
    openGraph: {
      type: "article",
      url: `${SITE}/materiais/${m.slug}`,
      siteName: "Rodrigo Bondioli",
      locale: "pt_BR",
      title: titulo,
      description: descricao,
      images: [m.capa],
    },
  }
}

export default async function Page({ params, searchParams }: Props) {
  if (!ligado) notFound()
  const m = await acharMaterial((await params).slug)
  if (!m) notFound()
  // o conteúdo só é buscado pra quem tem cadastro: bloqueado, ele não chega
  // nem perto do HTML
  const conteudo = (await leadAtual()) ? await conteudoDo(m.id) : null
  return <Material material={m} conteudo={conteudo} vencido={!conteudo && (await searchParams).acesso === "vencido"} />
}
