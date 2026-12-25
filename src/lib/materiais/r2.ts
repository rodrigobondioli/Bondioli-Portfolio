import "server-only"
import { AwsClient } from "aws4fetch"

function cliente() {
  const { R2_ENDPOINT, R2_BUCKET, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY } = process.env
  if (!R2_ENDPOINT || !R2_BUCKET || !R2_ACCESS_KEY_ID || !R2_SECRET_ACCESS_KEY) return null
  return {
    aws: new AwsClient({
      accessKeyId: R2_ACCESS_KEY_ID,
      secretAccessKey: R2_SECRET_ACCESS_KEY,
      service: "s3",
      region: "auto",
    }),
    endereco: (chave: string) =>
      new URL(`${R2_ENDPOINT.replace(/\/$/, "")}/${R2_BUCKET}/${chave.split("/").map(encodeURIComponent).join("/")}`),
  }
}

/** O arquivo em si. Quem chama confere a chave: o bucket é privado. */
export async function lerDoR2(chave: string) {
  const r2 = cliente()
  if (!r2) return null
  const r = await r2.aws.fetch(r2.endereco(chave), { cache: "no-store", signal: AbortSignal.timeout(10_000) })
  return r.ok ? r : null
}

/** Link assinado de 60 segundos pro arquivo, no bucket privado do R2. A
 *  chave do site é só de leitura. */
export async function linkDoArquivo(chave: string, nome: string) {
  const r2 = cliente()
  if (!r2) return null
  const url = r2.endereco(chave)
  url.searchParams.set("X-Amz-Expires", "60")
  // baixa com o nome de verdade, e nunca abre dentro do navegador
  url.searchParams.set("response-content-disposition", anexo(nome))
  return (await r2.aws.sign(url, { aws: { signQuery: true } })).url
}

export const anexo = (nome: string) =>
  `attachment; filename="${nome.normalize("NFD").replace(/[^\x20-\x7e]/g, "").replace(/["\\]/g, "")}"; filename*=UTF-8''${encodeURIComponent(nome).replace(/['()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`)}`
