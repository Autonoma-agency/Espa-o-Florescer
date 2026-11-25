// "CMS" local que imita o formato do DatoCMS usado no site estudado:
// cada bloco tem __typename + id, e as páginas são listas de blocos.
// Conteúdo: landing da psicóloga Katarine Santiago (Espaço Florescer).
// Nos títulos, *palavras entre asteriscos* saem em itálico (splitEmphasis).

const whatsappNumber = '5513991825861'
const whatsappMessage = 'Olá, Katarine! Vim pelo site e gostaria de saber sobre horários disponíveis.'
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

// CTA principal do site: tudo leva para a conversa no WhatsApp.
const whatsappCta = (label: string) => ({ label, to: whatsappUrl, target: '_blank' })

// Fotos do consultório (public/). A ordem aqui é a ordem na galeria do hero do Atendimento.
const officePhotos = [
  { src: '/consultorio-poltrona-amarela.webp', alt: 'Poltrona amarela com almofada ao lado de uma mesinha com plantas, em frente à parede de madeira ripada', caption: 'A poltrona amarela, perto da janela.' },
  { src: '/consultorio-poltrona-cinza.webp', alt: 'Poltrona cinza com almofada e mesinha com planta, sobre tapete felpudo', caption: 'Um canto calmo para a conversa.' },
  { src: '/consultorio-sala.webp', alt: 'Vista da sala com poltronas, tapete e janela ampla com luz natural', caption: 'Luz natural e espaço para respirar.' },
  { src: '/consultorio-livros.webp', alt: 'Livros de psicologia em primeiro plano, com a poltrona amarela ao fundo', caption: 'Alguns livros que fazem parte do caminho.' },
]

export const common = {
  siteName: 'Espaço Florescer de Psicologia',
  legalName: 'Espaço Florescer de Psicologia Ltda',
  cnpj: '49.718.682/0001-61',
  professional: 'Katarine Santiago',
  crp: 'CRP 06/109865',
  location: 'Praia Grande · Boqueirão · SP',
  whatsapp: { label: '(13) 99182-5861', href: whatsappUrl },
  mainMenu: [
    { label: 'Início', to: '/' },
    { label: 'Sobre', to: '/sobre' },
    { label: 'Atendimento', to: '/atendimento' },
  ],
  headerCta: whatsappCta('Agendar conversa'),
  footerCta: whatsappCta('Conversar pelo WhatsApp'),
  socials: [
    { label: 'Instagram @flores_cer901', href: 'https://www.instagram.com/flores_cer901/' },
  ],
  emergencyNotice: 'O WhatsApp não é um canal de emergência. Em situação de crise, ligue para o CVV (188, 24 horas) ou para o SAMU (192).',
}

