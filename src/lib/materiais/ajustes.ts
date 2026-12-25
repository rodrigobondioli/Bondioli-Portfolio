/** O que é de um material só (25/12/2026), pelo endereço dele.
 *  `antigas`: âncoras que já circularam → a seção onde aquilo está hoje.
 *  `fechamento`: a última seção termina com o convite pro grupo. */
type Ajuste = { antigas?: Record<string, string>; fechamento?: boolean }

export const AJUSTES: Record<string, Ajuste | undefined> = {
  "muse-video-2": {
    antigas: {
      "o-pacote-de-skills": "as-7-skills",
      "baixe-as-7-skills-zip": "as-7-skills",
      "passo-1-se-voce-usa-o-claude-code-e-ainda-nao-conectou": "passo-1-se-voce-usa-o-claude-code",
    },
    fechamento: true,
  },
}
