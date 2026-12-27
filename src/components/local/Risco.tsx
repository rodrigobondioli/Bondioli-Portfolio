/* Os ícones de "O que você recebe": um traço só cada um (24 × 24, linha de
   1.5), pra poder se desenhar na entrada. O data-risco é o gancho do CSS. */
const D = {
  conversa: "M4 5h16v11H11l-5 4v-4H4z",
  lupa: "M11 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM20 20l-4.7-4.7",
  ajuste: "M4 8h10M18 8h2M4 16h2M10 16h10M16 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM8 14a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
  perfil: "M4 5h16v14H4zM9 9a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM6.5 16.500c.5-1.6 4.5-1.6 5 0M14.5 10H17M14.5 14H17",
  estrela: "M12 4l2.4 5 5.6.7-4.1 3.8 1.1 5.500L12 16.3 7 19l1.1-5.500L4 9.7 9.6 9z",
  qr: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2.500v2.500H14zM17.5 17.500H20V20h-2.500z",
  lapis: "M4 20l1-4.500L16 4.500l3.5 3.500L8.5 19zM13.5 7l3.5 3.5",
  grade: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  elo: "M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.7-5.700L12 7M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.7 5.700L12 17",
  local: "M12 21c-4-5-6-7.5-6-11a6 6 0 0 1 12 0c0 3.5-2 6-6 11zM12 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
  preco: "M4 4h8l8 8-8 8-8-8zM8 7.500a.5.5 0 1 0 0 1 .5.5 0 0 0 0-1z",
  catalogo: "M5 4h14v16H5zM9 8h6M9 12h6M9 16h3",
  lista: "M9 6h11M9 12h11M9 18h11M4 6h1M4 12h1M4 18h1",
  alvo: "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  megafone: "M4 10v4h3l9 4V6L7 10zM19 9.500v5M8 14.500V19h2.500v-3.5",
  horario: "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4.500l3 1.5",
  alfinete: "M12 21v-6M7 15h10l-2-4V5h1.500V3.500h-9V5H9v6z",
  imagem: "M4 5h16v14H4zM4 16l5-5 4 4 2.5-2.500L20 17M15.5 8a1 1 0 1 0 0 2 1 1 0 0 0 0-2z",
  ia: "M12 4l1.8 5.200L19 11l-5.2 1.800L12 18l-1.8-5.200L5 11l5.2-1.800zM19 17v4M17 19h4",
}

export type NomeRisco = keyof typeof D

export default function Risco({ nome }: { nome: NomeRisco }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path data-risco="" pathLength={1} d={D[nome]} />
    </svg>
  )
}
