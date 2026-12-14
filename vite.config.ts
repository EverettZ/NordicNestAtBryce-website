import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react(), {
    name: 'nordic-nest-site-metadata',
    transformIndexHtml(html) {
      const siteUrl = process.env.SITE_URL;
      if (!siteUrl) return html;
      const url = new URL(siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`);
      if (url.protocol !== 'https:') throw new Error('SITE_URL must use https://');
      return html.replace('content="./images/social-cover.jpg"', `content="${new URL('images/social-cover.jpg', url).href}"`)
        .replace('</head>', `<link rel="canonical" href="${url.href}" /><meta property="og:url" content="${url.href}" /></head>`);
    },
    generateBundle() {
      const siteUrl = process.env.SITE_URL;
      if (!siteUrl) return;
      const url = new URL(siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`);
      const escaped = url.href.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${escaped}</loc></url></urlset>\n` });
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap.xml', url).href}\n` });
    },
  }],
  base: './',
});
