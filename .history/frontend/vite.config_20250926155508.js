import { defineConfig } from 'vite'
import tailwindcss from 'tailwindcss'

// https://vite.dev/config/
export default defineConfig({
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
   '@tailwindcss/postcss': {},
    autoprefixer: {},
})
