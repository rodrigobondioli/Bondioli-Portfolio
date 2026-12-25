# Páginas

> Leia antes de mexer numa rota ou página. Founders está em `formularios.md`; projetos, em `projetos-e-cases.md`. Texto original do `CLAUDE.md`, movido sem mudança em 25/12/2026.

## O que está pronto e o que falta

- [x] `/` — capa de uma tela, logo girando (física própria, portada do Framer)
- [x] `/thanks`
- [x] `/work` — só o "Selected work" e o contato (desde 16/10/2026)
- [x] `/info` (também `/about`, 301) — desde 16/10/2026 é a história do Rodrigo (texto dele, em PT; o EN é tradução), na estrutura do torgo.work/info: faixa "Oi & Hello &" correndo no topo (maiúsculas na linha da barra), foto presa à esquerda com listas que abrem (Experiência, Prêmios, Ensino, Marcas) e o texto longo à direita. Conteúdo em `src/content/info.ts`. O manifesto, o YouTube e o bloco "sobre" saíram daqui.
- [x] `/playground` — título, frase e uma grade masonry em duas metades de 2 colunas (lado a lado acima de 900 = 4 colunas; uma embaixo da outra no tablet e no celular = 2), cada peça num formato, colunas fechando juntas, 11 vagas. Desde 29/10 uma peça `wide` pode abrir a metade dela nas duas colunas — é a pomba, em destaque (o masonry de colunas do CSS não deixa uma peça ocupar só duas; por isso as metades). Conteúdo em `src/content/playground.ts` (cada peça ganha `src` e `title` quando o experimento chegar)
- [x] `/contact` (16/10/2026) — o desenho da /info: a foto dele trabalhando (`rodrigo-contato.webp`; original em `_originais/contato/`) à esquerda, no mesmo lugar, tamanho e espaçamento da foto da /info; à direita o rótulo "Contact" na linha da barra, "Let's talk." com o convite pra founder, o formulário (`ContactForm` → `/api/contact`) e o e-mail. Três colunas (texto · form · foto) foi testado e descartado. A pergunta do formulário é rótulo do campo, não título; todo título de página (`.page-title`) é em caixa normal; o `PillButton` perdeu o rosa e a cambalhota.
- [x] `/mediakit` — conteúdo em `src/content/mediakit.json` (era `/mediakit/home`
      no Framer; a URL nova é `/mediakit`). Números e estrutura medidos no
      Framer, roupa da `/work` — decisão do Rodrigo em 23/09/2026.

As URLs antigas foram mantidas. Só essa mudou.

## Armadilhas do projeto

- **Não há rodapé** (16/10/2026, pedido do Rodrigo: "a gente já tá com
  tudo isso na lateral"). O `SiteFooter` foi apagado (fica no histórico).
  O download do portfólio em .md (`/portfolio.md`) continua no ar, mas sem
  link no site — era o último item do rodapé.

## A pílula "See if we're a fit" — saiu (16/10/2026)

O `MeetingBar` (pílula flutuante de vidro + desfoque no pé da tela) saiu
do site inteiro, a pedido: o contato mora no menu da barra lateral. O
fecho "Your next decision." (`ClosingSection`, com o formulário) também
saiu de todas as páginas. O CTA discreto que entrou no lugar (17/10,
auditoria): `ConviteContato` — no fim da /work, fio cinza + "Contact" +
o título da página de contato + botão + e-mail; no case, só o botão e o
e-mail, logo depois do "flash book". Textos reaproveitados da /contact.

## O herói da `/work` (14/10/2026)

H1 = "If your product is hard to understand, it's impossible to sell.",
**em duas linhas quebrando na vírgula, à esquerda**, no maior corpo em que
a primeira linha cabe (4.9vw, ~70px em 1440) — no tamanho do display do
tumulto ficava "exagerado", e centralizado foi testado e descartado. **No meio exato da altura entre o
topo da tela e a linha da faixa de números** (a reserva de 88px embaixo é
a faixa). A linha de apoio sai do fluxo (absoluta) pra não contar no
centro, fica a `min(--s7, 12svh)` abaixo do título e começa na mesma
linha do "Get in touch" da barra (coluna 15 de 24), em duas linhas. No
celular e em tela baixa ela volta pro fluxo.
