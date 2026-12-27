/* As três ilustrações de "Para quem é": traço de 2 num quadro de 160 × 112.
   Todo traço (data-traco) se desenha na entrada; as partes com data-d se
   mexem no hover do cartão (negocio-local.module.css). */
const T = (p: React.SVGProps<SVGPathElement>) => <path data-traco="" pathLength={1} {...p} />

const D = {
  // agenda com um dia marcado e o relógio na frente
  agenda: <>
    <T d="M104 100H28a6 6 0 0 1-6-6V26a6 6 0 0 1 6-6h88a6 6 0 0 1 6 6v28" />
    <T d="M22 40h100M46 12v16M98 12v16" />
    <T d="M40 56h10M64 56h10M88 56h10M40 78h10" />
    <T data-d="certo" d="M62 78l5 5 10-11" />
    <circle data-traco="" pathLength={1} cx="122" cy="82" r="22" />
    <g data-d="ponteiro"><T d="M122 70v12l8 5" /></g>
  </>,
  // loja com toldo; a porta abre
  porta: <>
    <T d="M10 102h140" />
    <T d="M28 52v50M132 52v50" />
    <g data-d="toldo"><T d="M36 12h88l14 28H22z" /><T d="M22 40a11.6 11.6 0 0 0 23.2 0 11.6 11.6 0 0 0 23.2 0 11.6 11.6 0 0 0 23.2 0 11.6 11.6 0 0 0 23.2 0 11.6 11.6 0 0 0 23.2 0" /></g>
    <T d="M42 102V66h28v36" />
    <g data-d="porta"><T d="M42 66h28v36H42zM63 84v3" /></g>
    <T d="M84 66h34v22H84z" />
  </>,
  // o carro do serviço e o endereço do cliente
  rota: <>
    <T d="M8 102h144" />
    <g data-d="carro">
      <T d="M26 92h-8V48h60v44H48M78 58h18l14 17v17h-6M82 92h-4" />
      <T d="M86 66h8l7 9H86z" />
      <circle data-traco="" pathLength={1} cx="37" cy="93" r="9" />
      <circle data-traco="" pathLength={1} cx="93" cy="93" r="9" />
    </g>
    <g data-d="pino"><T d="M132 58s-15-13-15-26a15 15 0 0 1 30 0c0 13-15 26-15 26z" /><circle data-traco="" pathLength={1} cx="132" cy="32" r="5" /></g>
  </>,
}

export type NomeDesenho = keyof typeof D

export default function Desenho({ nome }: { nome: NomeDesenho }) {
  return (
    <svg viewBox="0 0 160 112" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      {D[nome]}
    </svg>
  )
}
