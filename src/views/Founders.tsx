import SiteNav from "@/components/SiteNav"
import SmoothScroll from "@/components/SmoothScroll"
import FoundersForm from "@/components/FoundersForm"
import s from "./founders.module.css"

/**
 * /founders (30/11/2026, posicionamento v3: founders e builders com
 * produto próprio). A página de aplicação que nasceu no Clube do Bond
 * (clube congelado) recriada aqui com as peças do site: o desenho da
 * /contact (foto à esquerda, rótulo na linha da barra, título, texto e
 * formulário à direita), Geist, --s1 a --s7, PillButton, tema.
 *
 * Só em português, sem /pt/founders nem EN. Sem menu (30/11, pedido do
 * Rodrigo): a barra lateral fica, com nome, cargo e redes, sem os itens. O
 * acesso é pelo link da bio.
 */
export default function Founders() {
  return (
    <>
      <SmoothScroll />
      <SiteNav lang="pt" semIdioma semMenu />

      <main id="conteudo" tabIndex={-1}>
        <section className={`section page-top ${s.body}`}>
          <div className={`container grid ${s.grid}`}>
            <div className={s.side}>
              <div className={s.photo}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/rodrigo-palestra.webp"
                  alt="Rodrigo Bondioli dando uma palestra"
                  width={760}
                  height={950}
                  fetchPriority="high"
                />
              </div>
            </div>

            <div className={s.text}>
              <p className={s.label}>Para founders</p>
              {/* uma frase por linha, quebrando depois do ponto */}
              <h1 className={`h3 page-title ${s.title}`}>
                <span>Seu produto funciona.</span>{" "}
                <span>Então por que ele não vende?</span>
              </h1>
              <p className={`${s.paragraph} ${s.sub}`}>
                Na maioria das vezes o gargalo não está onde você acha. Antes de
                colocar mais dinheiro em anúncio ou mais uma feature, eu olho seu
                produto inteiro pelas 4 portas que o cliente atravessa até pagar:
                ser encontrado, passar confiança, ser escolhido e virar
                pagamento. Aí a gente conserta a que está travando, com mais de
                20 anos de mercado criativo e IA no processo.
              </p>
              <p className={`${s.paragraph} ${s.destaque}`}>
                Atendo poucos founders por vez. Conta onde você está e, se fizer
                sentido, eu te chamo pra conversar.
              </p>

              <div className={s.form}>
                <FoundersForm />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
