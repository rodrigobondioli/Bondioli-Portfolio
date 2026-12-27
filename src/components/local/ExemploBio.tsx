import Risco from "./Risco"
import s from "./ExemploBio.module.css"

/** O exemplo do link da bio, com negócio fictício e sem nota nem avaliação
 *  inventada. Decorativo: a legenda diz que é exemplo. */
export default function ExemploBio() {
  return (
    <figure className={s.exemplo}>
      <div className={s.celular} aria-hidden="true">
        <img src="/images/exemplo-vasos.webp" alt="" loading="lazy" decoding="async" />
        <b>Ateliê da Esquina</b>
        <span>Cerâmica feita à mão, no seu bairro</span>
        <i className={s.principal}><Risco nome="conversa" />Chamar no WhatsApp</i>
        <i><Risco nome="local" />Como chegar</i>
        <i><Risco nome="preco" />Serviços e preços</i>
        <i><Risco nome="estrela" />Avaliações do Google</i>
      </div>
      <figcaption>Exemplo com negócio fictício</figcaption>
    </figure>
  )
}
