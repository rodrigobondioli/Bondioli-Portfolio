---
paths:
  - "src/app/**"
  - "src/content/**"
  - "src/lib/materiais/**"
  - "src/components/materiais/**"
  - "src/components/ContactForm.tsx"
  - "src/components/FoundersForm.tsx"
---

# Site: o que cada página tem, o que está pronto e o que saiu do ar

## O que está pronto e o que falta

- [x] `/` — capa de uma tela, logo girando (física própria, portada do Framer)
- [x] `/thanks`
- [x] `/work` — só o "Selected work" e o contato (desde 16/10/2026)
- [x] `/info` (também `/about`, 301) — desde 16/10/2026 é a história do Rodrigo (texto dele, em PT; o EN é tradução), na estrutura do torgo.work/info: faixa "Oi & Hello &" correndo no topo (maiúsculas na linha da barra), foto presa à esquerda com listas que abrem (Experiência, Prêmios, Ensino, Marcas) e o texto longo à direita. Conteúdo em `src/content/info.ts`. O manifesto, o YouTube e o bloco "sobre" saíram daqui.
- [x] `/playground` — título, frase e uma grade masonry em duas metades de 2 colunas (lado a lado acima de 900 = 4 colunas; uma embaixo da outra no tablet e no celular = 2), cada peça num formato, colunas fechando juntas, 11 vagas. Desde 29/10 uma peça `wide` pode abrir a metade dela nas duas colunas — é a pomba, em destaque (o masonry de colunas do CSS não deixa uma peça ocupar só duas; por isso as metades). Conteúdo em `src/content/playground.ts` (cada peça ganha `src` e `title` quando o experimento chegar)
- [x] `/contact` (16/10/2026) — o desenho da /info: a foto dele trabalhando (`rodrigo-contato.webp`; original em `_originais/contato/`) à esquerda, no mesmo lugar, tamanho e espaçamento da foto da /info; à direita o rótulo "Contact" na linha da barra, "Let's talk." com o convite pra founder, o formulário (`ContactForm` → `/api/contact`) e o e-mail. Três colunas (texto · form · foto) foi testado e descartado. A pergunta do formulário é rótulo do campo, não título; todo título de página (`.page-title`) é em caixa normal; o `PillButton` perdeu o rosa e a cambalhota.
- [x] `/founders` (30/11/2026) — a aplicação de founders (posicionamento v3), que nasceu no Clube do Bond (congelado) e veio pra cá. Desenho da /contact: foto da palestra (`rodrigo-palestra.webp`) à esquerda, à direita o rótulo "Para founders", o título em duas frases, o subtítulo das 4 portas, o destaque em `--lit` e o formulário (`FoundersForm` → `/api/founders`). Só em português: mora no layout `(pt)` mas fora de `/pt`, sem hreflang, e sem menu: a barra lateral continua (nome, "Diretor de Criação / São Paulo, Brasil", redes), sem os itens Projetos, Info, Playground e Contato e sem o EN / BR (`SiteNav semIdioma semMenu`; 30/11, pedido do Rodrigo). Acesso pelo link da bio. O envio grava um contato no Resend com a tag `founders-qualificado` (fases 3 e 4) ou `founders-cedo` (1 e 2), e a mensagem depois do envio muda com o grupo. E manda um aviso por e-mail pro `CONTACT_TO` (o mesmo do /contact), assunto "Founder qualificado/cedo: e-mail", com fase, trava e origem; responder vai direto pra pessoa. Precisa de `RESEND_CONTACTS_KEY` (chave com acesso a contatos; a `RESEND_API_KEY` é só de envio) e de rodar `npm run resend:founders` uma vez antes de publicar (cria os campos; sem eles a tag se perde). Opções do formulário em `src/content/founders.ts`. Com ela, `/privacidade` (só PT), linkada no aceite.
- [x] `/materiais` e `/materiais/[slug]` (18/12/2026) — o material prometido em cada vídeo do YouTube, liberado com um cadastro (nome, e-mail, WhatsApp) que vale pra todos por 1 ano. Só em português, sem menu, no layout `(pt)` fora de `/pt`, como a `/founders`. Os materiais são criados no CRM (app.rodrigobondioli.com → Materiais), que é dono das tabelas e das migrations; o site usa um usuário do banco que só enxerga elas. Código em `src/lib/materiais/` e `src/components/materiais/`. Três regras: o conteúdo bloqueado nunca entra no HTML (só o servidor busca, depois de conferir o cookie); e-mail e Resend rodam depois da resposta e podem falhar sem travar o acesso; sem `MATERIAIS_DATABASE_URL` e `MATERIAIS_SECRET` a área responde 404 e o build não depende do banco. O link do e-mail já entra liberado (o navegador do app do YouTube não divide cookie com o do e-mail). Variáveis no `.env.example`.
- [x] Pack e campanha (25/12/2026) — com 3 blocos ou mais a página do material vira pack: uma seção por bloco (`#nome-da-secao`), menu na barra da esquerda, no lugar do cargo (quando os títulos dos blocos são "Passo N · …", ele se divide em Comece aqui, Passos e Extras; senão, numera; bloco de texto sem título continua a seção de cima; âncora que mudar entra em `lib/materiais/ajustes.ts`; "(2:34)" no fim do título e link do YouTube com `&t=` do próprio vídeo tocam no player da página); o convite pro grupo do WhatsApp fica no topo, ao lado do sol (no celular, no conteúdo), e abas de texto presas no topo no celular, "Anterior" e "Próxima" no fim. Com 1 ou 2 blocos, a página simples de sempre. A campanha (`Campanha.tsx`) aparece pra todo mundo na vitrine e nos materiais: card discreto no canto de baixo à direita no desktop; abaixo de 1100, um bloco no fim do conteúdo, antes de Anterior e Próxima (a barra fixa no pé cobria o texto e o "Copiar"); o selo e o X do lado de fora; fechada, não volta na mesma visita. Era uma faixa no topo, que o Rodrigo achou forte demais: não trazer de volta. Todo link de patrocinador passa por `/go/<slug>?m=<material>`, que conta o clique depois da resposta e manda pro afiliado: robô não conta, a mesma pessoa conta uma vez a cada 10 minutos, e campanha encerrada volta pro material. O destino vem sempre do banco, nunca da URL. A campanha fica 1 minuto em memória, e se o banco falhar a página abre sem ela.
- [ ] `/projects/[slug]` — 16 páginas, conteúdo em `src/content/projects.json`.
      Estrutura extraída do Framer está descrita na conversa. Era escuro
      fixo (`--bg-dark`); desde 12/10/2026 segue o tema (ver "Tema").
- [x] `/mediakit` — conteúdo em `src/content/mediakit.json` (era `/mediakit/home`
      no Framer; a URL nova é `/mediakit`). Números e estrutura medidos no
      Framer, roupa da `/work` — decisão do Rodrigo em 23/09/2026.

As URLs antigas foram mantidas. Só essa mudou.

**Cases fora do ar (12/10/2026):** Filmboss e C-Carbon saíram, a pedido.
Não foram apagados: ficam como `"draft": true` no `projects.json` (rascunho
não entra em lista nenhuma e a página dá 404), as imagens estão em
`_originais/fora-do-ar-2026-10-12/` com um LEIA-ME de como voltar, e as
URLs antigas redirecionam pra `/work` (307, porque podem voltar). O Flashbang e o
Tilt Tech saíram do mesmo jeito em 14/10/2026 (imagens em
`_originais/fora-do-ar-2026-10-14/`). O Tilt Tech deu lugar ao Worm (Brand,
Visual system). Atenção: o disco do Mac não diferencia maiúscula de
minúscula — `Worm` e `worm` são a mesma pasta.
