---
paths:
  - "src/**/*.css"
  - "src/components/ThemeToggle.*"
---

# Site: Tema claro e escuro

## Cores de 2027 (01/01/2027, do Figma Bondioli27)

No escuro: fundo `#060605`, texto `#cbcbcb`, vermelho `#d30000` (`--accent`,
no lugar do verde-limão). Marca e títulos grandes em `--destaque`, botão em
`--botao`. Texto miúdo nunca em vermelho sobre o quase preto (3,6 de
contraste): usar `--ink` ou `--lit-texto`. Em cima do vermelho, texto branco.
No claro só o destaque mudou de cor. Onde o resto deste arquivo falar em
amarelo, verde-limão ou `#0c0c0b`, vale isto.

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
