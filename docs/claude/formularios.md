# Formulários e Resend

> Leia antes de mexer em `/founders`, `/api/contact` ou `/api/founders`. O desenho da `/contact` está em `paginas.md`. Texto original do `CLAUDE.md`, movido sem mudança em 25/12/2026.

## O que está pronto e o que falta

- [x] `/founders` (30/11/2026) — a aplicação de founders (posicionamento v3), que nasceu no Clube do Bond (congelado) e veio pra cá. Desenho da /contact: foto da palestra (`rodrigo-palestra.webp`) à esquerda, à direita o rótulo "Para founders", o título em duas frases, o subtítulo das 4 portas, o destaque em `--lit` e o formulário (`FoundersForm` → `/api/founders`). Só em português: mora no layout `(pt)` mas fora de `/pt`, sem hreflang, e sem menu: a barra lateral continua (nome, "Diretor de Criação / São Paulo, Brasil", redes), sem os itens Projetos, Info, Playground e Contato e sem o EN / BR (`SiteNav semIdioma semMenu`; 30/11, pedido do Rodrigo). Acesso pelo link da bio. O envio grava um contato no Resend com a tag `founders-qualificado` (fases 3 e 4) ou `founders-cedo` (1 e 2), e a mensagem depois do envio muda com o grupo. E manda um aviso por e-mail pro `CONTACT_TO` (o mesmo do /contact), assunto "Founder qualificado/cedo: e-mail", com fase, trava e origem; responder vai direto pra pessoa. Precisa de `RESEND_CONTACTS_KEY` (chave com acesso a contatos; a `RESEND_API_KEY` é só de envio) e de rodar `npm run resend:founders` uma vez antes de publicar (cria os campos; sem eles a tag se perde). Opções do formulário em `src/content/founders.ts`. Com ela, `/privacidade` (só PT), linkada no aceite.

## Armadilhas do projeto

- **O formulário envia de verdade**, por `/api/contact` → Resend. Isso é o
  motivo de o site não ser mais `output: "export"`: export puro não compila
  rota nenhuma. A conta Resend já tem `send.rodrigobondioli.com` verificado
  (SPF/DKIM) e uma chave só de envio travada nesse domínio. As variáveis
  estão em `.env.example`; sem elas a rota responde 500 e o formulário mostra
  o caminho manual em vez de engolir o que a pessoa escreveu.
