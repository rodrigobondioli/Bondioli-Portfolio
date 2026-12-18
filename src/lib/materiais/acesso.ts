import "server-only"
import { createHmac, timingSafeEqual } from "node:crypto"
import { cookies } from "next/headers"
import { ligado, sql } from "./dados"

/**
 * O cadastro vale uma vez e libera tudo: um cookie httpOnly assinado, de 1
 * ano. O link do e-mail usa a mesma assinatura com outro propósito, pra um
 * nunca servir no lugar do outro.
 */

const COOKIE = "materiais"
const DIA = 60 * 60 * 24
const ANO = DIA * 365

type Proposito = "cookie" | "link"

const hmac = (texto: string) =>
  createHmac("sha256", process.env.MATERIAIS_SECRET!).update(texto).digest("base64url")

function assinar(proposito: Proposito, leadId: number, segundos: number) {
  const corpo = `${leadId}.${Math.floor(Date.now() / 1000) + segundos}`
  return `${corpo}.${hmac(`${proposito}.${corpo}`)}`
}

function conferir(proposito: Proposito, token: string | undefined): number | null {
  const [id, expira, assinatura, sobra] = (token ?? "").split(".")
  if (!id || !expira || !assinatura || sobra !== undefined) return null
  const certa = Buffer.from(hmac(`${proposito}.${id}.${expira}`))
  const veio = Buffer.from(assinatura)
  if (certa.length !== veio.length || !timingSafeEqual(certa, veio)) return null
  return Number(expira) > Date.now() / 1000 ? Number(id) : null
}

/** Quem está com o cadastro neste navegador. Confere no banco: cadastro
 *  apagado (pedido de LGPD) deixa de abrir na hora. */
export async function leadAtual(): Promise<number | null> {
  if (!ligado) return null
  const id = conferir("cookie", (await cookies()).get(COOKIE)?.value)
  if (!id) return null
  const [lead] = await sql`select id from material_leads where id = ${id}`
  return lead ? id : null
}

export async function gravarCookie(leadId: number) {
  ;(await cookies()).set(COOKIE, assinar("cookie", leadId, ANO), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: ANO,
  })
}

/** O caminho do link que já entra liberado. O do material vale 90 dias; o
 *  do "já me cadastrei", 1 hora. */
export function caminhoDeAcesso(leadId: number, slug: string, validade: "material" | "magico") {
  const t = assinar("link", leadId, validade === "material" ? 90 * DIA : 60 * 60)
  return `/materiais/acesso?m=${encodeURIComponent(slug)}&t=${t}`
}
export const conferirLink = (token: string | null) => conferir("link", token ?? undefined)

/** O IP de quem chamou, atrás do proxy da Hostinger. */
export const ipDe = (req: Request) =>
  req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "sem-ip"

/**
 * Limite de tentativas, contado no banco pra valer com mais de um processo.
 * A chave é um hash: IP e e-mail não ficam gravados. Verdadeiro = pode.
 */
export async function dentroDoLimite(acao: string, quem: string, maximo: number, minutos: number) {
  const chave = hmac(`limite.${acao}.${quem}`)
  const [l] = await sql`
    insert into material_rate_limits (key, count, reset_at)
    values (${chave}, 1, now() + ${minutos} * interval '1 minute')
    on conflict (key) do update set
      count = case when material_rate_limits.reset_at < now() then 1 else material_rate_limits.count + 1 end,
      reset_at = case when material_rate_limits.reset_at < now() then excluded.reset_at else material_rate_limits.reset_at end
    returning count`
  // faxina de vez em quando, pra tabela não crescer pra sempre
  if (Math.random() < 0.02) await sql`delete from material_rate_limits where reset_at < now() - interval '1 day'`
  return l.count <= maximo
}
