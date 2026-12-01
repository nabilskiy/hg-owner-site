// @ts-check
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';

const env = loadEnv(process.env.NODE_ENV ?? '', process.cwd(), 'PUBLIC_');
const site = env.PUBLIC_SITE_URL || 'http://localhost:4321';

export default defineConfig({
  site,
  output: 'static',
  build: {
    format: 'directory',
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'hr'],
    // Pages render both locales on one unprefixed URL. Automatic prefix
    // routing would mark every address except "/" as 404.
    routing: 'manual',
  },
  integrations: [
    react(),
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          hr: 'hr',
        },
      },
      filter: (page) => {
        const path = new URL(page).pathname.replace(/\/$/, '') || '/';
        return path !== '/en' && path !== '/hr';
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
