/**
 * MultiTools Hub — International XML Sitemap Index & Per-Language Sitemaps Builder
 * Generates:
 *   - /sitemap.xml (Sitemap Index listing all 20 per-language sitemaps)
 *   - /sitemaps/sitemap-{lang}.xml (746 canonical URLs per language with 21 xhtml:link hreflang annotations each)
 */

const fs = require('fs');
const path = require('path');
require('./assets/js/tools-catalog.js');
const {
  SITE_ORIGIN,
  DEFAULT_LOCALE,
  LOCALES,
  buildCanonicalUrl
} = require('./config/i18n-config.js');

const allTools = window.TOOLS_CATALOG;
const TODAY = new Date().toISOString().slice(0, 10);

const coreRouteList = [
  { type: 'home', slug: '', priority: '1.0', changefreq: 'daily' },
  { type: 'blog-index', slug: '', priority: '0.8', changefreq: 'weekly' },
  { type: 'core', slug: 'about', priority: '0.6', changefreq: 'monthly' },
  { type: 'core', slug: 'contact', priority: '0.6', changefreq: 'monthly' },
  { type: 'core', slug: 'privacy-policy', priority: '0.4', changefreq: 'monthly' },
  { type: 'core', slug: 'terms', priority: '0.4', changefreq: 'monthly' },
  { type: 'core', slug: 'disclaimer', priority: '0.4', changefreq: 'monthly' }
];

const categoryIds = [
  'pdf',
  'converters',
  'developer',
  'utility',
  'image',
  'finance',
  'creator',
  'productivity',
  'seo',
  'usa-lifestyle',
  'health',
  'global',
  'text'
];

const categoryRouteList = categoryIds.map(cat => ({
  type: 'category',
  slug: cat,
  priority: '0.9',
  changefreq: 'weekly'
}));

const toolRouteList = allTools.map(t => ({
  type: 'tool',
  slug: t.slug,
  priority: '0.8',
  changefreq: 'monthly'
}));

// Verify existing blog guide HTML files in blog/
const blogFiles = fs.readdirSync(path.join(__dirname, 'blog'))
  .filter(f => f.endsWith('.html') && f !== 'index.html')
  .map(f => f.replace(/\.html$/, ''));

const blogRouteList = blogFiles.map(slug => ({
  type: 'blog-article',
  slug,
  priority: '0.7',
  changefreq: 'monthly'
}));

const allRoutes = [
  ...coreRouteList,
  ...categoryRouteList,
  ...toolRouteList,
  ...blogRouteList
];

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildUrlFilePath(route, loc) {
  const prefixDir = loc.urlPrefix ? path.join(__dirname, loc.urlPrefix) : __dirname;
  if (route.type === 'home') return path.join(prefixDir, 'index.html');
  if (route.type === 'blog-index') return path.join(prefixDir, 'blog', 'index.html');
  if (route.type === 'core') return path.join(prefixDir, `${route.slug}.html`);
  if (route.type === 'category') return path.join(prefixDir, 'categories', `${route.slug}.html`);
  if (route.type === 'tool') return path.join(prefixDir, 'tools', `${route.slug}.html`);
  if (route.type === 'blog-article') return path.join(prefixDir, 'blog', `${route.slug}.html`);
  return '';
}

function main() {
  const sitemapsDir = path.join(__dirname, 'sitemaps');
  fs.mkdirSync(sitemapsDir, { recursive: true });

  const availableCodes = LOCALES.map(l => l.code);
  const sitemapIndexEntries = [];
  let totalUrls = 0;

  for (const loc of LOCALES) {
    const entries = [];
    for (const route of allRoutes) {
      // Only include routes whose generated static HTML exists on disk
      const filePath = buildUrlFilePath(route, loc);
      if (!filePath || !fs.existsSync(filePath)) continue;

      const canonical = buildCanonicalUrl(route.type, route.slug, loc.code);

      // Only advertise hreflang alternates for locales whose static HTML exists on disk
      const availableHere = availableCodes.filter(code => {
        const altLoc = LOCALES.find(l => l.code === code);
        const altFile = altLoc ? buildUrlFilePath(route, altLoc) : '';
        return Boolean(altFile && fs.existsSync(altFile));
      });
      const alternates = availableHere.map(code => ({
        hreflang: code,
        href: buildCanonicalUrl(route.type, route.slug, code)
      }));
      if (availableHere.includes(DEFAULT_LOCALE)) {
        alternates.push({
          hreflang: 'x-default',
          href: buildCanonicalUrl(route.type, route.slug, DEFAULT_LOCALE)
        });
      }

      const xhtmlLines = alternates
        .map(a => `    <xhtml:link rel="alternate" hreflang="${escapeXml(a.hreflang)}" href="${escapeXml(a.href)}" />`)
        .join('\n');

      entries.push(`  <url>
    <loc>${escapeXml(canonical)}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
${xhtmlLines}
  </url>`);
    }

    const childFilename = `sitemap-${loc.code.toLowerCase()}.xml`;
    const childXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;
    fs.writeFileSync(path.join(sitemapsDir, childFilename), childXml, 'utf8');
    sitemapIndexEntries.push(`  <sitemap>
    <loc>${escapeXml(`${SITE_ORIGIN}/sitemaps/${childFilename}`)}</loc>
    <lastmod>${TODAY}</lastmod>
  </sitemap>`);
    totalUrls += entries.length;
  }

  const indexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapIndexEntries.join('\n')}
</sitemapindex>
`;
  fs.writeFileSync(path.join(__dirname, 'sitemap.xml'), indexXml, 'utf8');

  console.log(`Generated /sitemap.xml index (${sitemapIndexEntries.length} language sitemaps) covering ${totalUrls} localized URLs (${allRoutes.length} per language).`);
}

main();
