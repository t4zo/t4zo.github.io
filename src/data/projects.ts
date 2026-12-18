export type ProjectCategory =
  | 'Cidadania & Gestão'
  | 'Educação'
  | 'Experimentos Web'

export type Project = {
  id: string
  indexLabel: string
  title: string
  badge: string
  category: 'Fintech' | 'Impacto Social' | 'HealthTech' | ProjectCategory
  image: string
  width: number
  height: number
  imageFit: 'cover' | 'contain'
  alt: string
  link: string
  tagline: string
  summary: string
  highlights: string[]
  tags: string[]
  featured: boolean
  bentoSpan?: 'wide' | 'compact'
}

export const PROJECTS: Project[] = [
  {
    id: 'trustly',
    indexLabel: '01',
    title: 'Trustly',
    badge: 'Fintech · EUA & Europa',
    category: 'Fintech',
    image: '/assets/images/trustly.png',
    width: 1838,
    height: 1191,
    imageFit: 'cover',
    alt: 'Interface web da Trustly apresentando solução de pagamentos bancários diretos para consumidores e lojistas',
    link: 'https://www.trustly.com',
    tagline:
      'Pagamentos conta-a-conta sem fricção de cartão nos mercados americano e europeu.',
    summary:
      'Atuação em fluxos de Open Banking e transações simplificadas em escala internacional, onde cada milissegundo de latência, estado de erro e detalhe de acessibilidade impacta conversão e confiança.',
    highlights: [
      'Fluxos críticos de pagamento com alta exigência de confiabilidade e UX clara',
      'Padrões internacionais de qualidade de código e compatibilidade cross-browser',
      'Interface pensada para transmitir segurança sem burocracia visual',
    ],
    tags: ['Fintech', 'Open Banking', 'Frontend Architecture', 'UX Crítica'],
    featured: true,
    bentoSpan: 'wide',
  },
  {
    id: 'saca',
    indexLabel: '02',
    title: 'SACA',
    badge: 'Impacto Social · Mobile',
    category: 'Impacto Social',
    image: '/assets/images/saca.jpg',
    width: 640,
    height: 426,
    imageFit: 'cover',
    alt: 'Telas do aplicativo móvel SACA com cartões visuais ilustrados para apoio à comunicação infantil',
    link: 'https://play.google.com/store/apps/details?id=xyz.saca',
    tagline:
      'Tecnologia assistiva no bolso para apoiar crianças com dificuldades de comunicação.',
    summary:
      'Aplicativo móvel de Comunicação Alternativa e Ampliada (CAA) criado para dar autonomia a crianças no dia a dia — com cartões visuais diretos, resposta imediata ao toque e zero poluição cognitiva.',
    highlights: [
      'Foco real em inclusão social, acessibilidade cognitiva e alvos de toque generosos',
      'Fluxo intuitivo para uso conjunto entre crianças, famílias e educadores',
      'Publicado na Google Play Store',
    ],
    tags: ['Mobile', 'Acessibilidade', 'Inclusão Social', 'UX Assistiva'],
    featured: true,
    bentoSpan: 'compact',
  },
  {
    id: 'artmed360',
    indexLabel: '03',
    title: 'Artmed 360',
    badge: 'HealthTech · E-Commerce',
    category: 'HealthTech',
    image: '/assets/images/artmed360.png',
    width: 731,
    height: 454,
    imageFit: 'cover',
    alt: 'Página da plataforma Artmed 360 exibindo catálogo de programas de atualização e cursos na área da saúde',
    link: 'https://www.artmed360.com.br',
    tagline:
      'E-commerce e ecossistema digital de educação continuada para profissionais da saúde.',
    summary:
      'Desenvolvimento de vitrine, descoberta de catálogo e jornada de compra para conteúdos científicos e cursos médicos — equilibrando densidade de informação com leitura leve e performance.',
    highlights: [
      'Catálogo rico com foco em descoberta rápida e SEO',
      'Jornada responsiva pensada para médicos e estudantes em movimento',
      'Componentização consistente para múltiplas linhas de produto',
    ],
    tags: ['E-Commerce', 'HealthTech', 'React', 'Performance Web'],
    featured: true,
    bentoSpan: 'compact',
  },
  {
    id: 'saed',
    indexLabel: '04',
    title: 'SAED',
    badge: 'EdTech · Avaliação',
    category: 'Educação',
    image: '/assets/images/saed.jpg',
    width: 640,
    height: 426,
    imageFit: 'cover',
    alt: 'Interface do sistema SAED para realização de simulados escolares e acompanhamento de desempenho',
    link: 'https://saed.taciosc.com',
    tagline:
      'Simulados e diagnóstico de desempenho escolar construídos junto com quem dá aula.',
    summary:
      'Sistema de Avaliação Educacional onde professores elaboram questões próprias e acompanham indicadores reais de aprendizagem através da resolução dos alunos.',
    highlights: [
      'Ambiente de prova limpo e focado para reduzir distração durante simulados',
      'Ferramentas práticas para criação de questões por docentes',
      'Visão clara de evolução pedagógica',
    ],
    tags: ['EdTech', 'Web App', 'Educação', 'Design de Produto'],
    featured: true,
    bentoSpan: 'wide',
  },
  {
    id: 'egesplan',
    indexLabel: '05',
    title: 'Egesplan',
    badge: 'GovTech · Gestão Municipal',
    category: 'Cidadania & Gestão',
    image: '/assets/images/egesplan.png',
    width: 664,
    height: 189,
    imageFit: 'contain',
    alt: 'Identidade visual da plataforma Egesplan de gestão estratégica e coordenação de dados municipais',
    link: 'https://egesplan.vercel.app',
    tagline:
      'Sistema web para gestão estratégica e coordenação integrada de dados de prefeituras.',
    summary:
      'Plataforma pensada para tirar planilhas soltas do caminho e dar visibilidade operacional a secretarias e equipes de planejamento municipal.',
    highlights: [
      'Organização de metas e fluxos administrativos municipais',
      'Interface direta para uso diário de gestores públicos',
    ],
    tags: ['GovTech', 'Gestão Pública', 'Dashboard'],
    featured: false,
  },
  {
    id: 'pgp',
    indexLabel: '06',
    title: 'PGP Juazeiro',
    badge: 'Cidadania · 2020',
    category: 'Cidadania & Gestão',
    image: '/assets/images/pgp.png',
    width: 1091,
    height: 635,
    imageFit: 'cover',
    alt: 'Portal do Programa de Governo Participativo de Juazeiro com áreas para envio de propostas cidadãs',
    link: 'https://pgpjuazeiroba.netlify.app',
    tagline:
      'Portal do Programa de Governo Participativo para coleta de propostas em Juazeiro-BA.',
    summary:
      'Aplicação desenvolvida em 2020 para ouvir demandas reais dos bairros e comunidades de Juazeiro durante o processo de construção participativa de propostas.',
    highlights: [
      'Formulário participativo acessível em dispositivos móveis simples',
      'Forte apelo regional com identidade visual acolhedora',
    ],
    tags: ['Cidadania', 'Portal Web', 'Juazeiro-BA'],
    featured: false,
  },
  {
    id: 'osfederas',
    indexLabel: '07',
    title: 'Os Federa',
    badge: 'Educação · Hub Pessoal',
    category: 'Educação',
    image: '/assets/images/osfederas.png',
    width: 1252,
    height: 626,
    imageFit: 'cover',
    alt: 'Tela inicial do site Os Federa destacando materiais didáticos e apresentação de professor',
    link: 'https://osfedera.netlify.app',
    tagline:
      'Renovação completa de site pessoal e hub de conteúdos para professor.',
    summary:
      'Projeto sob medida para modernizar a presença digital de um educador, organizando materiais, avisos e identidade visual de forma leve e rápida.',
    highlights: [
      'Leitura fluida em celular para alunos em trânsito',
      'Estrutura objetiva sem excesso de menus',
    ],
    tags: ['Educação', 'UI Design', 'Web Performance'],
    featured: false,
  },
  {
    id: 'covid19',
    indexLabel: '08',
    title: 'COVID-19 Tracker',
    badge: 'Dados · Monitoramento',
    category: 'Experimentos Web',
    image: '/assets/images/covid19.jpg',
    width: 640,
    height: 426,
    imageFit: 'cover',
    alt: 'Painel de monitoramento global da COVID-19 com indicadores por país e gráficos comparativos',
    link: 'https://covid19-tracker-azure.vercel.app',
    tagline:
      'Painel interativo para rastreamento global e por país de indicadores epidemiológicos.',
    summary:
      'Experimento de visualização de dados em tempo real consumindo APIs públicas para transformar números brutos em leitura clara por região.',
    highlights: [
      'Filtragem rápida por país com atualização de métricas',
      'Visualização objetiva em momentos de alta demanda por informação',
    ],
    tags: ['Data Viz', 'APIs Públicas', 'React'],
    featured: false,
  },
  {
    id: 'netflix',
    indexLabel: '09',
    title: 'Netflix UI Lab',
    badge: 'Lab · Streaming UI',
    category: 'Experimentos Web',
    image: '/assets/images/netflix.jpg',
    width: 640,
    height: 426,
    imageFit: 'cover',
    alt: 'Interface do experimento Netflix UI Lab exibindo vitrine de filmes e séries em tema escuro',
    link: 'https://netflix-blush.vercel.app',
    tagline:
      'Experimento front-end com criação de contas e catálogo dinâmico de séries e filmes.',
    summary:
      'Projeto de laboratório explorando autenticação, atualização periódica de catálogo e carrosséis responsivos inspirados em plataformas de streaming.',
    highlights: [
      'Exploração prática de fluxos de cadastro e vitrines horizontais',
      'Base importante de aprendizado que deu origem ao portfólio anterior',
    ],
    tags: ['Lab', 'Streaming UI', 'Autenticação'],
    featured: false,
  },
]

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured)
export const LAB_PROJECTS = PROJECTS.filter((p) => !p.featured)
export const LAB_CATEGORIES: ReadonlyArray<'Todos' | ProjectCategory> = [
  'Todos',
  'Cidadania & Gestão',
  'Educação',
  'Experimentos Web',
]
