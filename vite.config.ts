import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api/ApplyhomeInfoDetailSvc': {
        target: 'https://api.odcloud.kr',
        changeOrigin: true,
      },
      '/api/ApplyhomeInfoCmpetRtSvc': {
        target: 'https://api.odcloud.kr',
        changeOrigin: true,
      }
    }
  }
})
