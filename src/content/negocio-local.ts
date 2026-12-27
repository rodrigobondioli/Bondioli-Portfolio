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
  { rotulo: "O que eu faço", valor: "Estratégia, diagnóstico nas buscas e IAs e sua presença toda alinhada." },
  { rotulo: "O que você faz", valor: "Uma conversa de 40 minutos comigo e a aprovação do que vai ao ar." },
  { rotulo: "Depois", valor: "Tudo no ar em 7 dias. Seu único trabalho é responder quem chamar." },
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
    blocos: ["Anúncio no bairro", "WhatsApp", "Instagram", "Google", "Diagnóstico nas IAs"],
    itens: [
      "Você paga uma vez",
      "Google, Instagram, WhatsApp e anúncio juntos",
      "Fala direto comigo",
      "Um resumo simples do que foi feito",
    ],
  },
}

export const PASSOS = [
  {
    titulo: "Conversa e diagnóstico",
    texto: "A gente conversa, você libera os acessos e, em até 24h, recebe o diagnóstico nas IAs.",
    quando: "Dia 1",
  },
  {
    titulo: "Execução e aprovação",
    texto: "Eu estruturo cada peça e mando pra você aprovar. Nada vai ao ar sem o seu ok.",
    quando: "Dias 2 a 6",
  },
  {
    titulo: "Conferência e entrega",
    texto: "Revisamos os cinco itens juntos e você recebe o resumo com a prova de cada um.",
    quando: "Dia 7",
  },
]

type Entrega = {
  titulo: string
  marca?: string
  chamada: string
  texto: string
  exemplo?: boolean
  itens: { icone: NomeRisco; texto: string }[]
}

/* Número, nome que já diz o benefício, "Pra…", uma explicação e quatro
   itens: a leitura da página do Muse, que o Rodrigo preferiu (27/12). Os
   limites ("até 10", "até 3") são do escopo. O link da bio não é site:
   não chamar de página própria nem falar em hospedagem. */
