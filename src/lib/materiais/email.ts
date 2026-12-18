import "server-only"
import { SITE } from "@/i18n"
import { sql } from "./dados"

/**
 * E-mail e contato no Resend. O material só abre pelo link do e-mail, então
 * o cadastro espera o envio e olha o resultado. O plano grátis tem teto de
 * 100 e-mails por dia: falhar é um caso normal, não uma exceção.
 *
 *   RESEND_API_KEY            envio (a mesma do /contact)
 *   RESEND_CONTACTS_KEY       contatos (a mesma do /founders)
 *   RESEND_MATERIAIS_SEGMENT  id do segmento "Materiais YouTube"
 *   MATERIAIS_FROM            remetente
 */

const API = process.env.MATERIAIS_RESEND_URL || "https://api.resend.com"
const RESPOSTA = "hello@rodrigobondioli.com"

async function resend(caminho: string, metodo: string, chave: string, corpo?: unknown) {
  const r = await fetch(`${API}${caminho}`, {
    method: metodo,
    headers: { Authorization: `Bearer ${chave}`, "Content-Type": "application/json" },
    body: corpo ? JSON.stringify(corpo) : undefined,
    signal: AbortSignal.timeout(8000),
    cache: "no-store",
  })
  return { ok: r.ok, status: r.status, texto: r.ok ? "" : (await r.text()).slice(0, 300) }
}

const escapar = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!)

/** "recusado": o endereço não presta. "fora": o problema é nosso (limite do
 *  plano, chave, Resend fora do ar), não da pessoa. */
type Envio = "ok" | "recusado" | "fora"

/** `fim` são as linhas embaixo do botão. A última é a assinatura: as quebras
 *  dela (\n) viram linha nova. */
async function enviar(para: string, assunto: string, frases: string[], botao: string, caminho: string, fim = ["Rodrigo Bondioli"]): Promise<Envio> {
  const chave = process.env.RESEND_API_KEY
  if (!chave) {
    console.error("materiais: falta RESEND_API_KEY, e-mail não enviado")
    return "fora"
  }
  const link = SITE + caminho
  const html = `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;font-size:16px;line-height:1.5;color:#101010;max-width:560px">
${frases.map((f) => `<p style="margin:0 0 16px">${escapar(f)}</p>`).join("\n")}
<p style="margin:24px 0"><a href="${escapar(link)}" style="display:inline-block;background:#101010;color:#f1f1f1;text-decoration:none;padding:14px 24px;border-radius:999px">${escapar(botao)}</a></p>
${fim.map((f, i) => `<p style="margin:0 0 ${i < fim.length - 1 ? 16 : 0}px">${escapar(f).replace(/\n/g, "<br>")}</p>`).join("\n")}
</div>`
  try {
    const r = await resend("/emails", "POST", chave, {
      from: process.env.MATERIAIS_FROM || "Rodrigo Bondioli <hello@send.rodrigobondioli.com>",
      to: [para],
      reply_to: RESPOSTA,
      subject: assunto,
      html,
      text: [...frases, `${botao}: ${link}`, ...fim].join("\n\n"),
    })
    if (r.ok) return "ok"
    console.error("materiais: e-mail recusado", r.status, r.texto)
    // 422 também é remetente errado, que é problema nosso: só conta contra a
    // pessoa quando o Resend reclama do destinatário
    return r.status === 422 && /`to`|recipient/i.test(r.texto) ? "recusado" : "fora"
  } catch (e) {
    console.error("materiais: falha de rede no e-mail", e)
    return "fora"
  }
}

const primeiroNome = (nome: string) => nome.split(/\s+/)[0]

export const enviarMaterial = (p: { nome: string; email: string; titulo: string; caminho: string }) =>
  enviar(
    p.email,
    `Teu material tá aqui: ${p.titulo}`,
    [
      `Fala, ${primeiroNome(p.nome)}!`,
      `Valeu por chegar até aqui. O material do vídeo "${p.titulo}" tá liberado, é só clicar no botão aí embaixo.`,
    ],
    "Abrir o material",
    p.caminho,
    ["Se ficar com alguma dúvida, responde esse e-mail que eu leio.", "Abraço,\nRodrigo Bondioli"]
  )

export const enviarLinkMagico = (p: { nome: string; email: string; caminho: string }) =>
  enviar(
    p.email,
    "Teu acesso aos materiais",
    [`Fala, ${primeiroNome(p.nome)}!`, "Clica no botão aí embaixo que tu entra direto em todos os materiais."],
    "Abrir os materiais",
    p.caminho,
    ["Abraço,\nRodrigo Bondioli"]
  )

async function porNoSegmento(l: { id: number; name: string; email: string }) {
  const chave = process.env.RESEND_CONTACTS_KEY
  const segmento = process.env.RESEND_MATERIAIS_SEGMENT
  if (!chave || !segmento) {
    console.error("materiais: falta RESEND_CONTACTS_KEY ou RESEND_MATERIAIS_SEGMENT")
    return false
  }
  const contato = `/contacts/${encodeURIComponent(l.email)}`
  let r = await resend("/contacts", "POST", chave, {
    email: l.email,
    first_name: primeiroNome(l.name),
    unsubscribed: false,
    segments: [{ id: segmento }],
  })
  // já era contato (founders, por exemplo): o aceite é novo, então volta a
  // receber, e entra também neste segmento
  if (r.status === 409 || /already|exist/i.test(r.texto)) {
    r = await resend(contato, "PATCH", chave, { unsubscribed: false })
    if (r.ok) r = await resend(`${contato}/segments/${segmento}`, "POST", chave)
  }
  if (!r.ok) {
    console.error("materiais: contato não entrou no segmento", r.status, r.texto)
    return false
  }
  await sql`update material_leads set resend_synced_at = now() where id = ${l.id}`
  return true
}

/** Põe a pessoa no segmento e aproveita pra tentar até 5 que ficaram pra
 *  trás (limite do plano, Resend fora do ar): a fila se resolve sozinha. */
export async function sincronizarContatos(leadId: number) {
  try {
    const fila = await sql`
      select id, name, email from material_leads where resend_synced_at is null
      order by (id = ${leadId}) desc, created_at limit 6`
    // um por vez; se o primeiro falhou, os outros falhariam igual
    for (const l of fila) if (!(await porNoSegmento(l as { id: number; name: string; email: string }))) break
  } catch (e) {
    console.error("materiais: falha ao sincronizar contatos", e)
  }
}
