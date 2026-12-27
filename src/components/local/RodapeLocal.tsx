import Redes from "@/components/Redes"
import { CAMINHO } from "@/content/negocio-local"
import s from "./RodapeLocal.module.css"

/** O rodapé da /negocio-local e das páginas que moram embaixo dela. As redes
 *  ficam nele; com margem de sobra à esquerda, vão pro pé da tela.
 *  A ficha da empresa é a que o Decreto 7.962/2013, art. 2º, pede; o
 *  endereço ficou de fora por decisão do Rodrigo (27/12/2026). */
export default function RodapeLocal() {
  return (
    <footer className={`section ${s.rodape}`}>
      <div className={s.nome}>
        <p>Estrutura de Presença Local, por Rodrigo Bondioli</p>
        <Redes className={s.redes} />
      </div>
      <dl className={s.empresa}>
        <div><dt>Empresa</dt><dd>Rodrigo de Moraes Barros Bondioli Ltda</dd></div>
        <div><dt>CNPJ</dt><dd>47.226.809/0001-08</dd></div>
        <div><dt>Contato</dt><dd><a href="mailto:hello@rodrigobondioli.com">hello@rodrigobondioli.com</a></dd></div>
        <div><dt>Dados</dt><dd><a href={`${CAMINHO}/privacidade`}>Política de privacidade</a></dd></div>
      </dl>
      <p className={s.direitos}>© 2026 Rodrigo Bondioli. Todos os direitos reservados.</p>
    </footer>
  )
}
