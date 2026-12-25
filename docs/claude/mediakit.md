# Media kit

> Leia antes de mexer em `/mediakit` ou em `src/lib/youtube.ts`. Texto original do `CLAUDE.md`, movido sem mudança em 25/12/2026.

## Armadilhas do projeto

- **Legenda do YouTube:** `cc_load_policy=0` é só sugestão. O player recarrega o
  módulo de legenda a cada volta do loop. Só segura chamando `unloadModule`
  (nos dois nomes, `captions` e `cc`) de tempos em tempos enquanto toca.

## O que a `/mediakit` não herdou do Framer

A página foi medida lá (getComputedStyle, como o resto), mas o desenho
final é o da `/work`: mesmo `SiteNav`, `SiteFooter`, `MeetingBar`,
`YouTube`, `MaskReveal` e `Brands`, cabeçalho de seção com régua, canto
vivo e hairline de `--rule`. Ficaram pra trás, de propósito: o raio de
16px dos cards, os paddings de 40/56 (aqui são `--s3`/`--s4`), a fita
adesiva colada no vídeo e o roxo #822DFF — o roxo é o `--accent-violet`
do sistema, escolha do Rodrigo. Esta página não tem formulário: o contato
é o e-mail da barra do topo.

A faixa gigante da capa ("MEDIA KIT —") é `min(288px, 20vw)`: 288 é a
medida do Framer e vale de 1440 pra cima. No celular ela sai de trás do
vídeo e desce pro fim do herói — atrás dele viraria um caco de letra de
cada lado.

O vídeo da capa é o mesmo `eu-profile.mp4` do "about" da `/work` (o
arquivo do Framer é byte a byte o mesmo).

Desde 18/10/2026 o fim do media kit é a **bio da /info**: a foto e as
listas que abrem à esquerda, a abertura da história, o "Let's talk" e o
e-mail à direita — os mesmos componentes e CSS da /info (`Lista`,
`info.module.css`). O `AboutSection` (o "I'm Rodrigo Bondioli" com vídeo)
foi pra `_to_delete/2026-10-18-about-section/`. A página não tem mais o
menu lateral nem EN / BR (ela só existe em inglês; o BR levava pra
/pt/work e parecia quebrado): só a marca, o nome e o tema (`SiteNav simples`).
Todos os cards (números, desempenho) são só fio cinza, como os da /work;
só as cartelas do Lovable seguem roxas. O vão entre cards é o mesmo nas
duas direções. Os títulos de seção daqui
**não têm régua**. A faixa "MEDIA KIT —" passa no **meio exato do vídeo**
(a legenda de cima saiu do fluxo pra não empurrar o vídeo). Os cards de
números são **brancos nos dois temas, sem contorno** (`.on-accent` pro
texto escuro) e eles e as cartelas de cor ficam **por cima das linhas da
grade**. E tudo foi posto nas linhas: o vídeo da capa mede 5,5 colunas
(3,5 no tablet), com as duas bordas em linhas, e todo card com vizinha
à direita termina na linha do meio da última coluna (a coluna termina
3px depois da linha). Quem fecha a fileira dos números é calculado no
JSX (`.fim3`/`.fim2`).

O `mediakit.json` deixou de ser o despejo do Framer (uma lista de textos
com nome de estilo) e virou conteúdo com forma: números, países, faixas
etárias, formatos, vídeos. O despejo antigo não tinha a faixa de dez
números que a página mostra — ela não existia no arquivo, só na tela.

## Números ao vivo na `/mediakit`

O que é público vem da YouTube Data API, uma vez por dia (`revalidate` de
24h na página): **inscritos**, **total de vídeos** e os **quatro vídeos
mais vistos** do canal — por isso a seção chama "Most watched", e não
"Editor's choice": o título tem que dizer o que a lista faz. Shorts ficam
de fora (a grade é 16:9; o corte é por duração, abaixo de 3 minutos).

Regras do `src/lib/youtube.ts`, nenhuma opcional:

- **Sem `YOUTUBE_API_KEY`, nem tenta** — devolve nulo sem tocar na rede, e
  tudo cai no `mediakit.json`. O build tem que rodar offline, pelo mesmo
  motivo das fontes auto-hospedadas.
- **Falha não derruba build**: timeout de 4s, `try/catch` em tudo, JSON
  como rede. Número velho é melhor que página que não sobe.
- **A chave nunca vai pro navegador.** É lida no servidor, no build e na
  revalidação.
- A ordenação sai da playlist de uploads, não de `search?order=viewCount`:
  a busca custa 100 unidades de cota, atrasa e não devolve as views pra
  conferir. Assim são ~5 unidades por atualização, de 10.000 por dia.

O **"Last updated"** da capa é a data da busca, não uma constante: sai do
mesmo `dadosDoCanal()`, no fuso de São Paulo (o build no servidor roda em
UTC, e depois das 21h aqui a data viraria "amanhã"). Sem API, ele volta a
ser a data escrita no JSON — que nesse caso é a verdade.

O resto do kit — impressões, CTR, retenção, crescimento, idade, gênero,
países — vive na YouTube Analytics API, que exige OAuth do dono do canal.
Ainda não é feito; esses números continuam na mão no JSON. Ou seja: a data
da capa fala pelos números automáticos, não pelos do JSON.

**O "12.0% de engajamento" e o "top 10%" não são campos de API nenhuma.**
São contas. Se um dia forem automatizados, a fórmula tem que ser decidida
antes — senão vira número oficial inventado.
