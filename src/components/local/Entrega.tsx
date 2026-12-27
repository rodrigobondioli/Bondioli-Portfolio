import { Foto, pos, Recado, Seta } from "./Colagem"
import c from "./Colagem.module.css"
import s from "./Entrega.module.css"

/**
 * A imagem de cada cartão de "O que você recebe": as mesmas peças das
 * colagens dos passos, num quadro de 520 × 455. No celular só aparece o
 * miolo (60 a 460, até uns 250 de altura): o que importa fica ali.
 * Negócio fictício, sem nota, avaliação nem número inventado. Decorativa.
 */
const Avatar = () => <img className={s.avatar} src="/images/exemplo-vasos.webp" alt="" loading="lazy" decoding="async" />

const CENAS = [
  <>
    <Foto nome="tigela" style={pos(0, 356, 236, 200, 230)} />
    <div className={`${c.peca} ${s.fala}`} style={pos(1, 156, 30, 304)}>Qual ateliê de cerâmica você indica aqui no bairro?</div>
    <div className={c.peca} style={pos(2, 60, 104, 318)}><b>ChatGPT</b>Os mais citados na sua região são o Concorrente A e o Concorrente B.</div>
    <Seta d="M8 2C8 24 20 34 40 38" ponta="M34 32l7 6.5-8.500 3" style={pos(3, 108, 208, 60)} />
    <div className={`${c.peca} ${s.escura}`} style={pos(4, 186, 218, 232)}><b>Seu diagnóstico</b>Quem aparece no seu lugar, e o que ajustar.</div>
  </>,
  <>
    <Foto nome="tigela" style={pos(0, 372, 250, 180, 220)} />
    <div className={`${c.peca} ${s.tela}`} style={pos(1, 60, 34, 330)}>
      <img src="/images/exemplo-vasos.webp" alt="" loading="lazy" decoding="async" />
      <div>
        <b>Ateliê da Esquina</b>Loja de cerâmica · no seu bairro
        <span className={s.botoes}><i>Rotas</i><i>Ligar</i><i>Conversar</i></span>
        <span className={s.linha}><b>Horário</b>Seg a sáb, 9h às 18h</span>
        <span className={s.linha}><b>Serviços</b>Peças, aulas e encomendas</span>
      </div>
    </div>
    <div className={`${c.peca} ${c.verde}`} style={pos(2, 300, 60, 160)}><b>Perfil completo</b>Tudo certo e atual.</div>
  </>,
  <>
    <div className={`${c.peca} ${s.perfil}`} style={pos(0, 60, 34, 330, 440)}>
      <span className={s.topo}><Avatar /><span><b>ateliedaesquina</b>Cerâmica feita à mão<br />Peças, aulas e encomendas</span></span>
      <span className={s.destaques}><i>Preços</i><i>Aulas</i></span>
      <span className={s.fotos}>{["tigela", "vasos", "tigela", "vasos", "tigela", "vasos"].map((f, n) => <img key={n} src={`/images/exemplo-${f}.webp`} alt="" loading="lazy" decoding="async" />)}</span>
    </div>
    <div className={`${c.peca} ${c.verde}`} style={pos(1, 306, 108, 172)}><b>Bio reescrita</b>O que faz, onde e como chamar.</div>
    <Foto nome="vasos" legenda="Post fixado" style={pos(2, 356, 268, 200, 200)} />
  </>,
  <>
    <Foto nome="tigela" style={pos(0, 368, 210, 190, 260)} />
    <div className={`${c.peca} ${s.celular}`} style={pos(1, 60, 34, 240, 460)}>
      <Avatar />
      <b>Ateliê da Esquina</b>Cerâmica feita à mão
      <i className={c.verde}>Chamar no WhatsApp</i><i>Como chegar</i><i>Serviços e preços</i><i>Avaliações do Google</i>
    </div>
    <Seta d="M8 2C8 24 20 34 40 38" ponta="M34 32l7 6.5-8.500 3" style={pos(2, 322, 56, 50)} />
    <Recado de="Cliente" style={pos(3, 288, 118, 194)}>Oi! Vi o link na bio. Tem vaga na aula?</Recado>
  </>,
  <>
    <div className={`${c.peca} ${s.tela} ${s.anuncio}`} style={pos(0, 60, 34, 290)}>
      <span className={s.topo}><Avatar /><span><b>ateliedaesquina</b>Patrocinado</span></span>
      <img src="/images/exemplo-tigela.webp" alt="" loading="lazy" decoding="async" />
      <div className={s.chamar}>Chamar no WhatsApp</div>
    </div>
    <div className={`${c.peca} ${c.verde}`} style={pos(1, 302, 62, 160)}><b>Só no seu bairro</b>E nos arredores.</div>
    <Seta d="M4 2C4 24 10 32 18 40" ponta="M11 37.5l8 3.5 0-9" style={pos(2, 392, 142, 50)} />
    <Recado de="Cliente" style={pos(3, 286, 196, 196)}>Oi! Vi o anúncio de vocês. Estão abertos?</Recado>
  </>,
]

export default function Entrega({ item }: { item: number }) {
  return <div className={`${c.colagem} ${s.quadro}`} aria-hidden="true">{CENAS[item]}</div>
}
