import { createFileRoute } from '@tanstack/react-router'
import { pageHead } from '../../i18n/head'
import { HomePage } from '../../pages/HomePage'

export const Route = createFileRoute('/en/')({
  head: () => pageHead('home', 'en'),
  component: HomePage,
})
