---
paths:
  - "src/**/*.css"
  - "src/views/**"
  - "src/components/SiteNav.tsx"
  - "src/components/NavRail.tsx"
  - "src/components/SideColumn.tsx"
  - "src/components/PageWidth.tsx"
  - "src/components/RootShell.tsx"
---

# Site: Responsivo, margens, grade e barra da esquerda

## Responsivo: três degraus e uma curva

O site tem **exatamente três breakpoints** — `640`, `900`, `1100`. Não
existe um quarto. Um valor novo (620, 768, 1024…) é sinal de que a regra
está compensando um layout que não flexiona; conserte o layout ou suba/desça
pro degrau vizinho.

- **640** — celular: gutter já está em 16, grade do arquivo vira uma coluna,
  herói empilha, overline sobe pra 12px.
- **900** — tablet: grade do arquivo em duas colunas, rodapé empilha, faixa
  de números solta a altura fixa.
- **1100** — o bloco de duas colunas da página de projeto vira uma.

**Por que o rodapé quebra em 900 e não em 640:** medido, em 641px os três
blocos somam 528px numa caixa de 518. Em fila eles estouram *antes* de
chegar no celular, então a quebra sobe pro degrau de cima. Não baixe isso
sem medir de novo.

**Existe uma única consulta de altura**, `@media (max-height: 560px)`, no
herói da `/work`. Ela não é um quarto degrau — os três degraus são de
largura. Ela existe porque a faixa de números é `position: absolute`
presa no fundo de um herói com `min-height: 100svh`: em tela baixa
(celular deitado, janela de desktop achatada) o herói cresce além da
janela e leva a faixa junto. Medido antes da correção: 47px de
sobreposição em 932×430, 30px em 1024×500, 25px em 1180×560, e em
844×390 a faixa inteira fora da tela. A correção tira a faixa do
absoluto. **Um bug de tela baixa não se conserta com breakpoint de
largura** — foi o que deixou esse passar: 844 de largura é "desktop".

**A margem lateral é igual ao vão entre as colunas** (14/10/2026, pedido
do Rodrigo): **32 acima de 640, 16 no celular**. `--gutter` aponta pra
`--col-gap`, então as duas andam juntas — não separar. (Testou 24 no
mesmo dia e subiu pra 32: 24 apertava a barra lateral na margem.) A capa
usa a mesma medida nos quatro lados. E em cima e embaixo também, em todas as páginas:
a barra do topo, a barra lateral, a pílula e o fim do rodapé ficam a
`--gutter` das bordas (14/10).

Histórico: 8.6vw/124 do Framer → 6vw (22/09) → 56 fixo no desktop numa
curva sem media query (12/10) → margem = vão, 32/16 (14/10). Comparar
posições horizontais com o Framer tem que descontar a diferença de margem.

**`scrollbar-gutter: stable`** reserva o lugar da barra de rolagem em toda
página. Na capa, que não rola, isso virava 15px a mais de margem só à
direita — por isso a capa desliga (`html:has(.page)` no home.module.css).

## A barra da esquerda (16/10/2026, do torgo.work)

A navegação é uma **barra fixa no alto à esquerda**, igual à do torgo.work
(medida lá): só texto, Geist Mono em caixa alta no corpo do overline,
tudo na mesma cor. De cima pra baixo: o nome; "Creative Director / São
Paulo, Brazil"; **Projects** (abre a lista dos projetos, na ordem da
/work, cada um leva pra `/work#slug`), **Info** (`/info`) e
**Playground** (`/playground`); um fio; LinkedIn,
YouTube, Substack e X (`x.com/falabondioli`) em ícones de 15px, em
cinza. O e-mail virou **Contact** no menu, embaixo de Playground (o
clique copia o endereço). Hierarquia (16/10, segunda volta): Geist em
caixa normal — nome e menu em 16px/--ink, o resto em 13px/--ink-60 —, e
a lista de projetos abre deslizando, numerada, num fio vertical.
No canto direito, sozinhos, EN / BR e o sol.

A marca ao lado do nome é o **bonequinho** (`LogoAnimado`, 31/12, no lugar do
monograma que girava): desenhada em 40, ocupa 32 de altura (margem de -4px),
porque o topo do Pack e da `/negocio-local` conta com 32. No media kit do
celular ela é 32 mesmo, senão o pulo sai da tela.

**O conteúdo fica do lado dela, não embaixo:** acima de 1100 a barra
ocupa `--rail` (208px) além da margem, com fundo próprio, e a página
inteira — seções e as linhas da grade — começa depois. A margem esquerda
é `--gutter-l` (= `--gutter` + `--rail`); a direita continua `--gutter`.
Quem sangra pra esquerda usa `--gutter-l`. Sem barra (capa, /thanks) e
abaixo de 1100, `--rail` é 0. Abaixo de 1100 vira o que o torgo faz no
celular: o nome, idioma/tema e "Menu", que abre a lista por cima.

Substituiu a barra de quatro blocos em cima das linhas (14/10).

