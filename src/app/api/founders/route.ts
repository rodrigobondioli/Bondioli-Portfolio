import { NextResponse } from "next/server"
import { FASES, TRAVAS, tagDa } from "@/content/founders"

/**
 * Aplicação de founders (/founders, 30/11/2026). Não manda e-mail: vira um
 * CONTATO no Resend, com a integração que nasceu no Clube do Bond (o clube
 * congelou e a página veio pra cá). A /api/contact continua como estava.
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

  try {
    const r = await resend("/contacts", "POST", chave, { ...base, properties })
    if (r.ok) return NextResponse.json({ ok: true, tag })

    /* Já existe (aplicou de novo, ou já era contato por outro caminho):
       atualiza tag, fase e trava; origem e aceite ficam os da primeira vez. */
    if (r.status === 409 || /already|exist/i.test(r.texto)) {
      const u = await resend(`/contacts/${encodeURIComponent(email)}`, "PATCH", chave, {
        unsubscribed: false,
        properties: { tag, fase, ...(trava ? { trava } : {}) },
      })
      if (!u.ok) console.error("founders: contato já existia e não atualizou", u.status, u.texto)
      return NextResponse.json({ ok: true, tag })
    }

    /* Provável propriedade que não existe no Resend (faltou o setup):
       guarda só o e-mail, e a tag se perde. Por isso o setup vem antes. */
    console.error("founders: resend recusou com propriedades", r.status, r.texto)
    const s = await resend("/contacts", "POST", chave, base)
    if (s.ok) return NextResponse.json({ ok: true, tag })

    console.error("founders: resend recusou", s.status, s.texto)
    return NextResponse.json({ erro: "envio" }, { status: 502 })
  } catch (e) {
    console.error("founders: falha de rede ao chamar a resend", e)
    return NextResponse.json({ erro: "envio" }, { status: 502 })
  }
}
