import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Lets "npm run dev" use the API from a running "docker compose up"
    proxy: {
      '/api': 'http://localhost',
    },
  },
})
