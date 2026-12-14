import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { handleAsk } from './api/_lib/ask.js'

// Serves the Ask AI endpoint (a Vercel function in production) under `vite` and `vite preview`,
// reading GEMINI_API_KEY from the git-ignored .env file. It is never exposed to the browser:
// only VITE_-prefixed variables are.
const askApi = (env) => {
  const mount = (server) => {
    server.middlewares.use('/api/ask', (req, res) => {
      handleAsk(req, res, env)
    })
  }
  return { name: 'ask-api', configureServer: mount, configurePreviewServer: mount }
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), askApi({ ...process.env, ...loadEnv(mode, process.cwd(), '') })],
}))
