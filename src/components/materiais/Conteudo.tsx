import Markdown from "react-markdown"
import remarkBreaks from "remark-breaks"
import remarkGfm from "remark-gfm"
import PillButton from "@/components/PillButton"
import type { Bloco } from "@/lib/materiais/dados"
import CopiarPrompt from "./Copiar"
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
function Formatado({ texto }: { texto: string }) {
  return (
    <Markdown
      remarkPlugins={[remarkGfm, remarkBreaks]}
      components={{
        // os títulos do texto descem: a página já tem o h1 e o h2
        h1: "h3", h2: "h3", h3: "h4", h4: "h5",
        pre: ({ node, children }) => (
          <div className={s.prompt}>
            <pre>{children}</pre>
            <CopiarPrompt texto={textoDe(node as No).replace(/\n$/, "")} />
          </div>
        ),
        a: ({ href, children }) => (
          <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
        ),
      }}
    >
      {texto}
    </Markdown>
  )
}

export default function Conteudo({ blocos, grupo }: { blocos: Bloco[]; grupo: string | null }) {
  return (
    <div className={s.lista}>
      {grupo ? (
        <div className={s.bloco}>
          <h2 className={s.titulo}>Grupo do WhatsApp</h2>
          <div><PillButton href={grupo}>Entrar no grupo</PillButton></div>
        </div>
      ) : null}

      {blocos.map((b) => (
        <div key={b.id} className={s.bloco}>
          {b.tipo === "text" && !b.texto?.trim() ? (
            // só a explicação: nada pra copiar nem pra baixar
            <>
              {b.titulo ? <h2 className={s.titulo}>{b.titulo}</h2> : null}
              {b.descricao ? <div className={`${s.texto} ${s.descricao}`}><Formatado texto={b.descricao} /></div> : null}
            </>
          ) : b.tipo === "text" ? (
            <>
              <div className={s.topo}>
                {b.titulo ? <h2 className={s.titulo}>{b.titulo}</h2> : null}
                <a className={s.baixar} href={`/api/materiais/bloco/${b.id}`} download>Baixar .md</a>
                {b.descricao ? <div className={`${s.texto} ${s.descricao}`}><Formatado texto={b.descricao} /></div> : null}
              </div>
              <div className={s.texto}>
                {/* com descrição, o texto é o prompt: sem crases, copia inteiro */}
                {b.descricao && b.texto && !b.texto.includes("```") ? (
                  <div className={s.prompt}>
                    <pre>{b.texto.trim()}</pre>
                    <CopiarPrompt texto={b.texto.trim()} />
                  </div>
                ) : (
                  <Formatado texto={b.texto ?? ""} />
                )}
              </div>
            </>
          ) : b.tipo === "file" ? (
            <>
              <h2 className={s.titulo}>{b.titulo || b.arquivo}</h2>
              <p className={s.nota}>
                {b.titulo ? `${b.arquivo} · ` : null}
                {b.tamanho ? tamanho(b.tamanho) : "Arquivo"}
              </p>
              {b.descricao ? <div className={`${s.texto} ${s.descricao}`}><Formatado texto={b.descricao} /></div> : null}
              {/* em outra aba: se der erro, a pessoa não perde a página */}
              <div><PillButton external href={`/api/materiais/bloco/${b.id}`}>Baixar arquivo</PillButton></div>
            </>
          ) : b.link ? (
            <>
              <h2 className={s.titulo}>{b.titulo || new URL(b.link).hostname.replace(/^www\./, "")}</h2>
              {b.descricao ? <div className={`${s.texto} ${s.descricao}`}><Formatado texto={b.descricao} /></div> : null}
              <div><PillButton external href={b.link}>Abrir link</PillButton></div>
            </>
          ) : null}
        </div>
      ))}
    </div>
  )
}
