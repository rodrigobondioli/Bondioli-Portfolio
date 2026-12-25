import { Fragment, type ReactNode } from "react"
import Markdown from "react-markdown"
import remarkBreaks from "remark-breaks"
import remarkGfm from "remark-gfm"
import Link from "next/link"
import PillButton from "@/components/PillButton"
import { linkRastreado, type Campanha } from "@/lib/materiais/campanhas"
import { AJUSTES } from "@/lib/materiais/ajustes"
import { linkDoMinuto, minutoDoLink, segundos } from "@/lib/materiais/minutos"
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
type No = { type: string; tagName?: string; value?: string; children?: No[] }
const textoDe = (n?: No): string => n?.value ?? n?.children?.map(textoDe).join("") ?? ""

/** Tabela em que a última coluna é só de tempos (o mapa dos passos): ela vai
 *  pra direita, com o título. */
function terminaEmTempo(tabela: No) {
  const corpo = tabela.children?.find((n) => n.tagName === "tbody")
  const linhas = corpo?.children?.filter((n) => n.tagName === "tr") ?? []
  return linhas.length > 0 && linhas.every((l) => /^\d+:\d\d$/.test(textoDe(l.children?.findLast((n) => n.tagName === "td")).trim()))
}

/** De onde o texto é: o endereço e o vídeo do material. */
type Origem = { material: string; video: string }

/** Um ponto do vídeo: toca no player da página (YouTube). Sem JavaScript, ou
 *  com Cmd/Ctrl, abre o YouTube no tempo certo. */
function Minuto({ video, t, rotulo, children }: { video: string; t: number; rotulo?: string; children: ReactNode }) {
  return (
    <a href={linkDoMinuto(video, t)} data-minuto={t} target="_blank" rel="noopener noreferrer" aria-label={rotulo}>{children}</a>
  )
}

/** O markdown do texto e da descrição: títulos, negrito, listas e links.
 *  Link pro vídeo do material com ?t= toca na página; "#secao" abre a seção. */
