// Build ke baad sitemap.xml aur robots.txt banata hai (Google ke liye).
// Domain: Vercel me Environment Variable SITE_URL = https://aapka-domain.com daalo.
import { writeFileSync, mkdirSync } from 'node:fs';
import { SERVICES, TECHS } from '../src/data/site.js';

try {
  const raw = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'https://abnextgen.vercel.app');
  const base = raw.replace(/\/$/, '');
  const paths = ['/', '/about', '/services', '/products', '/technologies', '/career', '/contact', '/quote',
    ...SERVICES.map((s) => `/services/${s.slug}`), ...TECHS.map((t) => `/technologies/${t.slug}`)];
  const day = new Date().toISOString().slice(0, 10);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${base}${p}</loc><lastmod>${day}</lastmod><priority>${p === '/' ? '1.0' : p.split('/').length > 2 ? '0.6' : '0.8'}</priority></url>`).join('\n')}\n</urlset>\n`;
  mkdirSync('dist', { recursive: true });
  writeFileSync('dist/sitemap.xml', xml);
  writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`);
  console.log(`SEO: sitemap.xml (${paths.length} pages) + robots.txt for ${base}`);
} catch (e) {
  console.warn('SEO script skipped:', e.message);
}
