import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * GitHub Pages has no rewrite rule, so a deep link like /release/1.0.203 is a
 * 404 as far as it is concerned. Pages serves 404.html for those, and if that
 * file is the app, the router picks the path up and renders the right page —
 * with a 404 status the crawler sees and the reader never does.
 *
 * It has to be a copy of the *built* index.html rather than a file in public/,
 * because the asset filenames are hashed and only exist after the bundle does.
 */
const pagesFallback = () => ({
  name: 'inixa-pages-fallback',
  apply: 'build',
  closeBundle() {
    const dist = resolve(import.meta.dirname, 'dist')
    copyFileSync(resolve(dist, 'index.html'), resolve(dist, '404.html'))
  },
})

let devAppsMemory = []
let devLikesMemory = new Map()
let devFeedbackMemory = []

const readJsonBody = (req) =>
  new Promise((resolve, reject) => {
    let body = ''
    req.on('data', (chunk) => {
      body += chunk
      if (body.length > 100_000) reject(new Error('Request body too large'))
    })
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {})
      } catch (err) {
        reject(err)
      }
    })
    req.on('error', reject)
  })

const sendJson = (res, status, payload) => {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json')
  res.setHeader('Cache-Control', 'no-store')
  res.end(JSON.stringify(payload))
}

const devApiPlugin = () => ({
  name: 'inixa-dev-api',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const pathname = new URL(req.url || '/', 'http://localhost').pathname

      if (req.url?.startsWith('/api/developer-apps')) {
        res.setHeader('Content-Type', 'application/json')
        if (req.method === 'GET') {
          res.end(JSON.stringify(devAppsMemory))
          return
        }
        if (req.method === 'POST') {
          let body = ''
          req.on('data', (chunk) => (body += chunk))
          req.on('end', () => {
            try {
              const app = JSON.parse(body)
              devAppsMemory = [app, ...devAppsMemory.filter((a) => a.id !== app.id && a.slug !== app.slug)]
              res.end(JSON.stringify({ success: true, count: devAppsMemory.length }))
            } catch (err) {
              res.statusCode = 400
              res.end(JSON.stringify({ error: err.message }))
            }
          })
          return
        }
        if (req.method === 'DELETE') {
          const url = new URL(req.url, 'http://localhost')
          const id = url.searchParams.get('id')
          if (id) {
            devAppsMemory = devAppsMemory.filter((a) => a.id !== id && a.slug !== id)
          }
          res.end(JSON.stringify({ success: true, count: devAppsMemory.length }))
          return
        }
      }

      // Dev-only in-memory mock for /api/likes (mirrors api/likes.js behavior).
      if (pathname === '/api/likes') {
        if (req.method === 'GET') {
          const counts = {}
          for (const [productId, visitors] of devLikesMemory) {
            if (visitors.size > 0) counts[productId] = visitors.size
          }
          sendJson(res, 200, { counts })
          return
        }
        if (req.method === 'POST') {
          readJsonBody(req)
            .then((body) => {
              const { productId, action, visitorId } = body || {}
              const validProduct =
                typeof productId === 'string' && /^[a-z0-9-]{1,64}$/.test(productId.trim())
              const validVisitor =
                typeof visitorId === 'string' && /^[\x21-\x7e]{8,100}$/.test(visitorId.trim())
              if (!validProduct || (action !== 'like' && action !== 'unlike') || !validVisitor) {
                sendJson(res, 400, { error: 'Invalid like request.' })
                return
              }
              const id = productId.trim()
              const visitor = visitorId.trim()
              const visitors = devLikesMemory.get(id) || new Set()
              if (action === 'like') visitors.add(visitor)
              else visitors.delete(visitor)
              if (visitors.size > 0) devLikesMemory.set(id, visitors)
              else devLikesMemory.delete(id)
              sendJson(res, 200, { count: visitors.size, liked: action === 'like' })
            })
            .catch(() => sendJson(res, 400, { error: 'Invalid JSON body.' }))
          return
        }
        sendJson(res, 405, { error: 'Method not allowed.' })
        return
      }

      // Dev-only in-memory mock for /api/feedback (mirrors api/feedback.js validation).
      if (pathname === '/api/feedback') {
        if (req.method !== 'POST') {
          sendJson(res, 405, { error: 'Method not allowed.' })
          return
        }
        readJsonBody(req)
          .then((body) => {
            const data = body || {}
            const productId = typeof data.productId === 'string' ? data.productId.trim() : ''
            const category = data.category === undefined ? 'general' : data.category
            const message = typeof data.message === 'string' ? data.message.trim() : ''
            const hasRating =
              data.rating !== undefined && data.rating !== null && data.rating !== ''
            const rating = hasRating ? Number(data.rating) : null
            const honeypot = typeof data.website === 'string' && data.website.trim() !== ''

            if (honeypot) return sendJson(res, 400, { error: 'Invalid submission.' })
            if (!/^[a-z0-9-]{1,64}$/.test(productId)) {
              return sendJson(res, 400, { error: 'Invalid productId.' })
            }
            if (typeof category !== 'string' || !['bug', 'feature', 'general'].includes(category)) {
              return sendJson(res, 400, { error: 'Invalid category.' })
            }
            if (message.length < 5 || message.length > 2000) {
              return sendJson(res, 400, { error: 'Message must be between 5 and 2000 characters.' })
            }
            if (hasRating && (!Number.isInteger(rating) || rating < 1 || rating > 5)) {
              return sendJson(res, 400, { error: 'Rating must be a whole number from 1 to 5.' })
            }
            if (!hasRating && productId !== 'general') {
              return sendJson(res, 400, { error: 'Please choose a rating from 1 to 5.' })
            }

            const entry = {
              id: `dev-${Date.now()}-${devFeedbackMemory.length + 1}`,
              product_id: productId,
              rating,
              category,
              message,
              name: typeof data.name === 'string' && data.name.trim() ? data.name.trim() : null,
              email: typeof data.email === 'string' && data.email.trim() ? data.email.trim() : null,
              status: 'new',
              created_at: new Date().toISOString(),
            }
            devFeedbackMemory.unshift(entry)
            console.log(
              `[dev mock] feedback saved (${devFeedbackMemory.length} total):`,
              entry.product_id,
              entry.category,
              entry.rating ?? 'no-rating',
            )
            sendJson(res, 201, { success: true, id: entry.id })
          })
          .catch(() => sendJson(res, 400, { error: 'Invalid JSON body.' }))
        return
      }

      next()
    })
  },
})

export default defineConfig({
  plugins: [react(), tailwindcss(), pagesFallback(), devApiPlugin()],
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname, 'src'),
    },
  },
  // Dev only: reachable from LAN / cloud preview hosts, not just localhost.
  server: {
    host: '0.0.0.0',
    allowedHosts: ['.e2b.app'],
    proxy: {
      '/api/chat': {
        target: 'https://chatgpt-proxy-chi-five.vercel.app',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/chat/, '/v1/chat/completions'),
      },
      '/api/chatgpt': {
        target: 'https://chatgpt-proxy-chi-five.vercel.app',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/chatgpt/, ''),
      },
    },
  },
  preview: {
    host: '0.0.0.0',
    allowedHosts: ['.e2b.app'],
    proxy: {
      '/api/chat': {
        target: 'https://chatgpt-proxy-chi-five.vercel.app',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/chat/, '/v1/chat/completions'),
      },
      '/api/chatgpt': {
        target: 'https://chatgpt-proxy-chi-five.vercel.app',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/chatgpt/, ''),
      },
    },
  },
  // Served from the root of custom domain inixa.ai
  base: '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
})
