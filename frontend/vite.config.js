import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// In development, requests to /api are forwarded to the Express server (port 4000).
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: { '/api': 'http://localhost:4000' },
  },
  // Same proxy for `npm run preview` (testing the production build locally)
  preview: {
    proxy: { '/api': 'http://localhost:4000' },
  },
});
