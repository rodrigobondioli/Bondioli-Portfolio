import { pos, Recado } from "./Colagem"
import c from "./Colagem.module.css"
import s from "./Entrega.module.css"

/**
 * A imagem de cada cartão de "O que você recebe": as mesmas peças das
 * colagens dos passos, num quadro de 520 × 455. No celular só aparece o
 * miolo (42 a 482, até uns 325 de altura): o que importa fica ali.
 * A base já está pronta quando o cartão chega; quando ele trava, uma ação
 * curta conta a entrega, uma vez (--d é o atraso de cada peça, em ms).
 * Negócio fictício, sem nota, avaliação nem número inventado. Decorativa.
 */
const em = (d: number, x: number, y: number, w: number, h?: number) => ({ ...pos(0, x, y, w, h), "--d": `${d}ms` }) as React.CSSProperties
const atraso = (d: number) => ({ "--d": `${d}ms` }) as React.CSSProperties
const base = `${c.peca} ${s.base}`

/** Texto letra a letra, sem mexer no layout: cada letra só aparece (ou some). */
function Letras({ children, desde = 0, passo = 20, some }: { children: string; desde?: number; passo?: number; some?: boolean }) {
  let n = 0
  return children.split(" ").map((p, k) => (
    <span key={k}>{k ? " " : ""}<span className={s.palavra}>{[...p].map((l, j) => <span key={j} className={some ? s.some : s.letra} style={atraso(desde + n++ * passo)}>{l}</span>)}</span></span>
  ))
}

const Avatar = () => <img className={s.avatar} src="/images/exemplo-vasos.webp" alt="" loading="lazy" decoding="async" />
const Post = ({ foto, fixo }: { foto: string; fixo?: boolean }) => <span><img src={`/images/exemplo-${foto}.webp`} alt="" loading="lazy" decoding="async" />{fixo ? <i>Fixado</i> : null}</span>

const CENAS = [
  <div key="ia" className={`${c.colagem} ${s.quadro}`}>
    <div className={`${base} ${s.conversaIa}`} style={em(0, 60, 34, 350)}>
      <b>ChatGPT</b>
      <span className={s.fala}><Letras desde={150} passo={14}>Qual ateliê de cerâmica você indica no bairro?</Letras></span>
      <span className={s.entra} style={atraso(950)}>Os mais citados são:</span>
      <span className={`${s.linha} ${s.entra}`} style={atraso(1100)}><b>1</b>Concorrente A</span>
      <span className={`${s.linha} ${s.entra}`} style={atraso(1220)}><b>2</b>Concorrente B</span>
      <span className={s.campo}>Pergunte alguma coisa</span>
    </div>
    <div className={`${c.peca} ${c.verde}`} style={em(1650, 282, 60, 190)}>
      <b>Seu diagnóstico</b>
      {[["ChatGPT", "Não aparece"], ["Gemini", "Não aparece"], ["Google", "Dados errados"]].map(([a, b], n) => <span key={a} className={`${s.par} ${s.entra}`} style={atraso(1800 + n * 110)}><span>{a}</span>{b}</span>)}
    </div>
  </div>,
  <div key="google" className={`${c.colagem} ${s.quadro}`}>
    <div className={`${base} ${s.tela}`} style={em(0, 60, 34, 350)}>
      <img src="/images/exemplo-vasos.webp" alt="" loading="lazy" decoding="async" />
      <div>
        <b>Ateliê da Esquina</b>Loja de cerâmica · no seu bairro
        <span className={s.botoes}><i>Rotas</i><i>Ligar</i><i>Conversar</i></span>
        <span className={s.linha}><b>Horário</b><span className={s.entra} style={atraso(250)}>Seg a sáb, 9h às 18h</span></span>
        <span className={s.linha}><b>Serviços</b><span className={s.entra} style={atraso(650)}>Peças, aulas e encomendas</span></span>
      </div>
    </div>
    <div className={`${c.peca} ${c.verde}`} style={em(1150, 312, 60, 160)}><b>Perfil completo</b>Tudo certo e atual.</div>
  </div>,
  <div key="instagram" className={`${c.colagem} ${s.quadro}`}>
    <div className={`${base} ${s.perfil}`} style={em(0, 60, 34, 350)}>
      <span className={s.topo}>
        <Avatar />
        <span><b>ateliedaesquina</b>
          <span className={s.bio}>
            <span className={s.antiga}><Letras some desde={250} passo={14}>Bem-vindos ao perfil!</Letras></span>
            <span><Letras desde={650} passo={18}>Cerâmica feita à mão</Letras><br /><Letras desde={1010} passo={18}>Peças, aulas e encomendas</Letras></span>
          </span>
        </span>
      </span>
      <span className={s.destaques}><i>Preços</i><i>Aulas</i></span>
      <span className={s.fotos}>
        <span className={s.fixados}><Post foto="tigela" fixo /><Post foto="vasos" fixo /><Post foto="tigela" fixo /></span>
        <span className={s.feed}><Post foto="vasos" /><Post foto="tigela" /><Post foto="vasos" /></span>
      </span>
    </div>
    <div className={`${c.peca} ${c.verde}`} style={em(2200, 330, 98, 142)}><b>Bio reescrita</b>Clara e direta.</div>
  </div>,
  <div key="bio" className={`${c.colagem} ${s.quadro} ${s.conversa}`}>
    <div className={`${base} ${s.celular}`} style={em(0, 60, 34, 236)}>
      <Avatar />
      <b>Ateliê da Esquina</b>Cerâmica feita à mão
      <i className={s.toque}>Chamar no WhatsApp</i><i>Como chegar</i><i>Serviços e preços</i><i>Avaliações do Google</i>
    </div>
    <Recado de="Cliente" style={em(850, 284, 104, 196)}>Oi! Vi o link na bio. Tem vaga na aula?</Recado>
    <Recado de="Você" style={em(1500, 284, 208, 196)}>Tem sim! Pode ser no sábado?</Recado>
  </div>,
  <div key="anuncio" className={`${c.colagem} ${s.quadro}`}>
    <div className={`${base} ${s.tela} ${s.anuncio}`} style={em(0, 60, 34, 290)}>
      <span className={s.vazio}><i /><i /><i /></span>
      <div className={s.sobe}>
        <span className={s.topo}><Avatar /><span><b>ateliedaesquina</b>Patrocinado</span></span>
        <img src="/images/exemplo-tigela.webp" alt="" loading="lazy" decoding="async" />
        <span className={s.chamar}>Chamar no WhatsApp</span>
      </div>
    </div>
    <div className={`${c.peca} ${c.verde}`} style={em(950, 312, 62, 160)}><b>Só no seu bairro</b>E nos arredores.</div>
    <Recado de="Cliente" style={em(1500, 284, 180, 196)}>Oi! Vi o anúncio de vocês. Estão abertos?</Recado>
  </div>,
]

export default function Entrega({ item }: { item: number }) {
  return <div className={s.moldura} aria-hidden="true">{CENAS[item]}</div>
}
