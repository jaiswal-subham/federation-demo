import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'app_a',
      remotes: {
        app_b: 'http://localhost:3002/assets/remoteEntry.js',
        app_c: 'http://localhost:3003/assets/remoteEntry.js'
      },
      shared: ['react', 'react-dom']
    })
  ],
  server: { port: 3001, cors: true }
})
