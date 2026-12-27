import type { Metadata } from "next"
import Privacidade from "@/views/Privacidade"
import { SITE } from "@/i18n"

export const metadata: Metadata = {
  title: { absolute: "Rodrigo Bondioli · Política de privacidade" },
  description: "Quais dados o site e os serviços coletam, pra quê, com quem ficam e como pedir pra ver ou apagar.",
  alternates: { canonical: `${SITE}/privacidade` },
}

export default function Page() {
  return <Privacidade />
}
