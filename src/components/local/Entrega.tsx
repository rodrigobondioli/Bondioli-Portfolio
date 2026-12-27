import type { ReactNode } from "react"
import { pos, Recado } from "./Colagem"
import { Certo } from "./Icone"
import c from "./Colagem.module.css"
import s from "./Entrega.module.css"

/**
 * A imagem de cada cartão de "O que você recebe": as mesmas peças das
 * colagens dos passos, num quadro de 600 × 430. No celular só aparece o
 * miolo (42 a 482): o que importa fica ali.
 * A base já está pronta quando o cartão chega; quando ele trava, a cena
 * conta a entrega uma vez, em até ~4s, cada peça respondendo à anterior
 * (--d é o atraso dela, em ms).
 * Negócio e pessoa fictícios, sem nota, avaliação nem depoimento. Decorativa.
 */
const em = (d: number, x: number, y: number, w: number, h?: number) => ({ ...pos(0, x, y, w, h), "--d": `${d}ms` }) as React.CSSProperties
const atraso = (d: number) => ({ "--d": `${d}ms` }) as React.CSSProperties
const base = `${c.peca} ${s.base}`

/** Texto digitado, com o cursor andando junto; ou apagado, se `some`. Não
 *  mexe no layout: cada letra só aparece (ou some). */
function Letras({ children, desde, passo = 16, some }: { children: string; desde: number; passo?: number; some?: boolean }) {
  let n = 0
  return children.split(" ").map((p, k) => (
    <span key={k}>{k ? " " : ""}<span className={s.palavra}>{[...p].map((l, j) => <span key={j} className={some ? s.some : s.letra} style={{ ...atraso(desde + n++ * passo), "--p": `${passo * 2}ms` } as React.CSSProperties}>{l}</span>)}</span></span>
  ))
}

const Foto = ({ nome, className }: { nome: string; className?: string }) => <img className={className} src={`/images/exemplo-${nome}.webp`} alt="" loading="lazy" decoding="async" />
const Entra = ({ d, className = "", children }: { d: number; className?: string; children: ReactNode }) => <span className={`${s.entra} ${className}`} style={atraso(d)}>{children}</span>
/** Um botão que é tocado: o dedo encosta, o botão afunda e volta. */
const Toque = ({ d, className = "", children }: { d: number; className?: string; children: ReactNode }) => <span className={`${s.toque} ${className}`} style={atraso(d)}>{children}</span>
const Selo = ({ children }: { children: string }) => <b className={s.selo}><Certo />{children}</b>

const ENVIAR = <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M8 13V3M4 7l4-4 4 4" /></svg>

/* 1. o gráfico: cinco dimensões, nota de 1 a 5, no sentido do relógio */
const DIMENSOES: [string, number][] = [["Audiência", 2], ["Produto", 4], ["Distribuição", 1], ["Vendas", 3], ["Margem", 4]]
const CX = 159, CY = 140, PASSO = 19
const ponta = (n: number, nota: number) => {
  const a = ((n * 72 - 90) * Math.PI) / 180
  return [CX + Math.cos(a) * nota * PASSO, CY + Math.sin(a) * nota * PASSO].map((v) => Math.round(v * 10) / 10)
}
const AREA = `M${DIMENSOES.map(([, nota], n) => ponta(n, nota)).join("L")}Z`

