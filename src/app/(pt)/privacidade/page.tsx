import type { Metadata } from "next"
import SiteNav from "@/components/SiteNav"
import SmoothScroll from "@/components/SmoothScroll"
import { SITE } from "@/i18n"
import s from "./privacidade.module.css"

/* Aviso de privacidade (30/11/2026, LGPD): a aplicação de founders e, desde
   18/12/2026, o cadastro dos materiais dos vídeos. Só em português, como
   as duas páginas. Escrito pra ser lido: o que é coletado,
   pra quê, onde fica, como sair. */

export const metadata: Metadata = {
  title: { absolute: "Rodrigo Bondioli · Privacidade" },
  description: "Como os dados dos formulários do site são usados e guardados.",
  alternates: { canonical: `${SITE}/privacidade` },
}

export default function Privacidade() {
  return (
    <>
      <SmoothScroll />
      <SiteNav lang="pt" semIdioma semMenu />

      <main id="conteudo" tabIndex={-1}>
        <section className={`section page-top ${s.body}`}>
          <div className={`container grid`}>
            <div className={s.text}>
              <p className={s.label}>Privacidade</p>
              <h1 className="h3 page-title">Como seus dados são usados</h1>

              <div className={s.bloco}>
                <h2 className={s.h}>Quem cuida dos dados</h2>
                <p>
                  Rodrigo Bondioli. Pra qualquer pedido sobre os seus dados,
                  escreva pra{" "}
                  <a href="mailto:hello@rodrigobondioli.com">hello@rodrigobondioli.com</a>.
                </p>
              </div>

              <div className={s.bloco}>
                <h2 className={s.h}>O que é coletado</h2>
                <p>
                  Quando você preenche o formulário da página para founders: o
                  seu e-mail, a fase do seu produto, onde você sente que ele
                  trava (se quiser responder), de onde você chegou à página
                  (Instagram, YouTube ou outro site, pelo link ou pelo
                  navegador) e a data em que você aceitou receber os e-mails.
                </p>
                <p>
                  Quando você se cadastra pra pegar o material de um vídeo: nome,
                  e-mail, WhatsApp, a data em que você aceitou, quais materiais
                  você abriu e quando, e de onde você chegou (o link do vídeo ou
                  o site que mandou). Um cookie guarda o seu acesso por 1 ano,
                  só pra você não preencher de novo. O número do seu IP não
                  fica gravado nesse cadastro.
                </p>
                <p>
                  Quando você clica num link de parceiro nas páginas de
                  materiais: a campanha, o material em que você estava, a data e
                  se quem clicou já tinha cadastro, sem o seu nome nem o seu IP.
                  O parceiro só recebe de mim o total de cliques.
                </p>
              </div>

              <div className={s.bloco}>
                <h2 className={s.h}>Pra quê</h2>
                <p>
                  Pra eu ler a sua aplicação, te responder por e-mail e mandar
                  os meus e-mails. No cadastro dos materiais, pra liberar o que
                  você pediu, mandar materiais e novidades por e-mail e WhatsApp
                  e saber quais vídeos ajudam mais. Nada é vendido nem repassado
                  a terceiros pra publicidade.
                </p>
              </div>

              <div className={s.bloco}>
                <h2 className={s.h}>Onde fica</h2>
                <p>
                  Na Resend, o serviço que guarda os contatos e envia os
                  e-mails, e na Neon, o banco de dados do cadastro dos materiais,
                  as duas com servidores nos Estados Unidos. O site roda na
                  Hostinger. Os dados ficam guardados enquanto você quiser
                  receber as novidades.
                </p>
              </div>

              <div className={s.bloco}>
                <h2 className={s.h}>Como sair</h2>
                <p>
                  Todo e-mail de novidades tem um link pra sair; no WhatsApp, é só
                  responder que não quer mais. Você também pode pedir pra ver, corrigir ou apagar os seus dados a qualquer momento pelo
                  e-mail acima, como garante a Lei Geral de Proteção de Dados
                  (Lei 13.709/2018).
                </p>
              </div>

              <p className={s.data}>Atualizado em 25 de dezembro de 2026.</p>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
