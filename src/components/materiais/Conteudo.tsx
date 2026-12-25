import type { ReactNode } from "react"
import Markdown from "react-markdown"
import remarkBreaks from "remark-breaks"
import remarkGfm from "remark-gfm"
import PillButton from "@/components/PillButton"
import { linkRastreado, type Campanha } from "@/lib/materiais/campanhas"
import type { Bloco, Conteudo as Dados, Ferramenta, Patrocinio } from "@/lib/materiais/dados"
import Prompt from "./Copiar"
import type { Secao } from "./Pack"
import s from "./Conteudo.module.css"

/** O material liberado. Roda só no servidor, e só depois de conferir o
 *  cadastro. O markdown não aceita HTML solto: vira texto. */

const tamanho = (b: number) =>
  b < 1024 * 1024
    ? `${Math.max(1, Math.round(b / 1024))} KB`
    : `${(b / 1024 / 1024).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} MB`

/** O texto puro de um bloco de código, como foi escrito. */
type No = { type: string; value?: string; children?: No[] }
const textoDe = (n?: No): string => n?.value ?? n?.children?.map(textoDe).join("") ?? ""

/** O markdown do texto e da descrição: títulos, negrito, listas e links. */
function Formatado({ texto, grande = false }: { texto: string; grande?: boolean }) {
  return (
    <Markdown
      remarkPlugins={[remarkGfm, remarkBreaks]}
      components={{
        // os títulos do texto descem: a página já tem o h1 e o h2
        h1: "h3", h2: "h3", h3: "h4", h4: "h5",
        pre: ({ node, children }) => (
          <Prompt texto={textoDe(node as No).replace(/\n$/, "")} grande={grande}>{children}</Prompt>
        ),
        table: ({ children }) => <div className={s.tabela}><table>{children}</table></div>,
        a: ({ href, children }) => (
          <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
        ),
      }}
    >
      {texto}
    </Markdown>
  )
}

const dominio = (link: string) => {
  try {
    return new URL(link).hostname.replace(/^www\./, "")
  } catch {
    return null
  }
}

/** O nome do bloco: o título, ou o que ele já mostrava sem título. */
const nomeDo = (b: Bloco) => b.titulo || (b.tipo === "file" ? b.arquivo : b.tipo === "link" && b.link ? dominio(b.link) : null)

function ComoUsar({ passos }: { passos: string[] }) {
  if (!passos.length) return null
  return (
    <div className={s.passos}>
      <h3>Como usar</h3>
      <ol>{passos.map((p, i) => <li key={i}>{p}</li>)}</ol>
    </div>
  )
}

function Ficha({ bloco: b }: { bloco: Bloco }) {
  const itens = [["Tempo", b.tempo], ["O que observar", b.observar], ["Aviso", b.aviso]].filter(([, v]) => v)
  if (!itens.length) return null
  return (
    <dl className={s.ficha}>
      {itens.map(([nome, valor]) => (
        <div key={nome}><dt>{nome}</dt><dd>{valor}</dd></div>
      ))}
    </dl>
  )
}

/** O nome do bloco num card horizontal: solto, em cima dos títulos do próprio
 *  texto, pareciam dois títulos seguidos (25/12, pedido do Rodrigo). */
function Cabeca({ nome, comece = false, children }: { nome: string | null; comece?: boolean; children?: ReactNode }) {
  if (!nome && !comece && !children) return null
  return (
    <div className={s.cabeca}>
      <div>
        {comece ? <p className={s.comece}>Comece por aqui</p> : null}
        {nome ? <h2 className={s.titulo}>{nome}</h2> : null}
      </div>
      {children}
    </div>
  )
}

/** `nome`: no pack toda seção tem título, mesmo a de bloco sem título. */
function UmBloco({ bloco: b, nome = nomeDo(b) }: { bloco: Bloco; nome?: string | null }) {
  const baixar = b.tipo === "text" && b.texto?.trim()
    ? <a className={s.baixar} href={`/api/materiais/bloco/${b.id}`} download>Baixar .md</a>
    : null
  const cabeca = <Cabeca nome={nome} comece={b.principal}>{baixar}</Cabeca>
  const descricao = b.descricao ? <div className={`${s.texto} ${s.descricao}`}><Formatado texto={b.descricao} /></div> : null
  const passos = <ComoUsar passos={b.passos} />
  const texto = b.texto?.trim()
  return (
    <div className={s.bloco}>
      {cabeca}
      {b.tipo === "text" && !texto ? (
        // só a explicação: nada pra copiar nem pra baixar
        <>{descricao}{passos}</>
      ) : b.tipo === "text" ? (
        <>
          {descricao}
          {passos}
          <div className={s.texto}>
            {/* com descrição (ou no principal), o texto é o prompt: sem crases, copia inteiro */}
            {(b.descricao || b.principal) && !texto!.includes("```") ? (
              <Prompt texto={texto!} grande={b.principal} />
            ) : (
              <Formatado texto={b.texto!} grande={b.principal} />
            )}
          </div>
        </>
      ) : b.tipo === "file" ? (
        <>
          <p className={s.nota}>
            {b.titulo ? `${b.arquivo} · ` : null}
            {b.tamanho ? tamanho(b.tamanho) : "Arquivo"}
          </p>
          {descricao}
          {passos}
          {/* em outra aba: se der erro, a pessoa não perde a página */}
          <div><PillButton external href={`/api/materiais/bloco/${b.id}`}>Baixar arquivo</PillButton></div>
        </>
      ) : b.link ? (
        <>
          {descricao}
          {passos}
          <div><PillButton external href={b.link}>Abrir link</PillButton></div>
        </>
      ) : null}
      <Ficha bloco={b} />
    </div>
  )
}

