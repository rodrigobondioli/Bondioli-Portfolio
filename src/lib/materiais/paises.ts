import "server-only"
import { getCountries, getCountryCallingCode } from "libphonenumber-js/min"

/** A lista do seletor de país, montada no servidor pra biblioteca de
 *  telefones não ir pro navegador. Brasil primeiro, o resto em ordem. */
const nomes = new Intl.DisplayNames("pt-BR", { type: "region" })
const todos = getCountries()
  .map((sigla) => ({ sigla: sigla as string, nome: nomes.of(sigla) ?? sigla, ddi: `+${getCountryCallingCode(sigla)}` }))
  .sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"))

export type Pais = (typeof todos)[number]
export const PAISES: Pais[] = [...todos.filter((p) => p.sigla === "BR"), ...todos.filter((p) => p.sigla !== "BR")]
