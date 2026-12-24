import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        // Alag chunks = browser cache karta hai, site fast start hoti hai
        manualChunks: { react: ['react', 'react-dom', 'react-router-dom'], gsap: ['gsap'], icons: ['lucide-react'] },
      },
    },
  },
});
