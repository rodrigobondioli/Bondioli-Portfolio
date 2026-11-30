import { NextResponse } from "next/server"
import { FASES, TRAVAS, tagDa } from "@/content/founders"

/**
 * Aplicação de founders (/founders, 30/11/2026). Vira um
 * CONTATO no Resend, com a integração que nasceu no Clube do Bond (o clube
 * congelou e a página veio pra cá). A /api/contact continua como estava.
 * E manda um aviso por e-mail pro CONTACT_TO a cada aplicação (ver avisar).
 *
 * O contato leva as propriedades:
 *   tag              founders-qualificado (fases 3 e 4) ou founders-cedo (1 e 2)
 *   fase             a fase escolhida
 *   trava            onde trava, se marcou (mais de uma vira "a; b")
 *   origem           youtube, instagram, outro ou direto
 *   origem_detalhe   ?origem=, utm_* e o site de onde veio
 *   consentimento_em data e hora do aceite (ISO)
 *
 * Separado dos alunos do curso: se existir RESEND_FOUNDERS_SEGMENT (ou um
 * por tag), o contato entra só nesse segmento. A tag fica no contato de
 * qualquer jeito.
 *
 * Variáveis (ver .env.example):
 *   RESEND_CONTACTS_KEY  chave com acesso a CONTATOS. A RESEND_API_KEY do
 *                        site é a "Portfolio Form", só de envio: não serve.
 *
 * As propriedades precisam existir no Resend antes (`npm run
 * resend:founders` cria). Se faltarem, o contato entra só com o e-mail:
 * perder o cadastro por causa de um campo extra seria o pior resultado.
 */

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const API = process.env.RESEND_API_URL || "https://api.resend.com"

const texto = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : ""

const emailValido = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)

const FASES_OK = new Set<string>(FASES)
const TRAVAS_OK = new Set<string>(TRAVAS)

/* youtube, instagram, outro ou direto. Ordem: ?origem= do link
   divulgado (a bio), depois utm_source, depois o site que mandou. */
function rotular(...pistas: string[]) {
  for (const p of pistas) {
    const v = p.toLowerCase()
    if (!v) continue
    if (/youtube|youtu\.be|\byt\b/.test(v)) return "youtube"
    if (/instagram|\big\b/.test(v)) return "instagram"
    return "outro"
  }
  return "direto"
}

function hostDe(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "")
  } catch {
    return ""
  }
}

async function resend(caminho: string, metodo: string, chave: string, corpo: unknown) {
  const r = await fetch(`${API}${caminho}`, {
    method: metodo,
    headers: { Authorization: `Bearer ${chave}`, "Content-Type": "application/json" },
    body: JSON.stringify(corpo),
    signal: AbortSignal.timeout(8000),
  })
  return { ok: r.ok, status: r.status, texto: r.ok ? "" : await r.text() }
}

export async function POST(req: Request) {
  let corpo: Record<string, unknown>
  try {
    corpo = (await req.json()) as Record<string, unknown>
  } catch {
    return NextResponse.json({ erro: "json" }, { status: 400 })
  }

  /* Armadilha pra robô: responde 200 de propósito. */
  if (texto(corpo.website, 200)) return NextResponse.json({ ok: true })

  const email = texto(corpo.email, 200).toLowerCase()
  if (!emailValido(email)) {
    return NextResponse.json({ erro: "validacao", campos: ["email"] }, { status: 400 })
  }
  const fase = texto(corpo.fase, 80)
  if (!FASES_OK.has(fase)) {
    return NextResponse.json({ erro: "validacao", campos: ["fase"] }, { status: 400 })
  }
  /* Sem aceite, não entra: é o que dá base legal (LGPD) pros e-mails. */
  if (corpo.consentimento !== true) {
    return NextResponse.json({ erro: "validacao", campos: ["consentimento"] }, { status: 400 })
  }
  const tag = tagDa(fase)

  const chave = process.env.RESEND_CONTACTS_KEY
  if (!chave) {
    console.error("founders: falta RESEND_CONTACTS_KEY no ambiente")
    return NextResponse.json({ erro: "config" }, { status: 500 })
  }

  /* A propriedade do Resend é texto: as travas viram uma linha só. */
  const trava = (Array.isArray(corpo.travas) ? corpo.travas : [])
    .map((d) => texto(d, 80))
    .filter((d, i, todas) => TRAVAS_OK.has(d) && todas.indexOf(d) === i)
    .join("; ")

  const origemLink = texto(corpo.origem, 60)
  const utmSource = texto(corpo.utm_source, 60)
  const referrer = hostDe(texto(corpo.referrer, 500))
  const detalhe = [
    origemLink && `origem=${origemLink}`,
    utmSource && `utm_source=${utmSource}`,
    texto(corpo.utm_medium, 60) && `utm_medium=${texto(corpo.utm_medium, 60)}`,
    texto(corpo.utm_campaign, 80) && `utm_campaign=${texto(corpo.utm_campaign, 80)}`,
    referrer && `ref=${referrer}`,
  ]
    .filter(Boolean)
    .join(" ")

  const properties: Record<string, string> = {
    tag,
    fase,
    origem: rotular(origemLink, utmSource, referrer),
    consentimento_em: new Date().toISOString(),
  }
  if (detalhe) properties.origem_detalhe = detalhe.slice(0, 500)
  if (trava) properties.trava = trava

  const segmento =
    (tag === "founders-qualificado"
      ? process.env.RESEND_FOUNDERS_SEGMENT_QUALIFICADO
      : process.env.RESEND_FOUNDERS_SEGMENT_CEDO) || process.env.RESEND_FOUNDERS_SEGMENT
  const base = {
    email,
    unsubscribed: false,
    ...(segmento ? { segments: [{ id: segmento }] } : {}),
  }

  /* 1. grava o contato; 2. avisa o Rodrigo por e-mail. Se só um dos dois
     der certo, a aplicação não se perdeu e a resposta é ok. */
  const salvo = await salvarContato(chave, email, base, properties, { tag, fase, trava })
  const avisado = await avisar(chave, { email, tag, fase, trava, origem: properties.origem, detalhe })
  if (salvo || avisado) return NextResponse.json({ ok: true, tag })
  return NextResponse.json({ erro: "envio" }, { status: 502 })
}

