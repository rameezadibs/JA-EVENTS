import fs from 'node:fs';

function inspectHtml(file, label) {
  const html = fs.readFileSync(file, 'utf-8');
  console.log('====================================');
  console.log(`FILE: ${file} (${label})`);
  console.log(`File size: ${(html.length / 1024).toFixed(1)} KB`);

  // Word count of visible text (strip tags and scripts/styles)
  const textOnly = html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const words = textOnly.split(' ').filter(Boolean).length;
  console.log(`Visible Text Word Count: ${words}`);

  // Metadata check
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  console.log(`Title: ${titleMatch ? titleMatch[1] : 'MISSING'}`);

  const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([\s\S]*?)["']/i);
  console.log(`Description: ${descMatch ? descMatch[1] : 'MISSING'}`);

  const canonMatch = html.match(/<link\s+rel=["']canonical["']\s+href=["']([\s\S]*?)["']/i);
  console.log(`Canonical: ${canonMatch ? canonMatch[1] : 'MISSING'}`);

  const ogUrlMatch = html.match(/<meta\s+property=["']og:url["']\s+content=["']([\s\S]*?)["']/i);
  console.log(`OG URL: ${ogUrlMatch ? ogUrlMatch[1] : 'MISSING'}`);

  const ogTitleMatch = html.match(/<meta\s+property=["']og:title["']\s+content=["']([\s\S]*?)["']/i);
  console.log(`OG Title: ${ogTitleMatch ? ogTitleMatch[1] : 'MISSING'}`);

  const ogImgMatch = html.match(/<meta\s+property=["']og:image["']\s+content=["']([\s\S]*?)["']/i);
  console.log(`OG Image: ${ogImgMatch ? ogImgMatch[1] : 'MISSING'}`);

  // Headings
  const h1Matches = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map(m => m[1].replace(/<[^>]+>/g, '').trim());
  console.log(`H1 count: ${h1Matches.length} -> "${h1Matches.join(', ')}"`);

  const h2Matches = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map(m => m[1].replace(/<[^>]+>/g, '').trim());
  console.log(`H2 count: ${h2Matches.length}`);

  const h3Matches = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/gi)].map(m => m[1].replace(/<[^>]+>/g, '').trim());
  console.log(`H3 count: ${h3Matches.length}`);

  // Check root container
  const rootEmpty = html.includes('<div id="root"></div>');
  console.log(`Root container has rendered content: ${!rootEmpty}`);

  // Special checks for Upcoming Events
  if (label.includes('Upcoming')) {
    console.log(`  -> Contains "Chess Tournament": ${html.includes('Chess Tournament')}`);
    console.log(`  -> Contains "JA Events in collaboration with Signature Chess Club": ${html.includes('JA Events in collaboration with Signature Chess Club')}`);
    console.log(`  -> Contains "17 December 2026": ${html.includes('17 December 2026')}`);
    console.log(`  -> Contains "10:00 AM – 1:00 PM": ${html.includes('10:00 AM – 1:00 PM') || html.includes('10:00 AM')}`);
    console.log(`  -> Contains "Al Mankhool Library, Dubai": ${html.includes('Al Mankhool Library, Dubai')}`);
    console.log(`  -> Contains poster "/chess-tournament-december-2026.png": ${html.includes('/chess-tournament-december-2026.png')}`);
  }
}

inspectHtml('dist/index.html', 'Homepage');
inspectHtml('dist/upcoming-events/index.html', 'Upcoming Events Directory');
inspectHtml('dist/upcoming-events.html', 'Upcoming Events Clean URL');
inspectHtml('dist/privacy/index.html', 'Privacy Policy Directory');
inspectHtml('dist/privacy.html', 'Privacy Policy Clean URL');
inspectHtml('dist/404.html', '404 Not Found');