export const pages: Record<string, { seo: { title: string, description: string }, blocks: any[] }> = {
  home: {
    seo: {
      title: 'Psicóloga em Praia Grande',
      description: 'Katarine Santiago, psicóloga (CRP 06/109865). Terapia Cognitivo-Comportamental para crianças, adolescentes e adultos, presencial em Praia Grande (Boqueirão) ou online.',
    },
    blocks: [
      {
        __typename: 'BlockHeroRecord',
        id: 'hero',
        title: 'Pode chegar *sem saber explicar*',
        subtitle: 'Katarine Santiago, psicóloga em Praia Grande e online. Atendo crianças, adolescentes e adultos: um espaço para compreender o que você sente e construir maneiras mais saudáveis de lidar com as dificuldades.',
        eyebrow: 'Psicologia · TCC',
        cta: whatsappCta('Conversar pelo WhatsApp'),
        secondaryCta: { label: 'Conheça meu trabalho', to: '/sobre' },
        // Parede + chão sem flores (montado de um quadro do vídeo) e, à direita,
        // a foto da Kat numa moldura em arco. (Para a árvore animada: `tree: true`.)
        backdrop: '/hero-fundo.webp',
        portrait: { src: '/hero-kat.webp', alt: 'Katarine Santiago, psicóloga, sorrindo' },
      },
      {
        __typename: 'BlockTextGalleryRecord',
        id: 'gallery',
        title: 'Talvez você se *reconheça* aqui',
        items: [
          { id: 'g1', title: '“Minha cabeça não para.”', text: 'Penso em tudo o tempo inteiro, me preocupo demais e não consigo relaxar.' },
          { id: 'g2', title: '“Estou cansada de dar conta de tudo.”', text: 'Cuido de todo mundo e sinto que nunca faço o suficiente.' },
          { id: 'g3', title: '“Já tentei de tudo e não sei o que fazer.”', text: 'Não sei mais como lidar com o que estou sentindo, ou com o comportamento do meu filho.' },
        ],
      },
      {
        __typename: 'BlockAboutRecord',
        id: 'about',
        eyebrow: 'Como eu trabalho',
        text: 'Acredito em uma terapia que vai além de ouvir. Com a Terapia Cognitivo-Comportamental, de forma próxima e participativa, você não sai da sessão só tendo falado dos problemas: compreende melhor o que vive e desenvolve recursos para enfrentá-los.',
        cta: { label: 'Conhecer o atendimento', to: '/atendimento' },
      },
      {
        __typename: 'BlockNewsRecord',
        id: 'news',
        title: 'Antes da *primeira conversa*',
        cta: { label: 'Dúvidas frequentes', to: '/sobre#duvidas' },
        items: [
          { id: 'n1', source: 'Sem julgamento', title: 'Você não precisa ter as palavras certas', excerpt: 'A terapia não é um lugar de julgamento. A gente começa de onde você está.' },
          { id: 'n2', source: 'Em conjunto', title: 'Um processo construído a dois', excerpt: 'Não existem respostas prontas. Existem caminhos que construímos juntos, com participação, tempo e respeito ao seu jeito.' },
          { id: 'n3', source: 'Crianças e adolescentes', title: 'A família faz parte do cuidado', excerpt: 'No atendimento infantil, entendo o contexto da família e oriento os responsáveis, respeitando as necessidades de cada criança.' },
        ],
      },
      {
        __typename: 'BlockContactRecord',
        id: 'contact',
        title: 'Vamos *conversar?*',
        text: 'Me chame no WhatsApp para tirar dúvidas e ver os horários disponíveis. Sem compromisso.',
        cta: whatsappCta('Chamar no WhatsApp'),
      },
    ],
  },
  atendimento: {
    seo: {
      title: 'Atendimento',
      description: 'Psicoterapia presencial em Praia Grande (Boqueirão) ou online, para crianças, adolescentes e adultos. Horários de segunda a sábado.',
    },
    blocks: [
      {
        __typename: 'BlockHeroRecord',
        id: 'a-hero',
        title: 'Presencial *ou online*',
        gallery: officePhotos,
      },
      {
        __typename: 'BlockPricingRecord',
        id: 'modalidades',
        title: 'Escolha *como prefere*',
        plans: [
          {
            id: 'presencial',
            name: 'Presencial',
            price: 'Praia Grande · Boqueirão',
            features: ['Crianças, adolescentes e adultos', 'Orientação aos responsáveis no atendimento infantil', 'R. Fumio Miyazi, 141 · Boqueirão (Ed. Meridian Prime Offices)'],
            cta: whatsappCta('Agendar presencial'),
          },
          {
            id: 'online',
            name: 'Online',
            price: 'De onde você estiver',
            features: ['Mesma abordagem e cuidado do presencial', 'Crianças, adolescentes e adultos', 'Sem deslocamento na sua rotina'],
            cta: whatsappCta('Agendar online'),
            highlight: true,
          },
        ],
      },
      {
        __typename: 'BlockSpecsRecord',
        id: 'horarios',
        title: 'Horários',
        rows: [
          ['Segunda', '09h às 19h'],
          ['Terça', '08h às 19h'],
          ['Quarta', '09h às 18h'],
          ['Quinta', '13h às 21h'],
          ['Sexta', '08h às 14h'],
          ['Sábado', '09h às 12h'],
        ],
      },
      {
        // Mapa do Google pelo endereço; `center` fica como reserva (nº 141, via OpenStreetMap).
        __typename: 'BlockMapRecord',
        id: 'a-mapa',
        title: 'Onde *fica*',
        text: 'Edifício Meridian Prime Offices · R. Fumio Miyazi, 141 · Boqueirão, Praia Grande - SP · 11701-160',
        address: 'Edifício Meridian Prime Offices, R. Fumio Miyazi, 141 - Boqueirão, Praia Grande - SP, 11701-160',
        center: { lat: -24.0071277, lng: -46.4146779 },
        zoom: 16,
        linkLabel: 'Como chegar',
      },
      {
        __typename: 'BlockContactRecord',
        id: 'a-contact',
        title: 'Vamos ver um *horário?*',
        text: 'A disponibilidade muda ao longo da semana. Me chame no WhatsApp e vemos juntos o melhor horário para você.',
        cta: whatsappCta('Chamar no WhatsApp'),
      },
    ],
  },
  sobre: {
    seo: {
      title: 'Sobre',
      description: 'Katarine Santiago, psicóloga (CRP 06/109865) em Praia Grande. Terapia Cognitivo-Comportamental para crianças, adolescentes e adultos.',
    },
    blocks: [
      {
        // Apresentação da Kat. Texto só com o que está no briefing (formação e
        // trajetória ainda não foram informadas).
        __typename: 'BlockIntroRecord',
        id: 's-intro',
        eyebrow: 'Prazer',
        title: 'Sou a *Katarine*',
        paragraphs: [
          'Psicóloga (CRP 06/109865), atendo crianças, adolescentes e adultos com a Terapia Cognitivo-Comportamental, no consultório em Praia Grande ou online.',
          'Acredito em uma terapia próxima e participativa, construída em conjunto, no seu tempo e com respeito ao seu jeito. Um espaço para compreender o que você sente e encontrar maneiras mais saudáveis de lidar com as dificuldades.',
        ],
        // Foto diferente da do hero da home (hero-kat.webp), cortada na cintura
        // (a calça começa em ~69% da altura da foto).
        photo: { src: '/kat-braco-cruzado.webp', alt: 'Katarine Santiago, psicóloga, de braços cruzados e sorrindo', cut: 0.26 },
        cta: whatsappCta('Conversar pelo WhatsApp'),
        // Primeiro bloco da página: o título é o h1.
        h1: true,
      },
      {
        __typename: 'BlockAboutRecord',
        id: 's-about',
        eyebrow: 'No que eu acredito',
        text: 'Em uma terapia que vai além de ouvir. Um processo construído em conjunto, de forma próxima e participativa, com tempo e respeito ao seu jeito.',
      },
      {
        __typename: 'BlockNewsRecord',
        id: 's-tcc',
        title: 'Como a *TCC* ajuda',
        items: [
          { id: 't1', source: 'Compreender', title: 'Entender o que você sente', excerpt: 'Olhamos juntos a relação entre o que você pensa, sente e faz no dia a dia.' },
          { id: 't2', source: 'Construir', title: 'Desenvolver recursos', excerpt: 'Em vez de só falar dos problemas, construímos maneiras mais saudáveis de lidar com eles.' },
          { id: 't3', source: 'Família', title: 'Incluir quem cuida', excerpt: 'Com crianças e adolescentes, os responsáveis participam e recebem orientação.' },
        ],
      },
      {
        __typename: 'BlockFaqRecord',
        id: 'duvidas',
        title: 'Dúvidas frequentes',
        eyebrow: 'Antes de começar',
        intro: 'As perguntas que mais recebo. Ficou alguma dúvida? Me chame no WhatsApp e a gente conversa.',
        items: [
          { q: 'Preciso saber explicar o que estou sentindo?', a: 'Não. Muita gente chega sem conseguir nomear o que está acontecendo. Entender isso faz parte do processo, e a gente começa de onde você está.' },
          { q: 'O que é a Terapia Cognitivo-Comportamental?', a: 'É uma abordagem estruturada e fundamentada em evidências científicas. Ela ajuda a entender a relação entre pensamentos, emoções e comportamentos e a construir estratégias para lidar com as dificuldades.' },
          { q: 'Você atende crianças e adolescentes?', a: 'Sim. Atendo crianças, adolescentes e adultos. No atendimento infantil, os responsáveis também participam: entender o contexto familiar e orientar a família faz parte do cuidado.' },
          { q: 'Como saber se meu filho precisa de ajuda?', a: 'Nem toda mudança de comportamento é um problema, e nem sempre é fácil saber se é parte do desenvolvimento. Se algo persiste e preocupa, vale conversar. Juntos, entendemos o que está acontecendo e avaliamos se a terapia faz sentido.' },
          { q: 'Quanto tempo dura a terapia?', a: 'Depende de cada pessoa. A terapia é um processo construído em conjunto, que pede participação, tempo e respeito à sua individualidade.' },
          { q: 'Como funciona o atendimento online?', a: 'Segue a mesma abordagem e o mesmo cuidado do presencial, de onde você estiver. Os detalhes são combinados pelo WhatsApp.' },
          { q: 'Onde fica o consultório?', a: 'No Edifício Meridian Prime Offices: R. Fumio Miyazi, 141, Boqueirão, Praia Grande - SP (CEP 11701-160).' },
          { q: 'Qual é o valor da sessão?', a: 'Valores e horários disponíveis são informados pelo WhatsApp.' },
          { q: 'O WhatsApp atende emergências?', a: 'Não. Em situação de crise, ligue para o CVV (188, 24 horas) ou para o SAMU (192).' },
        ],
      },
      {
        __typename: 'BlockContactRecord',
        id: 's-contact',
        title: 'Vamos *conversar?*',
        text: 'Me chame no WhatsApp para tirar dúvidas e ver os horários disponíveis. Sem compromisso.',
        cta: whatsappCta('Chamar no WhatsApp'),
      },
    ],
  },
}
