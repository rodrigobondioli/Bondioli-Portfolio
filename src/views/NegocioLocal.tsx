import Brands from "@/components/Brands"
import SiteNav from "@/components/SiteNav"
import SmoothScroll from "@/components/SmoothScroll"
import PillButton from "@/components/PillButton"
import Cena from "@/components/local/Cena"
import Colagem from "@/components/local/Colagem"
import Icone, { Certo, Errado } from "@/components/local/Icone"
import VagaVideo from "@/components/local/VagaVideo"
import Risco from "@/components/local/Risco"
import Perguntas from "@/components/local/Perguntas"
import BotaoFixo from "@/components/local/BotaoFixo"
import RodapeLocal from "@/components/local/RodapeLocal"
import ProjectShowcase from "@/components/ProjectShowcase"
import StripReveal from "@/components/StripReveal"
import VideoForaDaTela from "@/components/VideoForaDaTela"
import { SHOWCASE } from "@/content/showcase"
import {
  CAMINHO, CONHECER, contato, DEPOIS, DESTAQUE, DORES, DUVIDA, EXTRAS, FALAR, FICHA, INCLUSO,
  FOTOS_ROUPA, ITENS, ITENS_VISTOS, NUMEROS, PASSOS, PILHAS, PRECO, PUBLICO, QUERO, WHATSAPP,
} from "@/content/negocio-local"
import s from "./negocio-local.module.css"

/**
 * /negocio-local (26/12/2026): a página de vendas da Estrutura de Presença
 * Local. A ordem das seções é a da página do Estêvão Soares, que o
 * Rodrigo escolheu pela clareza da oferta: abertura com vídeo, desafios,
 * comparação, passos, conteúdo, pra quem é, quem faz, oferta, perguntas e
 * fecho. Peças, tokens e tema são os do site; as microinterações seguem o
 * espírito do site do Orbness (demonstrar mexendo, não descrever).
 *
 * Texto e contatos: src/content/negocio-local.ts.
 */

const i = (n: number) => ({ "--i": n }) as React.CSSProperties

/** Título à esquerda e apoio à direita, como as linhas de projeto da /work. */
function Cabeca({ id, titulo, apoio, children }: { id: string; titulo: string; apoio?: "linha" | "terceira"; children?: React.ReactNode }) {
  return (
    <header className={apoio ? `${s.cabeca} ${s[apoio]}` : s.cabeca}>
      <h2 id={id} className="h3">{titulo}</h2>
      {children ? <p>{children}</p> : null}
    </header>
  )
}

/** Uma linha de ação. Os ids "convite-topo" e "convite-fim" são o começo e o
 *  fim do trecho do BotaoFixo. */
function Botoes({ id, children }: { id?: string; children: React.ReactNode }) {
  return <div id={id} className={s.botoes}>{children}</div>
}

