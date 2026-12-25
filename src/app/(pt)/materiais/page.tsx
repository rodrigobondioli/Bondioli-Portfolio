import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Materiais from "@/views/Materiais"
import { SITE } from "@/i18n"
import { campanhaDaPagina } from "@/lib/materiais/campanhas"
import { ligado, listarMateriais } from "@/lib/materiais/dados"

/* Lê o banco a cada visita (com 1 minuto de cache): o build não depende dele. */
export const dynamic = "force-dynamic"

const TITULO = "Rodrigo Bondioli · Materiais dos vídeos"
const DESCRICAO = "Prompts, arquivos e links prometidos nos vídeos do canal @falabondioli. Um cadastro libera tudo."

export const metadata: Metadata = {
  title: { absolute: TITULO },
  description: DESCRICAO,
  alternates: { canonical: `${SITE}/materiais` },
  openGraph: {
    type: "website",
    url: `${SITE}/materiais`,
    siteName: "Rodrigo Bondioli",
    locale: "pt_BR",
    title: TITULO,
    description: DESCRICAO,
  },
}

export default async function Page() {
  if (!ligado) notFound()
  const [lista, campanha] = await Promise.all([listarMateriais(), campanhaDaPagina(null)])
  return <Materiais lista={lista} campanha={campanha} />
}
