# Tema e idioma

> Leia antes de mexer em cor, tema, texto ou rota `/pt`. Texto original do `CLAUDE.md`, movido sem mudança em 25/12/2026.

## Tema claro e escuro (12/10/2026)

Dark (`#0c0c0b`, chumbo quase preto desde 16/10; era `#121211`) é o padrão; light é o site como era. O tema mora no
`data-theme` do `<html>`, posto por um script no `<head>` antes da primeira
pintura; o `ThemeToggle` troca e grava em `localStorage`. Ele mora **na barra do topo**, em
linha e só texto: EN, BR, um tracinho e o sol — o quarto bloco dela
(14/10; passou por uma cápsula de vidro em pé na margem direita, que era
"informação demais na tela"). Por isso não existe em página sem a barra
(a capa, o /thanks). O que tem fundo próprio claro (o amarelo das seções de
destaque) usa `.on-accent`, que devolve os tokens escuros de texto.

**As páginas de projeto seguem o tema também** (12/10/2026, pedido do
Rodrigo, a partir da Tattoaria): `<main class="on-project">` usa `--bg` e
`--ink`, e tudo dentro delas — template do CMS, case da Tattoaria,
`ProjectPager`, `case/*` — vai por token: `--ink`, `--ink-60`, `--rule`,
`--card` (cartão/fundo de mídia). O `--lit` (o destaque amarelo/
verde-limão do texto que acende) saiu do efeito em 16/10, a pedido: o
texto que acende vai de apagado pra branco, sem cor no meio. Nada de cor escrita, nem `--bg-dark`/`--rule-dark`; a
exceção é texto por cima de foto (o contador do passeio), que é branco
nos dois temas. A `SiteNav` perdeu o modo `dark` forçado.

## Idioma — duas versões, uma URL cada (16/10/2026)

O site tem **inglês na raiz** (`/`, `/work`, `/projects/tattoaria`,
`/thanks`) e **português em `/pt`** (`/pt`, `/pt/work`,
`/pt/projects/tattoaria`, `/pt/thanks`). O media kit e as páginas de
projeto sem case ficam só em inglês. O EN / BR da barra leva pro mesmo
lugar no outro idioma (de página que só existe em inglês, o BR vai pra
`/pt/work`).

Como está montado: todo texto visível mora em `src/i18n.ts`, EN e PT lado
a lado (o TypeScript reclama se faltar o PT). As páginas de verdade estão
em `src/views/` e recebem `lang`; as rotas são finas, em dois layouts raiz
— `app/(en)/` e `app/(pt)/pt/` — porque o `lang` do `<html>` é do layout
raiz. O case da Tattoaria em PT é `content/cases/tattoaria.pt.ts` (texto
da Tumulto em primeira pessoa). Cada página declara as duas versões pro
Google (`alternates()` → hreflang).

**REGRA DO RODRIGO: toda alteração que ele pedir vale pras DUAS versões.**
E o que é mais expressivo em inglês fica em inglês no português também
("Selected work", "No bullshit") — não traduzir no automático.
Mexeu num texto, num layout, numa imagem — conferir e aplicar em EN e PT,
sem ele precisar pedir. Texto novo nasce nos dois idiomas.

O inglês do site é **britânico contemporâneo** (judgement, jewellery,
-ise), direto e conversado, sem ficar mais formal que o português —
decidido na revisão da /info (16/10). Não misturar com o americano.
(O `projects.json`, despejo do Framer das páginas sem case, ainda tem
"color" americano; essas páginas são noindex e nada leva até elas.)
