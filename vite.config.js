import { defineConfig, loadEnv } from 'vite'
import { Buffer } from 'node:buffer'
import process from 'node:process'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { POST } from './api/contact.js'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Vite serves the same server-only endpoint locally; Vercel serves api/contact.js.
  const env = loadEnv(mode, process.cwd(), '')
  for (const key of [
    'SMTP_HOST',
    'SMTP_PORT',
    'SMTP_USER',
    'SMTP_PASS',
    'EMAIL_FROM',
    'GMAIL_USER',
    'GMAIL_APP_PASSWORD',
    'CONTACT_TO_EMAIL',
  ]) {
    if (!process.env[key] && env[key]) process.env[key] = env[key]
  }

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'local-contact-api',
        configureServer(server) {
          server.middlewares.use('/api/contact', async (req, res) => {
            if (req.method !== 'POST') {
              res.writeHead(405, { Allow: 'POST' })
              res.end()
              return
            }

            try {
              const chunks = []
              let size = 0
              for await (const chunk of req) {
                size += chunk.length
                if (size > 12_000) {
                  res.writeHead(413)
                  res.end()
                  return
                }
                chunks.push(chunk)
              }

              const request = new Request(`http://${req.headers.host || 'localhost'}/api/contact`, {
                method: 'POST',
                headers: req.headers,
                body: Buffer.concat(chunks),
              })
              const response = await POST(request)
              res.writeHead(response.status, Object.fromEntries(response.headers))
              res.end(await response.text())
            } catch {
              res.writeHead(500)
              res.end()
            }
          })
        },
      },
    ],
    base: '/',
  }
})
