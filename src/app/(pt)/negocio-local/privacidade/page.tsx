import type { Metadata } from "next"
import Privacidade from "@/views/Privacidade"
import { SITE } from "@/i18n"

/* A política com a cara da /negocio-local (27/12/2026, pedido do Rodrigo).
   É o mesmo texto da /privacidade: o canonical aponta pra lá, e esta fica
   fora do sitemap. */

export const metadata: Metadata = {
  title: { absolute: "Política de privacidade · Rodrigo Bondioli" },
  description: "Quais dados o site e os serviços coletam, pra quê, com quem ficam e como pedir pra ver ou apagar.",
  alternates: { canonical: `${SITE}/privacidade` },
}

export default function Page() {
  return <Privacidade local />
}
