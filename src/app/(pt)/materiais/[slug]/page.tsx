import type { Metadata } from "next"
import { notFound, redirect } from "next/navigation"
import Material from "@/views/Material"
import { SITE } from "@/i18n"
import { leadAtual } from "@/lib/materiais/acesso"
import { campanhaDaPagina, campanhaNoAr } from "@/lib/materiais/campanhas"
import { acharMaterial, conteudoDo, ligado } from "@/lib/materiais/dados"

export const dynamic = "force-dynamic"

type Props = {
  params: Promise<{ slug: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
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
  const { slug } = await params
  const m = await acharMaterial(slug)
  if (!m) notFound()
  // endereço antigo: vai pro atual com a origem junto. Temporário de propósito:
  // o navegador guarda o permanente, e voltar a um endereço antigo viraria laço
  if (m.slug !== slug) {
    const q = new URLSearchParams()
    for (const [k, v] of Object.entries(await searchParams)) for (const x of [v ?? []].flat()) q.append(k, x)
    redirect(`/materiais/${m.slug}${q.size ? `?${q}` : ""}`)
  }
  // o conteúdo só é buscado pra quem tem cadastro: bloqueado, ele não chega
  // nem perto do HTML
  const conteudo = (await leadAtual()) ? await conteudoDo(m.id) : null
  const [campanha, parceiro] = await Promise.all([
    campanhaDaPagina(m),
    conteudo?.patrocinio ? campanhaNoAr(conteudo.patrocinio.campanhaId) : null,
  ])
  return (
    <Material
      material={m}
      conteudo={conteudo}
      campanha={campanha}
      parceiro={parceiro}
      vencido={!conteudo && (await searchParams).acesso === "vencido"}
    />
  )
}