**A /work começa no "Selected work"** (16/10): o herói inteiro saiu (H1,
linha de apoio e a faixa de números) e o manifesto desceu pra depois dos
projetos. O título "Selected work" fica **na mesma linha do nome da barra
e do EN / BR** — o topo das maiúsculas dos três no mesmo pixel (conta
pela métrica da Geist no `.archive`; o EN / BR sobe a diferença do ícone
do sol). A frase "Work that started with a problem, not a prompt" saiu.

Antes do título, desde 16/10, uma **apresentação discreta**: a bio da
capa ("20+ years working across…" / "Mais de 20 anos…"), no corpo do h4
sem caixa alta, meia grade de largura. Ela é quem abre a página, na linha
da barra (a seção passa `--top-size`/`--top-k` pro `.page-top`).

**Toda página interna abre do mesmo jeito** (17/10, auditoria): um
rótulo pequeno em cinza na linha da barra — "Work"/"Portfólio", "Info",
"Playground", "Contact" — e o conteúdo logo abaixo. A seção leva
`.page-top` com `--top-size: var(--t-small)`; o rótulo cai em 24,2px em
todas (medido). Página nova nasce assim. O rótulo da /info é o nome do
menu ("Info"; era "About"/"Sobre"). As páginas de projeto também
(16/10): no case da Tattoaria, "Tattoaria · São Paulo" na linha (o "All
projects" saiu, batia no EN / BR); nas sem case, o topo da capa.

**Escala tipográfica (16/10, regra do Rodrigo):** texto — tudo que não é
título — tem **só três tamanhos**: `--t-small` 12,8 (rótulo, ficha,
legenda, menu, texto curto), `--t-medium` 16 (texto corrido; era 16→19, "muito grande") e
`--t-large` 20→24 (abertura e destaque de texto). Não criar um quarto; os
nomes antigos (`--t-body-sm`, `--t-body`, `--t-body-lg`, `--t-caption`,
`--t-overline`) apontam pra eles. Títulos à parte: h3 22–29, números e
frases grandes 32–48, título de case 40–80; a faixa do media kit e o
título do fecho se ajustam à largura.

## Sem linhas da grade; margens de 56 (16/10/2026)

**As linhas verticais da grade saíram do site inteiro** (pedido do
Rodrigo). O `GridLines` foi apagado; ficou só o `PageWidth`, que publica
`--page-w` pro `--col`. As colunas continuam existindo (`.grid`, 24/12/6,
`--col`) — só não são mais desenhadas. As colunas de margem (`--lead` /
`--trail`) testadas no mesmo dia ficaram em 0.

**Com a barra lateral (acima de 1100), tudo é 24:** o vão entre colunas
e entre as fotos (`--col-gap`) e toda margem — da borda à barra, da barra
ao conteúdo (o padding direito dela), do conteúdo à borda direita, o EN /
BR e o topo. `--gutter: 24px`, `--rail: 200px` (176 de miolo). Passou por
56 no mesmo dia ("foi muito"). No tablet e no celular segue 32 / 16.

## A grade (12/10/2026, do tumulto.ai)

Linhas verticais fixas na tela (`GridLines`), bem apagadas, e o conteúdo
encostado nelas — pedido do Rodrigo, a partir do tumulto.ai (trabalho
dele, código em `~/Developer/Tumulto/site`). 24 colunas acima de 1100, 12
acima de 640, 6 no celular, vão de 16/12, entre as margens (`--gutter`).
Linha na borda esquerda de cada coluna e no meio do passo (uma a cada
~28px) + fechamento na borda direita do conteúdo.

**A regra:** todo bloco começa em cima de uma linha. Pra isso:

**A coluna de margem (16/10/2026):** com a barra lateral (acima de 1100),
a primeira coluna da grade vira margem: as linhas continuam desenhadas a
partir da barra, mas o conteúdo de toda página começa duas linhas depois
(`--lead: 1`). Veio da /info, onde o Rodrigo gostou do respiro, e virou
regra de todas. No mesmo dia, a mesma coluna do lado direito (`--trail:
1`, margem direita `--gutter-r`): o bloco fica centrado na grade e o EN /
BR do canto ganha espaço só dele. A grade desenha 26 colunas; o conteúdo
usa 24. Quem sangra até a borda usa `--gutter-l` / `--gutter-r`.
- `.grid` (globals) monta as mesmas colunas dentro de uma `.section`;
  `.g-left` / `.g-right` são as duas metades; `.to-line` faz uma caixa
  terminar na linha do meio da última coluna dela (o vão até a vizinha
  vira meio passo e as duas bordas caem em linhas).
- `--col` é o passo; `--gap-line` (meio passo) é o recuo interno dos cards,
  pra o texto de dentro também cair numa linha.
- Texto alinhado à direita conta como alinhado se terminar numa linha.
- Imagens e vídeos ficam por cima das linhas (`z-index: 2`); fundos, por
  baixo.

Pra conferir depois de mexer: medir com as linhas na tela, não no olho —
o script de auditoria compara a borda esquerda de cada bloco com a linha
mais próxima.
