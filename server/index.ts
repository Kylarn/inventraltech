import express from 'express'
import helmet from 'helmet'
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { migrateDatabase, pool } from './db'
import inquiriesRouter from './routes/inquiries'

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const app = express()
const httpServer = createServer(app)

app.disable('x-powered-by')
app.set('trust proxy', 1)
app.use(helmet({
  crossOriginEmbedderPolicy: false,
  // Vite's HTML transform injects the React Fast Refresh preamble inline in development.
  // Helmet's default CSP blocks that script, so keep CSP enabled for production only.
  contentSecurityPolicy: process.env.NODE_ENV === 'production' ? undefined : false,
}))
app.use(express.json({ limit: '20kb' }))
app.use('/api/inquiries', inquiriesRouter)

app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1')
    res.status(200).json({ ok: true })
  } catch {
    res.status(503).json({ ok: false })
  }
})

async function start() {
  await migrateDatabase()

  if (process.env.NODE_ENV === 'production') {
    const dist = path.join(projectRoot, 'dist')
    app.use(express.static(dist, { index: false, maxAge: 0, etag: true }))
    app.use((req, res, next) => {
      if ((req.method !== 'GET' && req.method !== 'HEAD') || req.path.startsWith('/api/')) return next()
      res.sendFile(path.join(dist, 'index.html'))
    })
  } else {
    const { createServer: createViteServer } = await import('vite')
    const vite = await createViteServer({
      configFile: path.join(projectRoot, 'vite.config.ts'),
      server: {
        middlewareMode: true,
        ws: { server: httpServer, clientPort: 443 },
      },
      appType: 'custom',
    })
    app.use(vite.middlewares)
    app.use(async (req, res, next) => {
      if ((req.method !== 'GET' && req.method !== 'HEAD') || req.path.startsWith('/api/')) return next()
      try {
        const shell = await readFile(path.join(projectRoot, 'index.html'), 'utf8')
        const template = await vite.transformIndexHtml(req.originalUrl, shell)
        res.status(200).type('html').send(template)
      } catch (error) {
        vite.ssrFixStacktrace(error as Error)
        next(error)
      }
    })
  }

  app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    console.error('Request failed', err instanceof Error ? err.message : 'Unknown server error')
    if (res.headersSent) return
    res.status(500).json({ error: 'We could not submit your message just now. Please try again later.' })
  })

  const port = Number(process.env.PORT ?? 3000)
  httpServer.listen(port, '0.0.0.0', () => console.log(`Inventral Tech listening on port ${port}`))
}

start().catch((error) => {
  console.error('Server startup failed', error instanceof Error ? error.message : error)
  process.exitCode = 1
})
