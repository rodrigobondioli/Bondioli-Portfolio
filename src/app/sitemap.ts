import type { MetadataRoute } from "next"
import { SITE, href } from "@/i18n"
import { COM_CASE } from "@/lib/projects"
import { ATUALIZADA, CAMINHO, NO_AR } from "@/content/negocio-local"
import { ligado, listarMateriais } from "@/lib/materiais/dados"

// refeito de hora em hora, por causa dos materiais (18/12)
export const revalidate = 3600

/**
 * O sitemap (17/10, auditoria de SEO: o site não tinha). Lista as páginas
 * indexáveis nas duas línguas, cada uma com a sua versão no outro idioma —
 * reforça o hreflang que já está no <head> e ajuda o Google a achar as de
 * /pt sem depender só dos links. Fora: /thanks (noindex), os projetos sem
 * case (noindex) e a /api.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const bilingues = ["/", "/work", "/info", "/contact", "/playground", ...[...COM_CASE].map((s) => `/projects/${s}`)]
  const url = (p: string) => SITE + (p === "/" ? "" : p)
  const entradas: MetadataRoute.Sitemap = []
  for (const p of bilingues) {
    const languages = { en: url(p), "pt-BR": url(href("pt", p)), "x-default": url(p) }
    entradas.push({ url: url(p), alternates: { languages } })
    entradas.push({ url: url(href("pt", p)), alternates: { languages } })
  }
  // só em inglês
  entradas.push({ url: url("/mediakit") })
  // só em português (30/11)
  entradas.push({ url: url("/founders") })
  entradas.push({ url: url("/privacidade") })
  // a página de vendas, quando tiver o WhatsApp (26/12)
  if (NO_AR) entradas.push({ url: url(CAMINHO), lastModified: ATUALIZADA })
  // os materiais dos vídeos; sem banco, o sitemap sai sem eles
  if (ligado) {
    try {
      const materiais = await listarMateriais()
      entradas.push({ url: url("/materiais") }, ...materiais.map((m) => ({ url: url(`/materiais/${m.slug}`) })))
    } catch (e) {
      console.error("sitemap: materiais fora", e)
    }
  }
  return entradas
}
