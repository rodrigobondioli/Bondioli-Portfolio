import PillButton from "@/components/PillButton"
import SiteNav from "@/components/SiteNav"
import s from "@/views/material.module.css"

export default function NaoEncontrado() {
  return (
    <>
      <SiteNav lang="pt" semIdioma semMenu />
      <main id="conteudo" tabIndex={-1}>
        <section className={`section page-top ${s.body}`}>
          <div className={`container grid ${s.grid}`}>
            <div className={s.intro}>
              <p className={s.label}>Materiais</p>
              <h1 className="h3 page-title">Esse material não está no ar</h1>
              <p className={s.frase}>O link pode ter mudado. Os materiais publicados estão todos na lista.</p>
              <div><PillButton href="/materiais">Ver os materiais</PillButton></div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
