import SiteNav from "@/components/SiteNav"
import SmoothScroll from "@/components/SmoothScroll"
import PillButton from "@/components/PillButton"
import Brands from "@/components/Brands"
import Cena from "@/components/local/Cena"
import Icone, { Certo } from "@/components/local/Icone"
import VagaVideo from "@/components/local/VagaVideo"
import TesteIA from "@/components/local/TesteIA"
import VinhetaDoItem from "@/components/local/Vinhetas"
import Perguntas from "@/components/local/Perguntas"
import BotaoFixo from "@/components/local/BotaoFixo"
import {
  contato, DESTAQUE, DORES, DUVIDA, E_PRA_VOCE, EXTRAS, FICHA, INCLUSO, ITENS,
  NAO_E_PRA_VOCE, PASSOS, PILHAS, PRECO, PUBLICO, QUERO,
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

function Cabeca({ id, titulo, larga, children }: { id: string; titulo: string; larga?: boolean; children?: React.ReactNode }) {
  return (
    <header className={s.cabeca} data-larga={larga || undefined}>
      <h2 id={id} className="h2">{titulo}</h2>
      {children ? <p>{children}</p> : null}
    </header>
  )
}

export default function NegocioLocal() {
  const comprar = contato(QUERO)
  return (
    <>
      <SmoothScroll />
      <SiteNav lang="pt" simples />

      <main id="conteudo" tabIndex={-1} className={s.pagina}>
        {/* Abertura */}
        <section className={`section ${s.abertura}`}>
          <div className={s.coluna}>
            <svg className={s.pino} viewBox="0 0 96 96" width="96" height="96" fill="none" aria-hidden="true">
              <ellipse cx="48" cy="76" rx="14" ry="5" /><ellipse cx="48" cy="76" rx="28" ry="10" /><ellipse cx="48" cy="76" rx="42" ry="15" />
              <g><path d="M48 76C32 56 26 48 26 36a22 22 0 0 1 44 0c0 12-6 20-22 40z" /><circle cx="48" cy="36" r="8" /></g>
            </svg>
            <p className={s.rotulo}>Presença digital para negócios locais · Pronto em 7 dias</p>
            <h1 className="h2">Se alguém procurar pelo seu serviço no ChatGPT, seu negócio aparece?</h1>
            <p className={s.apoio}>
              Hoje quem quer comprar pergunta nas buscas e nas IAs e escolhe outro no seu lugar. Eu deixo seu negócio fácil de achar por quem já está procurando.
            </p>
            <div className={s.video}><VagaVideo /></div>
            <dl className={s.ficha}>
              {FICHA.map((f) => <div key={f.rotulo}><dt>{f.rotulo}</dt><dd>{f.valor}</dd></div>)}
            </dl>
          </div>
        </section>

        {/* Os desafios */}
        <section className="section" aria-labelledby="desafios">
          <div className={s.coluna}>
            <Cabeca id="desafios" titulo="Seu serviço é bom. O cliente é que não te encontra.">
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
            <Cabeca id="diferenca" larga titulo={"Não\u00a0é\u00a0agência. Não\u00a0é\u00a0curso. É\u00a0estrutura\u00a0pronta."}>
              Curso te deixa sozinho com a aula. Agência te prende em mensalidade sem fim. <em>Aqui você tem uma entrega fechada, com começo, meio, fim — e alguém de verdade respondendo por ela.</em>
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
                    {PILHAS[k].itens.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </div>
              ))}
            </Cena>
          </div>
        </section>

        {/* Os passos */}
        <section className="section" aria-labelledby="passos">
          <div className={s.larga}>
            <Cabeca id="passos" larga titulo={"Três\u00a0passos\u00a0simples. Você\u00a0aprova, eu\u00a0executo."}>
              Confirmação na hora, primeira entrega em 24h e <em>tudo funcionando em uma semana.</em>
            </Cabeca>
            <Cena className={s.passos}>
              {PASSOS.map((p, n) => (
                <div key={p.titulo} className={s.passo}>
                  <p className={s.dia}>{p.quando}</p>
                  {/* a semana inteira em cada cartão, com os dias daquele passo acesos */}
                  <div className={s.semana} aria-hidden="true">
                    {[1, 2, 3, 4, 5, 6, 7].map((d) => <i key={d} style={i(d)} data-aceso={(p.dias as readonly number[]).includes(d) || undefined}>{d}</i>)}
                  </div>
                  <div className={s.cena} aria-hidden="true">
                    {n === 0 ? (
                      <div className={s.avisos}><span><b>E-mail</b>Pagamento confirmado</span><span><b>WhatsApp</b>Vamos começar?</span></div>
                    ) : n === 1 ? (
                      <div className={s.tarefas}>{["Google", "Instagram", "Página", "WhatsApp"].map((t, j) => <span key={t} style={i(j)}>{t}<b><Certo />Aprovado</b></span>)}</div>
                    ) : (
                      <div className={s.radar}><i /><i /><i /><b>No ar</b></div>
                    )}
                  </div>
                  <h3>{p.titulo}</h3>
                  <p>{p.texto}</p>
                </div>
              ))}
            </Cena>
          </div>
        </section>

        {/* O pacote */}
        <section className="section" aria-labelledby="pacote">
          <div className={s.larga}>
            <Cabeca id="pacote" titulo="O que você recebe, item por item">
              Escopo fechado. Preço fechado. Data fechada.
            </Cabeca>
            <div className={`on-accent ${s.destaque}`}>
              <div>
                <p className={s.miudo}>1 · O diferencial</p>
                <h3 className="h2">{DESTAQUE.titulo}</h3>
                <p className={s.grande}>{DESTAQUE.chamada}</p>
                <p>{DESTAQUE.texto}</p>
                <ul className={s.lista}>{DESTAQUE.itens.map((t) => <li key={t}><Certo />{t}</li>)}</ul>
              </div>
              <TesteIA />
            </div>
            {ITENS.map((item, n) => (
              <Cena key={item.titulo} className={s.item}>
                <div>
                  <p className={s.miudo}>{n + 2}</p>
                  <h3 className={s.nome}>{item.titulo}</h3>
                  <p className={s.cinza}>{item.chamada}</p>
                </div>
                <div>
                  <ul className={s.lista}>{item.itens.map((t) => <li key={t}><Certo />{t}</li>)}</ul>
                  {item.nota ? <p className={s.miudo}>{item.nota}</p> : null}
                </div>
                <VinhetaDoItem qual={item.vinheta} />
              </Cena>
            ))}
          </div>
        </section>

        {/* Pra quem é */}
        <section className="section" aria-labelledby="publico">
          <div className={s.coluna}>
            <Cabeca id="publico" titulo="Feito pro dono. Não pra aluno." />
            <Cena className={s.publico}>
              {PUBLICO.map((p, n) => (
                <div key={p.titulo} className={s.dor} data-anima="" style={i(n)}>
                  <Icone nome={p.icone} tamanho={48} />
                  <h3>{p.titulo}</h3>
                  <p>{p.texto}</p>
                </div>
              ))}
            </Cena>
            <div className={s.simnao}>
              <div><h3>É pra você se</h3><ul className={s.lista}>{E_PRA_VOCE.map((t) => <li key={t}><Certo />{t}</li>)}</ul></div>
              <div className={s.cinza}><h3>Não é pra você se</h3><ul className={s.lista}>{NAO_E_PRA_VOCE.map((t) => <li key={t}><i aria-hidden="true" />{t}</li>)}</ul></div>
            </div>
          </div>
        </section>

        {/* Quem faz */}
        <section className="section" aria-labelledby="quem">
          <div className={s.coluna}>
            <Cena className={s.quem}>
              <div className={s.foto}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/rodrigo-palestra.webp" alt="Rodrigo Bondioli dando uma palestra" width={760} height={950} loading="lazy" />
              </div>
              <div className={s.bio}>
                <h2 id="quem" className="h2">Quem faz sou eu.</h2>
                <p className={s.grande}>Você não compra curso, nem contrata agência. Recebe a solução pronta e sabe quem responde por ela.</p>
                <p>
                  Sou Rodrigo Bondioli, diretor criativo, com mais de 20 anos de marcas e campanhas que vendem. Fui head de design da
                  Americanas.com, do Shoptime e da Netshoes. Também criei o canal Fala Bondioli, sobre IA aplicada a negócios. Quem fala com você sou eu.
                </p>
              </div>
            </Cena>
            <dl className={`${s.ficha} ${s.numeros}`}>
              <div><dd>20+ anos</dd><dt>de publicidade, branding e digital</dt></div>
              <div><dd>Cannes Lions</dd><dt>Prata em Cyber, 2014</dt></div>
              <div><dd>Clio Awards</dd><dt>2009</dt></div>
            </dl>
            <Brands label="Marcas com que já trabalhei" />
          </div>
        </section>

        {/* A oferta */}
        <section className="section" id="preco" aria-labelledby="oferta">
          <div className={s.coluna}>
            <Cabeca id="oferta" larga titulo={"Estrutura de Presença\u00a0Local: tudo\u00a0pronto\u00a0em 7\u00a0dias. Um\u00a0preço\u00a0só."} />
            <Cena className={`on-accent ${s.oferta}`} data-convite="">
              <div>
                <h3>O que está incluso</h3>
                <ul className={s.lista}>{INCLUSO.map((t, n) => <li key={t} style={i(n)}><Certo />{t}</li>)}</ul>
              </div>
              <div>
                <p className={s.miudo}>Preço de lançamento</p>
                <p className={s.valor}>{PRECO}</p>
                <p>à vista no Pix, ou <b>3x de R$ 1.097</b> no cartão</p>
                <PillButton href={comprar}>Quero o pacote pro meu negócio</PillButton>
                <p className={s.miudo}>Pagamento único, sem mensalidade obrigatória. A verba de anúncio não está inclusa: você paga direto na sua conta do Meta Ads (sugestão: R$ 30/dia).</p>
              </div>
            </Cena>
            <div className={s.garantia}>
              <h3>Garantia de entrega em 7 dias</h3>
              <p>
                Garanto os seis itens executados e conferidos em até 7 dias, contados da nossa conversa inicial e dos acessos liberados.
                Se eu não fizer a minha parte nesse prazo, devolvo o valor. Número de clientes ou indicação da IA, ninguém honesto garante.
              </p>
            </div>
            <div className={s.extras}>
              <h3>Extras, só se fizer sentido</h3>
              <ul>
                {EXTRAS.map((e) => <li key={e.titulo}><b>{e.titulo}</b><span>{e.texto}</span><span>{e.preco}</span></li>)}
              </ul>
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
        <section className={`section ${s.fecho}`} aria-labelledby="fecho">
          <div className={s.coluna} data-convite="">
            <h2 id="fecho" className="h2">Seu concorrente já aparece. Falta você.</h2>
            <PillButton href={comprar}>{`Quero o pacote | ${PRECO}`}</PillButton>
            <p className={s.miudo}><a href={contato(DUVIDA)}>Ainda tenho uma dúvida</a></p>
          </div>
        </section>

        <footer className={`section ${s.rodape}`}>
          <span>Estrutura de Presença Local, por Rodrigo Bondioli</span>
          <span><a href="mailto:hello@rodrigobondioli.com">hello@rodrigobondioli.com</a> <a href="/privacidade">Política de privacidade</a></span>
        </footer>
      </main>

      <BotaoFixo href={comprar}>{`Quero o pacote | ${PRECO}`}</BotaoFixo>
    </>
  )
}
