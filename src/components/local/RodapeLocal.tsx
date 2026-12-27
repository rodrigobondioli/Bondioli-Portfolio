import s from "./RodapeLocal.module.css"

/** O rodapé da /negocio-local e do caso que mora embaixo dela. */
export default function RodapeLocal() {
  return (
    <footer className={`section ${s.rodape}`}>
      <span>Estrutura de Presença Local, por Rodrigo Bondioli</span>
      <span><a href="mailto:hello@rodrigobondioli.com">hello@rodrigobondioli.com</a> <a href="/privacidade">Política de privacidade</a></span>
    </footer>
  )
}
