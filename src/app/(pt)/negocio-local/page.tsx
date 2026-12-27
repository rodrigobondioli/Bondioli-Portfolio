import type { Metadata } from "next"
import NegocioLocal from "@/views/NegocioLocal"
import DadosLocal from "@/components/local/DadosLocal"
import { SITE } from "@/i18n"
import { CAMINHO, NO_AR } from "@/content/negocio-local"

/* /negocio-local (26/12/2026): a página de vendas da Estrutura de Presença
   Local. Só em português, como a /founders: layout raiz do (pt), fora
   de /pt, sem hreflang. Enquanto não houver WhatsApp, fica fora do Google. */

const TITULO = "Presença digital para negócios locais em 15 dias · Rodrigo Bondioli"
const DESCRICAO =
  "Presença digital para negócios locais: SEO no Google, GEO nas IAs como o ChatGPT, Instagram, link da bio e anúncio no bairro. Pronto em 15 dias."

export const metadata: Metadata = {
  title: { absolute: TITULO },
  description: DESCRICAO,
  alternates: { canonical: SITE + CAMINHO },
  openGraph: {
    type: "website",
    url: SITE + CAMINHO,
    siteName: "Rodrigo Bondioli",
    locale: "pt_BR",
    title: TITULO,
    description: DESCRICAO,
    images: [{ url: "/og/negocio-local.jpg?v=4", width: 1200, height: 630, alt: "Se alguém procurar seu serviço no Google ou no ChatGPT, seu negócio aparece? Rodrigo Bondioli" }],
  },
  robots: { index: NO_AR, follow: true },
}

export default function Page() {
  return (
    <>
      <DadosLocal descricao={DESCRICAO} titulo={TITULO} />
      <NegocioLocal />
    </>
  )
}
