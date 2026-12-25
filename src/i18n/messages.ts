import type { Locale } from './paths'

const pt = {
  meta: {
    home: {
      title: 'Tácio de Souza Campos (@t4zo) — Engenheiro de Software',
      description:
        'Portfólio de Tácio de Souza Campos (@t4zo): engenharia de software full-stack — front-end em React/TypeScript e back-end em JavaScript/Node.js e .NET.',
      shareDescription:
        'Projetos reais de fintech, tecnologia assistiva, healthtech e educação construídos por Tácio Campos.',
    },
    contact: {
      title: 'Contato | Tácio de Souza Campos (@t4zo)',
      description:
        'Entre em contato com Tácio de Souza Campos para conversar sobre projetos, desenvolvimento full-stack (front-end em React/TS e back-end em JavaScript/Node.js e .NET) ou oportunidades.',
      shareDescription:
        'Aberto a novos projetos, posições de engenharia e consultorias técnicas.',
    },
  },

  header: {
    skipToContent: 'Pular para o conteúdo principal',
    home: 'Tácio Campos — Página inicial',
    nav: 'Principal',
    projects: 'Projetos',
    about: 'Sobre',
    contact: 'Contato',
    language: 'Idioma',
    toDark: 'Mudar para tema escuro',
    toLight: 'Mudar para tema claro',
  },

  hero: {
    title: 'Transformo problemas complexos em aplicações que',
    titleAccent: 'dão gosto de usar.',
    intro:
      'Sou Tácio de Souza Campos, engenheiro de software desde 2016. Construo produtos digitais rápidos, acessíveis e fáceis de manter — do primeiro rascunho até a produção.',
    contact: 'Entrar em contato',
    seeProjects: 'Ver projetos',
    resume: 'Animar',
    resumeLabel: 'Retomar rotação automática dos projetos',
    pause: 'Pausar',
    pauseLabel: 'Pausar rotação automática dos projetos',
    next: 'Próximo',
    nextLabel: 'Mostrar próximo projeto na pilha',
  },

  projects: {
    anchor: 'projetos',
    title: 'Projetos selecionados',
    details: 'Detalhes',
    detailsOf: (title: string) => `de ${title}`,
    visit: 'Visitar',
    visitOf: (title: string) => `${title} (abre em nova aba)`,
    technologies: 'Tecnologias',
    close: 'Fechar',
    closeOf: (title: string) => `Fechar detalhes de ${title}`,
    visitProject: 'Visitar projeto',
  },

  about: {
    anchor: 'sobre',
    title: 'Sobre',
    since: 'Desde 2016 · Full-Stack',
    lead: 'Construo produtos para web e mobile — tanto tirando ideias do zero quanto evoluindo fluxos críticos em produção.',
    leadSecondary: 'Meu foco é entregar soluções rápidas, acessíveis e apoiadas em',
    leadAccent: 'código simples de manter.',
    chapters: [
      {
        tag: 'Atuação',
        title: 'Do back-end até a interface',
        description:
          'Desenvolvimento full-stack: APIs, regras de negócio e integrações no back-end caminhando junto com um front-end rápido, reutilizável e atento aos detalhes de uso.',
      },
      {
        tag: 'Bagagem',
        title: 'Contextos reais e variados',
        description:
          'Pagamentos Open Banking nos EUA e na Europa, e-commerce de educação médica, plataforma escolar e app móvel de comunicação alternativa.',
      },
      {
        tag: 'Ferramentas',
        title: 'Stack moderna, sem exagero',
        description:
          'Front-end em React, TypeScript, TanStack e Next.js, e back-end tanto com JavaScript/Node.js quanto com .NET — priorizando padrões sólidos e acessibilidade (WCAG 2.2).',
      },
    ],
  },

  cta: {
    title: 'Tem uma ideia boa pra',
    titleAccent: 'tirar do papel?',
    text: 'Seja para um projeto novo ou para somar no seu time de engenharia, bora conversar.',
    button: 'Mandar mensagem',
  },

  contact: {
    back: 'Voltar ao início',
    title: 'Vamos conversar sobre o seu',
    titleAccent: 'próximo passo?',
    intro:
      'Aberto a novos projetos, posições de engenharia e consultorias técnicas. Me conte o contexto e eu respondo direto por e-mail.',
    info: [
      {
        label: 'Como posso somar',
        value:
          'Desenvolvimento full-stack: front-end (React, TypeScript, TanStack) e back-end com JavaScript/Node.js e .NET.',
      },
      {
        label: 'Formato',
        value:
          'Atuação remota em produtos do zero, evolução de sistemas ou reforço técnico para times.',
      },
      {
        label: 'Retorno',
        value:
          'Resposta direta por e-mail, geralmente em até 1 a 2 dias úteis.',
      },
    ],
    formTitle: 'Envie uma mensagem',
    formIntro: 'Escolha o assunto e conte rapidamente o que você precisa.',
    topic: 'Assunto',
    topics: {
      project: 'Novo projeto',
      consulting: 'Consultoria',
      opportunity: 'Oportunidade',
      other: 'Outro',
    },
    name: 'Nome',
    namePlaceholder: 'Seu nome',
    nameError: 'Nome deve conter pelo menos 3 caracteres.',
    email: 'E-mail',
    emailPlaceholder: 'voce@exemplo.com',
    emailError: 'Informe um endereço de e-mail válido.',
    message: 'Mensagem',
    messagePlaceholder: 'Oi Tácio, queria conversar sobre...',
    messageError: 'Sua mensagem precisa ter pelo menos 5 caracteres.',
    send: 'Enviar mensagem',
    sending: 'Enviando...',
    sendingStatus: 'Sua mensagem está a caminho…',
    sendingSlow: 'Ainda enviando — está demorando um pouco mais que o normal.',
    sent: 'Mensagem enviada! Já já ela pousa na minha caixa de entrada.',
    failed: 'O servidor piscou agora — tente novamente em instantes.',
    tooFast: 'Foi rápido demais pro filtro de spam. Tente de novo em alguns segundos.',
    suspicious: 'O filtro de spam estranhou o preenchimento e a mensagem não foi enviada. Clique em enviar de novo.',
  },

  notFound: {
    code: 'Erro 404',
    title: 'Essa rota foi tomar um café e não voltou.',
    text: 'O endereço que você procurou não existe mais por aqui (ou nunca existiu — acontece nas melhores builds).',
    back: 'Voltar para a página inicial',
  },
}

