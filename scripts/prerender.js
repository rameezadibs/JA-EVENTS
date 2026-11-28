import { build } from 'vite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SEO_PAGES } from '../src/utils/seo.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

async function runPrerender() {
  console.log('🚀 Starting Client Production Build...');
  await build({
    configFile: path.resolve(rootDir, 'vite.config.js'),
    build: {
      outDir: path.resolve(rootDir, 'dist'),
      emptyOutDir: true
    }
  });

  console.log('⚙️ Starting SSR Server Bundle Build...');
  await build({
    configFile: path.resolve(rootDir, 'vite.config.js'),
    build: {
      ssr: path.resolve(rootDir, 'src/entry-server.jsx'),
      outDir: path.resolve(rootDir, 'dist-ssr'),
      emptyOutDir: true,
      rollupOptions: {
        output: {
          format: 'esm'
        }
      }
    }
  });

  console.log('📄 Loading Server Entry and HTML Template...');
  const templatePath = path.resolve(rootDir, 'dist/index.html');
  const template = fs.readFileSync(templatePath, 'utf-8');
  
  const serverEntryPath = path.resolve(rootDir, 'dist-ssr/entry-server.js');
  const { render } = await import(`file://${serverEntryPath}`);

  const routes = [
    {
      path: '/',
      name: 'Homepage',
      seo: SEO_PAGES.HOME,
      outFiles: ['dist/index.html']
    },
    {
      path: '/upcoming-events',
      name: 'Upcoming Events',
      seo: SEO_PAGES.UPCOMING,
      outFiles: ['dist/upcoming-events/index.html', 'dist/upcoming-events.html']
    },
    {
      path: '/privacy',
      name: 'Privacy Policy',
      seo: SEO_PAGES.PRIVACY,
      outFiles: ['dist/privacy/index.html', 'dist/privacy.html']
    },
    {
      path: '/404',
      name: '404 Not Found',
      seo: SEO_PAGES.NOT_FOUND,
      outFiles: ['dist/404.html']
    }
  ];

  console.log('✨ Prerendering Routes...');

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
    if (!pageHtml.includes('id="noscript-framer-style"')) {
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
      const fullPath = path.resolve(rootDir, relOut);
      fs.mkdirSync(path.dirname(fullPath), { recursive: true });
      fs.writeFileSync(fullPath, pageHtml, 'utf-8');
      const stats = fs.statSync(fullPath);
      console.log(`  ✓ ${route.name} (${route.path}) -> ${relOut} (${(stats.size / 1024).toFixed(1)} KB)`);
    }
  }

  // Cleanup dist-ssr directory
  const distSsrPath = path.resolve(rootDir, 'dist-ssr');
  if (fs.existsSync(distSsrPath)) {
    fs.rmSync(distSsrPath, { recursive: true, force: true });
    console.log('🧹 Cleaned up temporary SSR build files.');
  }

  console.log('🎉 Static Prerendering Complete!\n');
}

runPrerender().catch((err) => {
  console.error('❌ Prerendering failed:', err);
  process.exit(1);
});
