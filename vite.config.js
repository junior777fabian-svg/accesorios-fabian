import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

function vercelOgUrlPlugin() {
  return {
    name: 'vercel-og-url',
    transformIndexHtml(html) {
      const rawHost =
        process.env.SITE_URL ||
        process.env.VERCEL_PROJECT_PRODUCTION_URL ||
        process.env.VERCEL_URL
      if (!rawHost) return html
      const base = rawHost.startsWith('http')
        ? rawHost.replace(/\/$/, '')
        : `https://${rawHost.replace(/\/$/, '')}`
      return html
        .replace(/content="\/og-banner\.jpg"/g, `content="${base}/og-banner.jpg"`)
        .replace('</head>', `    <meta property="og:url" content="${base}/" />\n  </head>`)
    },
  }
}

export default defineConfig({
  plugins: [react(), vercelOgUrlPlugin()],
})
