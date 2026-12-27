import type { Metadata } from "next"
import Home from "@/views/Home"
import { dict, alternates, og } from "@/i18n"

export const metadata: Metadata = {
  title: { absolute: dict.en.home.title },
  description: dict.en.home.description,
  alternates: alternates("en", "/"),
  openGraph: og("en", "/"),
  // Bing Webmaster Tools: não tirar, senão o site perde a verificação
  verification: { other: { "msvalidate.01": "37E6EF3F3207D7AAF8E2879DC9AC3C64" } },
}

export default function Page() {
  return <Home lang="en" />
}