function Grupo({ link }: { link: string | null }) {
  return link ? (
    <div className={s.bloco}>
      <Cabeca nome="Grupo do WhatsApp"><PillButton href={link}>Entrar no grupo</PillButton></Cabeca>
    </div>
  ) : null
}

/** O card do patrocinador: o mesmo link rastreado do card do canto. */
function Card({ oferta: o, campanha: c, material }: { oferta: Patrocinio; campanha: Campanha; material: string }) {
  return (
    <aside className={s.card} aria-label={`${c.selo}: ${c.marca}`}>
      <div className={s.cardTopo}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {c.logo ? <img src={c.logo} alt={c.marca} /> : <span>{c.marca}</span>}
        <span className={s.selo}>{c.selo}</span>
      </div>
      <p className={s.titulo}>{o.titulo}</p>
      {o.texto ? <p className={s.cardTexto}>{o.texto}</p> : null}
      <div><PillButton external rel="sponsored noopener" href={linkRastreado(c, material)}>{o.botao}</PillButton></div>
    </aside>
  )
}

const FERRAMENTAS = "Ferramentas e links"
function Ferramentas({ lista }: { lista: Ferramenta[] }) {
  return lista.length ? (
    <div className={s.bloco}>
      <Cabeca nome={FERRAMENTAS} />
      <ul className={s.ferramentas}>
        {lista.map((f, i) => (
          <li key={i}>
            <a className={`no-underline ${s.ferramenta}`} href={f.link} target="_blank" rel="noopener noreferrer">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {f.logo ? <img src={f.logo} alt="" loading="lazy" /> : null}
              <span>
                <strong>{f.nome}</strong>
                {f.descricao ? <span>{f.descricao}</span> : null}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  ) : null
}

type Props = { conteudo: Dados; parceiro: Campanha | null; material: string }

/** As peças na ordem da página: o principal na frente, com o card do
 *  patrocinador logo depois dele. */
function montar({ conteudo: c, parceiro, material }: Props) {
  const blocos = [...c.blocos].sort((a, b) => Number(b.principal) - Number(a.principal))
  const card = c.patrocinio && parceiro ? <Card oferta={c.patrocinio} campanha={parceiro} material={material} /> : null
  return { blocos, card, principal: blocos[0]?.principal ?? false }
}

/** Até 2 blocos: tudo numa página só, um embaixo do outro. */
export default function Conteudo(p: Props) {
  const { blocos, card, principal } = montar(p)
  const { grupo, ferramentas } = p.conteudo
  // só o principal na página: o card já apareceu logo depois dele
  const repete = !principal || blocos.length > 1 || ferramentas.length > 0
  return (
    <div className={s.lista}>
      {principal ? <><UmBloco bloco={blocos[0]} />{card}</> : null}
      <Grupo link={grupo} />
      {blocos.slice(principal ? 1 : 0).map((b) => <UmBloco key={b.id} bloco={b} />)}
      <Ferramentas lista={ferramentas} />
      {repete ? card : null}
    </div>
  )
}

const ancorar = (nome: string) =>
  nome.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60)

/** 3 blocos ou mais: cada um vira uma seção do pack. */
export function secoesDo(p: Props): Secao[] {
  const { blocos, card, principal } = montar(p)
  const partes: { nome: string; peca: ReactNode }[] = blocos.map((b, i) => {
    const nome = nomeDo(b) || (b.principal ? "Comece por aqui" : `Parte ${i + 1}`)
    // no principal sem título, a etiqueta de cima já diz o nome
    return { nome, peca: <UmBloco bloco={b} nome={b.principal && !nomeDo(b) ? null : nome} /> }
  })
  if (p.conteudo.ferramentas.length) partes.push({ nome: FERRAMENTAS, peca: <Ferramentas lista={p.conteudo.ferramentas} /> })

  // no desktop o grupo mora na barra da esquerda, embaixo do menu (Pack)
  const grupo = <div className={s.soCelular}><Grupo link={p.conteudo.grupo} /></div>
  const usadas = new Set(["", "conteudo"]) // o id do <main>
  return partes.map(({ nome, peca }, i) => {
    const base = ancorar(nome) || "parte"
    let ancora = base
    for (let n = 2; usadas.has(ancora); n++) ancora = `${base}-${n}`
    usadas.add(ancora)
    const primeira = i === 0
    return {
      ancora,
      nome,
      conteudo: (
        <div className={s.lista}>
          {primeira && !principal ? grupo : null}
          {peca}
          {primeira && principal ? <>{card}{grupo}</> : null}
          {i === partes.length - 1 ? card : null}
        </div>
      ),
    }
  })
}
