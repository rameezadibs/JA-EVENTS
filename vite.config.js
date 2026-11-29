import { defineConfig, createServer } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SEO_PAGES } from './src/utils/seo.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function prerenderPlugin() {
  return {
    name: 'vite-plugin-prerender-pages',
    apply: 'build',
    enforce: 'post',
    async closeBundle() {
      if (process.env.VITE_PRERENDER_BUILD === 'true') return;

      console.log('\n✨ Starting Static Prerendering in Vite build...');
      const distDir = path.resolve(__dirname, 'dist');
      const templatePath = path.resolve(distDir, 'index.html');

      if (!fs.existsSync(templatePath)) {
        console.warn('⚠️ Prerender warning: dist/index.html not found, skipping prerender.');
        return;
      }

      const template = fs.readFileSync(templatePath, 'utf-8');

      // Create a Vite dev server in middleware mode to load the SSR module
      const viteServer = await createServer({
        server: { middlewareMode: true },
        appType: 'custom',
        configFile: false,
        plugins: [react(), tailwindcss()]
      });

      try {
        const { render } = await viteServer.ssrLoadModule(path.resolve(__dirname, 'src/entry-server.jsx'));

        const routes = [
          {
            path: '/',
            name: 'Homepage',
            seo: SEO_PAGES.HOME,
            outFiles: ['index.html']
          },
          {
            path: '/upcoming-events',
            name: 'Upcoming Events',
            seo: SEO_PAGES.UPCOMING,
            outFiles: ['upcoming-events/index.html', 'upcoming-events.html']
          },
          {
            path: '/privacy',
            name: 'Privacy Policy',
            seo: SEO_PAGES.PRIVACY,
            outFiles: ['privacy/index.html', 'privacy.html']
          },
          {
            path: '/404',
            name: '404 Not Found',
            seo: SEO_PAGES.NOT_FOUND,
            outFiles: ['404.html']
          }
        ];

        const noscriptTag = `
  <noscript>
    <style>
      #root [style*="opacity:0"],
      #root [style*="opacity: 0"] {
        opacity: 1 !important;
        transform: none !important;
      }
    </style>
  </noscript>`;

        for (const route of routes) {
          const appHtml = render(route.path);
          const seo = route.seo;

          let pageHtml = template;

          // Inject noscript style if not present
          if (!pageHtml.includes('id="noscript-framer-style"') && !pageHtml.includes('#root [style*="opacity:0"]')) {
            pageHtml = pageHtml.replace('</head>', `${noscriptTag}\n</head>`);
          }

          // Replace Title
          pageHtml = pageHtml.replace(/<title>[\s\S]*?<\/title>/i, `<title>${seo.title}</title>`);

          // Replace Meta Description
          pageHtml = pageHtml.replace(
            /<meta\s+name=["']description["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
            `<meta name="description" content="${seo.description.replace(/"/g, '&quot;')}" />`
          );

          // Replace Canonical Link
          pageHtml = pageHtml.replace(
            /<link\s+rel=["']canonical["']\s+href=["'][\s\S]*?["']\s*\/?>/i,
            `<link rel="canonical" href="${seo.canonical}" />`
          );

          // Replace OpenGraph Tags
          pageHtml = pageHtml.replace(
            /<meta\s+property=["']og:title["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
            `<meta property="og:title" content="${seo.title.replace(/"/g, '&quot;')}" />`
          );
          pageHtml = pageHtml.replace(
            /<meta\s+property=["']og:description["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
            `<meta property="og:description" content="${seo.description.replace(/"/g, '&quot;')}" />`
          );
          pageHtml = pageHtml.replace(
            /<meta\s+property=["']og:url["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
            `<meta property="og:url" content="${seo.canonical}" />`
          );
          pageHtml = pageHtml.replace(
            /<meta\s+property=["']og:image["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
            `<meta property="og:image" content="${seo.ogImage}" />`
          );

          // Replace Twitter Tags
          pageHtml = pageHtml.replace(
            /<meta\s+name=["']twitter:title["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
            `<meta name="twitter:title" content="${seo.title.replace(/"/g, '&quot;')}" />`
          );
          pageHtml = pageHtml.replace(
            /<meta\s+name=["']twitter:description["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
            `<meta name="twitter:description" content="${seo.description.replace(/"/g, '&quot;')}" />`
          );
          pageHtml = pageHtml.replace(
            /<meta\s+name=["']twitter:image["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
            `<meta name="twitter:image" content="${seo.ogImage}" />`
          );

          // Inject Prerendered React HTML into root container
          pageHtml = pageHtml.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

          for (const relOut of route.outFiles) {
            const fullPath = path.resolve(distDir, relOut);
            fs.mkdirSync(path.dirname(fullPath), { recursive: true });
            fs.writeFileSync(fullPath, pageHtml, 'utf-8');
            const stats = fs.statSync(fullPath);
            console.log(`  ✓ Prerendered ${route.name} (${route.path}) -> ${relOut} (${(stats.size / 1024).toFixed(1)} KB)`);
          }
        }
        console.log('🎉 Static Prerendering Complete!\n');
      } finally {
        await viteServer.close();
      }
    }
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), prerenderPlugin()],
});
