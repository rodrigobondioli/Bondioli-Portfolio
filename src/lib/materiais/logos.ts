/** Os logos de campanhas e ferramentas. No banco: "logos/…" quando o CRM
 *  mandou pro R2, ou o endereço de uma imagem. */

export const TIPOS_LOGO: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  avif: "image/avif",
  gif: "image/gif",
  svg: "image/svg+xml",
}

/* O bucket é o mesmo dos arquivos pagos com cadastro: só passa o que tem a
   cara exata de um logo. */
const CHAVE = /^logos\/[0-9a-f-]{36}\.(png|jpe?g|webp|avif|gif|svg)$/
export const chaveDeLogo = (v: string) => CHAVE.test(v)

export const srcDoLogo = (logo: string) =>
  chaveDeLogo(logo) ? `/api/materiais/logo/${logo.slice("logos/".length)}` : logo
