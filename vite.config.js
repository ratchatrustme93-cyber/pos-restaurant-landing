import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// pos-restaurant landing page (frontend-only, no backend of its own —
// fetches the menu straight from the POS backend at :3010)
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { port: 5191 },
})
