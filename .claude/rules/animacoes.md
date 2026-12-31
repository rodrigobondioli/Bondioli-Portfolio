---
paths:
  - "src/components/**"
  - "src/views/**"
  - "src/lib/ready.ts"
  - "src/lib/strips.ts"
  - "src/lib/lenis.ts"
---

# Site: Animações: o que já deu errado e o que ficou

## Animações — o que já deu errado

**Não há animação de texto no site** (16/10/2026, pedido do Rodrigo). Os
links (`TextRoll`) não rolam mais — no hover só muda a cor; as frases do
case (`LitText`) não acendem mais palavra por palavra; a faixa "MEDIA KIT
—" do media kit (`TypeBand`) parou; o "View case study" só aparece, sem
subir. O que segue animado é imagem e vídeo (colagem, flipbook, reel) e
a marca. (18/10: a seção 01 do case do Amor de Cão passou por uma linha do
tempo animada e por um scrollytelling com texto trocando; os dois saíram.
Ficou um índice preso em que só a COR muda — `case/IndicePassos`.)
**Exceção (18/10, pedido do Rodrigo):** a faixa "MEDIA KIT —" do media
kit (`TypeBand`) voltou a correr, 20s em laço, em cinza bem escuro (`--ink-10`); para fora da tela e com
movimento reduzido.
Os itens abaixo ficam como histórico.

- **`StripReveal`** (12/10/2026, no lugar do `MaskReveal`) é a revelação do
  tumulto.ai, trabalho do Rodrigo (código em `~/Developer/Tumulto/site`,
  `lib/reveal.ts`): imagens e vídeos se abrem em faixas verticais de ~30px
  (grade da página, `src/lib/strips.ts`), subindo de baixo pra cima, da
  esquerda pra direita, por TEMPO (1.3s, expo.inOut) quando o topo passa de
  85% da janela. Herdou as três lições do MaskReveal: o HTML nasce sem
  máscara (quem põe é o efeito); a "porta" espera a imagem carregar (até
  1,2s) pra não abrir caixa vazia; e uma rede tira a máscara se o laço não
  terminar.
- **Não há tela de carregamento** (16/10/2026, pedido do Rodrigo: "tirar
  esse loading de todas as páginas"). O `Preloader` (a abertura do
  tumulto, com a marca e a cortina) foi apagado; está no histórico do git
  se um dia voltar. O `lib/ready.ts` ficou: sem a marca de carregando, o
  site já nasce "pronto" e os contadores rodam na hora.
- **Links de texto: `TextRoll`** (14/10). O cubo 3D numa mola (CubeLink,
  CopyEmail, RollLabel) "parecia bugado": a mola passava do ponto e
  voltava, a letra pequena borrava no giro e o sublinhado girava junto.
  Agora é 2D — o texto sobe e a cópia entra por baixo (700ms, expo out,
  sem repique) e o sublinhado fica parado, fazendo uma passada (some pela
  direita, volta pela esquerda). Vale pra redes da capa, e-mail e redes do
  rodapé. O `PillButton` continua com a cambalhota: é decisão do botão.
  **Todo link de texto fica cinza (`--hover`) no hover**, além do
  movimento — TextRoll, links da barra, nome do projeto e qualquer `<a>`
  sublinhado (regra em globals). Era rosa (14/10); em 16/10 o Rodrigo
  tirou: "portfólio mais profissional, sem firula". O que já é cinza
  (lista de projetos, ícones das redes) acende pro `--ink` no hover.
- **`lag`** desencontra uma grade: a peça espera mais um tanto da janela antes
  de largar. O valor vem de hash do índice, **nunca `Math.random`** — o
  servidor e o navegador têm que chegar no mesmo número, senão é erro de
  hidratação.
- **Perspectiva aumenta o que está na frente.** No `PillButton`, a face em
  `translateZ(10px)` com `perspective(280px)` renderiza 3,7% maior que a
  caixa, e a última letra batia na janela do recorte. A folga lateral no
  `.mask` (com margem negativa devolvendo a largura) é o que conserta — não
  mexer nela achando que é sobra.
- **`MeetingBar`** entra depois que o hero sai e sai de novo quando a seção
  amarela (`.on-accent`, `#contact`) alcança a altura dela.
- **A marca (31/12/2026)** é um bonequinho que pula, troca de corpo (bola,
  quadrado, triângulo) e pisca, num laço de 24s com ritmo torto de propósito (pausas desiguais,
  piscada dupla): não igualar os intervalos. O desenho é conta pura em
  `components/bonequinho.ts`; o `LogoAnimado` só escreve o path a cada
  quadro. Para fora da tela e com movimento reduzido. O giro pelo vento e
  pelo scroll da marca antiga saíram (o vento segue no `WindSpinMark`).
  O favicon (`app/icon.svg`) é a versão miúda: olhos mais grossos, sem boca.
