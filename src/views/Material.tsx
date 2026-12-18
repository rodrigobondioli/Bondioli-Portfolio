import SiteNav from "@/components/SiteNav"
import SmoothScroll from "@/components/SmoothScroll"
import YouTube from "@/components/YouTube"
import Link from "next/link"
import Cadastro from "@/components/materiais/Cadastro"
import Conteudo from "@/components/materiais/Conteudo"
import RegistrarAcesso from "@/components/materiais/RegistrarAcesso"
import type { conteudoDo, Material as Dados } from "@/lib/materiais/dados"
import { PAISES } from "@/lib/materiais/paises"
import s from "./material.module.css"

/**
 * /materiais/[slug] (18/12/2026): o material de um vídeo. O desenho da
 * /founders com o vídeo no lugar da foto. No celular a ordem inverte:
 * título e formulário na primeira tela, vídeo e resumo embaixo.
 *
 * `conteudo` só vem preenchido pra quem tem cadastro.
 */
export default function Material({
  material: m,
  conteudo,
  vencido,
}: {
  material: Dados
  conteudo: Awaited<ReturnType<typeof conteudoDo>> | null
  vencido: boolean
}) {
  return (
    <>
      <SmoothScroll />
      <SiteNav lang="pt" semIdioma semMenu />

      <main id="conteudo" tabIndex={-1}>
        <section className={`section page-top ${s.body}`}>
          <div className={`container grid ${s.grid}`}>
            <div className={s.text}>
              <p className={s.label}><Link href="/materiais">Materiais</Link></p>
              <h1 className="h3 page-title">{m.titulo}</h1>
              {conteudo ? (
                <>
                  <RegistrarAcesso slug={m.slug} />
                  <Conteudo blocos={conteudo.blocos} grupo={conteudo.grupo} />
                </>
              ) : (
                <Cadastro slug={m.slug} paises={PAISES} vencido={vencido} />
              )}
            </div>

            <div className={s.side}>
              <YouTube id={m.youtubeId} title={m.titulo} lang="pt" hideLabel />
              {m.resumo ? <p className={s.resumo}>{m.resumo}</p> : null}
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
