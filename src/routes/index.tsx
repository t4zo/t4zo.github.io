import { createFileRoute } from '@tanstack/react-router'
import { pageHead } from '../i18n/head'
import { HomePage } from '../pages/HomePage'

export const Route = createFileRoute('/')({
  head: () => pageHead('home', 'pt'),
  component: HomePage,
})
