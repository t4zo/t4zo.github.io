import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import { LOCALES, PAGE_IDS, PATHS, SITE_URL, alternatesOf } from './src/i18n/paths.ts'

export default defineConfig({
  server: {
    port: 3000,
  },
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [
    tailwindcss(),
    tanstackStart({
      prerender: {
        enabled: true,
        crawlLinks: false,
        autoStaticPathsDiscovery: false,
        autoSubfolderIndex: true,
      },
      sitemap: {
        enabled: true,
        host: SITE_URL,
      },
      pages: [
        ...PAGE_IDS.flatMap((page) =>
          LOCALES.map((locale) => ({
            path: PATHS[page][locale],
            sitemap: { alternateRefs: alternatesOf(page) },
          })),
        ),
        // GitHub Pages serves 404.html for unknown URLs. It is rendered from the
        // catch-all route (src/routes/$.tsx), which the client also matches for
        // any unknown URL, so hydration lines up.
        {
          path: '/404',
          prerender: { enabled: true, outputPath: '/404.html' },
          sitemap: { exclude: true },
        },
      ],
    }),
    // viteReact MUST come after tanstackStart
    viteReact(),
  ],
})
