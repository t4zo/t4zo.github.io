import pedidosJaImage from '../assets/projects/pedidos-ja.webp'
import prumoImage from '../assets/projects/prumo.webp'
import type { ProjectEntry } from './projects'

// Prontos para publicar, mas fora do site: enquanto nenhum arquivo importar
// este, nem os textos nem as imagens entram no build. Para publicar, inclua o
// projeto em PUBLISHED, em projects.ts.

export const prumo: ProjectEntry = {
  id: 'prumo',
  title: 'Prumo',
  image: prumoImage,
  width: 1280,
  height: 800,
  link: 'https://prumo.taciosc.com',
  technologies: ['Next.js', 'TypeScript', 'PostgreSQL'],
  bentoSpan: 'compact',
  text: {
    pt: {
      context: 'Finanças Pessoais · Web',
      alt: 'Página inicial do Prumo com a conciliação do mês, em que quatro de cinco totais já foram conferidos',
      summary:
        'Controle financeiro que parte do total do extrato e vai até o detalhe, sem planilha.',
      details:
        'Em vez de exigir cada gasto anotado, o Prumo começa pelos totais do mês e mostra quanto falta detalhar até a diferença zerar.',
      highlights: [
        'Conciliação do mês, com a diferença sempre à vista',
        'Importação de extratos bancários',
        'Resultado do mês e previsão dos próximos',
      ],
    },
    en: {
      context: 'Personal Finance · Web',
      alt: 'Prumo home page with the monthly reconciliation, where four of five totals have already been checked',
      summary:
        'Personal finance that starts from the statement total and works down to the details, no spreadsheet needed.',
      details:
        'Instead of asking for every expense to be written down, Prumo starts from the monthly totals and shows how much is left to detail until the difference reaches zero.',
      highlights: [
        'Monthly reconciliation, with the difference always in sight',
        'Bank statement import',
        'Monthly result and a forecast for the months ahead',
      ],
    },
  },
}

// Sem link: a raiz de pedidos.taciosc.com ainda não tem uma página pública.
export const pedidosJa: ProjectEntry = {
  id: 'pedidos-ja',
  title: 'Pedidos Já',
  image: pedidosJaImage,
  width: 1280,
  height: 800,
  technologies: ['Next.js', 'TypeScript', 'PostgreSQL'],
  bentoSpan: 'wide',
  text: {
    pt: {
      context: 'Restaurantes · Mobile Web',
      alt: 'Duas telas do Pedidos Já no celular: o cardápio da mesa e a conferência do pedido',
      summary:
        'Pedidos pelo QR Code da mesa para barracas de praia, sem instalar aplicativo.',
      details:
        'O cliente abre o cardápio no celular, monta o pedido e ele sai impresso na barraca. Tudo foi pensado para funcionar mesmo com internet instável.',
      highlights: [
        'Cardápio que abre direto no navegador, já com o número da mesa',
        'Pedido impresso na barraca assim que chega',
        'Painel para o dono acompanhar mesas e cardápio',
      ],
    },
    en: {
      context: 'Restaurants · Mobile Web',
      alt: 'Two Pedidos Já screens on a phone: the table’s menu and the order review',
      summary:
        'Ordering through the table’s QR code for beach restaurants, with no app to install.',
      details:
        'Customers open the menu on their phone, put the order together and it comes out printed at the counter. Everything was designed to work even on an unstable connection.',
      highlights: [
        'A menu that opens right in the browser, with the table number already set',
        'Orders printed at the counter as soon as they arrive',
        'A panel for the owner to follow tables and the menu',
      ],
    },
  },
}
