import fs from 'node:fs';
import path from 'node:path';
import { loadSiteData } from './layout.mjs';
import { buildCorePages } from './pages-core.mjs';
import { buildExhibitionPages } from './pages-exhibitions.mjs';
import { buildExtendedPages } from './pages-extended.mjs';

const data = loadSiteData();

const pages = {
  ...buildCorePages(data),
  ...buildExhibitionPages(data),
  ...buildExtendedPages(data)
};

const allFilenames = new Set(Object.keys(pages));

for (const [filename, html] of Object.entries(pages)) {
  fs.writeFileSync(path.resolve(filename), html, 'utf8');
}

// Generate robots.txt (keep preview safe from accidental crawling until live domain is set, or allow with sitemap comment)
const robotsTxt = `# TNell Wall Frames — Preview / Production robots configuration
# Update Sitemap URL once official domain is confirmed by TNell management.
User-agent: *
Disallow: /enquiry-list.html
Disallow: /coming-soon.html
Disallow: /404.html
`;
fs.writeFileSync(path.resolve('robots.txt'), robotsTxt, 'utf8');

// Generate sitemap.xml for indexable public pages
const indexable = Object.entries(pages)
  .filter(([, html]) => !html.includes('noindex, nofollow'))
  .map(([fname]) => fname);

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable
  .map(
    (fname) => `  <url>
    <loc>./${fname}</loc>
    <lastmod>2026-12-11</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.resolve('sitemap.xml'), sitemapXml, 'utf8');

// Generate vercel.json for clean static deployment from public/, custom 404, MIME types, and security headers
const vercelConfig = {
  outputDirectory: 'public',
  cleanUrls: false,
  trailingSlash: false,
  headers: [
    {
      source: '/(.*)',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        {
          key: 'Permissions-Policy',
          value: 'camera=(), microphone=(), geolocation=()'
        }
      ]
    },
    {
      source: '/assets/(.*)',
      headers: [
        { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }
      ]
    }
  ]
};
fs.writeFileSync(path.resolve('vercel.json'), JSON.stringify(vercelConfig, null, 2) + '\n', 'utf8');

// Automated build-time validation
const errors = [];
const forbiddenPatterns = [
  /Artwork Johnston/i,
  /artworkjohnston\.example/i,
  /evgenystaroverov/i,
  /Shoreditch,\s*London/i,
  /Lorem ipsum/i
];

for (const [filename, html] of Object.entries(pages)) {
  for (const pat of forbiddenPatterns) {
    if (pat.test(html)) {
      errors.push(`${filename}: contains forbidden demo text matching ${pat}`);
    }
  }

  // Validate local src/href attributes
  const refRegex = /(?:src|href|srcset|data-video-src)="([^"]+)"/g;
  let m;
  while ((m = refRegex.exec(html)) !== null) {
    const rawRef = m[1].split(',')[0].trim().split(' ')[0];
    if (
      !rawRef ||
      rawRef.startsWith('http://') ||
      rawRef.startsWith('https://') ||
      rawRef.startsWith('mailto:') ||
      rawRef.startsWith('tel:') ||
      rawRef.startsWith('#') ||
      rawRef.startsWith('data:')
    ) {
      continue;
    }
    const cleanRef = rawRef.split('#')[0].split('?')[0];
    if (!cleanRef) continue;
    if (cleanRef.endsWith('.html')) {
      if (!allFilenames.has(cleanRef)) {
        errors.push(`${filename}: broken internal HTML link "${rawRef}"`);
      }
    } else if (!fs.existsSync(path.resolve(cleanRef))) {
      errors.push(`${filename}: missing asset "${cleanRef}"`);
    }
  }
}

// Validate tnell-data.json cross-references and images
const collectionIds = new Set();
for (const c of data.collections) {
  if (collectionIds.has(c.id)) errors.push(`Duplicate collection id: ${c.id}`);
  collectionIds.add(c.id);
  if (!fs.existsSync(path.resolve(c.image))) errors.push(`Missing collection image: ${c.image}`);
  for (const g of c.gallery || []) {
    if (!fs.existsSync(path.resolve(g))) errors.push(`Missing gallery image: ${g}`);
  }
}
const projectIds = new Set();
for (const p of data.projects) {
  if (projectIds.has(p.id)) errors.push(`Duplicate project id: ${p.id}`);
  projectIds.add(p.id);
  if (!fs.existsSync(path.resolve(p.image))) errors.push(`Missing project image: ${p.image}`);
}
const journalIds = new Set();
for (const j of data.journal) {
  if (journalIds.has(j.id)) errors.push(`Duplicate journal id: ${j.id}`);
  journalIds.add(j.id);
  if (!fs.existsSync(path.resolve(j.image))) errors.push(`Missing journal image: ${j.image}`);
}

if (errors.length) {
  console.error('Build validation FAILED:\n' + errors.join('\n'));
  process.exit(1);
}

// Assemble clean production output directory in public/ (excluding dev scripts, PDFs, docs, and raw masters)
const publicDir = path.resolve('public');
fs.rmSync(publicDir, { recursive: true, force: true });
fs.mkdirSync(publicDir, { recursive: true });

for (const [filename, html] of Object.entries(pages)) {
  fs.writeFileSync(path.join(publicDir, filename), html, 'utf8');
}
fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf8');
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');

function copyDirFiltered(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'masters') continue;
      copyDirFiltered(srcPath, destPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

copyDirFiltered(path.resolve('assets'), path.join(publicDir, 'assets'));

console.log(`Built and validated ${allFilenames.size} HTML pages into root and public/, sitemap.xml (${indexable.length} URLs), robots.txt, and vercel.json cleanly.`);
