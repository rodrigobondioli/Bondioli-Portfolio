/**
 * O conteúdo da /negocio-local (26/12/2026): a página de vendas do pacote
 * "Estrutura de Presença Local". Só em português.
 *
 * O texto vem da página feita no Muse. Onde ela prometia mais do que o
 * pacote entrega, vale o documento de método (documentos/metodo-e-
 * workflow-de-entrega.md, no projeto Negócios locais): a promessa é a
 * instalação dos seis itens, nunca a indicação pela IA nem número de
 * clientes. Mudou a oferta lá, muda aqui.
 */
import type { NomeRisco } from "@/components/local/Risco"

/** O WhatsApp que recebe os botões: só dígitos, com 55 e DDD.
 *  Vazio, os botões abrem um e-mail e a página fica fora do Google. */
export const WHATSAPP: string = "5511932001431"

/** O id do vídeo no YouTube (o que vem depois de "v="). Vazio, a página
 *  mostra a vaga do vídeo. */
export const VIDEO_ID = ""

/** Pronta pra divulgar: entra no sitemap e pode ser indexada. */
export const NO_AR = WHATSAPP !== ""

export const CAMINHO = "/negocio-local"
/** O dia da última mudança de conteúdo da página. Vai no sitemap: só muda
 *  quando a página mudar de verdade. */
export const ATUALIZADA = "2026-12-27"
export const PRECO = "R$ 2.997"