const CENAS = [
  <div key="cinco" className={`${c.colagem} ${s.quadro} ${s.cinco}`}>
    <div className={`${base} ${s.notas}`} style={em(0, 60, 34, 350)}>
      <b>Diagnóstico 5D</b>
      <span className={s.grafico}>
        <svg viewBox="0 0 318 268" fill="none">
          {[1, 2, 3, 4, 5].map((r) => <circle key={r} cx={CX} cy={CY} r={r * PASSO} />)}
          {DIMENSOES.map(([nome], n) => <path key={nome} d={`M${CX} ${CY}L${ponta(n, 5)}`} />)}
          <path className={s.area} d={AREA} />
          <path className={s.contorno} d={AREA} pathLength={1} />
          {DIMENSOES.map(([nome, nota], n) => {
            const [x, y] = ponta(n, nota)
            return <circle key={nome} className={s.nota} cx={x} cy={y} r={5} style={{ ...atraso(250 + n * 260), "--dx": `${CX - x}px`, "--dy": `${CY - y}px` } as React.CSSProperties} />
          })}
        </svg>
        {DIMENSOES.map(([nome, nota], n) => <span key={nome} className={s.dimensao}>{nome} <Entra d={520 + n * 260}>{nota}</Entra></span>)}
      </span>
    </div>
    <div className={`${c.peca} ${c.verde} ${s.ordem}`} style={em(2500, 304, 44, 176)}>
      <b>O que fazer primeiro</b>
      {["Distribuição", "Audiência"].map((t, n) => <Entra key={t} d={2750 + n * 200} className={s.linha}><b>{n + 1}</b>{t}</Entra>)}
    </div>
  </div>,
  <div key="google" className={`${c.colagem} ${s.quadro}`}>
    <div className={`${base} ${s.tela} ${s.google}`} style={em(0, 60, 34, 350)}>
      <span className={s.capa}><Foto nome="vasos" /></span>
      <span className={s.completo}><i /></span>
      <div>
        <b>Ateliê da Esquina</b>Loja de cerâmica · no seu bairro
        <span className={s.botoes}><Toque d={2350}>Rotas</Toque><i>Ligar</i><i>Conversar</i></span>
        <span className={s.linha}><b>Horário</b><span className={s.preenche} style={atraso(850)}>Seg a sáb, 9h às 18h</span></span>
        <span className={s.linha}><b>Serviços</b><span className={s.preenche} style={atraso(1250)}>Peças, aulas e encomendas</span></span>
      </div>
    </div>
    <div className={`${c.peca} ${c.verde}`} style={em(1700, 306, 60, 166)}><Selo>Perfil completo</Selo>Tudo certo e atual.</div>
  </div>,
  <div key="instagram" className={`${c.colagem} ${s.quadro}`}>
    <div className={`${base} ${s.perfil}`} style={em(0, 60, 34, 350)}>
      <span className={s.topo}>
        <Foto nome="vasos" className={s.avatar} />
        <span><b>ateliedaesquina</b>
          <span className={s.bio}>
            <span className={s.antiga}><Letras some desde={200} passo={16}>Bem-vindos ao perfil!</Letras></span>
            <span><Letras desde={600} passo={20}>Cerâmica feita à mão</Letras><br /><Letras desde={1000} passo={20}>Peças, aulas e encomendas</Letras></span>
          </span>
        </span>
      </span>
      <span className={s.destaques}><Entra d={1600}>Preços</Entra><Entra d={1690}>Aulas</Entra></span>
      <span className={s.fotos}>
        {["tigela", "vasos", "tigela"].map((f, n) => <span key={n} className={s.fixado} style={atraso(1850 + n * 110)}><Foto nome={f} /><i>Fixado</i></span>)}
        {["vasos", "tigela", "vasos"].map((f, n) => <span key={n} className={s.comum} style={atraso(1850 + n * 110)}><Foto nome={f} /></span>)}
      </span>
    </div>
    <div className={`${c.peca} ${c.verde}`} style={em(2750, 318, 98, 154)}><Selo>Bio reescrita</Selo>Clara e direta.</div>
  </div>,
  <div key="bio" className={`${c.colagem} ${s.quadro} ${s.conversa}`}>
    <div className={`${base} ${s.celular}`} style={em(0, 60, 34, 236)}>
      <span className={s.video}>
        <Foto nome="apresentacao" />
        <span className={s.tocar}><Toque d={250}><svg viewBox="0 0 16 16" fill="currentColor"><path d="M5 3l8 5-8 5z" /></svg></Toque></span>
        <span className={s.legenda}><span className={s.sai} style={atraso(1300)}><Entra d={700}>Oi! Esse é o nosso ateliê.</Entra></span><Entra d={1380}>Aqui é tudo feito à mão.</Entra></span>
        <span className={s.tempo}><i /></span>
      </span>
      <span className={s.pagina}>
        <span><b>Ateliê da Esquina</b>O que você precisa?</span>
        <span className={s.servicos}>
          <Toque d={1850} className={`${s.linha} ${s.escolhe}`}><b>Aula avulsa</b><span>R$ 120</span></Toque>
          <span className={s.horarios}><span><i>Sexta</i><Toque d={2450} className={s.escolhe}>Sábado</Toque></span></span>
          <span className={s.linha}><b>Peça sob encomenda</b><span>R$ 180</span></span>
        </span>
        <span className={s.acoes}><i>WhatsApp</i><i>Rotas</i></span>
      </span>
    </div>
    <div className={c.peca} style={em(2850, 284, 100, 190)}>
      <b>Mensagem pronta</b>
      <span className={s.rascunho}>Oi! Quero uma aula avulsa no sábado.<Toque d={3300} className={s.enviar}>{ENVIAR}</Toque></span>
    </div>
    <Recado de="Você" style={em(3750, 284, 238, 190)}>Tem vaga sim!<br />Te espero.</Recado>
  </div>,
  <div key="anuncio" className={`${c.colagem} ${s.quadro}`}>
    <div className={`${base} ${s.tela} ${s.anuncio}`} style={em(0, 60, 34, 290)}>
      <span className={s.vazio}><i /><i /><i /></span>
      <div className={s.sobe}>
        <span className={s.topo}><Foto nome="vasos" className={s.avatar} /><span><b>ateliedaesquina</b>Patrocinado</span></span>
        <Foto nome="tigela" />
        <Toque d={1750} className={s.chamar}>Chamar no WhatsApp</Toque>
      </div>
    </div>
    <div className={`${c.peca} ${c.verde}`} style={em(1050, 302, 62, 170)}><Selo>Só no seu bairro</Selo>E nos arredores.</div>
    <Recado de="Cliente" style={em(2250, 284, 180, 190)}>Oi! Vi o anúncio de vocês. Estão abertos?</Recado>
  </div>,
]

export default function Entrega({ item }: { item: number }) {
  return <div className={s.moldura} aria-hidden="true">{CENAS[item]}</div>
}
