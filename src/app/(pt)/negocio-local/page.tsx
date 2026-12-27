import type { Metadata } from "next"
import NegocioLocal from "@/views/NegocioLocal"
import DadosLocal from "@/components/local/DadosLocal"
import { SITE } from "@/i18n"
import { CAMINHO, NO_AR } from "@/content/negocio-local"

/* /negocio-local (26/12/2026): a página de vendas da Estrutura de Presença
   Local. Só em português, como a /founders: layout raiz do (pt), fora
   de /pt, sem hreflang. Enquanto não houver WhatsApp, fica fora do Google. */

const TITULO = "Presença digital para negócios locais em 7 dias · Rodrigo Bondioli"
const DESCRICAO =
  "Google, Instagram, página própria, WhatsApp e campanha de bairro: a presença do seu negócio local montada em 7 dias. Pacote fechado, preço fechado."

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
    images: [{ url: "/og/negocio-local.jpg", width: 1200, height: 630, alt: "Se alguém procurar pelo seu serviço no ChatGPT, seu negócio aparece? Rodrigo Bondioli" }],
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
