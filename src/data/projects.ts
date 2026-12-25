import artmed360Image from '../assets/projects/artmed360.webp'
import sacaImage from '../assets/projects/saca.webp'
import saedImage from '../assets/projects/saed.webp'
import trustlyImage from '../assets/projects/trustly.webp'
import type { Locale } from '../i18n/paths'

type ProjectText = {
  context: string
  alt: string
  summary: string
  details: string
  highlights: string[]
}

export type ProjectEntry = {
  id: string
  title: string
  image: string
  width: number
  height: number
  link?: string
  technologies: string[]
  bentoSpan: 'wide' | 'compact'
  text: Record<Locale, ProjectText>
}

export type Project = Omit<ProjectEntry, 'text'> &
  ProjectText & { indexLabel: string }

const trustly: ProjectEntry = {
  id: 'trustly',
  title: 'Trustly',
  image: trustlyImage,
  width: 1280,
  height: 829,
  link: 'https://www.trustly.com',
  technologies: ['Open Banking', 'Front-end', 'Back-end'],
  bentoSpan: 'wide',
  text: {
    pt: {
      context: 'Fintech · EUA & Europa',
      alt: 'Interface web da Trustly apresentando solução de pagamentos bancários diretos para consumidores e lojistas',
      summary:
        'Pagamentos bancários conta-a-conta, sem cartão, para consumidores e lojistas nos EUA e na Europa.',
      details:
        'Atuação em fluxos de Open Banking em escala internacional, onde latência baixa, estados de erro claros e acessibilidade afetam diretamente a confiança na hora de pagar.',
      highlights: [
        'Fluxos críticos de pagamento com foco em confiabilidade e clareza',
        'Compatibilidade cross-browser e padrões internacionais de código',
        'Experiência direta para reduzir atrito na etapa de checkout',
      ],
    },
    en: {
      context: 'Fintech · US & Europe',
      alt: 'Trustly website presenting its direct bank payment solution for consumers and merchants',
      summary:
        'Account-to-account bank payments, no card needed, for consumers and merchants in the US and Europe.',
      details:
        'Work on Open Banking flows at international scale, where low latency, clear error states and accessibility directly affect trust at the moment of payment.',
      highlights: [
        'Critical payment flows focused on reliability and clarity',
        'Cross-browser compatibility and international coding standards',
        'A straightforward experience that reduces friction at checkout',
      ],
    },
  },
}

const saca: ProjectEntry = {
  id: 'saca',
  title: 'SACA',
  image: sacaImage,
  width: 640,
  height: 426,
  link: 'https://play.google.com/store/apps/details?id=xyz.saca',
  technologies: ['Flutter', '.NET', 'PostgreSQL'],
  bentoSpan: 'compact',
  text: {
    pt: {
      context: 'Tecnologia Assistiva · Mobile',
      alt: 'Telas do aplicativo móvel SACA com cartões visuais ilustrados para apoio à comunicação infantil',
      summary:
        'Aplicativo móvel de comunicação alternativa criado para dar autonomia a crianças no dia a dia.',
      details:
        'Construído com cartões visuais diretos, resposta imediata ao toque e leitura limpa para facilitar a rotina entre crianças, famílias e educadores.',
      highlights: [
        'Alvos de toque generosos e baixa carga cognitiva',
        'Fluxo simples pensado para uso conjunto em casa ou na escola',
        'Disponível na Google Play Store',
      ],
    },
    en: {
      context: 'Assistive Technology · Mobile',
      alt: 'Screens of the SACA mobile app with illustrated visual cards that support children’s communication',
      summary:
        'An alternative communication mobile app that gives children more autonomy in everyday life.',
      details:
        'Built with direct visual cards, instant touch feedback and a clean reading experience to ease the routine of children, families and educators.',
      highlights: [
        'Generous touch targets and low cognitive load',
        'A simple flow designed for shared use at home or at school',
        'Available on the Google Play Store',
      ],
    },
  },
}

const artmed360: ProjectEntry = {
  id: 'artmed360',
  title: 'Artmed 360',
  image: artmed360Image,
  width: 731,
  height: 454,
  link: 'https://www.artmed360.com.br',
  technologies: ['Vue', 'Nuxt', '.NET', 'PostgreSQL'],
  bentoSpan: 'compact',
  text: {
    pt: {
      context: 'HealthTech · E-Commerce',
      alt: 'Página da plataforma Artmed 360 exibindo catálogo de programas de atualização e cursos na área da saúde',
      summary:
        'E-commerce e plataforma de educação continuada para médicos e profissionais da saúde.',
      details:
        'Desenvolvimento de vitrine, descoberta de catálogo e jornada de compra para programas de atualização científica — equilibrando volume de conteúdo com navegação rápida.',
      highlights: [
        'Catálogo estruturado para busca rápida e bom desempenho em SEO',
        'Jornada responsiva pensada para leitura em movimento',
        'Componentes reutilizáveis entre múltiplas linhas de produto',
      ],
    },
    en: {
      context: 'HealthTech · E-Commerce',
      alt: 'Artmed 360 page showing a catalog of continuing education programs and courses in healthcare',
      summary:
        'E-commerce and continuing education platform for doctors and healthcare professionals.',
      details:
        'Storefront, catalog discovery and purchase journey for scientific continuing education programs — balancing a large amount of content with fast navigation.',
      highlights: [
        'A catalog structured for quick search and solid SEO performance',
        'A responsive journey designed for reading on the go',
        'Components reused across multiple product lines',
      ],
    },
  },
}

const saed: ProjectEntry = {
  id: 'saed',
  title: 'SAED',
  image: saedImage,
  width: 640,
  height: 426,
  link: 'https://saed.taciosc.com',
  technologies: ['.NET', 'PostgreSQL', 'JavaScript'],
  bentoSpan: 'wide',
  text: {
    pt: {
      context: 'EdTech · Avaliação Escolar',
      alt: 'Interface do sistema SAED para realização de simulados escolares e acompanhamento de desempenho',
      summary:
        'Plataforma de simulados onde professores criam questões próprias e acompanham a evolução da turma.',
      details:
        'Sistema de avaliação educacional focado em reduzir distrações durante a resolução das provas e dar visibilidade prática dos resultados para docentes.',
      highlights: [
        'Ambiente de simulado limpo para concentração dos alunos',
        'Ferramentas diretas para cadastro de questões por professores',
        'Leitura clara de desempenho escolar',
      ],
    },
    en: {
      context: 'EdTech · School Assessment',
      alt: 'SAED system interface for taking school practice exams and tracking performance',
      summary:
        'A practice exam platform where teachers write their own questions and follow the progress of their class.',
      details:
        'An educational assessment system focused on reducing distractions while students take exams and giving teachers a practical view of the results.',
      highlights: [
        'A clean exam environment that helps students focus',
        'Straightforward tools for teachers to add questions',
        'A clear reading of school performance',
      ],
    },
  },
}

// Projetos no ar, nesta ordem. Os que já estão prontos, mas ainda fora do site,
// ficam em upcoming-projects.ts: para publicar um, importe-o e inclua-o aqui.
const PUBLISHED: ProjectEntry[] = [trustly, saca, artmed360, saed]

export function getProjects(locale: Locale): Project[] {
  return PUBLISHED.map(({ text, ...project }, index) => ({
    ...project,
    ...text[locale],
    indexLabel: String(index + 1).padStart(2, '0'),
  }))
}
