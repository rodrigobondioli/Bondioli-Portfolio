import SiteNav from "@/components/SiteNav"
import SmoothScroll from "@/components/SmoothScroll"
import YouTube from "@/components/YouTube"
import Link from "next/link"
import Campanha from "@/components/materiais/Campanha"
import Cadastro from "@/components/materiais/Cadastro"
import Conteudo, { secoesDo } from "@/components/materiais/Conteudo"
import Pack from "@/components/materiais/Pack"
import RegistrarAcesso from "@/components/materiais/RegistrarAcesso"
import { ofertaDe, type Campanha as DadosDaCampanha } from "@/lib/materiais/campanhas"
import type { Conteudo as Liberado, Material as Dados } from "@/lib/materiais/dados"
import { PAISES } from "@/lib/materiais/paises"
import s from "./material.module.css"

/**
 * /materiais/[slug] (18/12/2026): o material de um vídeo. Uma
 * coluna só, no centro da tela: título, vídeo, resumo e o formulário. No
 * celular o vídeo e o resumo descem, pra o formulário caber na primeira
 * tela (a ordem troca no CSS).
 *
 * `conteudo` só vem preenchido pra quem tem cadastro. Com 3 blocos ou mais
 * ele vira um pack, uma seção por bloco (25/12/2026).
 */
export default function Material({
  material: m,
  conteudo,
  campanha,
  parceiro,
  vencido,
}: {
  material: Dados
  conteudo: Liberado | null
  /** a campanha do canto da tela, pra todo mundo */
  campanha: DadosDaCampanha | null
  /** a do card de dentro do material */
  parceiro: DadosDaCampanha | null
  vencido: boolean
}) {
  const topo = (
    <>
      <p className={s.label}><Link href="/materiais">Materiais</Link></p>
      <h1 className="h3 page-title">{m.titulo}</h1>

      <div className={s.video}>
        <YouTube id={m.youtubeId} title={m.titulo} lang="pt" hideLabel minutos />
        {m.resumo ? <p className={s.resumo}>{m.resumo}</p> : null}
      </div>
    </>
  )
  const pack = (conteudo?.blocos.length ?? 0) > 2
  const partes = conteudo && { conteudo, parceiro, material: m.slug, video: m.youtubeId }
  const publi = campanha ? <div className={s.publi}><Campanha oferta={ofertaDe(campanha, m.slug)} /></div> : null
  return (
    <>
      <SmoothScroll />
      <SiteNav lang="pt" semIdioma semMenu semCargo={pack} grupo={pack ? conteudo?.grupo : null} />

      <main id="conteudo" tabIndex={-1}>
        <section className={`section page-top ${s.body}`}>
          <div className="container">
            {conteudo ? <RegistrarAcesso slug={m.slug} /> : null}
            {partes && pack ? (
              <Pack endereco={`/materiais/${m.slug}`} secoes={secoesDo(partes)} topo={topo} publi={publi} />
            ) : (
              <div className={s.coluna}>
                {topo}
                {partes ? <Conteudo {...partes} /> : <Cadastro slug={m.slug} paises={PAISES} vencido={vencido} />}
                {publi}
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  )
}
