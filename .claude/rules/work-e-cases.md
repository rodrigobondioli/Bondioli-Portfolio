---
paths:
  - "src/views/Work.tsx"
  - "src/views/Tattoaria.tsx"
  - "src/views/work.module.css"
  - "src/views/case.module.css"
  - "src/components/case/**"
  - "src/components/ProjectShowcase.*"
  - "src/components/ConviteContato.*"
  - "src/components/Flipbook.tsx"
  - "src/content/showcase*.ts"
  - "src/content/cases/**"
  - "src/lib/projects.ts"
  - "src/app/**/projects/**"
  - "src/app/portfolio.md/**"
---

# Site: Work, colagem, projetos e case da Tattoaria

## A pílula "See if we're a fit" — saiu (16/10/2026)

O `MeetingBar` (pílula flutuante de vidro + desfoque no pé da tela) saiu
do site inteiro, a pedido: o contato mora no menu da barra lateral. O
fecho "Your next decision." (`ClosingSection`, com o formulário) também
saiu de todas as páginas. O CTA discreto que entrou no lugar (17/10,
auditoria): `ConviteContato` — no fim da /work, fio cinza + "Contact" +
o título da página de contato + botão + e-mail; no case, só o botão e o
e-mail, logo depois do "flash book". Textos reaproveitados da /contact.

O "Selected work" também veio do brandbeet: `ProjectShowcase` — nome
grande + "Services" (o campo `type`) e uma colagem de quatro imagens em
5·7·4·8 colunas de 24 (desde 16/10 é proporção, não a grade; o vão
entre as fotos é o da margem), presas pelo topo, nos formatos medidos lá (quase
quadrada, retrato 4:5, quadrada e 6:5 — a última mais deitada que a de
lá, pra ficar entre o retrato e a quadrada (14/10) — recorte com
`object-fit: cover`, as fotos são 16:9), espelhada projeto sim, projeto
não. **O formato de cada vaga é da mídia, não da posição** (17/10): o
espelho só troca a ordem na tela (`order`), e quem montou a lista pros
formatos espelhados está em `FORMATO_ESPELHADO` (showcase.ts). Assim
reordenar os projetos (`order.json`) nunca muda o recorte de peça
nenhuma. **Toda peça da colagem tem texto alternativo** (17/10, SEO) em
`src/content/showcase-alt.ts`, EN e PT, chave = caminho da mídia: começa
pelo nome do projeto, descreve o que se vê, até ~120 caracteres, sem
"imagem de". Mídia nova pede texto novo lá. **Vídeo da colagem só baixa perto da tela** (17/10,
performance): nasce com `data-src` e pôster, e o `VideoForaDaTela` põe o
`src`. Vídeo novo precisa do pôster ao lado, `<nome>.poster.webp`, que é
o primeiro quadro exato (`ffmpeg -frames:v 1`, WebP q72) — senão a vaga
fica vazia até carregar. O GTM (GA4, Clarity) carrega em `lazyOnload`; o
pixel da Meta fica desligado no GTM enquanto não houver anúncio. A ordem desde 17/10: Tattoaria, Amor de Cão (vai virar case), e
os outros. Sem botão: a barra "View project" saiu no mesmo dia; o nome e
qualquer imagem levam pra `/projects/<slug>`. As
fotos saem da galeria; a thumb só entra se faltar imagem (ela costuma ser
recorte da primeira da galeria, e as duas lado a lado se repetiam).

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

## Case study em destaque (17/10/2026)

A /work abre com **"Case study"** (no lugar do título "Selected work"): o
projeto com case (`COM_CASE`) em destaque — a colagem, o título e o resumo
do case (do `cases/tattoaria*.ts`), três números e um botão explícito
("Read the case study" / "Ler o case"). Embaixo, **"Selected work"** com os
outros. Motivo (do Rodrigo): o visitante descia, clicava num projeto sem
case, nada acontecia, e concluía que a Tattoaria também não abria. A
diferença agora é de lugar e de formato, não de um selo. Quando o Amor de
Cão virar case, entra no `COM_CASE` e sobe pro destaque. O lado de cada
colagem continua contado pela posição na lista inteira.

## Só a Tattoaria tem link (14/10/2026)

**Direção (16/10/2026):** a Tattoaria segue como o único case completo,
mas os outros projetos vão ganhar páginas internas **menores** — mais
fotos, pouca informação, sem o porte do case. Quando uma ficar pronta,
o slug entra no `COM_CASE` e o item do menu "Projects" passa a abrir a
página dela (hoje os outros rolam até o projeto na /work).

Decisão do Rodrigo: a Tattoaria é o único projeto com case de verdade
(resultados, história), então é o **único com página interna linkada**.
Os outros aparecem no Selected work só pelas imagens, pelo craft — sem
link e sem zoom de hover. A lista mora em `COM_CASE` (`lib/projects.ts`):
pôr um slug lá liga o link, a pílula e o `.md` daquele projeto.

- Fotos da Tattoaria: no hover a foto dá o zoom, escurece e mostra "View
  case study" no meio dela. Sem cápsula nem bolinha que siga o mouse —
  testadas no mesmo dia e descartadas ("muita capsulinha"). Ao lado do
  nome, "(case study)" na fonte e cor da lista de serviços.
