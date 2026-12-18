import { after, NextResponse } from "next/server"
import { isSupportedCountry, parsePhoneNumberFromString } from "libphonenumber-js/min"
import { caminhoDeAcesso, dentroDoLimite, gravarCookie, ipDe } from "@/lib/materiais/acesso"
import { acharMaterial, lerOrigem, ligado, registrarAcesso, sql } from "@/lib/materiais/dados"
import { enviarMaterial, sincronizarContatos } from "@/lib/materiais/email"

/**
 * O cadastro dos materiais. Grava o lead e manda o link: o material só abre
 * por ele, o que confirma o e-mail. Só quando o envio falha por culpa nossa
 * (limite do plano, Resend fora do ar) o material abre na hora, pra ninguém
 * ficar de mão vazia.
 */

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const texto = (v: unknown, max: number) => (typeof v === "string" ? v.trim().replace(/\s+/g, " ").slice(0, max) : "")
const emailValido = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
const erro = (tipo: string, status: number, campos?: string[]) =>
  NextResponse.json({ erro: tipo, campos }, { status })

export async function POST(req: Request) {
  if (!ligado) return erro("config", 503)
  const corpo = (await req.json().catch(() => null)) as Record<string, unknown> | null
  if (!corpo || typeof corpo !== "object") return erro("json", 400)

  /* Armadilha pra robô: responde ok de propósito, sem gravar nada. */
  if (texto(corpo.website, 200)) return NextResponse.json({ ok: true })

  const nome = texto(corpo.nome, 120)
  const email = texto(corpo.email, 200).toLowerCase()
  const pais = texto(corpo.pais, 2)
  const telefone = parsePhoneNumberFromString(texto(corpo.telefone, 40), isSupportedCountry(pais) ? pais : "BR")

  const campos: string[] = []
  if (nome.length < 2) campos.push("nome")
  if (!emailValido(email)) campos.push("email")
  if (!telefone?.isValid()) campos.push("telefone")
  if (corpo.consentimento !== true) campos.push("consentimento")
  if (campos.length) return erro("validacao", 400, campos)

  try {
    /* Folgado de propósito: no 4G muita gente divide o mesmo IP. */
    if (!(await dentroDoLimite("cadastro", ipDe(req), 20, 10))) return erro("limite", 429)
    const material = await acharMaterial(texto(corpo.slug, 100))
    if (!material) return erro("material", 404)
    // 5 por hora por e-mail: ninguém enche a caixa de outra pessoa
    if (!(await dentroDoLimite("material", email, 5, 60))) return erro("limite", 429)

    /* E-mail que já existe atualiza nome e telefone. A origem (o primeiro
       material) fica a da primeira vez. */
    const [lead] = await sql`
      insert into material_leads (name, email, phone_e164, consent_at, first_material_id)
      values (${nome}, ${email}, ${telefone!.number}, now(), ${material.id})
      on conflict (email) do update set
        name = excluded.name, phone_e164 = excluded.phone_e164,
        consent_at = excluded.consent_at, updated_at = now()
      returning id`
    const leadId = lead.id as number
    await registrarAcesso(leadId, material.id, lerOrigem(corpo, material.slug))

    const envio = await enviarMaterial({
      nome, email, titulo: material.titulo, caminho: caminhoDeAcesso(leadId, material.slug, "material"),
    })
    if (envio === "recusado") return erro("validacao", 400, ["email"])
    after(() => sincronizarContatos(leadId))
    if (envio === "ok") return NextResponse.json({ ok: true })
    await gravarCookie(leadId)
    return NextResponse.json({ ok: true, aberto: true })
  } catch (e) {
    console.error("materiais: cadastro falhou", e)
    return erro("servidor", 500)
  }
}