export type Messages = typeof pt

const en: Messages = {
  meta: {
    home: {
      title: 'Tácio de Souza Campos (@t4zo) — Software Engineer',
      description:
        'Portfolio of Tácio de Souza Campos (@t4zo): full-stack software engineering — front end in React/TypeScript, back end in JavaScript/Node.js and .NET.',
      shareDescription:
        'Real fintech, assistive technology, healthtech and education projects built by Tácio Campos.',
    },
    contact: {
      title: 'Contact | Tácio de Souza Campos (@t4zo)',
      description:
        'Get in touch with Tácio de Souza Campos about projects, full-stack development (front end in React/TS, back end in JavaScript/Node.js and .NET) or job opportunities.',
      shareDescription:
        'Open to new projects, engineering roles and technical consulting.',
    },
  },

  header: {
    skipToContent: 'Skip to main content',
    home: 'Tácio Campos — Home',
    nav: 'Main',
    projects: 'Projects',
    about: 'About',
    contact: 'Contact',
    language: 'Language',
    toDark: 'Switch to dark theme',
    toLight: 'Switch to light theme',
  },

  hero: {
    title: 'I turn complex problems into applications',
    titleAccent: 'people enjoy using.',
    intro:
      'I’m Tácio de Souza Campos, a software engineer since 2016. I build digital products that are fast, accessible and easy to maintain — from first draft to production.',
    contact: 'Get in touch',
    seeProjects: 'See projects',
    resume: 'Play',
    resumeLabel: 'Resume automatic project rotation',
    pause: 'Pause',
    pauseLabel: 'Pause automatic project rotation',
    next: 'Next',
    nextLabel: 'Show the next project in the stack',
  },

  projects: {
    anchor: 'projects',
    title: 'Selected projects',
    details: 'Details',
    detailsOf: (title) => `about ${title}`,
    visit: 'Visit',
    visitOf: (title) => `${title} (opens in a new tab)`,
    technologies: 'Technologies',
    close: 'Close',
    closeOf: (title) => `Close ${title} details`,
    visitProject: 'Visit project',
  },

  about: {
    anchor: 'about',
    title: 'About',
    since: 'Since 2016 · Full-Stack',
    lead: 'I build web and mobile products — both taking ideas from scratch and evolving critical flows in production.',
    leadSecondary: 'My focus is shipping fast, accessible solutions built on',
    leadAccent: 'code that’s simple to maintain.',
    chapters: [
      {
        tag: 'What I do',
        title: 'From back end to interface',
        description:
          'Full-stack development: APIs, business rules and integrations on the back end, hand in hand with a fast, reusable front end that cares about the details.',
      },
      {
        tag: 'Experience',
        title: 'Real, varied contexts',
        description:
          'Open Banking payments in the US and Europe, e-commerce for medical education, a school platform and a mobile app for alternative communication.',
      },
      {
        tag: 'Tools',
        title: 'A modern stack, within reason',
        description:
          'Front end in React, TypeScript, TanStack and Next.js, back end in both JavaScript/Node.js and .NET — favoring solid patterns and accessibility (WCAG 2.2).',
      },
    ],
  },

  cta: {
    title: 'Got a good idea',
    titleAccent: 'worth building?',
    text: 'Whether it’s a new project or joining your engineering team, let’s talk.',
    button: 'Send a message',
  },

  contact: {
    back: 'Back to home',
    title: 'Let’s talk about your',
    titleAccent: 'next step.',
    intro:
      'Open to new projects, engineering roles and technical consulting. Tell me the context and I’ll reply directly by email.',
    info: [
      {
        label: 'How I can help',
        value:
          'Full-stack development: front end (React, TypeScript, TanStack) and back end with JavaScript/Node.js and .NET.',
      },
      {
        label: 'How I work',
        value:
          'Remote work on new products, evolving existing systems or extra hands for engineering teams.',
      },
      {
        label: 'Reply time',
        value: 'A direct reply by email, usually within 1 to 2 business days.',
      },
    ],
    formTitle: 'Send a message',
    formIntro: 'Pick a topic and tell me briefly what you need.',
    topic: 'Topic',
    topics: {
      project: 'New project',
      consulting: 'Consulting',
      opportunity: 'Opportunity',
      other: 'Other',
    },
    name: 'Name',
    namePlaceholder: 'Your name',
    nameError: 'Name must be at least 3 characters long.',
    email: 'Email',
    emailPlaceholder: 'you@example.com',
    emailError: 'Enter a valid email address.',
    message: 'Message',
    messagePlaceholder: 'Hi Tácio, I’d like to talk about...',
    messageError: 'Your message must be at least 5 characters long.',
    send: 'Send message',
    sending: 'Sending...',
    sendingStatus: 'Your message is on its way…',
    sendingSlow: 'Still sending — it’s taking a little longer than usual.',
    sent: 'Message sent! It’ll land in my inbox shortly.',
    failed: 'The server blinked — please try again in a moment.',
    tooFast: 'That was too quick for the spam filter. Try again in a few seconds.',
    suspicious: 'Something looked off to the spam filter and your message wasn’t sent. Please press send again.',
  },

  notFound: {
    code: 'Error 404',
    title: 'This route went out for coffee and never came back.',
    text: 'The address you’re looking for isn’t here anymore (or never was — it happens in the best builds).',
    back: 'Back to the home page',
  },
}

export const MESSAGES: Record<Locale, Messages> = { pt, en }
