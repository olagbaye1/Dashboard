import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Tell MUI to use styled-components instead of Emotion
      '@mui/styled-engine': '@mui/styled-engine-sc',
    },
  },
})



