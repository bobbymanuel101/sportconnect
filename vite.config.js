import { defineConfig } from 'vite'

export default defineConfig({
  base: process.env.NODE_ENV === 'production' ? '/sportconnect/' : '/',
  server: {
    port: 5175,
    host: '0.0.0.0', // Allow access from any device on the network
    open: true
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: true
  }
})
