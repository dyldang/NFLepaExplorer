import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // IMPORTANT: change this to match your GitHub repo name exactly,
  // e.g. if your repo is github.com/dylankdang/epa-explorer, keep it as '/epa-explorer/'
  base: '/NFLepaExplorer/',
})
