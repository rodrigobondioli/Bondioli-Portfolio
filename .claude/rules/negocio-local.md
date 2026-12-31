---
paths:
  - "src/app/*/negocio-local/**"
  - "src/content/negocio-local.ts"
  - "src/views/NegocioLocal.tsx"
  - "src/views/negocio-local.module.css"
  - "src/components/local/**"
---

# Site: Página da Estrutura de Presença Local

## A página da Estrutura de Presença Local (26/12/2026)

`/negocio-local` é página de venda, só em português: o cliente é dono de
negócio local no Brasil. É a exceção à regra das duas versões. Textos,
preço, WhatsApp e id do vídeo moram em `src/content/negocio-local.ts`;
a página em `src/views/NegocioLocal.tsx`; as cenas em
`src/components/local/`.

- O WhatsApp entrou em 27/12, e com ele a página foi pro Google. **Se
  `WHATSAPP` voltar a ficar vazio**, os botões abrem um e-mail e a página
  volta a ser noindex, fora do sitemap.
- **O vídeo da abertura (31/12)** é nosso, em `public/video/`, com os caminhos
  em `VIDEO`: 1080p no computador, 720p no celular, e a capa. Roda inteiro,
  mudo e em loop; no clique, volta pro começo com som e entram os controles
  (o "nada de tocar sozinho" durou horas: o Rodrigo quis o loop).
  - O vídeo só baixa depois de a página carregar e só roda na tela. A capa é
    reserva: aparece até o loop começar, e fica com movimento reduzido,
    economia de dados ou início automático bloqueado (iPhone poupando bateria).
  - O cache é de um ano: **vídeo novo pede nome novo** (`-v11`), nunca o mesmo
    arquivo por cima. Os cabeçalhos estão em `public/video/.htaccess` (Hostinger)
    e no `next.config.mjs`.
  - O GitHub recusa arquivo acima de 100 MB. Os originais ficam fora do
    repositório, em `site/VSL/`. A legenda já está dentro do vídeo.
  - Com `VIDEO_ID` preenchido, o player do YouTube entra no lugar.
- A copy segue o documento do método: não prometer indicação da IA nem
  número de clientes, e nunca chamar a operação de agência.
- "O que você recebe" são cinco cartões que travam (sticky) e empilham, com
  a mesma altura, o texto na escala da página e uma cena em
  `components/local/Entrega.tsx`, que toca uma vez quando o cartão trava. A
  pessoa do vídeo do link da bio é fictícia, feita com IA: não vira cliente
  nem depoimento.
- As colagens e os desenhos são ilustrativos, com negócio fictício. Não
  mostrar "depois" com resultado sem um caso real.
