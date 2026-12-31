/**
 * O conteúdo da /negocio-local (26/12/2026): a página de vendas do pacote
 * "Estrutura de Presença Local". Só em português.
 *
 * O texto vem da página feita no Muse. Onde ela prometia mais do que o
 * pacote entrega, vale o documento de método (documentos/metodo-e-
 * workflow-de-entrega.md, no projeto Negócios locais): a promessa é a
 * instalação dos cinco itens, nunca a indicação pela IA nem número de
 * clientes. Mudou a oferta lá, muda aqui. Site, página e hospedagem não
 * fazem parte do pacote: site é projeto à parte (Rodrigo, 27/12).
 */

/** O WhatsApp que recebe os botões: só dígitos, com 55 e DDD.
 *  Vazio, os botões abrem um e-mail e a página fica fora do Google. */
export const WHATSAPP: string = "5511932001431"

/** O vídeo da abertura, servido pelo próprio site. A versão vai no nome do
 *  arquivo, porque o cache dura um ano: vídeo novo, nome novo. */
export const VIDEO = {
  computador: "/video/vsl-negocio-local-v10-1080.mp4",
  celular: "/video/vsl-negocio-local-v10-720.mp4",
  capa: "/video/vsl-negocio-local-v10.webp",
}

/** Opção: o id do vídeo no YouTube (o que vem depois de "v="). Preenchido,
 *  o player do YouTube entra no lugar do vídeo acima. */
export const VIDEO_ID: string = ""

/** Pronta pra divulgar: entra no sitemap e pode ser indexada. */
export const NO_AR = WHATSAPP !== ""

export const CAMINHO = "/negocio-local"
/** O dia da última mudança de conteúdo da página. Vai no sitemap: só muda
 *  quando a página mudar de verdade. */
export const ATUALIZADA = "2026-12-31"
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
  { rotulo: "O que eu faço", valor: "Diagnóstico 5D, estratégia e sua presença toda alinhada." },
  { rotulo: "O que você faz", valor: "Duas conversas de 1 hora comigo e a aprovação do que vai ao ar." },
  { rotulo: "Depois", valor: "Tudo no ar em 15 dias. Seu único trabalho é responder quem chamar." },
]

export const DORES = [
  { icone: "relogio", titulo: "Cliente sem constância", texto: "Uma semana enche. Na outra, some. Você fica refém do movimento da rua." },
  { icone: "casas", titulo: "O bairro não te conhece", texto: "Quem mora a três ruas da sua porta nunca ouviu falar de você." },
  { icone: "desencontro", titulo: "Informação desencontrada", texto: "Horário errado no Google, preço sumido. O cliente desiste antes de chamar." },
  { icone: "brilho", titulo: "A indicação vai pro concorrente", texto: "A pergunta vai pro Google e pras IAs. E outro nome aparece antes do seu." },
  { icone: "foto", titulo: "Instagram não vira cliente", texto: "Bio confusa, link perdido. A pessoa olha, não entende como comprar e fecha." },
  { icone: "grafico", titulo: "Anúncio sem retorno", texto: "Você impulsiona, gasta e não sabe o que volta pro caixa." },
] as const

export const PILHAS = {
  // as listas se respondem linha por linha: manter a mesma ordem nas duas
  comum: {
    titulo: "Do jeito comum",
    legenda: "Uma ação solta pra resolver tudo",
    blocos: ["Só postar no Instagram", "Post impulsionado"],
    itens: [
      "Mensalidade todo mês",
      "Só cuida do anúncio",
      "Cada hora fala com um",
      "Relatório que ninguém entende",
    ],
  },
  pacote: {
    titulo: "Estrutura de Presença Local",
    legenda: "Cinco peças pensadas pra funcionar juntas",
    // de cima pra baixo: a base é o diagnóstico, o anúncio vem por último
    blocos: ["Campanha para o bairro", "Link da bio que vende", "Vitrine no Instagram", "Google Meu Negócio otimizado", "Diagnóstico 5D"],
    itens: [
      "Você paga uma vez",
      "Google, Instagram, link da bio e anúncio juntos",
      "Fala direto comigo",
      "Um resumo simples do que foi feito",
    ],
  },
}

export const PASSOS = [
  {
    titulo: "Diagnóstico 5D",
    texto: "Eu entendo o seu negócio: audiência, produto, distribuição, vendas e margem.",
    quando: "Dias 1 a 7",
  },
  {
    titulo: "Execução e aprovação",
    texto: "Eu estruturo cada peça e mando pra você aprovar. Nada vai ao ar sem o seu ok.",
    quando: "Dias 8 a 14",
  },
  {
    titulo: "Conferência e entrega",
    texto: "Revisamos os cinco itens juntos e você recebe o resumo com a prova de cada um.",
    quando: "Dia 15",
  },
]

/* Os cinco cartões que empilham: nome, uma frase "Pra…" e quatro entregas.
   A cena de cada um é a de mesmo índice em components/local/Entrega. Os
   limites ("até 10", "até 3") são do escopo. O link da bio não é site: não
   chamar de página própria nem falar em hospedagem. */
