# rodrigobondioli.com

Site pessoal do Rodrigo Bondioli. Next.js 15 (App Router) na Hostinger desde 06/12/2026 (antes Vercel Hobby): juntar na `main` publica sozinho, um site por vez; variáveis no painel da Hostinger.
Todas as páginas são pré-geradas no build; as rotas de servidor são
`/api/contact`, que manda o formulário por e-mail, e `/api/founders`
(30/11), que grava a aplicação como contato no Resend.

Saímos do Framer em 21/09/2026 pra cortar custo. **A regra que rege tudo aqui:
mesma cara do Framer, código e design system novos.**

## Como ler este arquivo

Aqui ficam só o que vale em toda tarefa e as proibições. O histórico, as medidas e o porquê estão em `docs/claude/` (texto original,
movido em 25/12/2026). **Antes de mexer num assunto da tabela, abra o arquivo dele.** Regra nova entra no arquivo do assunto; aqui, só se
for proibição ou limite. Muita coisa lá é registro do que já saiu: se dois trechos se chocarem, confira a data e o código antes de agir.

| Antes de mexer em… | Leia |
|---|---|
| rota ou página (`/`, `/info`, `/playground`, `/contact`), o que está pronto, rodapé, convite de contato, herói da `/work` | `docs/claude/paginas.md` |
| `/founders`, `/privacidade`, `/api/contact`, `/api/founders`, Resend | `docs/claude/formularios.md` |
| `/materiais`, pack, campanha, `/go/<slug>`, cookie de acesso, player | `docs/claude/materiais.md` |
| `/mediakit`, `youtube.ts`, números do canal, legenda do YouTube | `docs/claude/mediakit.md` |
| `projects.json`, colagem, `showcase.ts`, vídeo ou foto de projeto, case da Tattoaria, `COM_CASE`, tirar ou pôr projeto | `docs/claude/projetos-e-cases.md` |
| CSS de layout: breakpoint, margem, grade, barra lateral, topo de página, tamanho de texto | `docs/claude/layout.md` |
| animação, hover, revelação, scroll, `sticky` | `docs/claude/animacoes.md` |
| cor, tema claro/escuro, texto EN/PT, rota `/pt`, hreflang | `docs/claude/tema-e-idioma.md` |
| comparar com o site antigo do Framer | `docs/claude/framer.md` |

## Comandos

```bash
npm run dev     # localhost:3000
npm run build   # build de produção (.next)
npm run start   # serve o build em localhost:3000
```

## Limites que valem sempre

- **Tudo vale nas DUAS línguas:** toda alteração que ele pedir entra em EN e PT, sem ele precisar pedir; texto novo nasce em `src/i18n.ts` nos dois.
  O que é mais expressivo em inglês fica em inglês no PT; não traduzir no automático. Inglês britânico. Exceções de uma língua só: `/mediakit` e
  projeto sem case (EN); `/founders`, `/privacidade` e `/materiais` (PT).
- **Materiais:** conteúdo bloqueado nunca entra no HTML (só o servidor busca, depois de conferir o cookie). O destino do `/go` vem sempre do
  banco, nunca da URL. Tabelas e migrations são do CRM; aqui só o usuário restrito do banco, nunca a conexão principal. Trocar
  `MATERIAIS_SECRET` faz todo mundo se cadastrar de novo. E-mail e Resend rodam depois da resposta e podem falhar sem travar o acesso.
- **Formulários enviam e gravam de verdade** (e-mail e contato no Resend). Falhou, mostra o caminho manual; nunca fingir que enviou. A
  `/founders` depende de `npm run resend:founders` ter rodado uma vez antes de publicar: sem os campos criados, a tag se perde.
- **Build roda offline:** sem `YOUTUBE_API_KEY` ou sem o banco, nada quebra. Chave nunca vai pro navegador. Número de media kit nunca é
  inventado: "12.0% de engajamento" e "top 10%" são contas, sem fórmula decidida; não automatizar sem falar com ele.
- **Só a Tattoaria tem página linkada** (`COM_CASE`). As outras páginas de projeto existem, sem link e com `noindex`. Projeto fora do ar vira
  `"draft": true` com redirect 307; não apagar.
- **Mídia nova na colagem** pede texto alternativo EN e PT em `showcase-alt.ts` e, se for vídeo, o pôster `<nome>.poster.webp`. O pixel da Meta fica
  desligado enquanto não houver anúncio.
