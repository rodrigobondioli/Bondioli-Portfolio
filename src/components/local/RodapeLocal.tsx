import Redes from "@/components/Redes"
import s from "./RodapeLocal.module.css"

/** O rodapé da /negocio-local e do caso que mora embaixo dela. As redes
 *  ficam nele; com margem de sobra à esquerda, vão pro pé da tela. */
export default function RodapeLocal() {
  return (
    <footer className={`section ${s.rodape}`}>
      <span>Estrutura de Presença Local, por Rodrigo Bondioli</span>
      <Redes className={s.redes} />
      <span><a href="mailto:hello@rodrigobondioli.com">hello@rodrigobondioli.com</a> <a href="/privacidade">Política de privacidade</a></span>
    </footer>
  )
}
