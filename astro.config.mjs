// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// TODO: replace with your custom domain once you own one,
// or with the real Vercel/GitHub Pages URL after first deploy.
const SITE_URL = 'https://huthifa.vercel.app';

export default defineConfig({
  site: SITE_URL,
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ar'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', ar: 'ar' },
      },
    }),
  ],
  vite: {
    // Cast: @tailwindcss/vite ships its own vite types which clash with
    // Astro's bundled copy. Runtime behavior is unaffected.
    plugins: [/** @type {any} */ (tailwindcss())],
  },
});
