/** Minutagem do vídeo: "14:36" → 876 segundos. */
export const segundos = (t: string) => t.split(":").reduce((s, n) => s * 60 + Number(n), 0)

export const linkDoMinuto = (video: string, s: number) => `https://www.youtube.com/watch?v=${video}&t=${s}s`

/** O ponto do vídeo, se o link for do próprio vídeo do material. */
export function minutoDoLink(href: string | undefined, video: string) {
  try {
    const u = new URL(href ?? "")
    const id = u.hostname === "youtu.be" ? u.pathname.slice(1) : /(^|\.)youtube\.com$/.test(u.hostname) ? u.searchParams.get("v") : null
    const t = u.searchParams.get("t")
    return id === video && t && /^\d+s?$/.test(t) ? parseInt(t, 10) : null
  } catch {
    return null
  }
}
