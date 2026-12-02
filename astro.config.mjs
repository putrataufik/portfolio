import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { FontaineTransform } from 'fontaine';

export default defineConfig({
  site: 'https://putrataufik.com',
  output: 'static',
  // Dua bahasa: English di / (utama), Bahasa Indonesia di /id/.
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'id'],
    routing: { prefixDefaultLocale: false },
  },
  vite: {
    plugins: [
      tailwindcss(),
      // Membuat font cadangan ("Anton fallback", dst.) yang ukurannya disamakan
      // dengan font asli, supaya teks tidak melompat saat font asli selesai dimuat.
      FontaineTransform.vite({
        fallbacks: {
          Archivo: ['Arial', 'Helvetica Neue'],
          'JetBrains Mono': ['Courier New', 'Menlo'],
        },
        // Cadangan Anton ditulis manual di src/styles/global.css (perlu Arial Bold).
        skipFontFaceGeneration: (name) => name === 'Anton fallback',
      }),
    ],
  },
});