- A colagem aceita até 8 mídias (duas linhas; a de baixo espelha a de
  cima, como no brandbeet) e vídeo curto (.mp4, mudo, em loop, sem a
  revelação em faixas). Projeto com lista própria em
  `src/content/showcase.ts` usa ela, na ordem do Rodrigo; `null` guarda a
  vaga de uma mídia que ainda não chegou. O Flex Pharma (14/10, segundo da
  lista) é o primeiro assim. Os outros usam as 4 primeiras da galeria.
- Uma vaga pode ser um **flipbook** (`{ flipbook: [...] }` no
  showcase.ts): fotos que se alternam em corte seco a cada 0,7s, sem
  arquivo de vídeo — `Flipbook`, para fora da tela e com movimento
  reduzido. A Tattoaria usa na vaga 1 (as roupas, P&B, 14/10). Regra do
  Rodrigo: só algumas vagas animadas, "pra não virar carnaval".
  A colagem da Tattoaria (14/10): 1 flipbook das roupas · 2 **reel** de
  ~12,5s (os 10 takes que o Rodrigo escolheu nos vídeos do canal da
  Tattoaria, ~1,3s cada, recortado em pé 4:5, sem som, ~1,2MB; originais
  e o script que monta, `montar-reel.py`, em `_originais/tattoaria-reel/`,
  baixados com yt-dlp) · 3 logo · 4 a sinuca.
- **Entrada das peças = a do brandbeet.com/work** (`CardReveal`, medida
  lá em 14/10): a peça sobe 24px, aparece e se abre de cima pra baixo
  (`clip-path` de 100% a 0) enquanto a mídia assenta de 1.08 pra 1, ~1s,
  uma ~150ms depois da outra. Substitui o StripReveal no Selected work
  (pedido do Rodrigo: "bem parecido, com o refinamento", em todos). Vale
  pra foto, vídeo e flipbook.
  Em 17/10 foi testada a entrada de papel do labs.griflan.com (cada
  peça virando numa dobra em rolo, em WebGL) e descartada ("ficou tudo
  cagado"); o código está em `_to_delete/2026-10-17-paper-reveal/`.
- Roadr (14/10): vaga 1 é o app em movimento, feito em **Remotion** a
  partir do frame "Roadr1" do Figma Boards (home da Maia → carrossel →
  toque em "Tire change" → tela do pneu → "Front left" → capô ("Hood",
  no laranja do Roadr) → "Next", em loop, 10s, fundo cinza do campo;
  projeto em `_originais/roadr-remotion/`, `npm run render`, depois
  comprimir pra 768×800). Vaga 2: os cards de métricas da página "Earn with us" do
  roadr.com (Clients/Services/Verified) redesenhados com os gráficos
  animando, em duas fileiras passando uma pra cada lado (composição
  `Metrics`). Vaga 3: mockup fotográfico do notebook, feito pelo Rodrigo.
  O campo 3D e o mockup em CSS foram testados e descartados ("ficou
  ruim") — a lição: site se mostra com mockup FOTOGRÁFICO ou com a
  própria interface animada, nunca com mockup desenhado em código. vaga 4
  o vídeo do card "Car wash" do roadr.com.
- Cada foto é o seu próprio link: a colagem tem alturas diferentes, e com
  ela inteira como link o vão embaixo das fotos menores virava área de
  clique (mão e bolinha no vazio).
- As páginas dos outros (`/projects/[slug]`) **continuam existindo**, mas
  nada no site leva até elas: a página da Tattoaria não tem mais
  anterior/próximo, o `/portfolio.md` só dá o link do case, e elas saem
  do Google (`robots: noindex`). Quem tiver o link direto ainda abre.

## O case da Tattoaria (12/10/2026)

`/projects/tattoaria` não é o template do CMS: é o case completo do
tumulto.ai (`/en/projects/tattoaria`, código em `~/Developer/Tumulto/site`,
`components/case/` e `content/en/tattoaria.ts`), trazido pra cá a pedido do
Rodrigo — é o projeto principal dele, por isso abre o Selected work. Os
projetos não são todos iguais: cada um tem o tamanho que tem, e só a
Tattoaria tem um case deste porte.

- Rota fixa em `src/app/projects/tattoaria/` (ganha da dinâmica; o
  `[slug]` tira a Tattoaria do `generateStaticParams`). Conteúdo em
  `src/content/cases/tattoaria.ts`, fotos em `public/projects/tattoaria/case/`.
- Estrutura de lá; roupa daqui (barra, rodapé, pílula, grade, faixas).
  Lá é GSAP; aqui o texto que acende (`case/LitText`) e o passeio pelo
  galpão (`case/Tour`, preso com `position: sticky`) são feitos à mão,
  com as mesmas contas.
- Tipos e pesos **iguais aos de lá**, medidos com getComputedStyle (título
  500, frases 500, números 700, textos pequenos 500), pedido do Rodrigo.
- A voz muda: lá "we" é a agência; aqui os créditos e o fecho são do
  Rodrigo, e o "Let's talk" desce pro contato da própria página.
