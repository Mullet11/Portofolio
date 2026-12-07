import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Link previews (WhatsApp, LinkedIn) need full URLs. On Vercel the production domain is
// read automatically; elsewhere set SITE_URL, e.g. SITE_URL=https://example.vercel.app
const host = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '');
const siteUrl = host.replace(/\/$/, '');

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'site-url',
      transformIndexHtml: (html) =>
        siteUrl
          ? html.replaceAll('__SITE_URL__', siteUrl)
          : html.replace(/\s*<link rel="canonical"[^>]*>/, '').replaceAll('__SITE_URL__', ''),
    },
  ],
});
