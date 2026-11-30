/* /founders (30/11/2026): as opções do formulário, num lugar só, porque a
   página e a rota /api/founders têm que aceitar exatamente as mesmas.
   A fase decide a tag: as duas primeiras são "cedo", as duas últimas
   "qualificado". Página só em português (não entra no i18n.ts). */

export const FASES = [
  "Ainda é uma ideia",
  "No ar, mas sem clientes pagando",
  "No ar, com clientes pagando",
  "Já fatura todo mês e quero escalar",
] as const

export const TRAVAS = [
  "Pouca gente conhece o produto",
  "As pessoas chegam, mas não confiam",
  "Comparam com o concorrente e não escolhem o meu",
  "Começam o cadastro ou a compra e desistem",
  "Não sei onde trava",
] as const

export type Tag = "founders-qualificado" | "founders-cedo"

/** fases 3 e 4 (produto no ar com cliente pagando) = qualificado */
export const tagDa = (fase: string): Tag =>
  FASES.indexOf(fase as (typeof FASES)[number]) >= 2 ? "founders-qualificado" : "founders-cedo"
