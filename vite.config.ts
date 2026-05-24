import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    lib: {
      entry: 'src/main.tsx',
      name: 'MiniDashboard',
      fileName: (format) => `mini-dashboard.${format}.js`,
      formats: ['es'],
    },
  },
  define: {
    'process.env.NODE_ENV': '"production"',
  },
})