async function salvarContato(
  chave: string,
  email: string,
  base: Record<string, unknown>,
  properties: Record<string, string>,
  { tag, fase, trava }: { tag: string; fase: string; trava: string }
) {
  try {
    const r = await resend("/contacts", "POST", chave, { ...base, properties })
    if (r.ok) return true

    /* Já existe (aplicou de novo, ou já era contato por outro caminho):
       atualiza tag, fase e trava; origem e aceite ficam os da primeira vez. */
    if (r.status === 409 || /already|exist/i.test(r.texto)) {
      const u = await resend(`/contacts/${encodeURIComponent(email)}`, "PATCH", chave, {
        unsubscribed: false,
        properties: { tag, fase, ...(trava ? { trava } : {}) },
      })
      if (!u.ok) console.error("founders: contato já existia e não atualizou", u.status, u.texto)
      return true
    }

    /* Provável propriedade que não existe no Resend (faltou o setup):
       guarda só o e-mail, e a tag se perde. Por isso o setup vem antes. */
    console.error("founders: resend recusou com propriedades", r.status, r.texto)
    const s = await resend("/contacts", "POST", chave, base)
    if (s.ok) return true
    console.error("founders: resend recusou", s.status, s.texto)
    return false
  } catch (e) {
    console.error("founders: falha de rede ao gravar o contato", e)
    return false
  }
}

const escapar = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!)

/* O aviso pro Rodrigo (30/11, pedido dele: "no mínimo receber esse
   e-mail"). Vai pro CONTACT_TO (o mesmo do formulário de contato), sai do
   CONTACT_FROM (send.rodrigobondioli.com, verificado) com a chave de
   contatos, que também envia. Responder no e-mail já vai pra pessoa. */
async function avisar(
  chave: string,
  a: { email: string; tag: string; fase: string; trava: string; origem: string; detalhe: string }
) {
  const para = process.env.CONTACT_TO
  if (!para) {
    console.error("founders: falta CONTACT_TO, aviso não enviado")
    return false
  }
  const grupo = a.tag === "founders-qualificado" ? "qualificado" : "cedo"
  const linhas: [string, string][] = [
    ["E-mail", a.email],
    ["Fase", a.fase],
    ["Onde trava", a.trava ? a.trava.replace(/; /g, ", ") : "não respondeu"],
    ["Origem", a.detalhe ? `${a.origem} (${a.detalhe})` : a.origem],
    ["Grupo", grupo],
  ]
  const html = `
<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;font-size:15px;line-height:1.55;color:#111;max-width:640px">
  <p style="margin:0 0 20px;font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:#8a8a8a">Nova aplicação de founder (${grupo})</p>
  <table cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%">
    ${linhas
      .map(
        ([k, v]) =>
          `<tr><td style="padding:8px 16px 8px 0;vertical-align:top;white-space:nowrap;color:#8a8a8a;border-bottom:1px solid #ececec">${k}</td><td style="padding:8px 0;vertical-align:top;border-bottom:1px solid #ececec">${escapar(v)}</td></tr>`
      )
      .join("\n    ")}
  </table>
  <p style="margin:28px 0 0"><a href="mailto:${escapar(a.email)}" style="color:#101010">Responder</a></p>
</div>`.trim()
  const texto = [`NOVA APLICAÇÃO DE FOUNDER (${grupo})`, "", ...linhas.map(([k, v]) => `${k}: ${v}`)].join("\n")

  try {
    const r = await resend("/emails", "POST", chave, {
      from: process.env.CONTACT_FROM || "Site <site@send.rodrigobondioli.com>",
      to: [para],
      subject: `Founder ${grupo}: ${a.email}`,
      html,
      text: texto,
      reply_to: a.email,
    })
    if (!r.ok) console.error("founders: aviso por e-mail recusado", r.status, r.texto)
    return r.ok
  } catch (e) {
    console.error("founders: falha de rede ao mandar o aviso", e)
    return false
  }
}
