import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Forwards API calls to the Spring Boot backend, so the browser only
      // talks to Vite and no CORS configuration is needed.
      '/api': 'http://localhost:8080',
    },
  },
})
