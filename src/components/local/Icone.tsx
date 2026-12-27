/* Os ícones da /negocio-local: traço de 1.5 num quadro de 24. As partes com
   data-m se mexem no hover do cartão (negocio-local.module.css). */
const D = {
  relogio: <><circle cx="12" cy="12" r="9" /><path data-m="gira" d="M12 7v5l3 2" /></>,
  casas: <><path d="M3 20V10l5-4 5 4v10" /><path d="M13 20v-7l4-3 4 3v7M2 20h20" /><path data-m="pisca" d="M7 13h2v2H7zM16.5 15.5h1" /></>,
  // duas metades fora do lugar, que se encaixam no hover
  desencontro: <><path d="M4 11V4h13v7z" /><path data-m="encaixa" d="M7 13h13v7H7z" /></>,
  brilho: <><path data-m="gira" d="M11 4l1.7 5.3L18 11l-5.3 1.7L11 18l-1.7-5.3L4 11l5.3-1.7z" /><path data-m="pisca" d="M19 16v4M17 18h4" /></>,
  foto: <><path d="M4 4h16v16H4z" /><circle data-m="pulsa" cx="12" cy="12" r="3.5" /><path d="M16.5 7.5h.01" strokeWidth="2.2" /></>,
  grafico: <><path d="M4 4v16h16" /><path data-m="traca" pathLength={1} d="M7 9l4 4 3-2 5 5" /></>,
  clinica: <><path d="M4 20V8h16v12zM9 8V4h6v4" /><path data-m="pulsa" d="M12 11v6M9 14h6" /></>,
  balcao: <><path d="M3 11h18M5 11v9M19 11v9M8 20h8" /><path d="M9 7h6v4H9z" /><path data-m="sobe" d="M11 4.5v-1M13 4.5v-1" /></>,
  loja: <><path d="M5 11v9h14v-9M10 20v-5h4v5" /><path data-m="balanca" d="M4 5h16l1 5H3z" /></>,
}

export type NomeIcone = keyof typeof D

export default function Icone({ nome, tamanho = 24 }: { nome: NomeIcone; tamanho?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={tamanho} height={tamanho} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      {D[nome]}
    </svg>
  )
}

export function Certo() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path data-certo="" pathLength={1} d="M3 8.5l3.2 3.2L13 5" />
    </svg>
  )
}
