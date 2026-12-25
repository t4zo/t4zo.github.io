import { createFileRoute } from '@tanstack/react-router'
import { pageHead } from '../../i18n/head'
import { ContactPage } from '../../pages/ContactPage'

export const Route = createFileRoute('/en/contact')({
  head: () => pageHead('contact', 'en'),
  component: ContactPage,
})
