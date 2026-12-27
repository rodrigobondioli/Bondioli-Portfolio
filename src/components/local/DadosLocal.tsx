import { SITE } from "@/i18n"
import { ATUALIZADA, CAMINHO, INCLUSO, PERGUNTAS, PRECO } from "@/content/negocio-local"

/** Dados estruturados da /negocio-local (schema.org, 27/12/2026): a página,
 *  o serviço com a oferta, quem responde por ele e as perguntas. Só o que
 *  está escrito na página, lido do mesmo arquivo de conteúdo. Sem nota nem
 *  avaliação: não existem. */
export default function DadosLocal({ titulo, descricao }: { titulo: string; descricao: string }) {
  const url = SITE + CAMINHO
  const rodrigo = { "@id": `${SITE}/#person` }
  const dados = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage", "@id": `${url}#pagina`, url, name: titulo, description: descricao,
        inLanguage: "pt-BR", dateModified: ATUALIZADA, author: rodrigo, mainEntity: { "@id": `${url}#servico` },
      },
      {
        "@type": "Person", "@id": `${SITE}/#person`, name: "Rodrigo Bondioli", url: SITE,
        image: `${SITE}/images/rodrigo-rosto.jpg`,
        sameAs: [
          "https://www.linkedin.com/in/bondioli/",
          "https://www.youtube.com/@falabondioli",
          "https://falabondioli.substack.com/",
          "https://x.com/falabondioli",
          "https://www.instagram.com/falabondioli/",
        ],
      },
      {
        "@type": "Service", "@id": `${url}#servico`, name: "Estrutura de Presença Local",
        serviceType: "Presença digital para negócios locais", description: descricao, url,
        provider: rodrigo, areaServed: { "@type": "Country", name: "Brasil" },
        offers: {
          "@type": "Offer", url, price: PRECO.replace(/\D/g, ""), priceCurrency: "BRL",
          description: INCLUSO.join("; "),
        },
      },
      {
        "@type": "FAQPage", "@id": `${url}#perguntas`,
        mainEntity: PERGUNTAS.map(({ p, r }) => ({
          "@type": "Question", name: p, acceptedAnswer: { "@type": "Answer", text: r },
        })),
      },
    ],
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dados).replace(/</g, "\\u003c") }} />
}