export default function NegocioLocal() {
  const comprar = contato(QUERO)
  return (
    <>
      <SmoothScroll />
      <SiteNav lang="pt" simples />
      <VideoForaDaTela />

      <main id="conteudo" tabIndex={-1} className={s.pagina}>
        {/* Abertura */}
        <section className={`section ${s.abertura}`}>
          <div className={s.coluna}>
            <p className={s.rotulo}><span>Presença digital <b>para negócios locais</b></span> <span>Pronto em 7 dias</span></p>
            <h1 className="h2">Se alguém procurar seu serviço no Google ou no ChatGPT, seu negócio aparece?</h1>
            <p className={s.apoio}>
              Eu monto sua presença digital em 7 dias: Google, Instagram, página, WhatsApp e anúncio. Quem já está procurando te acha mais fácil, e a venda pode ser sua.
            </p>
            <Botoes id="convite-topo">
              <PillButton href={contato(FALAR)}>Falar comigo no WhatsApp</PillButton>
              <PillButton href="#passos" secundario>Ver como funciona</PillButton>
            </Botoes>
            <p className={s.condicoes}>{"Preço fechado\u00a0· Sem mensalidade\u00a0· Você aprova antes de ir ao ar"}</p>
            <div className={s.video}><VagaVideo /></div>
            <dl className={s.ficha}>
              {FICHA.map((f) => <div key={f.rotulo}><dt>{f.rotulo}</dt><dd>{f.valor}</dd></div>)}
            </dl>
          </div>
        </section>

        {/* Os desafios */}
        <section className="section" aria-labelledby="desafios">
          <div className={s.coluna}>
            <Cabeca id="desafios" titulo="Seu serviço é bom. O cliente é que não te encontra." apoio="terceira">
              Isso não se resolve postando mais. <em>Se resolve com a informação certa onde o cliente já está procurando.</em>
            </Cabeca>
            <Cena className={s.dores}>
              {DORES.map((d, n) => (
                <div key={d.titulo} className={s.dor} data-anima="" style={i(n)}>
                  <Icone nome={d.icone} />
                  <h3>{d.titulo}</h3>
                  <p>{d.texto}</p>
                </div>
              ))}
            </Cena>
          </div>
        </section>

        {/* A comparação */}
        <section className="section" aria-labelledby="diferenca">
          <div className={s.coluna}>
            <Cabeca id="diferenca" titulo={"Não\u00a0é mais uma agência de\u00a0marketing. É\u00a0estrutura\u00a0pronta."}>
              Agência genérica atende todo mundo do mesmo jeito. <em>Eu sou especialista em negócio local: entrega fechada, com começo, meio, fim e alguém de verdade respondendo por ela.</em>
            </Cabeca>
            <Cena className={s.pilhas}>
              {(["comum", "pacote"] as const).map((k) => (
                <div key={k} className={s[k]}>
                  <ul className={s.pilha}>
                    {PILHAS[k].blocos.map((b, n, todos) => (
                      <li key={b} style={{ ...i(todos.length - 1 - n), "--w": n } as React.CSSProperties}><span>{b}</span></li>
                    ))}
                  </ul>
                  <h3>{PILHAS[k].titulo}</h3>
                  <p>{PILHAS[k].legenda}</p>
                  <ul className={s.pares}>
                    {PILHAS[k].itens.map((t) => <li key={t}>{k === "pacote" ? <Certo /> : <Errado />}{t}</li>)}
                  </ul>
                </div>
              ))}
            </Cena>
          </div>
        </section>

        {/* Os passos */}
        <section className="section" aria-labelledby="passos">
          <div className={s.coluna}>
            <Cabeca id="passos" titulo={"Três\u00a0passos\u00a0simples. Você\u00a0aprova, eu\u00a0executo."} apoio="terceira">
              Confirmação em minutos, primeira entrega em 24h e <em>tudo funcionando em uma semana.</em>
            </Cabeca>
            <div className={s.passos}>
              {PASSOS.map((p, n) => (
                <Cena key={p.titulo} className={s.passo} style={i(n)}>
                  <div className={s.passoTexto}>
                    <p>{p.quando}</p>
                    <h3>{p.titulo}</h3>
                    <p>{p.texto}</p>
                  </div>
                  <div className={s.passoCena}><Colagem passo={n} /></div>
                </Cena>
              ))}
            </div>
          </div>
        </section>

        {/* O depois */}
        <section className="section" aria-labelledby="depois">
          <div className={s.coluna}>
            <Cabeca id="depois" titulo={"No dia 8, o caminho até\u00a0você está\u00a0pronto."} />
            <Cena className={s.publico}>
              {DEPOIS.map((d, n) => (
                <div key={d.titulo} style={i(n)}>
                  <h3>{d.titulo}</h3>
                  <p>{d.texto}</p>
                  <p className={s.pecas}>{d.pecas}</p>
                </div>
              ))}
            </Cena>
          </div>
        </section>

        {/* O pacote */}
        <section className="section" aria-labelledby="pacote">
          <div className={s.coluna}>
            <Cabeca id="pacote" titulo="O que você recebe, item por item">
              Escopo fechado. Preço fechado. Data fechada.
            </Cabeca>
            <Cena className={`on-accent ${s.destaque}`}>
              <h3>{DESTAQUE.titulo}</h3>
              <p>{DESTAQUE.chamada}</p>
              <ul className={s.rotulos}>{DESTAQUE.itens.map((x, j) => <li key={x.texto} style={i(j)}><Risco nome={x.icone} />{x.texto}</li>)}</ul>
            </Cena>
            {ITENS.map((item) => (
              <Cena key={item.titulo} className={s.item}>
                <div>
                  <h3>{item.titulo}</h3>
                  <p>{item.chamada}</p>
                </div>
                <ul className={s.rotulos}>{item.itens.map((x, j) => <li key={x.texto} style={i(j)}><Risco nome={x.icone} />{x.texto}</li>)}</ul>
              </Cena>
            ))}
            <Botoes><PillButton href={contato(ITENS_VISTOS)}>Quero essa estrutura</PillButton></Botoes>
          </div>
        </section>

        {/* Pra quem é */}
        <section className="section" aria-labelledby="publico">
          <div className={s.coluna}>
            <Cabeca id="publico" titulo="Para quem é" apoio="linha">
              Negócios que já funcionam bem no boca a boca, <em>mas não querem mais depender só da sorte ou do movimento da rua.</em>
            </Cabeca>
            <Cena className={s.publico}>
              {PUBLICO.map((p, n) => (
                <div key={p.titulo} style={i(n)}>
                  <h3>{p.titulo}</h3>
                  <p>{p.texto}</p>
                </div>
              ))}
            </Cena>
            <div className={s.online}>
              <p>Atendimento 100% online, em todo o Brasil.</p>
              <p>Pra negócio que já atende e pode investir uns R$ 30 por dia em anúncio. Não é pra quem ainda está tirando a ideia do papel.</p>
            </div>
          </div>
        </section>

        {/* Quem faz */}
        <section className="section" aria-labelledby="quem">
          <div className={s.coluna}>
            <Cena className={s.quem}>
              <StripReveal className={s.foto}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/rodrigo-palestra.webp" alt="Rodrigo Bondioli dando uma palestra" width={760} height={950} loading="lazy" />
              </StripReveal>
              <div className={s.bio}>
                <header>
                  <h2 id="quem" className="h3"><q>Minha estratégia trabalhando pelo&nbsp;seu&nbsp;negócio.</q></h2>
                  <p className={s.grande}>Rodrigo Bondioli</p>
                </header>
                <div>
                  <p>Passei pela W/Brasil e pela McCann, liderei o design da Americanas.com, do Shoptime e da Netshoes e ganhei uma Prata no Cannes Lions, o maior prêmio da publicidade no mundo.</p>
                  <p>Também já estive do seu lado do balcão: montei do zero a Tattoaria, meu estúdio de tatuagem, que saiu na Veja São Paulo e na Pequenas Empresas &amp;&nbsp;Grandes Negócios, na revista e no programa da Globo. Sei o que é depender de cliente entrando pela porta.</p>
                  <p>Hoje junto as duas coisas: a experiência das grandes marcas e a de dono, no seu negócio.</p>
                </div>
              </div>
            </Cena>
            <dl className={`${s.ficha} ${s.numeros}`}>
              {NUMEROS.map((n) => <div key={n.valor}><dd>{n.valor}</dd><dt>{n.rotulo}</dt></div>)}
            </dl>
            <Brands label="Marcas com que já trabalhei" />
            <Botoes><PillButton href={contato(CONHECER)} secundario>Falar direto comigo</PillButton></Botoes>
          </div>
        </section>

        {/* O caso */}
        <section className="section" aria-labelledby="caso">
          <div className={s.coluna}>
            <div className={s.caso}>
              <h2 id="caso">Caso real</h2>
              <ProjectShowcase
                slug="tattoaria"
                name="Tattoaria"
                services="Positioning • Brand • Growth"
                images={SHOWCASE.tattoaria}
                linked
                destino={`${CAMINHO}/tattoaria`}
                chamada="Ver o caso"
                altsFlip={FOTOS_ROUPA}
                lang="pt"
              />
              <Botoes><PillButton href={`${CAMINHO}/tattoaria`} secundario className={s.verCaso}>Ver o caso</PillButton></Botoes>
            </div>
          </div>
        </section>

        {/* A oferta */}
        <section className="section" id="preco" aria-labelledby="oferta">
          <div className={s.coluna}>
            <Cabeca id="oferta" titulo={"Estrutura de Presença\u00a0Local: tudo\u00a0pronto\u00a0em 7\u00a0dias. Um\u00a0preço\u00a0só."} />
            <Cena className={`on-accent ${s.oferta}`}>
              <div>
                <h3>O que está incluso</h3>
                <ul className={s.lista}>{INCLUSO.map((t, n) => <li key={t} style={i(n)}><Certo />{t}</li>)}</ul>
              </div>
              <div>
                <p className={s.miudo}>Valor fechado</p>
                <p className={s.valor}>{PRECO}</p>
                <p>à vista no Pix, ou <b>3x de R$ 1.097</b> no cartão (total de R$ 3.291)</p>
                <PillButton href={comprar}>Quero essa estrutura</PillButton>
                {/* sem o número, o botão abre um e-mail: não prometer o WhatsApp */}
                <p>{WHATSAPP ? "Abre o WhatsApp. " : ""}A gente conversa antes de você pagar.</p>
                <p className={s.miudo}>Pagamento único, sem mensalidade obrigatória. A verba de anúncio não está inclusa: você paga direto na sua conta do Meta Ads (sugestão: R$ 30/dia).</p>
              </div>
            </Cena>
            <div className={s.garantia}>
              <h3>Garantia de entrega em 7 dias</h3>
              <p>
                Garanto os seis itens executados e conferidos em até 7 dias, contados da nossa conversa de alinhamento e dos acessos liberados.
                Se eu não fizer a minha parte nesse prazo, devolvo o valor. Número de clientes ou indicação da IA, ninguém honesto garante.
              </p>
            </div>
            <div className={s.extras}>
              <h3>Depois da estrutura pronta, se fizer sentido</h3>
              <Cena className={s.cartoes}>
                {EXTRAS.map((e, n) => (
                  <div key={e.titulo} style={i(n)}>
                    <h4>{e.titulo}</h4>
                    <p>{e.texto}</p>
                    <p className={s.condicao}><b>{e.preco}</b>{e.quando}</p>
                  </div>
                ))}
              </Cena>
            </div>
          </div>
        </section>

        {/* Perguntas */}
        <section className="section" aria-labelledby="perguntas">
          <div className={s.coluna}>
            <Cabeca id="perguntas" titulo="Perguntas frequentes" />
            <Perguntas />
          </div>
        </section>

        {/* Fecho */}
        <section id="convite-fim" className={`section ${s.fecho}`} aria-labelledby="fecho">
          <div className={s.coluna}>
            <h2 id="fecho" className="h3">Seu concorrente já aparece. Falta você.</h2>
            <Botoes>
              <PillButton href={comprar}>Quero essa estrutura</PillButton>
              <PillButton href={contato(DUVIDA)} secundario>Tirar uma dúvida comigo</PillButton>
            </Botoes>
          </div>
        </section>

        <RodapeLocal />
      </main>

      <BotaoFixo href={comprar}>Quero essa estrutura</BotaoFixo>
    </>
  )
}
