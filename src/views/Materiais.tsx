import Link from "next/link"
import SiteNav from "@/components/SiteNav"
import SmoothScroll from "@/components/SmoothScroll"
import Faixa from "@/components/materiais/Faixa"
import type { Campanha } from "@/lib/materiais/campanhas"
import type { Material, Tipo } from "@/lib/materiais/dados"
import s from "./material.module.css"

/** /materiais (18/12/2026): tudo que já saiu nos vídeos, do mais novo pro
 *  mais antigo. Só em português e fora do menu, como a /founders. */

const TIPO: Record<Tipo, string> = { text: "Texto", file: "Arquivo", link: "Link" }
const data = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "America/Sao_Paulo",
  day: "numeric",
  month: "short",
  year: "numeric",
})

export default function Materiais({ lista, campanha }: { lista: Material[]; campanha: Campanha | null }) {
  return (
    <>
      <Faixa campanha={campanha} />
      <div className={s.tela}>
        <SmoothScroll />
        <SiteNav lang="pt" semIdioma semMenu />

        <main id="conteudo" tabIndex={-1}>
          <section className={`section page-top ${s.body}`}>
            <div className={`container grid ${s.grid}`}>
              <div className={s.intro}>
                <p className={s.label}>Materiais</p>
                <h1 className="h3 page-title">O que eu prometi nos vídeos</h1>
                <p className={s.frase}>
                  {lista.length
                    ? "Prompts, arquivos e links de cada vídeo do canal. Você se cadastra uma vez e libera tudo."
                    : "Ainda não tem material publicado. Volta daqui a pouco."}
                </p>
              </div>
              <ul className={s.lista}>
                {lista.map((m) => (
                  <li key={m.id}>
                    <Link href={`/materiais/${m.slug}`} className={`no-underline ${s.card}`}>
                      <div className={s.capa}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={m.capa} alt="" width={1280} height={720} loading="lazy" />
                      </div>
                      <h2 className={s.cardTitulo}>{m.titulo}</h2>
                      <p className={s.meta}>
                        {[...m.tipos.map((t) => TIPO[t]), data.format(new Date(m.publicadoEm)).replace(/\./g, "")].join(" · ")}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </main>
      </div>
    </>
  )
}
