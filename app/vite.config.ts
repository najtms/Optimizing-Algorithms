import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createReadStream } from 'node:fs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const generatedRoot = path.resolve(__dirname, '../generated')

// Only files the app fetches at runtime — keeps dist lean
const RUNTIME_PATHS = ['curriculum.json', 'concepts.json', 'samples']

function copyPath(src: string, dest: string) {
  const stat = fs.statSync(src, { throwIfNoEntry: false })
  if (!stat) return
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true })
    for (const entry of fs.readdirSync(src))
      copyPath(path.join(src, entry), path.join(dest, entry))
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true })
    fs.copyFileSync(src, dest)
  }
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'generated-data',
      // Serve ../generated/** during `vite dev`
      configureServer(server) {
        server.middlewares.use('/generated', (req, res, next) => {
          const rel = (req.url ?? '/').replace(/\?.*$/, '')
          const filePath = path.join(generatedRoot, rel)
          const stat = fs.statSync(filePath, { throwIfNoEntry: false })
          if (stat?.isFile()) {
            res.setHeader('Content-Type', 'application/json')
            createReadStream(filePath).pipe(res)
          } else {
            next()
          }
        })
      },
      // Copy runtime data into dist/generated/ after bundle is written
      closeBundle() {
        const outGenerated = path.resolve(__dirname, 'dist/generated')
        for (const p of RUNTIME_PATHS)
          copyPath(path.join(generatedRoot, p), path.join(outGenerated, p))
      },
    },
  ],
  // Hosted at najt.dev/Optimizing-Algorithms
  base: '/Optimizing-Algorithms/',
})
