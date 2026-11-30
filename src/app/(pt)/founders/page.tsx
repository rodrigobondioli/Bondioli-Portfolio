import type { Metadata } from "next"
import Founders from "@/views/Founders"
import { SITE } from "@/i18n"

/* /founders (30/11/2026): só em português, por isso mora no layout raiz
   do (pt) (o <html> nasce pt-BR) mas fora da pasta /pt. Indexável; sem
   hreflang, porque não há outra língua. */

const DESCRICAO =
  "Seu produto funciona e não vende? Eu olho o produto inteiro pelas 4 portas que o cliente atravessa até pagar e conserto a que está travando."

export const metadata: Metadata = {
  title: { absolute: "Rodrigo Bondioli · Produto que vende" },
  description: DESCRICAO,
  alternates: { canonical: `${SITE}/founders` },
  openGraph: {
    type: "website",
    url: `${SITE}/founders`,
    siteName: "Rodrigo Bondioli",
    locale: "pt_BR",
    title: "Rodrigo Bondioli · Produto que vende",
    description: DESCRICAO,
  },
  robots: { index: true, follow: true },
}

export default function Page() {
  return <Founders />
}
