import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 1000,
    proxy:{
      '/api':{
        target: process.env.VITE_BACKEND_URL,
        changeOrigin: true,
        secure: false
      }
    }
  }
})
