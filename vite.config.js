import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // Keep PDFs (e.g. resume) as real files so "Download CV" gets a proper filename.
    assetsInlineLimit: (file) => (file.endsWith('.pdf') ? false : undefined),
  },
})
