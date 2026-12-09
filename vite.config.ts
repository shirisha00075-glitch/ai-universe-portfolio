
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'three',
              test: /node_modules\/(three|@react-three)/
            },
            {
              name: 'animation',
              test: /node_modules\/(framer-motion|gsap)/
            },
            {
              name: 'icons',
              test: /node_modules\/lucide-react/
            }
          ]
        }
      }
    }
  }
})