export const ITENS = [
  {
    titulo: "Diagnóstico 5D",
    chamada: "Onde seu negócio perde cliente e o que resolver primeiro.",
    itens: ["5 dimensões do negócio, com nota", "O que Google e IAs dizem de você", "Quem aparece no seu lugar", "O que fazer primeiro, em ordem"],
  },
  {
    titulo: "Google Meu Negócio otimizado",
    chamada: "Pra quem pesquisa achar você com tudo certo.",
    itens: ["Perfil completo, com SEO local", "Fotos, horário e rotas", "Até 10 avaliações respondidas", "QR code pra pedir avaliação"],
  },
  {
    titulo: "Vitrine no Instagram",
    chamada: "Pra quem entra entender tudo em 10 segundos.",
    itens: ["Bio reescrita", "Destaques organizados", "Até 3 posts fixados no topo", "Link da bio apontando pro item 4"],
  },
  {
    titulo: "Link da bio que vende",
    chamada: "Pra transformar visita em conversa, no lugar do Linktree.",
    itens: ["Vídeo curto opcional", "Serviços, preços e rotas", "WhatsApp com a mensagem pronta", "Suas melhores avaliações do Google"],
  },
  {
    titulo: "Campanha para o bairro",
    chamada: "Pra quem está perto te conhecer e chamar.",
    itens: ["No Instagram e no Facebook", "Foco em conversa, não curtida", "Só seu bairro e arredores", "Até 3 criativos com seu material"],
  },
]

export const PUBLICO = [
  { titulo: "Atende com hora marcada", texto: "Clínica, estética, salão, barbearia, estúdio de tatuagem." },
  { titulo: "Recebe cliente na porta", texto: "Bar, restaurante, loja de bairro, pet\u00a0shop, oficina." },
  { titulo: "Presta serviço na região", texto: "Reforma, manutenção, instalação, atendimento em domicílio." },
] as const

/* Os dois primeiros são do Rodrigo (27/12). O da Tattoaria é o do case
   publicado em /pt/projects/tattoaria: não trocar por número sem fonte. */
export const NUMEROS = [
  { valor: "20+", rotulo: "anos em publicidade, branding e digital" },
  { valor: "Cannes Lions", rotulo: "Prata em Cyber (2014) e Clio Awards (2009)" },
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
  "Diagnóstico 5D, com teste e ajustes no Google e nas IAs",
  "Google Meu Negócio, com perfil completo",
  "Instagram, com bio e destaques novos",
  "Link da bio, com vídeo curto opcional",
  "Campanha para o bairro, na sua conta",
  "Resumo final com a prova de cada item",
]

export const EXTRAS = [
  { titulo: "Site novo", texto: "Um site completo pro seu negócio, com projeto e prazo próprios.", preco: "Sob consulta", quando: "Projeto à parte" },
  { titulo: "Vídeos UGC com IA", texto: "Conteúdo todo mês sem você precisar gravar. Eu crio com apresentador de IA e você aprova antes.", preco: "Sob consulta", quando: "Adicional mensal" },
  { titulo: "Acompanhamento mensal", texto: "Todo mês: anúncio ajustado, Google atualizado e novo teste nas IAs.", preco: "A partir de R$ 1.397/mês", quando: "Opcional, só a partir do mês 2" },
]

export const PERGUNTAS = [
  { p: "Em quanto tempo fica tudo pronto?", r: "Em 15 dias, contados da nossa primeira conversa e dos acessos liberados. Os 7 primeiros são do Diagnóstico 5D, antes de eu mexer em qualquer coisa. Se faltar material ou aprovação sua, o prazo anda junto. O que depende do Google ou da Meta segue o tempo deles, e eu te aviso." },
  { p: "Eu preciso fazer alguma coisa?", r: "Pouco. Você preenche um formulário de uns 20 minutos, libera os acessos, tem duas conversas de 1 hora comigo e aprova o que vai ao ar. A montagem é toda minha. Depois, seu trabalho é responder quem chamar." },
  { p: "Como funciona o Diagnóstico 5D?", r: "Olho as cinco dimensões do seu negócio: audiência, produto, distribuição, vendas e margem. Cada uma ganha uma nota de 1 a 5, e você recebe a ordem do que resolver. O teste nas IAs faz parte: pergunto ao ChatGPT, ao Gemini e à busca do Google o que seu cliente perguntaria. Você vê se aparece e quem é indicado. Eu ajusto as informações, mas quem decide a resposta é a IA: ninguém honesto garante essa indicação." },
  { p: "Isso é SEO ou GEO?", r: "É a base dos dois. SEO é organizar seu negócio pra ser encontrado no Google. GEO é o mesmo cuidado pras respostas das IAs, como ChatGPT e Gemini. Aqui eu arrumo as informações que os dois leem. A posição, quem decide são eles." },
  { p: "A verba do anúncio está inclusa?", r: "Não. A verba é sua, direto na sua conta, e você acompanha cada real. Sugestão: R$ 30/dia. Está incluso o anúncio montado, com até 3 criativos feitos com o seu material." },
  { p: "Como funciona a garantia?", r: "Se em 15 dias não estiver tudo pronto por atraso meu, devolvo seu dinheiro. O prazo começa depois da nossa primeira conversa e dos acessos liberados, e anda junto se faltar material ou aprovação sua. O que depende do Google ou da Meta segue o tempo deles." },
  { p: "Quem vai me atender?", r: "Eu mesmo, Rodrigo Bondioli. Sou especialista em negócio local e respondo pela entrega do começo ao fim." },
]