function Formatado({ texto, grande = false, de }: { texto: string; grande?: boolean; de: Origem }) {
  return (
    <Markdown
      remarkPlugins={[remarkGfm, remarkBreaks]}
      components={{
        // os títulos do texto descem: a página já tem o h1 e o h2
        h1: "h3", h2: "h3", h3: "h4", h4: "h5",
        pre: ({ node, children }) => (
          <Prompt texto={textoDe(node as No).replace(/\n$/, "")} grande={grande}>{children}</Prompt>
        ),
        table: ({ node, children }) => (
          <div className={s.tabela}><table className={terminaEmTempo(node as No) ? s.tempos : undefined}>{children}</table></div>
        ),
        a: ({ href, children }) => {
          if (href?.startsWith("#")) return <a href={`/materiais/${de.material}${href}`} data-secao="">{children}</a>
          const t = minutoDoLink(href, de.video)
          if (t !== null) return <Minuto video={de.video} t={t}>{children}</Minuto>
          return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
        },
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
  const itens = [["Tempo", b.tempo], ["O que observar", b.observar]].filter(([, v]) => v)
  if (!itens.length) return null
  return (
    <dl className={s.ficha}>
      {itens.map(([nome, valor]) => (
        <div key={nome}><dt>{nome}</dt><dd>{valor}</dd></div>
      ))}
    </dl>
  )
}

/** "Passo 1 · Conectar (2:34)": o número, o nome e a minutagem do fim. */
function lerNome(nome: string) {
  const passo = nome.match(/^Passos? (\d+(?: e \d+)*) · (.+)$/)
  const fim = nome.match(/^(.*) \((\d+:\d\d(?: e \d+:\d\d)*)\)$/)
  return { numero: passo?.[1] ?? null, curto: passo?.[2] ?? nome, antes: fim?.[1] ?? nome, minutos: fim?.[2].split(" e ") ?? [] }
}

/** O nome com a minutagem clicável. */
function Nome({ nome, video }: { nome: string; video: string }) {
  const { antes, minutos } = lerNome(nome)
  if (!minutos.length) return nome
  return (
    <>
      {antes}{" "}
      <span className={s.minutos}>
        ({minutos.map((m, i) => (
          <Fragment key={m}>
            {i ? " e " : null}
            <Minuto video={video} t={segundos(m)} rotulo={`Tocar o vídeo em ${m}`}>{m}</Minuto>
          </Fragment>
        ))})
      </span>
    </>
  )
}

/** O nome do bloco num card horizontal: solto, em cima dos títulos do próprio
 *  texto, pareciam dois títulos seguidos (25/12, pedido do Rodrigo). */
function Cabeca({ nome, comece = false, children }: { nome: ReactNode; comece?: boolean; children?: ReactNode }) {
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

/** `nome`: no pack toda seção tem título, mesmo a de bloco sem título.
 *  `baixa`: o texto que o link do card baixa; `solto`: sem o card, porque
 *  continua a seção de cima. */
function UmBloco({ bloco: b, nome = nomeDo(b), baixa = b, solto = false, de }: {
  bloco: Bloco
  nome?: string | null
  baixa?: Bloco
  solto?: boolean
  de: Origem
}) {
  const baixar = baixa.tipo === "text" && baixa.texto?.trim()
    ? <a className={s.baixar} href={`/api/materiais/bloco/${baixa.id}`} download>{nome && lerNome(nome).numero ? "Baixar este passo" : "Baixar esta seção"}</a>
    : null
  const cabeca = solto ? null : <Cabeca nome={nome && <Nome nome={nome} video={de.video} />} comece={b.principal}>{baixar}</Cabeca>
  const descricao = b.descricao ? <div className={`${s.texto} ${s.descricao}`}><Formatado texto={b.descricao} de={de} /></div> : null
  // antes do prompt, pra ninguém copiar sem saber
  const aviso = b.aviso ? <p className={s.aviso}><span>Aviso</span> {b.aviso}</p> : null
  const passos = <><ComoUsar passos={b.passos} />{aviso}</>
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
              <Formatado texto={b.texto!} grande={b.principal} de={de} />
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

type Props = Origem & { conteudo: Dados; parceiro: Campanha | null }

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
      {principal ? <><UmBloco bloco={blocos[0]} de={p} />{card}</> : null}
      <Grupo link={grupo} />
      {blocos.slice(principal ? 1 : 0).map((b) => <UmBloco key={b.id} bloco={b} de={p} />)}
      <Ferramentas lista={ferramentas} />
      {repete ? card : null}
    </div>
  )
}

const ancorar = (nome: string) =>
  nome.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60)

/** O fim do material: o convite pro grupo e os outros materiais. */
function Fechamento({ grupo }: { grupo: string | null }) {
  return (
    <div className={s.bloco}>
      {grupo ? <Cabeca nome="Continua no grupo do WhatsApp"><PillButton href={grupo}>Entrar no grupo</PillButton></Cabeca> : null}
      <p className={s.texto}><span>Quer mais? <Link href="/materiais">Vê os outros materiais dos vídeos</Link>.</span></p>
    </div>
  )
}

/** 3 blocos ou mais: cada um vira uma seção do pack. Texto sem título
 *  continua a seção do bloco de cima. Quando os títulos são "Passo 1 · …", o
 *  menu se divide em Comece aqui, Passos e Extras. */
export function secoesDo(p: Props): Secao[] {
  const { blocos, card, principal } = montar(p)
  const juntos: Bloco[][] = []
  for (const b of blocos) {
    if (juntos.length && b.tipo === "text" && !b.titulo && !b.principal) juntos.at(-1)!.push(b)
    else juntos.push([b])
  }
  const partes: { nome: string; peca: ReactNode }[] = juntos.map(([b, ...resto], i) => {
    const nome = nomeDo(b) || (b.principal ? "Comece por aqui" : `Parte ${i + 1}`)
    return {
      nome,
      peca: (
        <>
          {/* no principal sem título, a etiqueta de cima já diz o nome */}
          <UmBloco bloco={b} nome={b.principal && !nomeDo(b) ? null : nome} baixa={[b, ...resto].find((x) => x.tipo === "text" && x.texto?.trim())} de={p} />
          {resto.map((x) => <UmBloco key={x.id} bloco={x} solto de={p} />)}
        </>
      ),
    }
  })
  if (p.conteudo.ferramentas.length) partes.push({ nome: FERRAMENTAS, peca: <Ferramentas lista={p.conteudo.ferramentas} /> })

  const lidos = partes.map((x) => lerNome(x.nome))
  const primeiro = lidos.findIndex((x) => x.numero)
  const ultimo = lidos.findLastIndex((x) => x.numero)
  const { antigas = {}, fechamento = false } = AJUSTES[p.material] ?? {}

  // no desktop o grupo mora na barra da esquerda, embaixo do menu (Pack)
  const grupo = <div className={s.soCelular}><Grupo link={p.conteudo.grupo} /></div>
  const usadas = new Set(["", "conteudo"]) // o id do <main>
  return partes.map(({ nome, peca }, i) => {
    const base = ancorar(nome) || "parte"
    let ancora = base
    for (let n = 2; usadas.has(ancora); n++) ancora = `${base}-${n}`
    usadas.add(ancora)
    const primeira = i === 0
    const final = i === partes.length - 1
    const { numero, curto } = lidos[i]
    return {
      ancora,
      antigas: Object.keys(antigas).filter((a) => antigas[a] === ancora),
      nome,
      menu: primeiro < 0
        ? { grupo: null, numero: String(i + 1), nome, sub: false }
        : {
            grupo: i < primeiro ? "Comece aqui" : i <= ultimo ? "Passos" : "Extras",
            numero,
            nome: curto,
            // o segundo bloco do mesmo passo entra embaixo do primeiro
            sub: numero !== null && lidos[i - 1]?.numero === numero,
          },
      conteudo: (
        <div className={s.lista}>
          {primeira && !principal ? grupo : null}
          {peca}
          {primeira && principal ? <>{card}{grupo}</> : null}
          {final ? card : null}
          {final && fechamento ? <Fechamento grupo={p.conteudo.grupo} /> : null}
        </div>
      ),
    }
  })
}
