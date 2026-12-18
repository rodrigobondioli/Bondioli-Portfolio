/** O src ou as utm do endereço e o site que mandou, lidos no navegador. */
export function lerOrigem() {
  const p = new URLSearchParams(window.location.search)
  return {
    src: p.get("src") || "",
    utm_source: p.get("utm_source") || "",
    utm_medium: p.get("utm_medium") || "",
    utm_campaign: p.get("utm_campaign") || "",
    referrer: document.referrer || "",
  }
}
