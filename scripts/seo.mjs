// Build ke baad sitemap.xml aur robots.txt banata hai.
import { writeFileSync, mkdirSync } from 'node:fs';
import { SERVICES, TECHS } from '../src/data/site.js';
import { PROGRAMS } from '../src/data/training.js';
import { LEGAL } from '../src/data/legal.js';

try {
  const raw = process.env.SITE_URL
    || 'https://www.abnextgen.in';
  const base = raw.replace(/\/$/, '');
  const paths = [
    '/', '/about', '/services', '/products', '/technologies', '/training', '/career', '/contact', '/quote',
    ...SERVICES.map((s) => `/services/${s.slug}`),
    ...TECHS.map((t) => `/technologies/${t.slug}`),
    ...PROGRAMS.map((p) => `/training/${p.slug}`),
    ...Object.keys(LEGAL).map((slug) => `/${slug}`),
  ];
  const uniquePaths = [...new Set(paths)];
  const day = new Date().toISOString().slice(0, 10);
  const xmlEscape = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${uniquePaths.map((path) => {
    const priority = path === '/' ? '1.0' : path.split('/').length > 2 ? '0.6' : '0.8';
    return `  <url><loc>${xmlEscape(`${base}${path}`)}</loc><lastmod>${day}</lastmod><priority>${priority}</priority></url>`;
  }).join('\n')}\n</urlset>\n`;
  mkdirSync('dist', { recursive: true });
  writeFileSync('dist/sitemap.xml', xml);
  writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`);
  console.log(`SEO: sitemap.xml (${uniquePaths.length} pages) + robots.txt for ${base}`);
  if (!process.env.SITE_URL && !process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    console.warn('SEO: SITE_URL is not set; using the ABNextGen primary domain https://www.abnextgen.in.');
  }
} catch (error) {
  console.warn('SEO script skipped:', error.message);
}
