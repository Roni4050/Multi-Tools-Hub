/**
 * MultiTools Hub — Sitemap Builder
 * Generates sitemap.xml with 746 verified canonical URLs:
 * - 7 Core Pages
 * - 13 Category Pages
 * - 363 Tool Pages
 * - 363 Blog Article Pages
 */

const fs = require('fs');
require('./assets/js/tools-catalog.js');
const allTools = window.TOOLS_CATALOG;

const DOMAIN = 'https://multitoolshub.de5.net';
const TODAY = '2026-11-29';

const corePages = [
  { url: `${DOMAIN}/`, priority: '1.0', changefreq: 'daily' },
  { url: `${DOMAIN}/blog`, priority: '0.8', changefreq: 'weekly' },
  { url: `${DOMAIN}/about`, priority: '0.6', changefreq: 'monthly' },
  { url: `${DOMAIN}/contact`, priority: '0.6', changefreq: 'monthly' },
  { url: `${DOMAIN}/privacy-policy`, priority: '0.4', changefreq: 'monthly' },
  { url: `${DOMAIN}/terms`, priority: '0.4', changefreq: 'monthly' },
  { url: `${DOMAIN}/disclaimer`, priority: '0.4', changefreq: 'monthly' }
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

const categoryPages = categoryIds.map(cat => ({
  url: `${DOMAIN}/categories/${cat}`,
  priority: '0.9',
  changefreq: 'weekly'
}));

const toolPages = allTools.map(t => ({
  url: `${DOMAIN}/tools/${t.slug}`,
  priority: '0.8',
  changefreq: 'monthly'
}));

// Read existing blog files in blog/ to confirm exact slugs
const blogFiles = fs.readdirSync('blog')
  .filter(f => f.endsWith('.html') && f !== 'index.html')
  .map(f => f.replace(/\.html$/, ''));

console.log(`Found ${blogFiles.length} blog HTML files in blog/`);

const blogPages = blogFiles.map(slug => ({
  url: `${DOMAIN}/blog/${slug}`,
  priority: '0.7',
  changefreq: 'monthly'
}));

const allUrls = [
  ...corePages,
  ...categoryPages,
  ...toolPages,
  ...blogPages
];

console.log(`Total URLs for sitemap: ${allUrls.length}`);

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map(item => `  <url>
    <loc>${item.url}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`).join('\n')}
</urlset>
`;

fs.writeFileSync('sitemap.xml', xml, 'utf8');
console.log(`Successfully wrote ${allUrls.length} URLs to sitemap.xml`);
