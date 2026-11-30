// Cria no Resend os campos que a /api/founders grava em cada contato.
// Roda uma vez: RESEND_CONTACTS_KEY=re_... npm run resend:founders
// Rodar de novo não estraga nada: o que já existe só avisa.
// Opcional, com --segmento: cria também o segmento "Founders" (separado
// dos alunos do curso) e imprime o id pra pôr em RESEND_FOUNDERS_SEGMENT.

const chave = process.env.RESEND_CONTACTS_KEY
if (!chave) {
  console.error("Falta RESEND_CONTACTS_KEY. Ex.: RESEND_CONTACTS_KEY=re_... npm run resend:founders")
  process.exit(1)
}

const API = "https://api.resend.com"
const cabecalho = { Authorization: `Bearer ${chave}`, "Content-Type": "application/json" }

const PROPRIEDADES = [
  ["tag", "founders-qualificado ou founders-cedo"],
  ["fase", "a fase do produto"],
  ["trava", "onde o founder sente que trava (opcional)"],
  ["origem", "youtube, instagram, outro ou direto"],
  ["origem_detalhe", "o ?origem=, utm_* e o site de onde a pessoa veio"],
  ["consentimento_em", "data e hora do aceite (ISO)"],
]

for (const [key, oque] of PROPRIEDADES) {
  const r = await fetch(`${API}/contact-properties`, {
    method: "POST",
    headers: cabecalho,
    body: JSON.stringify({ key, type: "string" }),
  })
  const t = await r.text()
  console.log(r.ok ? `ok        ${key}: ${oque}` : `${r.status}       ${key}: ${t}`)
}

if (process.argv.includes("--segmento")) {
  const r = await fetch(`${API}/segments`, {
    method: "POST",
    headers: cabecalho,
    body: JSON.stringify({ name: "Founders" }),
  })
  const t = await r.text()
  console.log(r.ok ? `ok        segmento Founders: ${t}` : `${r.status}       segmento: ${t}`)
}
