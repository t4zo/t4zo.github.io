export type Project = {
  id: string
  indexLabel: string
  title: string
  context: string
  image: string
  width: number
  height: number
  alt: string
  link: string
  summary: string
  details: string
  highlights: string[]
  stack: string
  bentoSpan: 'wide' | 'compact'
}

export const PROJECTS: Project[] = [
  {
    id: 'trustly',
    indexLabel: '01',
    title: 'Trustly',
    context: 'Fintech · EUA & Europa',
    image: '/assets/images/trustly.png',
    width: 1838,
    height: 1191,
    alt: 'Interface web da Trustly apresentando solução de pagamentos bancários diretos para consumidores e lojistas',
    link: 'https://www.trustly.com',
    summary:
      'Pagamentos bancários conta-a-conta, sem cartão, para consumidores e lojistas nos EUA e na Europa.',
    details:
      'Atuação em fluxos de Open Banking em escala internacional, onde latência baixa, estados de erro claros e acessibilidade afetam diretamente a confiança na hora de pagar.',
    highlights: [
      'Fluxos críticos de pagamento com foco em confiabilidade e clareza',
      'Compatibilidade cross-browser e padrões internacionais de código',
      'Experiência direta para reduzir atrito na etapa de checkout',
    ],
    stack: 'Open Banking · Arquitetura Front-end · UX Crítica',
    bentoSpan: 'wide',
  },
  {
    id: 'saca',
    indexLabel: '02',
    title: 'SACA',
    context: 'Tecnologia Assistiva · Mobile',
    image: '/assets/images/saca.jpg',
    width: 640,
    height: 426,
    alt: 'Telas do aplicativo móvel SACA com cartões visuais ilustrados para apoio à comunicação infantil',
    link: 'https://play.google.com/store/apps/details?id=xyz.saca',
    summary:
      'Aplicativo móvel de comunicação alternativa criado para dar autonomia a crianças no dia a dia.',
    details:
      'Construído com cartões visuais diretos, resposta imediata ao toque e leitura limpa para facilitar a rotina entre crianças, famílias e educadores.',
    highlights: [
      'Alvos de toque generosos e baixa carga cognitiva',
      'Fluxo simples pensado para uso conjunto em casa ou na escola',
      'Disponível na Google Play Store',
    ],
    stack: 'Mobile · Acessibilidade · Inclusão Social',
    bentoSpan: 'compact',
  },
  {
    id: 'artmed360',
    indexLabel: '03',
    title: 'Artmed 360',
    context: 'HealthTech · E-Commerce',
    image: '/assets/images/artmed360.png',
    width: 731,
    height: 454,
    alt: 'Página da plataforma Artmed 360 exibindo catálogo de programas de atualização e cursos na área da saúde',
    link: 'https://www.artmed360.com.br',
    summary:
      'E-commerce e plataforma de educação continuada para médicos e profissionais da saúde.',
    details:
      'Desenvolvimento de vitrine, descoberta de catálogo e jornada de compra para programas de atualização científica — equilibrando volume de conteúdo com navegação rápida.',
    highlights: [
      'Catálogo estruturado para busca rápida e bom desempenho em SEO',
      'Jornada responsiva pensada para leitura em movimento',
      'Componentes reutilizáveis entre múltiplas linhas de produto',
    ],
    stack: 'React · E-Commerce · Performance Web',
    bentoSpan: 'compact',
  },
  {
    id: 'saed',
    indexLabel: '04',
    title: 'SAED',
    context: 'EdTech · Avaliação Escolar',
    image: '/assets/images/saed.jpg',
    width: 640,
    height: 426,
    alt: 'Interface do sistema SAED para realização de simulados escolares e acompanhamento de desempenho',
    link: 'https://saed.taciosc.com',
    summary:
      'Plataforma de simulados onde professores criam questões próprias e acompanham a evolução da turma.',
    details:
      'Sistema de avaliação educacional focado em reduzir distrações durante a resolução das provas e dar visibilidade prática dos resultados para docentes.',
    highlights: [
      'Ambiente de simulado limpo para concentração dos alunos',
      'Ferramentas diretas para cadastro de questões por professores',
      'Leitura clara de desempenho escolar',
    ],
    stack: 'EdTech · Aplicação Web · Design de Produto',
    bentoSpan: 'wide',
  },
]
