import SiteNav from "@/components/SiteNav"
import SmoothScroll from "@/components/SmoothScroll"
import RodapeLocal from "@/components/local/RodapeLocal"
import { CAMINHO, WHATSAPP } from "@/content/negocio-local"
import n from "./negocio-local.module.css"
import s from "./privacidade.module.css"

/* Política de privacidade (30/11/2026, LGPD). Cobre os formulários do site, o
   cadastro dos materiais e, desde 27/12/2026, a /negocio-local, o serviço
   que ela vende e as ferramentas de medição. Só em português. Mudou o que o
   site coleta, muda aqui.

   `local`: a mesma política em /negocio-local/privacidade (27/12, pedido do
   Rodrigo), com o cabeçalho e o rodapé da página de venda. */

function Texto() {
  return (
    <>
      <div className={s.bloco}>
        <h2 className={s.h}>Quem cuida dos dados</h2>
        <p>RODRIGO DE MORAES BARROS BONDIOLI LTDA, CNPJ 47.226.809/0001-08, São Paulo, SP. Quem responde é o próprio Rodrigo Bondioli.</p>
        <p>Pra qualquer pedido sobre os seus dados, escreva pra <a href="mailto:hello@rodrigobondioli.com">hello@rodrigobondioli.com</a> ou chame no <a href={`https://wa.me/${WHATSAPP}`}>WhatsApp</a>.</p>
      </div>

      <div className={s.bloco}>
        <h2 className={s.h}>Quando você só navega</h2>
        <p>O site usa Google Analytics, Microsoft Clarity e Pixel da Meta. Eles registram as páginas que você abre, de onde você veio, o tipo de aparelho e a região aproximada. O Clarity também grava os cliques e a rolagem na página, pra eu ver onde o site confunde.</p>
        <p>Pra isso, eles recebem o seu endereço IP e guardam cookies no seu navegador. O do Pixel dura cerca de 3 meses; os do Clarity, até 1 ano; os do Google e da Microsoft, até 13 meses. Você pode apagar ou bloquear os cookies no navegador: o site continua funcionando, só os materiais podem pedir o cadastro de novo.</p>
        <p>Uso isso pra melhorar as páginas e medir anúncios. Os vídeos são do YouTube, que também recebe dados quando um vídeo carrega.</p>
      </div>

      <div className={s.bloco}>
        <h2 className={s.h}>Quando você me chama no WhatsApp ou por e-mail</h2>
        <p>Recebo o seu nome, o seu número ou e-mail e o que você escrever. Uso pra te responder e, se fizer sentido, montar a proposta. A conversa passa pelo WhatsApp, que é da Meta.</p>
      </div>

      <div className={s.bloco}>
        <h2 className={s.h}>Quando você contrata a Estrutura de Presença Local</h2>
        <p>Pra fazer o serviço, recebo os dados do negócio (nome, endereço, horário, serviços e preços), fotos e vídeos, o que você conta na entrevista e os acessos ao Google, ao Instagram, ao WhatsApp Business e à Meta. Também ficam comigo os dados do contrato, da cobrança e da nota fiscal.</p>
        <p>As fotos, os vídeos e os arquivos podem ficar guardados em serviços de armazenamento na nuvem.</p>
        <p>Não peço senha por mensagem. Os acessos servem só pra executar o que foi combinado. A campanha roda na sua conta de anúncios, e o pagamento da verba é cadastrado por você, direto na Meta.</p>
        <p>Se uma foto ou um vídeo mostrar outras pessoas, me mande só o que elas autorizaram usar.</p>
      </div>

      <div className={s.bloco}>
        <h2 className={s.h}>Quando você preenche um formulário</h2>
        <p><b>Contato:</b> nome, e-mail e mensagem, que chegam pra mim por e-mail.</p>
        <p><b>Página para founders:</b> e-mail, a fase do seu produto, onde ele trava (se quiser responder), de onde você chegou e a data em que aceitou receber os e-mails.</p>
        <p><b>Materiais dos vídeos:</b> nome, e-mail, WhatsApp, a data em que você aceitou, quais materiais abriu e quando, e de onde chegou. Um cookie guarda o seu acesso por 1 ano, só pra você não preencher de novo. O seu IP não fica gravado nesse cadastro.</p>
        <p><b>Links de parceiros nos materiais:</b> a campanha, o material, a data e se quem clicou já tinha cadastro, sem o seu nome nem o seu IP. O parceiro só recebe de mim o total de cliques.</p>
      </div>

      <div className={s.bloco}>
        <h2 className={s.h}>O que me autoriza a usar</h2>
        <p><b>Contrato:</b> pra responder o seu pedido de proposta e fazer o serviço.</p>
        <p><b>Consentimento:</b> pra mandar materiais e novidades. Você pode voltar atrás quando quiser.</p>
        <p><b>Obrigação legal:</b> pra guardar contrato e nota fiscal.</p>
        <p><b>Legítimo interesse:</b> pra responder contatos, proteger o site e medir o uso das páginas.</p>
      </div>

      <div className={s.bloco}>
        <h2 className={s.h}>Com quem os dados ficam</h2>
        <p>Não vendo os seus dados. Eles passam pelos serviços que fazem o site e o trabalho funcionar:</p>
        <p><b>Hostinger</b>, onde o site roda. <b>Resend</b>, que envia os e-mails e guarda os contatos. <b>Neon</b>, o banco de dados do cadastro dos materiais. <b>Google</b>, <b>Microsoft</b> e <b>Meta</b>, pelas ferramentas de medição e pelas plataformas do seu negócio.</p>
        <p>A Meta e o Google podem usar os dados de navegação nos anúncios deles, conforme as regras de cada um. Parte dessas empresas guarda dados fora do Brasil, principalmente nos Estados Unidos.</p>
      </div>

      <div className={s.bloco}>
        <h2 className={s.h}>Por quanto tempo</h2>
        <p>Os contatos de e-mail e o cadastro dos materiais ficam enquanto você quiser receber as novidades. Contrato e nota fiscal ficam pelo prazo que a lei exige.</p>
        <p>Os acessos que você me deu são removidos em até 30 dias depois da entrega. As conversas, as fotos e os materiais que você me mandou ficam guardados por até 6 meses. Com o acompanhamento mensal, os dois prazos contam do fim dele.</p>
      </div>

      <div className={s.bloco}>
        <h2 className={s.h}>Os seus direitos</h2>
        <p>A Lei Geral de Proteção de Dados (Lei 13.709/2018) garante que você pode saber se tenho dados seus, ver, corrigir, apagar, levar pra outro serviço, ser contra um uso e retirar o consentimento. É só pedir pelo e-mail ou pelo WhatsApp acima. Posso confirmar a sua identidade antes de responder.</p>
        <p>Todo e-mail de novidades tem um link pra sair; no WhatsApp, é só dizer que não quer mais. Se a minha resposta não resolver, você pode reclamar na Autoridade Nacional de Proteção de Dados (ANPD).</p>
      </div>

      <div className={s.bloco}>
        <h2 className={s.h}>Se esta política mudar</h2>
        <p>A versão nova entra nesta página, com a data atualizada.</p>
      </div>

      <p className={s.data}>Atualizada em 27 de dezembro de 2026.</p>
    </>
  )
}

export default function Privacidade({ local = false }: { local?: boolean }) {
  if (local) return (
    <>
      <SmoothScroll />
      <SiteNav brandHref={CAMINHO} lang="pt" simples />
      <main id="conteudo" tabIndex={-1} className={n.pagina}>
        <section className={`section ${n.abertura}`}>
          <div className={n.coluna}>
            <p className={n.rotulo}><span>Presença digital <b>para negócios locais</b></span></p>
            <div className={s.text}>
              <h1 className="h3 page-title">Política de privacidade</h1>
              <Texto />
            </div>
          </div>
        </section>
        <RodapeLocal />
      </main>
    </>
  )

  return (
    <>
      <SmoothScroll />
      <SiteNav lang="pt" semIdioma semMenu />

      <main id="conteudo" tabIndex={-1}>
        <section className={`section page-top ${s.body}`}>
          <div className={`container grid`}>
            <div className={s.text}>
              <p className={s.label}>Privacidade</p>
              <h1 className="h3 page-title">Política de privacidade</h1>
              <Texto />
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
