import { createReadStream, existsSync, statSync } from 'node:fs'
import { extname, join, normalize, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { siteSlug } from './src/siteSlug.ts'

const rootDir = fileURLToPath(new URL('.', import.meta.url))
const AGDFORMS_ROOT = resolve(rootDir, '../agdforms')
const MIME: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.json': 'application/json',
}

/** Serve the sibling agdforms project in dev so FormEmbed can be tested locally. */
function localAgdforms(): Plugin {
  return {
    name: 'local-agdforms',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url || ''
        if (!url.startsWith('/__forms/')) return next()

        const rel = decodeURIComponent(
          url.slice('/__forms/'.length).split('?')[0] || '',
        )
        const filePath = normalize(join(AGDFORMS_ROOT, rel))
        if (!filePath.startsWith(AGDFORMS_ROOT)) {
          res.statusCode = 403
          res.end('Forbidden')
          return
        }

        let target = filePath
        try {
          if (statSync(target).isDirectory()) {
            target = join(target, 'index.html')
          }
        } catch {
          res.statusCode = 404
          res.end('Not found')
          return
        }

        if (!existsSync(target)) {
          res.statusCode = 404
          res.end('Not found')
          return
        }

        res.setHeader(
          'Content-Type',
          MIME[extname(target)] || 'application/octet-stream',
        )
        res.setHeader('Cache-Control', 'no-store')
        createReadStream(target).pipe(res)
      })
    },
  }
}

// GitHub Pages: VITE_BASE=/<repo-name>/
// Custom domain: VITE_BASE=/
export default defineConfig({
  plugins: [react(), localAgdforms()],
  base: process.env.VITE_BASE || `/${siteSlug}/`,
})
