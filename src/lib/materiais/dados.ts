import "server-only"
import { neon } from "@neondatabase/serverless"
import { srcDoLogo } from "./logos"

/**
 * Os materiais dos vídeos (18/12/2026). Quem escreve é o CRM
 * (app.rodrigobondioli.com → Materiais); o site lê o que está publicado e
 * grava cadastros e acessos, com um usuário do banco que só enxerga estas
 * tabelas. As tabelas e as migrations moram no repositório do CRM.
 */

const url = process.env.MATERIAIS_DATABASE_URL
/** Sem a variável, a área inteira responde 404 e o resto do site não sente. */
export const ligado = Boolean(url && process.env.MATERIAIS_SECRET)

export function sql(textos: TemplateStringsArray, ...valores: unknown[]) {
  if (!url) throw new Error("materiais: falta MATERIAIS_DATABASE_URL")
  // sem cache do Next: consulta de cadastro tem que ver o banco de agora
  return neon(url, { fetchOptions: { cache: "no-store" } })(textos, ...valores)
}

export type Tipo = "text" | "file" | "link"
export type Material = {
  id: number
  slug: string
  /** endereços que ele já usou: levam pro atual */
  antigos: string[]
  youtubeId: string
  titulo: string
  capa: string
  resumo: string | null
  publicadoEm: string
  tipos: Tipo[]
  /** a do canto da tela: a campanha padrão, nenhuma, ou a de `campanhaId` */
  campanhaModo: "padrao" | "nenhuma" | "propria"
  campanhaId: number | null
}
export type Bloco = {
  id: number
  tipo: Tipo
  titulo: string | null
  /** a explicação; o que a pessoa copia fica no texto */
  descricao: string | null
  texto: string | null
  link: string | null
  arquivo: string | null
  tamanho: number | null
  /** o "Comece por aqui": no máximo um por material */
  principal: boolean
  passos: string[]
  tempo: string | null
  observar: string | null
  aviso: string | null
}
export type Patrocinio = { campanhaId: number; titulo: string; texto: string | null; botao: string }
export type Ferramenta = { nome: string; descricao: string; link: string; logo: string | null }
export type Conteudo = {
  grupo: string | null
  blocos: Bloco[]
  patrocinio: Patrocinio | null
  ferramentas: Ferramenta[]
}

const formar = (l: Record<string, any>): Material => ({
  id: l.id,
  slug: l.slug,
  antigos: l.old_slugs ?? [],
  youtubeId: l.youtube_id,
  titulo: l.title,
  capa: l.thumbnail_url || `https://i.ytimg.com/vi/${l.youtube_id}/mqdefault.jpg`,
  resumo: l.summary,
  publicadoEm: new Date(l.published_at).toISOString(),
  tipos: l.tipos,
  campanhaModo: l.campaign_mode,
  campanhaId: l.campaign_id,
})

/* A parte pública fica 1 minuto na memória: um vídeo que estoura não vira
   uma consulta por visita. O conteúdo bloqueado nunca passa por aqui. Não é
   o unstable_cache do Next porque ele entrega a lista velha ao primeiro
   visitante depois do prazo, e material recém-publicado daria 404. */
let guardado: { em: number; lista: Promise<Material[]> } | null = null

async function buscar(): Promise<Material[]> {
  const linhas = await sql`
    select m.*, array(select b.type from material_blocks b where b.material_id = m.id group by b.type order by min(b.position)) as tipos
    from materials m where m.status = 'publicado' order by m.published_at desc, m.id desc`
  return linhas.map(formar)
}

export async function listarMateriais(validade = 60_000): Promise<Material[]> {
  if (guardado && Date.now() - guardado.em < validade) return guardado.lista
  const anterior = guardado
  const atual = { em: Date.now(), lista: buscar() }
  guardado = atual
  try {
    return await atual.lista
  } catch (e) {
    // banco fora: melhor a última lista boa do que página de erro
    if (guardado === atual) guardado = anterior
    if (!anterior) throw e
    console.error("materiais: usando a última lista", e)
    return anterior.lista
  }
}

/** Pelo endereço atual ou por um antigo (quem precisa do atual usa o `slug`
 *  que volta). Não achou na memória? Pode ter acabado de ser publicado: confere no banco. */
export async function acharMaterial(slug: string) {
  const achar = (l: Material[]) => l.find((m) => m.slug === slug) ?? l.find((m) => m.antigos.includes(slug)) ?? null
  return achar(await listarMateriais()) ?? achar(await listarMateriais(3_000))
}

/** Só chamar depois de conferir o cadastro. */
export async function conteudoDo(materialId: number): Promise<Conteudo> {
  const [linhas, [m]] = await Promise.all([
    sql`select * from material_blocks where material_id = ${materialId} order by position, id`,
    sql`select whatsapp_group_url, sponsor_campaign_id, sponsor_title, sponsor_text, sponsor_button, tools from materials where id = ${materialId}`,
  ])
  return {
    grupo: m?.whatsapp_group_url ?? null,
    patrocinio:
      m?.sponsor_campaign_id && m.sponsor_title
        ? { campanhaId: m.sponsor_campaign_id, titulo: m.sponsor_title, texto: m.sponsor_text, botao: m.sponsor_button || "Conhecer" }
        : null,
    ferramentas: (m?.tools ?? []).map((f: Record<string, string>) => ({
      nome: f.name,
      descricao: f.description,
      link: f.url,
      logo: f.logo ? srcDoLogo(f.logo) : null,
    })),
    blocos: linhas.map((b) => ({
      id: b.id,
      tipo: b.type,
      titulo: b.title,
      descricao: b.description,
      texto: b.content,
      link: b.url,
      arquivo: b.file_name,
      tamanho: b.file_size,
      principal: b.is_main,
      passos: b.steps,
      tempo: b.time_estimate,
      observar: b.watch_for,
      aviso: b.warning,
    })),
  }
}

const corte = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) || null : null)

/** Origem do acesso: o src ou as utm do link, e o site que mandou (só o
 *  domínio). O src é a utm enxuta: yt-descricao = youtube / descricao / slug
 *  do material. Os links antigos, com utm, continuam valendo. */
export function lerOrigem(c: Record<string, unknown>, slug: string) {
  let referrer: string | null = null
  try {
    referrer = new URL(String(c.referrer ?? "")).hostname.replace(/^www\./, "").slice(0, 120) || null
  } catch {}
  if (referrer === "rodrigobondioli.com") referrer = null
  const src = corte(c.src, 80)
  if (src && !corte(c.utm_source, 80)) {
    const [de, ...onde] = src.split("-")
    return { source: de === "yt" ? "youtube" : de || null, medium: onde.join("-") || null, campaign: slug, referrer }
  }
  return {
    source: corte(c.utm_source, 80),
    medium: corte(c.utm_medium, 80),
    campaign: corte(c.utm_campaign, 120),
    referrer,
  }
}

/** Um acesso por pessoa e material a cada hora: recarregar a página não conta. */
export async function registrarAcesso(leadId: number, materialId: number, o: ReturnType<typeof lerOrigem>) {
  await sql`
    insert into material_accesses (lead_id, material_id, utm_source, utm_medium, utm_campaign, referrer)
    select l.id, m.id, ${o.source}, ${o.medium}, ${o.campaign}, ${o.referrer}
    from material_leads l, materials m
    where l.id = ${leadId} and m.id = ${materialId} and m.status = 'publicado'
      and not exists (select 1 from material_accesses a
        where a.lead_id = l.id and a.material_id = m.id and a.accessed_at > now() - interval '1 hour')`
}
