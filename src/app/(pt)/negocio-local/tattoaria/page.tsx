import type { Metadata } from "next"
import Tattoaria from "@/views/Tattoaria"
import { caseTattoaria } from "@/content/cases/tattoaria"
import { CAMINHO } from "@/content/negocio-local"
import { SITE } from "@/i18n"

/* O caso da Tattoaria dentro da /negocio-local (27/12/2026, pedido do
   Rodrigo). É o mesmo texto do portfólio: o canonical aponta pra lá, pra as
   duas não disputarem o Google, e esta fica fora do sitemap. */

const c = caseTattoaria("pt")

export const metadata: Metadata = {
  title: { absolute: "Tattoaria · Caso real · Rodrigo Bondioli" },
  description: c.meta.description,
  alternates: { canonical: `${SITE}/pt/projects/tattoaria` },
  openGraph: {
    type: "article",
    url: `${SITE}${CAMINHO}/tattoaria`,
    siteName: "Rodrigo Bondioli",
    locale: "pt_BR",
    title: "Tattoaria · Caso real",
    description: c.meta.description,
    images: [{ url: "/og/tattoaria.jpg", width: 1200, height: 630 }],
  },
}

export default function Page() {
  return <Tattoaria lang="pt" local />
}
