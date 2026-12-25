import "server-only"
import { sql, type Material } from "./dados"
import { srcDoLogo } from "./logos"

/**
 * As campanhas dos patrocinadores (25/12/2026): a do canto da tela e o card
 * dentro do material. Quem escreve é o CRM (Campanhas). Uma falha aqui
 * nunca derruba o material: a página sai sem ela.
 */

export type Campanha = {
  id: number
  slug: string
  marca: string
  logo: string | null
  /** o texto partido no trecho em destaque */
  texto: { antes: string; destaque: string; depois: string }
  link: string
  inicio: string
  fim: string | null
  padrao: boolean
  selo: string
}

function partir(texto: string, trecho: string | null): Campanha["texto"] {
  const i = trecho ? texto.indexOf(trecho) : -1
  return i < 0
    ? { antes: texto, destaque: "", depois: "" }
    : { antes: texto.slice(0, i), destaque: trecho!, depois: texto.slice(i + trecho!.length) }
}

/* 1 minuto na memória, como a lista de materiais. As datas são conferidas a
   cada visita, então a campanha vira na meia-noite certa. */
let guardado: { em: number; lista: Promise<Campanha[]> } | null = null

async function buscar(): Promise<Campanha[]> {
  const linhas = await sql`
    select id, slug, brand, logo, text, highlight, affiliate_url, is_default, seal,
      to_char(starts_on, 'YYYY-MM-DD') as inicio, to_char(ends_on, 'YYYY-MM-DD') as fim
    from material_campaigns where active`
  return linhas.map((c) => ({
    id: c.id,
    slug: c.slug,
    marca: c.brand,
    logo: c.logo ? srcDoLogo(c.logo) : null,
    texto: partir(c.text, c.highlight),
    link: c.affiliate_url,
    inicio: c.inicio,
    fim: c.fim,
    padrao: c.is_default,
    selo: c.seal === "parceria" ? "Parceria" : "Publi",
  }))
}

const hoje = () => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(new Date())

async function noAr(): Promise<Campanha[]> {
  if (!guardado || Date.now() - guardado.em >= 60_000) {
    const anterior = guardado
    guardado = {
      em: Date.now(),
      lista: buscar().catch((e) => {
        console.error("materiais: campanhas falharam", e)
        return anterior?.lista ?? []
      }),
    }
  }
  const dia = hoje()
  // o último dia conta inteiro
  return (await guardado.lista).filter((c) => c.inicio <= dia && (!c.fim || dia <= c.fim))
}

export const campanhaNoAr = async (id: number) => (await noAr()).find((c) => c.id === id) ?? null
export const campanhaPeloSlug = async (slug: string) => (await noAr()).find((c) => c.slug === slug) ?? null

/** A campanha do canto de uma página: a do material, ou a padrão. Sem material, é a vitrine. */
export async function campanhaDaPagina(m: Material | null) {
  if (m?.campanhaModo === "nenhuma") return null
  if (m?.campanhaModo === "propria") return m.campanhaId ? campanhaNoAr(m.campanhaId) : null
  return (await noAr()).find((c) => c.padrao) ?? null
}

/** O link rastreado, com o material de onde o clique saiu. */
export const linkRastreado = (c: Campanha, material?: string) =>
  `/go/${c.slug}${material ? `?m=${encodeURIComponent(material)}` : ""}`

/** Só o que o card do canto usa: isto vai pro navegador. */
export const ofertaDe = (c: Campanha, material?: string) => ({
  slug: c.slug, href: linkRastreado(c, material), marca: c.marca, logo: c.logo, selo: c.selo, texto: c.texto,
})