export const ITENS: Entrega[] = [
  {
    titulo: "Diagnóstico nas IAs",
    marca: "O diferencial",
    chamada: "Pra você saber quem a IA indica quando o cliente pergunta.",
    texto: "Testo no ChatGPT, no Gemini e na busca do Google. E corrijo o que atrapalha você de aparecer.",
    itens: [
      { icone: "conversa", texto: "Teste no ChatGPT e no Gemini" },
      { icone: "lupa", texto: "Teste na busca do Google" },
      { icone: "alvo", texto: "Quem aparece no seu lugar" },
      { icone: "ajuste", texto: "Ajuste das informações (GEO)" },
    ],
  },
  {
    titulo: "Google Meu Negócio otimizado",
    chamada: "Pra quem pesquisa achar você com tudo certo.",
    texto: "Dele saem ligações, rotas e boa parte do que as IAs leem sobre você.",
    itens: [
      { icone: "perfil", texto: "Perfil completo, com SEO local" },
      { icone: "horario", texto: "Fotos, horário e rotas" },
      { icone: "estrela", texto: "Até 10 avaliações respondidas" },
      { icone: "qr", texto: "QR code pra pedir avaliação" },
    ],
  },
  {
    titulo: "Vitrine no Instagram",
    chamada: "Pra quem entra entender tudo em 10 segundos.",
    texto: "Seu perfil mostra o que você faz, quanto custa e como chamar.",
    itens: [
      { icone: "lapis", texto: "Bio reescrita" },
      { icone: "grade", texto: "Destaques organizados" },
      { icone: "alfinete", texto: "Até 3 posts fixados no topo" },
      { icone: "elo", texto: "Link da bio apontando pro item 4" },
    ],
  },
  {
    titulo: "Link da bio que vende",
    chamada: "Pra transformar visita em conversa.",
    texto: "No lugar do Linktree, uma página com a sua cara, na ordem em que o cliente decide.",
    exemplo: true,
    itens: [
      { icone: "conversa", texto: "Botão direto pro WhatsApp" },
      { icone: "local", texto: "Botão de rotas" },
      { icone: "preco", texto: "Serviços e preços" },
      { icone: "estrela", texto: "Suas melhores avaliações do Google" },
    ],
  },
  {
    titulo: "Campanha para o bairro",
    chamada: "Pra quem está perto te conhecer e chamar.",
    texto: "Leva o bairro direto pro seu WhatsApp.",
    itens: [
      { icone: "megafone", texto: "No Instagram e no Facebook" },
      { icone: "conversa", texto: "Foco em conversa, não curtida" },
      { icone: "local", texto: "Só seu bairro e arredores" },
      { icone: "imagem", texto: "Até 3 criativos com seu material" },
    ],
  },
  {
    titulo: "WhatsApp pronto pra atender",
    chamada: "Pra quem chama ser bem recebido.",
    texto: "Eu configuro o seu WhatsApp Business. Quem responde é você.",
    itens: [
      { icone: "perfil", texto: "Perfil comercial completo" },
      { icone: "conversa", texto: "Mensagem de saudação automática" },
      { icone: "horario", texto: "Aviso de ausência fora do horário" },
      { icone: "certo", texto: "Testado antes de o anúncio rodar" },
    ],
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
  "Diagnóstico nas IAs (ChatGPT, Gemini e Google), com ajustes",
  "Google, com perfil completo",
  "Instagram, com bio e destaques novos",
  "WhatsApp, configurado e testado",
  "Anúncio no bairro, na sua conta",
  "Resumo final com a prova de cada item",
]

export const EXTRAS = [
  { titulo: "Site novo", texto: "Um site completo pro seu negócio, com projeto e prazo próprios.", preco: "Sob consulta", quando: "Projeto à parte" },
  { titulo: "Vídeos UGC com IA", texto: "Conteúdo todo mês sem você precisar gravar. Eu crio com apresentador de IA e você aprova antes.", preco: "Sob consulta", quando: "Adicional mensal" },
  { titulo: "Acompanhamento mensal", texto: "Todo mês: anúncio ajustado, Google atualizado e novo teste nas IAs.", preco: "A partir de R$ 1.397/mês", quando: "Opcional, só a partir do mês 2" },
]

export const PERGUNTAS = [
  { p: "Em quanto tempo fica tudo pronto?", r: "Em 7 dias, contados da nossa conversa de alinhamento e dos acessos liberados. O diagnóstico nas IAs chega primeiro, em até 24h. Se faltar material ou aprovação sua, o prazo anda junto. O que depende do Google ou da Meta segue o tempo deles, e eu te aviso." },
  { p: "Eu preciso fazer alguma coisa?", r: "Pouco. Você preenche um formulário de 5 minutos, libera os acessos, conversa comigo por uns 40 minutos e aprova o que vai ao ar. A montagem é toda minha. Depois, seu trabalho é responder quem chamar." },
  { p: "Como funciona o diagnóstico nas IAs?", r: "Pergunto ao ChatGPT, ao Gemini e à busca do Google o que seu cliente perguntaria. Você vê se aparece, quem é indicado e o que está desencontrado sobre o seu negócio. Eu ajusto as informações, mas quem decide a resposta é a IA: ninguém honesto garante essa indicação." },
  { p: "Isso é SEO ou GEO?", r: "É a base dos dois. SEO é organizar seu negócio pra ser encontrado no Google. GEO é o mesmo cuidado pras respostas das IAs, como ChatGPT e Gemini. Aqui eu arrumo as informações que os dois leem. A posição, quem decide são eles." },
  { p: "A verba do anúncio está inclusa?", r: "Não. A verba é sua, direto na sua conta, e você acompanha cada real. Sugestão: R$ 30/dia. Está incluso o anúncio montado, com até 3 criativos feitos com o seu material." },
  { p: "Como funciona a garantia?", r: "Se em 7 dias não estiver tudo pronto por atraso meu, devolvo seu dinheiro. O prazo começa depois da nossa conversa de alinhamento e dos acessos liberados, e anda junto se faltar material ou aprovação sua. O que depende do Google ou da Meta segue o tempo deles." },
  { p: "Quem vai me atender?", r: "Eu mesmo, Rodrigo Bondioli. Sou especialista em negócio local e respondo pela entrega do começo ao fim." },
]
