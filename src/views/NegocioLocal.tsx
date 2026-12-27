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
 * /negocio-local (26/12/2026): a página de vendas do Cliente Local no
 * Automático. A ordem das seções é a da página do Estêvão Soares, que o
 * Rodrigo escolheu pela clareza da oferta: abertura com vídeo, desafios,
 * comparação, passos, conteúdo, pra quem é, quem faz, oferta, perguntas e
 * fecho. Peças, tokens e tema são os do site; as microinterações seguem o
 * espírito do site do Orbness (demonstrar mexendo, não descrever).
 *
 * Texto e contatos: src/content/negocio-local.ts.
 */

const i = (n: number) => ({ "--i": n }) as React.CSSProperties

function Cabeca({ id, titulo, children }: { id: string; titulo: string; children?: React.ReactNode }) {
  return (
    <header className={s.cabeca}>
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
            <p className={s.rotulo}>Cliente Local no Automático</p>
            <h1 className="h2">Quando alguém pede uma indicação pro ChatGPT, ele indica o seu negócio?</h1>
            <p className={s.apoio}>
              Hoje o cliente pergunta no Google, no Instagram e nas IAs. Eu organizo sua presença pra ele encontrar você,
              com a informação certa. A montagem é toda minha e fica pronta em 7 dias.
            </p>
            <div className={s.video}><VagaVideo /></div>
            <div className={s.compra} data-convite="">
              <p className={s.preco}>{PRECO} <small>no Pix</small></p>
              <PillButton href={comprar}>Quero o pacote</PillButton>
              <p className={s.miudo}>Ou 3x de R$ 1.097 no cartão. Sem mensalidade obrigatória. Garantia de entrega em 7 dias.</p>
            </div>
            <dl className={s.ficha}>
              {FICHA.map((f) => <div key={f.rotulo}><dt>{f.rotulo}</dt><dd>{f.valor}</dd></div>)}
            </dl>
          </div>
        </section>

        {/* Os desafios */}
        <section className="section" aria-labelledby="desafios">
          <div className={s.coluna}>
            <Cabeca id="desafios" titulo="Seu serviço é bom. O cliente é que não te encontra.">
              Isso não se resolve postando mais. <em>Se resolve arrumando onde o cliente procura.</em>
            </Cabeca>
            <Cena luz className={s.dores}>
              {DORES.map((d, n) => (
                <div key={d.titulo} className={s.dor} data-luz="" data-anima="" style={i(n)}>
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
            <Cabeca id="diferenca" titulo="Não é agência. Não é curso. É produto pronto.">
              Curso vende aula pra você executar sozinho. Aqui <em>eu respondo pelo trabalho e você recebe cada peça pronta.</em>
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
                  <ul className={s.lista}>
                    {PILHAS[k].itens.map((t) => <li key={t}>{k === "pacote" ? <Certo /> : <i aria-hidden="true" />}{t}</li>)}
                  </ul>
                </div>
              ))}
            </Cena>
          </div>
        </section>

        {/* Os passos */}
        <section className="section" aria-labelledby="passos">
          <div className={s.coluna}>
            <Cabeca id="passos" titulo="Três passos. O trabalho pesado é meu.">
              Confirmação em minutos, primeira entrega em 24h, <em>tudo pronto em 7 dias.</em>
            </Cabeca>
            <Cena className={s.passos}>
              {PASSOS.map((p, n) => (
                <div key={p.titulo} className={s.passo} style={i(n)}>
                  <div className={s.cena} aria-hidden="true">
                    {n === 0 ? (
                      <div className={s.avisos}><span><b>E-mail</b>Pagamento confirmado</span><span><b>WhatsApp</b>Vamos começar?</span></div>
                    ) : n === 1 ? (
                      <div className={s.tarefas}>{["Google", "Instagram", "Página", "WhatsApp"].map((t, j) => <span key={t} style={i(j)}><Certo />{t}</span>)}</div>
                    ) : (
                      <div className={s.radar}><i /><i /><i /><b>No ar</b></div>
                    )}
                  </div>
                  <p className={s.quando}><span>{n + 1}</span>{p.quando}</p>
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
            <Cena luz className={s.publico}>
              {PUBLICO.map((p, n) => (
                <div key={p.titulo} className={s.dor} data-luz="" data-anima="" style={i(n)}>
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
            <Cabeca id="oferta" titulo="Tudo isso, pronto em 7 dias. Um preço só." />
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
          <span>Cliente Local no Automático, por Rodrigo Bondioli</span>
          <span><a href="mailto:hello@rodrigobondioli.com">hello@rodrigobondioli.com</a> <a href="/privacidade">Política de privacidade</a></span>
        </footer>
      </main>

      <BotaoFixo href={comprar}>{`Quero o pacote | ${PRECO}`}</BotaoFixo>
    </>
  )
}
