/**
 * O conteúdo da /negocio-local (26/12/2026): a página de vendas do pacote
 * "Cliente Local no Automático". Só em português.
 *
 * O texto vem da página feita no Muse. Onde ela prometia mais do que o
 * pacote entrega, vale o documento de método (documentos/metodo-e-
 * workflow-de-entrega.md, no projeto Negócios locais): a promessa é a
 * instalação dos seis itens, nunca a indicação pela IA nem número de
 * clientes. Mudou a oferta lá, muda aqui.
 */

/** O WhatsApp que recebe os botões: só dígitos, com 55 e DDD.
 *  Vazio, os botões abrem um e-mail e a página fica fora do Google. */
export const WHATSAPP = ""

/** O id do vídeo no YouTube (o que vem depois de "v="). Vazio, a página
 *  mostra a vaga do vídeo. */
export const VIDEO_ID = ""

/** Pronta pra divulgar: entra no sitemap e pode ser indexada. */
export const NO_AR = WHATSAPP !== ""

export const CAMINHO = "/negocio-local"
export const PRECO = "R$ 2.997"

export function contato(mensagem: string) {
  return WHATSAPP
    ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`
    : `mailto:hello@rodrigobondioli.com?subject=${encodeURIComponent("Cliente Local no Automático")}&body=${encodeURIComponent(mensagem)}`
}

export const QUERO = "Oi! Quero o pacote Cliente Local no Automático pro meu negócio."
export const DUVIDA = "Oi! Quero saber mais sobre o pacote Cliente Local no Automático."

export const FICHA = [
  { rotulo: "Estratégia", valor: "Diagnóstico e posicionamento pro seu negócio fazer sentido pra quem já quer comprar." },
  { rotulo: "Estrutura", valor: "Google, Instagram, página e WhatsApp alinhados sob a mesma lógica, das buscas e IAs até o primeiro contato." },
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
    titulo: "Confirmação e diagnóstico",
    texto: "Pagou, confirmou: e-mail e WhatsApp, em minutos. A gente conversa, você libera os acessos e em 24h sai o diagnóstico: a IA indica você ou o concorrente?",
    quando: "Dia 1",
  },
  {
    titulo: "Montagem",
    texto: "Eu monto tudo e te aviso a cada entrega, por e-mail e WhatsApp. Nada é publicado sem o seu ok.",
    quando: "Dias 2 a 6",
  },
  {
    titulo: "No ar",
    texto: "Conferimos os seis itens juntos. E você recebe o resumo de tudo, com a prova de cada um.",
    quando: "Dia 7",
  },
]

export const DESTAQUE = {
  titulo: "Indicação pela IA",
  chamada: "Pra você saber o que a IA responde quando o cliente pede indicação.",
  texto: "Testo no ChatGPT, no Gemini e na busca do Google. E corrijo o que está desencontrado sobre você.",
  itens: [
    "Teste de visibilidade no ChatGPT e no Gemini",
    "Diagnóstico: quem está sendo indicado no seu lugar",
    "Ajustes nas suas informações públicas",
  ],
}

export type Vinheta = "google" | "instagram" | "pagina" | "whatsapp" | "campanha"

export const ITENS: { vinheta: Vinheta; titulo: string; chamada: string; itens: string[]; nota?: string }[] = [
  {
    vinheta: "google",
    titulo: "Google Meu Negócio otimizado",
    chamada: "Pra quem pesquisa encontrar tudo certo sobre você.",
    itens: [
      "Perfil completo: categorias, serviços e descrição",
      "Fotos organizadas e horários corretos",
      "Botão de contato e link de rotas funcionando",
      "Até 10 avaliações pendentes respondidas e QR code pra pedir novas",
    ],
  },
  {
    vinheta: "instagram",
    titulo: "Vitrine no Instagram",
    chamada: "Pra quem entra entender tudo em 10 segundos.",
    itens: [
      "Bio reescrita: o que faz, pra quem, onde",
      "Destaques organizados: serviços, preços, endereço, avaliações",
      "Até 3 conteúdos seus fixados no topo",
      "Link da bio apontando pra sua página própria",
    ],
  },
  {
    vinheta: "pagina",
    titulo: "Link da bio que vende",
    chamada: "Pra transformar visita em conversa.",
    itens: [
      "Uma página sua, com foto ou vídeo real do negócio",
      "Botão direto de WhatsApp, sem intermediário",
      "Botão de rotas: um toque e o GPS abre no seu endereço",
      "Serviços, preços e suas avaliações do Google",
    ],
    nota: "Hospedagem inclusa por 12 meses.",
  },
  {
    vinheta: "whatsapp",
    titulo: "WhatsApp que responde",
    chamada: "Pra ninguém chegar e encontrar silêncio.",
    itens: [
      "WhatsApp Business completo, com até 10 serviços no catálogo",
      "Saudação, mensagem de ausência e respostas rápidas",
      "Contatos organizados em listas",
      "IA do próprio WhatsApp alimentada e testada, quando disponível na sua conta",
    ],
  },
  {
    vinheta: "campanha",
    titulo: "Campanha para o bairro",
    chamada: "Pra quem está perto te conhecer e chamar.",
    itens: [
      "Uma campanha de Meta Ads (Facebook e Instagram)",
      "Objetivo: conversa no WhatsApp, não curtida",
      "Raio local: só seu bairro e arredores",
      "Até 3 criativos, feitos com o seu material",
    ],
    nota: "A verba é sua, direto na sua conta. Sugestão: R$ 30/dia pra começar.",
  },
]

export const PUBLICO = [
  { icone: "clinica", titulo: "Clínica ou estética", texto: "Agenda com buraco. Paciente que pesquisa e escolhe quem aparece melhor." },
  { icone: "balcao", titulo: "Barbearia, bar ou restaurante", texto: "Você vive do bairro conhecer, indicar e lembrar de você." },
  { icone: "loja", titulo: "Loja ou serviço local", texto: "Loja de bairro, oficina, pet shop, prestador. Se o cliente é daqui, serve." },
] as const

export const E_PRA_VOCE = [
  "Seu serviço é bom e falta o cliente te encontrar",
  "Você não tem tempo (nem vontade) de virar marqueteiro",
  "Quer tudo pronto, com prazo e preço fechados",
  "Topa investir R$ 30/dia de verba na sua própria conta",
]
export const NAO_E_PRA_VOCE = [
  "Você procura uma fórmula mágica de ficar rico rápido",
  "Quer aprender marketing e fazer tudo sozinho",
  "Espera garantia de número de clientes",
  "Seu negócio não atende cliente local",
]

export const INCLUSO = [
  "Teste de indicação no ChatGPT e no Gemini, com diagnóstico e ajustes",
  "Google Meu Negócio otimizado",
  "Vitrine no Instagram pronta",
  "Link da bio que vende, com 12 meses de hospedagem",
  "WhatsApp Business configurado e testado",
  "Campanha para o bairro, na sua conta",
  "Resumo final com a prova de cada item",
]

export const EXTRAS = [
  { titulo: "Vídeos UGC com IA", texto: "Pack mensal estilo depoimento, gerado com IA. Sem filmar ninguém.", preco: "Adicional mensal, sob consulta" },
  { titulo: "Site novo", texto: "Simples e rápido, pra transformar visita em chamada.", preco: "Projeto à parte, orçamento fechado antes de começar" },
  { titulo: "Manutenção mensal", texto: "Campanha ajustada, Google atualizado e um novo teste de indicação aos 30 dias.", preco: "A partir de R$ 497/mês, só a partir do mês 2" },
]

export const PERGUNTAS = [
  { p: "Em quanto tempo fica tudo pronto?", r: "7 dias, contados da nossa conversa inicial e da liberação dos acessos. A confirmação do pagamento sai em minutos e o diagnóstico em 24h depois desse começo. Se faltar material ou aprovação sua, o prazo anda junto. E o que depende de liberação do Google ou da Meta segue o tempo deles: eu comprovo o que foi feito e te aviso." },
  { p: "Eu preciso fazer alguma coisa?", r: "Pouco: um formulário de 5 minutos, liberar os acessos, uma conversa de uns 40 minutos e aprovar o que vai ao ar. Sem aula. A montagem é toda minha. Depois da entrega, reserve cerca de 10 minutos por dia pra responder quem chamar." },
  { p: "Serve pro meu tipo de negócio?", r: "Se seu cliente é da cidade ou do bairro, serve. Clínica, barbearia, bar, restaurante, loja, prestador." },
  { p: "Como funciona o teste de indicação pela IA?", r: "Pergunto ao ChatGPT e ao Gemini o que seu cliente perguntaria. Você vê se aparece, quem é indicado e o que está desencontrado sobre o seu negócio. Eu ajusto as informações, mas quem decide a resposta é a IA: ninguém honesto garante essa indicação." },
  { p: "A verba do anúncio está inclusa?", r: "Não. A verba é sua, direto na sua conta, e você acompanha cada real. Sugestão: R$ 30/dia. Incluso: a campanha montada e os criativos prontos." },
  { p: "Preciso pagar mensalidade depois?", r: "Não. O pacote é pagamento único. A manutenção (a partir de R$ 497/mês) é opcional e só começa no mês 2. A hospedagem da sua página está inclusa por 12 meses; depois disso, sem manutenção, eu te entrego os arquivos." },
  { p: "Como funciona a garantia?", r: "Garanto os seis itens executados e conferidos em até 7 dias, contados da conversa inicial e dos acessos liberados. Se eu não fizer a minha parte nesse prazo, devolvo o valor. Isso não tira nenhum direito que a lei já te dá." },
  { p: "Quem vai me atender: uma agência, uma equipe?", r: "Nenhum dos dois. Quem atende e responde sou eu, Rodrigo Bondioli." },
]