export function contato(mensagem: string) {
  return WHATSAPP
    ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`
    : `mailto:hello@rodrigobondioli.com?subject=${encodeURIComponent("Estrutura de Presença Local")}&body=${encodeURIComponent(mensagem)}`
}

export const QUERO = "Oi! Quero a Estrutura de Presença Local pro meu negócio."
/* Uma mensagem por posição: pelo texto o Rodrigo sabe de onde a pessoa veio. */
export const FALAR = "Oi, Rodrigo! Acabei de abrir a página da Estrutura de Presença Local e quero falar sobre o meu negócio."
export const ITENS_VISTOS = "Oi, Rodrigo! Vi tudo o que vem na Estrutura de Presença Local e quero pro meu negócio."
export const CONHECER = "Oi, Rodrigo! Li a sua história na página da Estrutura de Presença Local e quero conversar com você."
export const CASO = "Oi, Rodrigo! Vi o caso da Tattoaria e quero a Estrutura de Presença Local pro meu negócio."
export const DUVIDA = "Oi, Rodrigo! Vi a página da Estrutura de Presença Local e tenho uma dúvida: "

export const FICHA = [
  { rotulo: "Estratégia", valor: "Diagnóstico e posicionamento pro seu negócio fazer sentido pra quem já quer comprar." },
  { rotulo: "Estrutura", valor: "Google, Instagram, página e WhatsApp alinhados, das buscas e IAs até o primeiro contato." },
  { rotulo: "Formato", valor: "Você participa de uma conversa e aprova o que vai ao ar. Entrego tudo pronto em 7 dias." },
]

export const DORES = [
  { icone: "relogio", titulo: "Cliente sem constância", texto: "Uma semana enche. Na outra, some. Você fica refém do movimento da rua." },
  { icone: "casas", titulo: "O bairro não te conhece", texto: "Quem mora a três ruas da sua porta nunca ouviu falar de você." },
  { icone: "desencontro", titulo: "Informação desencontrada", texto: "Horário errado no Google, preço sumido. O cliente desiste antes de chamar." },
  { icone: "brilho", titulo: "A indicação vai pro concorrente", texto: "A pergunta vai pro Google e pras IAs. E outro nome aparece antes do seu." },
  { icone: "foto", titulo: "Instagram não vira cliente", texto: "Bio confusa, link perdido. A pessoa olha, não entende como comprar e fecha." },
  { icone: "grafico", titulo: "Anúncio sem retorno", texto: "Você impulsiona, gasta e não sabe o que volta." },
] as const

export const PILHAS = {
  // as listas se respondem linha por linha: manter a mesma ordem nas duas
  comum: {
    titulo: "Do jeito comum",
    legenda: "Uma ação solta pra resolver tudo",
    blocos: ["Torcida", "Post impulsionado"],
    itens: [
      "Ninguém olhando pro que o Google e as IAs respondem",
      "Cada canal falando uma coisa, com informação desencontrada",
      "Anúncio jogado pra fora sem página preparada pra receber",
      "Mensalidade eterna sem nada concreto entregue",
    ],
  },
  pacote: {
    titulo: "Estrutura de Presença Local",
    legenda: "Seis peças pensadas pra funcionar juntas",
    // de cima pra baixo: a base é o diagnóstico, a campanha vem por último
    blocos: ["Campanha para o bairro", "WhatsApp preparado", "Página própria", "Instagram vitrine", "Google otimizado", "Diagnóstico nas IAs"],
    itens: [
      "Diagnóstico do que o Google e as IAs dizem sobre você",
      "Todos os canais alinhados sob a mesma lógica e informação",
      "Campanha local apontada pra onde o cliente decide",
      "Preço fechado, tudo no ar em 7 dias e sem mensalidade",
    ],
  },
}

export const PASSOS = [
  {
    titulo: "Alinhamento e diagnóstico",
    texto: "Conversa rápida de alinhamento, liberação de acessos e diagnóstico em até 24h.",
    quando: "Dia 1",
  },
  {
    titulo: "Execução e aprovação",
    texto: "Eu estruturo cada peça e mando pra você aprovar. Nada vai ao ar sem o seu ok.",
    quando: "Dias 2 a 6",
  },
  {
    titulo: "Conferência e entrega",
    texto: "Revisamos os seis itens juntos e você recebe o resumo com a prova de cada um.",
    quando: "Dia 7",
  },
]

type Entrega = { titulo: string; chamada: string; itens: { icone: NomeRisco; texto: string }[] }

/* Nome, uma linha e quatro rótulos curtos: a clareza da página do Estêvão,
   pedido do Rodrigo (27/12). Os limites ("até 10", "até 3") são do escopo. */
export const DESTAQUE: Entrega = {
  titulo: "Diagnóstico nas IAs",
  chamada: "O que a IA responde quando o cliente pede indicação.",
  itens: [
    { icone: "conversa", texto: "Teste no ChatGPT e no Gemini" },
    { icone: "lupa", texto: "Teste na busca do Google" },
    { icone: "alvo", texto: "Quem aparece no seu lugar" },
    { icone: "ajuste", texto: "Ajuste das informações (GEO)" },
  ],
}

export const ITENS: Entrega[] = [
  {
    titulo: "Google otimizado",
    chamada: "Pra quem pesquisa encontrar tudo certo.",
    itens: [
      { icone: "perfil", texto: "Perfil completo, com SEO local" },
      { icone: "horario", texto: "Fotos, horário e rotas" },
      { icone: "estrela", texto: "Até 10 avaliações respondidas" },
      { icone: "qr", texto: "QR code pra pedir avaliação" },
    ],
  },
  {
    titulo: "Instagram vitrine",
    chamada: "Pra quem entra entender em 10 segundos.",
    itens: [
      { icone: "lapis", texto: "Bio reescrita" },
      { icone: "grade", texto: "Destaques organizados" },
      { icone: "alfinete", texto: "Até 3 posts fixados no topo" },
      { icone: "elo", texto: "Link pra sua página" },
    ],
  },
  {
    titulo: "Página própria",
    chamada: "Pra transformar visita em conversa.",
    itens: [
      { icone: "imagem", texto: "Foto ou vídeo real do negócio" },
      { icone: "conversa", texto: "Botão direto do WhatsApp" },
      { icone: "local", texto: "Rota em um toque" },
      { icone: "preco", texto: "Serviços, preços e avaliações" },
    ],
  },
  {
    titulo: "WhatsApp preparado",
    chamada: "Pra ninguém encontrar silêncio.",
    itens: [
      { icone: "catalogo", texto: "Catálogo com até 10 serviços" },
      { icone: "horario", texto: "Saudação e mensagem de ausência" },
      { icone: "lista", texto: "Contatos em listas" },
      { icone: "ia", texto: "IA do WhatsApp, quando disponível" },
    ],
  },
  {
    titulo: "Campanha para o bairro",
    chamada: "Pra quem está perto te conhecer.",
    itens: [
      { icone: "megafone", texto: "Uma campanha no Meta Ads" },
      { icone: "conversa", texto: "Foco em conversa, não curtida" },
      { icone: "local", texto: "Só seu bairro e arredores" },
      { icone: "imagem", texto: "Até 3 criativos com seu material" },
    ],
  },
]

/* O depois, sem prometer venda: só o que a entrega deixa funcionando
   (documento de método, dias 2 a 5). */
export const DEPOIS = [
  { titulo: "Quem procura, acha certo", texto: "Horário, fotos e rota certos no Google, e a mesma informação no Instagram." },
  { titulo: "Quem se interessa, te chama", texto: "Um toque na sua página e a conversa abre no WhatsApp." },
  { titulo: "Quem chama, tem resposta", texto: "Mesmo de porta fechada, o WhatsApp recebe a pessoa por você." },
]

export const PUBLICO = [
  { titulo: "Atende com hora marcada", texto: "Clínica, estética, salão, barbearia, estúdio de tatuagem." },
  { titulo: "Recebe cliente na porta", texto: "Bar, restaurante, loja de bairro, pet\u00a0shop, oficina." },
  { titulo: "Presta serviço na região", texto: "Reforma, manutenção, instalação, atendimento em domicílio." },
] as const

/* Os dois primeiros são do Rodrigo (27/12). O da Tattoaria é o do case
   publicado em /pt/projects/tattoaria: não trocar por número sem fonte. */
export const NUMEROS = [
  { valor: "20+", rotulo: "anos em estratégia digital" },
  { valor: "9", rotulo: "países atendidos ao redor do mundo" },
  { valor: "R$ 400 mil", rotulo: "de faturamento médio por mês na Tattoaria" },
]

/** O texto alternativo das fotos de roupa da Tattoaria, na ordem do flipbook. */
export const FOTOS_ROUPA = [
  "Mulher tatuada com camiseta preta da Tattoaria, com o logo em letra cursiva",
  "Homem de braços tatuados desenha sob uma luminária, com camiseta da Tattoaria",
  "Tatuador com boné da Tattoaria e máscara, trabalhando em uma tatuagem",
  "Mulher sentada com moletom claro da Tattoaria e capuz na cabeça",
]

export const INCLUSO = [
  "Diagnóstico nas IAs: teste no ChatGPT, no Gemini e no Google, com ajustes",
  "Google otimizado",
  "Instagram vitrine",
  "Página própria, com 12 meses de hospedagem",
  "WhatsApp preparado e testado",
  "Campanha para o bairro, na sua conta",
  "Resumo final com a prova de cada item",
]

export const EXTRAS = [
  { titulo: "Vídeos UGC com IA", texto: "Pack mensal de vídeos curtos com apresentador de IA. Sem filmar ninguém.", preco: "Sob consulta", quando: "Adicional mensal" },
  { titulo: "Site novo", texto: "Simples e rápido, pra transformar a visita de quem chega em chamada.", preco: "Orçamento fechado", quando: "Projeto à parte, combinado antes de começar" },
  { titulo: "Acompanhamento mensal", texto: "Todo mês: campanha ajustada, Google atualizado e novo teste nas IAs.", preco: "A partir de R$ 1.397/mês", quando: "Opcional, só a partir do mês 2" },
]

export const PERGUNTAS = [
  { p: "Em quanto tempo fica tudo pronto?", r: "7 dias, contados da nossa conversa de alinhamento e dos acessos liberados. A confirmação do pagamento sai em minutos e o diagnóstico, nas primeiras 24h. Se faltar material ou aprovação sua, o prazo anda junto. O que depende do Google ou da Meta segue o tempo deles, e eu te aviso." },
  { p: "Eu preciso fazer alguma coisa?", r: "Pouco. Primeiro a gente conversa e você tira as dúvidas. Depois do pagamento, você preenche um formulário de 5 minutos, libera os acessos, faz a conversa de alinhamento comigo, de uns 40 minutos, e aprova o que vai ao ar. A montagem é toda minha. Depois da entrega, reserve cerca de 10 minutos por dia pra organizar os contatos. O atendimento continua com você." },
  { p: "Serve pro meu tipo de negócio?", r: "Se o seu cliente é da cidade ou do bairro, serve. Vale pra quem atende com hora marcada, recebe cliente na porta ou presta serviço na região." },
  { p: "Como funciona o diagnóstico nas IAs?", r: "Pergunto ao ChatGPT, ao Gemini e à busca do Google o que seu cliente perguntaria. Você vê se aparece, quem é indicado e o que está desencontrado sobre o seu negócio. Eu ajusto as informações, mas quem decide a resposta é a IA: ninguém honesto garante essa indicação." },
  { p: "Isso é SEO ou GEO?", r: "É a base dos dois. SEO é organizar seu negócio pra ser encontrado no Google. GEO é o mesmo cuidado pras respostas das IAs, como ChatGPT e Gemini. Aqui eu arrumo as informações que os dois leem. A posição, quem decide são eles." },
  { p: "A verba do anúncio está inclusa?", r: "Não. A verba é sua, direto na sua conta, e você acompanha cada real. Sugestão: R$ 30/dia. Está inclusa a campanha montada, com até 3 criativos feitos com o seu material." },
  { p: "Preciso pagar mensalidade depois?", r: "Não. A estrutura tem pagamento único. O acompanhamento mensal (a partir de R$ 1.397/mês) é opcional e só começa no mês 2. A hospedagem da sua página está inclusa por 12 meses; depois disso, sem acompanhamento, eu te entrego os arquivos." },
  { p: "Como funciona a garantia?", r: "Garanto os seis itens executados e conferidos em até 7 dias, contados da conversa de alinhamento e dos acessos liberados. Se eu não fizer a minha parte nesse prazo, devolvo o valor. Isso não tira nenhum direito que a lei já te dá." },
  { p: "Quem vai me atender?", r: "Eu mesmo, Rodrigo Bondioli. Sou especialista em negócio local e respondo pela entrega do começo ao fim." },
]
