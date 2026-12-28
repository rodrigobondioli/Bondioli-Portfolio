---
paths:
  - "src/styles/**"
  - "src/components/YouTube.*"
  - "src/components/SmoothScroll.tsx"
  - "src/lib/lenis.ts"
  - "src/lib/projects.ts"
  - "src/content/assets.json"
  - "src/app/api/contact/**"
  - "next.config.*"
---

# Site: medir em vez de estimar, e armadilhas que já custaram tempo

## Como trabalhar nisso

O jeito que funcionou, e que vale repetir: **medir o Framer, não estimar.**

O site antigo continua publicado em <https://only-experiment-626593.framer.app>.
Abrir a página lá e a nossa lado a lado, e comparar com `getComputedStyle` —
não no olho. Quase todo erro desta migração veio de estimar em vez de medir:
raio de borda que não existia, entrelinha 1.5 onde era 1.3, largura máxima de
container que o Framer não tem, régua de 88 onde era 224.

Duas armadilhas que já custaram tempo:

1. **Nem todo "efeito" é animação.** A régua do projeto em destaque (bloco que saiu da /work em 12/10, mas a lição vale) sobe sozinha
   e só depois o texto chega — isso é *layout*, 788px de espera, não um fade.
   Medir a distância entre os elementos antes de escrever qualquer `transition`.
2. **`100vw` conta a barra de rolagem.** Foi o que criou scroll horizontal no
   ticker. Usar `100%` e deixar a seção cortar.

```bash
npm run dev     # localhost:3000
npm run build   # build de produção (.next)
npm run start   # serve o build em localhost:3000
```

## Armadilhas do projeto

- **`overflow-x: clip`** no html/body, não `hidden`: `hidden` vira contexto de
  rolagem e mata o `position: sticky` da imagem do destaque.
- **Scroll suave é Lenis** — o mesmo que o Framer usava (dá pra ver a classe
  `.lenis` no html do site publicado).
- **O formulário envia de verdade**, por `/api/contact` → Resend. Isso é o
  motivo de o site não ser mais `output: "export"`: export puro não compila
  rota nenhuma. A conta Resend já tem `send.rodrigobondioli.com` verificado
  (SPF/DKIM) e uma chave só de envio travada nesse domínio. As variáveis
  estão em `.env.example`; sem elas a rota responde 500 e o formulário mostra
  o caminho manual em vez de engolir o que a pessoa escreveu.
- **Legenda do YouTube:** `cc_load_policy=0` é só sugestão. O player recarrega o
  módulo de legenda a cada volta do loop. Só segura chamando `unloadModule`
  (nos dois nomes, `captions` e `cc`) de tempos em tempos enquanto toca.
- **Imagens dos projetos** estão em `public/projects/<slug>/`. O CMS do Framer
  guardava URLs de `framerusercontent.com`; `src/content/assets.json` traduz
  URL → arquivo local, e `asset()` em `src/lib/projects.ts` faz a busca.
- **Não há rodapé** (16/10/2026, pedido do Rodrigo: "a gente já tá com
  tudo isso na lateral"). O `SiteFooter` foi apagado (fica no histórico).
  O download do portfólio em .md (`/portfolio.md`) continua no ar, mas sem
  link no site — era o último item do rodapé.
- **A raiz foi limpa em 28/09/2026.** O que não fazia parte do site no ar
  (site-v2, landings do curso, assets do site estático antigo, backups)
  está em `_to_delete/2026-09-28-faxina/`, com um LEIA-ME. `_to_delete/`
  e `_originais/` ficam fora do git e do deploy. O Anti Designer Pato
  (landings, app do curso, `Marketing/`) saiu de vez, a pedido. Original
  pesado de vídeo/foto vai em `_originais/`; só a versão comprimida entra
  em `public/`.
