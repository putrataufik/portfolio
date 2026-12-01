import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Ganti dengan domainmu setelah dibeli
  site: 'https://putrataufik.dev',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