- **Três breakpoints** (640, 900, 1100), nunca um quarto. **Três tamanhos de texto** (`--t-small`, `--t-medium`, `--t-large`), nunca um quarto.
  `--gutter` aponta pra `--col-gap`: não separar.
- **Nas páginas de projeto, cor só por token**, nunca escrita (exceção: texto por cima de foto).
- `overflow-x: clip`, não `hidden`. Largura `100%`, não `100vw`. Nunca `Math.random` em valor renderizado no servidor (hidratação).
- **Saiu a pedido ou foi testado e descartado, não trazer de volta:** animação de texto (exceção: a faixa "MEDIA KIT —"), rosa, tela de carregamento, rodapé, pílula flutuante
  (`MeetingBar`), herói da `/work`, fecho "Your next decision.", linhas da grade, faixa de campanha no topo, cápsula ou bolinha que segue o mouse, entrada de papel, mockup
  desenhado em código.
- Medir com `getComputedStyle`, não estimar no olho.

## Decisões que não são negociáveis sem falar com o Rodrigo

- **Fonte: só a Geist normal.** Geist em tudo, sem exceção. A Geist Mono
  (que fazia a "ficha técnica": `.overline`, "Services", números, EN/BR)
  saiu em 16/10/2026 — o Rodrigo viu que não havia critério pra onde ela
  entrava e pediu "só Geist normal". Não trazer mono de volta. OFL
  1.1, variáveis (um arquivo cada), auto-hospedadas em `public/fonts` com a
  licença ao lado (`OFL-Geist.txt`). `--font-display` ainda existe, mas
  aponta pra Geist. Pesos: todos os títulos em 500, h1 inclusive (o
  mesmo do tumulto.ai; passou por 300 e voltou, a pedido). Os títulos têm entreletra negativa (h1 -0.04em, h2
  -0.03em, resto -0.02em) — a Geist grande no 0 fica frouxa.
  Histórico: Alpha Lyrae (títulos) + Inter (resto) desde 21/09. Em 23/09
  ele testou a Geist e manteve a Alpha. Em 12/10/2026 trocou a Inter pela
  Geist e, no mesmo dia, tirou a Alpha também: a Geist é a única família
  do site. Inter e Alpha estão em `_to_delete/2026-10-12-*`.
- **Espaçamento:** sete passos, `--s1` a `--s7` em `globals.css`. O Framer tinha
  acumulado 19 valores onde o sistema documentava 7. Não inventar um oitavo.
  **Padrão de uso (16/10, revisão da /work e do case):** entre seções
  `--s7` (171 em 1440) · entre blocos de uma seção `--s6` (88: partes da
  abertura, entre projetos, vídeo → objetivo) · dentro do capítulo `--s5`
  (56) · título → o conteúdo dele `--s4` (32). Espaço novo escolhe um
  desses quatro papéis.
- **Réguas** (as linhas curtas ao lado dos títulos) têm largura fixa por
  instância: `.rule-lg` 224, `.rule-md` 156, `.rule-sm` 88. Isso foi decisão
  dele depois de um teste com `1fr` que deu errado — a linha encostava no texto.
  Não "consertar" isso.
- **Nada arredondado** no `/work`. Thumbs, vídeos e imagens são de canto vivo.
- **Botão:** sempre `PillButton`. 48 de altura, sem seta. Desde 16/10: a
  cor contrária do fundo (claro no escuro) e, no hover, um cinza quase da
  cor do fundo (`--card`) com o texto em `--ink` — é o hover padrão de
  botão. (Era rosa com cambalhota 3D; os dois saíram.)

## Arquivos

- **A raiz foi limpa em 28/09/2026.** O que não fazia parte do site no ar
  (site-v2, landings do curso, assets do site estático antigo, backups)
  está em `_to_delete/2026-09-28-faxina/`, com um LEIA-ME. `_to_delete/`
  e `_originais/` ficam fora do git e do deploy. O Anti Designer Pato
  (landings, app do curso, `Marketing/`) saiu de vez, a pedido. Original
  pesado de vídeo/foto vai em `_originais/`; só a versão comprimida entra
  em `public/`.

Comentário de código e mensagem de commit seguem em português.

## Onde vai cada arquivo

| o quê | pasta |
|---|---|
| fotos, avatar, logos do site | `public/images/` |
| assets da página `/work` | `public/site/` |
| vídeos | `public/video/` |
| originais pesados (fora do deploy) | `_originais/` |
| imagens dos projetos | `public/projects/<slug>/` |
| logos de cliente | `public/logos/` |
