import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'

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
        crawlLinks: true,
        autoSubfolderIndex: true,
      },
      // Static hosts (GitHub Pages, S3/CloudFront) serve 404.html for unknown
      // URLs. It is rendered from the catch-all route (src/routes/$.tsx), which
      // the client also matches for any unknown URL, so hydration lines up.
      pages: [
        {
          path: '/404',
          prerender: { enabled: true, outputPath: '/404.html' },
        },
      ],
    }),
    // viteReact MUST come after tanstackStart
    viteReact(),
  ],
})
