---
paths:
  - "src/i18n.ts"
  - "src/app/**/page.tsx"
  - "src/content/cases/**"
  - "src/components/SiteNav.tsx"
---

# Site: inglês e português, uma URL cada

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

Comentário de código e mensagem de commit seguem em português.
