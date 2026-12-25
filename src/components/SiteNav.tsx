import NavRail from "./NavRail"
import { orderedProjects, COM_CASE } from "@/lib/projects"
import order from "@/content/order.json"
import type { Lang } from "@/i18n"

/**
 * A navegação do site (16/10/2026, a partir do torgo.work, pedido do
 * Rodrigo): uma barra fixa no alto à esquerda, só texto em mono caixa
 * alta — o nome; o cargo e a cidade; Projects (abre a lista), Info e
 * Playground; um fio; LinkedIn, YouTube, Substack, X e o e-mail. O
 * conteúdo da página fica do lado dela (--rail em globals). No canto
 * direito, só o idioma e o tema.
 *
 * Substitui a barra de quatro blocos em cima das linhas da grade (14/10).
 *
 * No celular e no tablet ela vira o que o torgo faz: o nome e um botão
 * "Menu" que abre a mesma lista por cima da página.
 *
 * Aqui é só a parte do servidor: a lista de projetos, na ordem da /work.
 */
export default function SiteNav({
  brandHref = "/work",
  lang = "en",
  simples = false,
  semIdioma = false,
  semMenu = false,
  semCargo = false,
  grupo = null,
}: {
  /** o convite pro grupo do WhatsApp, ao lado do sol (o pack; 25/12) */
  grupo?: string | null
  /** sem o cargo e a cidade: o menu do pack ocupa o lugar deles
   *  (/materiais/[slug]; 25/12) */
  semCargo?: boolean
  /** a barra sem os itens do menu (/founders, /privacidade; 30/11) */
  semMenu?: boolean
  /** a barra inteira, mas sem o EN / BR (página que só existe numa
   *  língua e tem menu: /founders, /privacidade; 30/11) */
  semIdioma?: boolean
  /** só a marca, o nome, o idioma e o tema, sem o menu (media kit) */
  simples?: boolean
  /* o nome e a marca levam pra /work, de qualquer página (17/10, pedido
     do Rodrigo: a /work é a casa do site; ia pra capa) */
  brandHref?: string
  lang?: Lang
}) {
  const projects = orderedProjects(order as string[]).map((p) => ({
    slug: p.slug,
    name: p.projectName ?? p.slug,
    // quem tem case vai pra página dele; os outros, pro projeto na /work
    caso: COM_CASE.has(p.slug),
  }))
  return <NavRail brandHref={brandHref} lang={lang} projects={projects} simples={simples} semIdioma={semIdioma} semMenu={semMenu} semCargo={semCargo} grupo={grupo} />
}
