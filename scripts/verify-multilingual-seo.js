/**
 * MultiTools Hub — Comprehensive 20-Language Multilingual, SEO & Integrity QA Suite
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const {
  SITE_ORIGIN,
  DEFAULT_LOCALE,
  LOCALES,
  buildCanonicalUrl,
  buildHreflangTags
} = require('../config/i18n-config.js');

const ROOT = path.resolve(__dirname, '..');
require(path.join(ROOT, 'assets', 'js', 'tools-catalog.js'));
const allTools = global.window.TOOLS_CATALOG;

const CATEGORY_IDS = [
  'pdf', 'converters', 'developer', 'utility', 'finance', 'image',
  'creator', 'text', 'productivity', 'seo', 'usa-lifestyle', 'health', 'global'
];
const CORE_PAGES = ['about', 'contact', 'privacy-policy', 'terms', 'disclaimer'];
const BLOG_FILES = fs.readdirSync(path.join(ROOT, 'blog'))
  .filter(f => f.endsWith('.html') && f !== 'index.html')
  .map(f => f.replace(/\.html$/, ''));

let passed = 0;
const failures = [];
const warnings = [];

function check(cond, msg) {
  if (cond) {
    passed++;
  } else {
    failures.push(msg);
    console.error(`FAIL: ${msg}`);
  }
}

function warn(msg) {
  warnings.push(msg);
}

console.log('=== MultiTools Hub 20-Language Multilingual SEO & QA Suite ===\n');

// 1. Verify /locales/{lang}/*.json and /assets/js/i18n/{lang}.js
const REQUIRED_LOCALE_FILES = [
  'common.json', 'home.json', 'categories.json', 'pages.json',
  'catalog.json', 'blog-templates.json', 'tool-templates.json',
  'tools-js.json', 'tools-ui.json'
];
const enCatalogJson = JSON.parse(fs.readFileSync(path.join(ROOT, 'locales', 'en', 'catalog.json'), 'utf8'));
const enUiCount = Object.keys(JSON.parse(fs.readFileSync(path.join(ROOT, 'locales', 'en', 'tools-ui.json'), 'utf8'))).length;

for (const loc of LOCALES) {
  const dir = path.join(ROOT, 'locales', loc.code);
  check(fs.existsSync(dir), `Locale directory exists: /locales/${loc.code}`);
  if (loc.code !== DEFAULT_LOCALE) {
    for (const f of REQUIRED_LOCALE_FILES) {
      const fp = path.join(dir, f);
      const exists = fs.existsSync(fp);
      check(exists, `Locale file exists: /locales/${loc.code}/${f}`);
      if (exists) {
        try {
          JSON.parse(fs.readFileSync(fp, 'utf8'));
          passed++;
        } catch (e) {
          failures.push(`Invalid JSON in /locales/${loc.code}/${f}: ${e.message}`);
        }
      }
    }
  }
  const bundlePath = path.join(ROOT, 'assets', 'js', 'i18n', `${loc.code}.js`);
  check(fs.existsSync(bundlePath), `Runtime bundle exists: /assets/js/i18n/${loc.code}.js`);
  if (fs.existsSync(bundlePath)) {
    try {
      const sandbox = { window: {} };
      vm.runInNewContext(fs.readFileSync(bundlePath, 'utf8'), sandbox);
      check(sandbox.window.MTH_LOCALE_DATA && sandbox.window.MTH_LOCALE_DATA.code === loc.code, `Runtime bundle loads cleanly for ${loc.code}`);
    } catch (e) {
      failures.push(`Runtime bundle JS syntax/exec error for ${loc.code}: ${e.message}`);
    }
  }
}

// 2. Verify Cloudflare Pages file count (< 20,000)
let deployFiles = 0;
(function walkDeploy(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name === '.git' || ent.name === 'node_modules' || ent.name === 'scratch') continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walkDeploy(full);
    else deployFiles++;
  }
})(ROOT);
console.log(`Total deployable repository files (excl .git, node_modules, scratch): ${deployFiles}`);
check(deployFiles > 14000 && deployFiles < 20000, `Deployable file count (${deployFiles}) is under Cloudflare Pages 20,000 limit`);

// 3. Verify ads.txt untouched & zero fake adsense
// Only non-comment lines count as active seller records; comments may contain format examples.
const adsTxt = fs.readFileSync(path.join(ROOT, 'ads.txt'), 'utf8');
const activeSellerRecords = adsTxt
  .split(/\r?\n/)
  .map(l => l.trim())
  .filter(l => l && !l.startsWith('#'));
check(
  activeSellerRecords.length === 0,
  'ads.txt remains intentionally clean / ad-free'
);
check(!fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').includes('adsbygoogle'), 'Homepage has no adsbygoogle / fake ad placeholders');

// 4. Verify XML Sitemap Index & all 20 language sitemaps
const indexXmlPath = path.join(ROOT, 'sitemap.xml');
check(fs.existsSync(indexXmlPath), 'Root /sitemap.xml exists');
const indexXml = fs.readFileSync(indexXmlPath, 'utf8');
const childSitemapLocs = [...indexXml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
check(childSitemapLocs.length === 20, `Sitemap index references 20 child sitemaps (got ${childSitemapLocs.length})`);

for (const loc of LOCALES) {
  const smPath = path.join(ROOT, 'sitemaps', `sitemap-${loc.code.toLowerCase()}.xml`);
  check(fs.existsSync(smPath), `Child sitemap exists: sitemaps/sitemap-${loc.code.toLowerCase()}.xml`);
  if (fs.existsSync(smPath)) {
    const sm = fs.readFileSync(smPath, 'utf8');
    const urlCount = (sm.match(/<url>/g) || []).length;
    check(urlCount === 746, `Child sitemap ${loc.code} has 746 URLs (got ${urlCount})`);
    const hreflangCount = (sm.match(/xhtml:link rel="alternate"/g) || []).length;
    check(hreflangCount === 746 * 21, `Child sitemap ${loc.code} has 746 * 21 = ${746 * 21} xhtml:link tags (got ${hreflangCount})`);
    check(!sm.includes('/404'), `Child sitemap ${loc.code} excludes 404`);
  }
}

// 5. Audit ALL localized + English pages (existence, html lang/dir, canonical, hreflang, JSON-LD, analytics, script bundle, no ads)
function resolveAssetOrInternal(urlStr, pagePath) {
  if (!urlStr || /^(https?:|mailto:|tel:|javascript:|#|data:|blob:)/i.test(urlStr)) return true;
  // Inline JS expression fragments (e.g. href="/tools/'+g+'") are not real references
  if (/[+'`]/.test(urlStr) || urlStr.includes('${')) return true;
  const clean = urlStr.split('?')[0].split('#')[0];
  if (!clean) return true;

  const candidates = [];
  if (clean.startsWith('/')) {
    candidates.push(path.join(ROOT, clean.replace(/^\/+/, '')));
  } else {
    // Relative reference: resolve against the page's own directory, then against site root
    if (pagePath) candidates.push(path.resolve(path.dirname(pagePath), clean));
    candidates.push(path.join(ROOT, clean.replace(/^(\.\.\/)+/, '')));
  }

  for (const p of candidates) {
    if (!p.startsWith(ROOT)) continue;
    if (fs.existsSync(p)) {
      if (fs.statSync(p).isFile()) return true;
      if (fs.existsSync(path.join(p, 'index.html'))) return true;
    }
    if (fs.existsSync(`${p}.html`)) return true;
  }
  return false;
}

function validatePageHtml(filePath, expectedLoc, routeType, slug, deepCheck) {
  const html = fs.readFileSync(filePath, 'utf8');
  // 1. lang & dir
  const langMatch = html.match(/<html\b[^>]*\blang="([^"]+)"/i);
  const dirMatch = html.match(/<html\b[^>]*\bdir="([^"]+)"/i);
  if (!langMatch || langMatch[1] !== expectedLoc.code) {
    failures.push(`${path.relative(ROOT, filePath)}: <html lang> mismatch (expected ${expectedLoc.code}, got ${langMatch && langMatch[1]})`);
    return;
  }
  if (!dirMatch || dirMatch[1] !== expectedLoc.dir) {
    failures.push(`${path.relative(ROOT, filePath)}: <html dir> mismatch (expected ${expectedLoc.dir}, got ${dirMatch && dirMatch[1]})`);
    return;
  }

  if (routeType === '404') {
    if (!/name="robots"\s+content="[^"]*noindex/i.test(html)) {
      failures.push(`${path.relative(ROOT, filePath)}: 404 page missing noindex`);
    }
    return;
  }

  // 2. Canonical
  const expectedCanonical = buildCanonicalUrl(routeType, slug, expectedLoc.code);
  const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  if (!canonMatch || canonMatch[1] !== expectedCanonical) {
    failures.push(`${path.relative(ROOT, filePath)}: canonical mismatch (expected ${expectedCanonical}, got ${canonMatch && canonMatch[1]})`);
    return;
  }

  // 2b. Duplicate URL detection: no two pages in a locale may claim the same canonical
  const seenSet = canonicalSeen.get(expectedLoc.code) || new Set();
  if (seenSet.has(expectedCanonical)) {
    failures.push(`${path.relative(ROOT, filePath)}: duplicate canonical URL ${expectedCanonical}`);
  } else {
    seenSet.add(expectedCanonical);
    canonicalSeen.set(expectedLoc.code, seenSet);
  }

  // 3. Hreflang count = 21
  const hreflangs = [...html.matchAll(/<link\s+rel="alternate"\s+hreflang="([^"]+)"\s+href="([^"]+)"/gi)];
  if (hreflangs.length !== 21) {
    failures.push(`${path.relative(ROOT, filePath)}: expected 21 hreflang links, got ${hreflangs.length}`);
    return;
  }

  // 4. Analytics & i18n script presence & zero fake adsense
  if (!html.includes('G-XWW83V3RKS')) {
    failures.push(`${path.relative(ROOT, filePath)}: missing GA tag G-XWW83V3RKS`);
    return;
  }
  if (!html.includes(`/assets/js/i18n/${expectedLoc.code}.js`) || !html.includes('/assets/js/i18n-runtime.js')) {
    failures.push(`${path.relative(ROOT, filePath)}: missing i18n bundle or i18n-runtime.js`);
    return;
  }
  if (html.includes('adsbygoogle')) {
    failures.push(`${path.relative(ROOT, filePath)}: unexpected adsbygoogle reference`);
    return;
  }

  // 4b. <title>, meta description, and encoding sanity
  const titleM = html.match(/<title>([\s\S]*?)<\/title>/i);
  if (!titleM || !titleM[1].trim()) {
    failures.push(`${path.relative(ROOT, filePath)}: missing or empty <title>`);
    return;
  }
  const descM = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  if (!descM || !descM[1].trim()) {
    failures.push(`${path.relative(ROOT, filePath)}: missing or empty meta description`);
    return;
  }
  if (html.includes('\uFFFD')) {
    failures.push(`${path.relative(ROOT, filePath)}: contains Unicode replacement characters (encoding damage)`);
    return;
  }
  // Common mojibake signatures (UTF-8 bytes decoded as Latin-1)
  if (/Ã[\x80-\xBF]|â€|Ã©|Ã¨|Ãª/.test(html)) {
    failures.push(`${path.relative(ROOT, filePath)}: possible mojibake / double-encoded UTF-8`);
    return;
  }

  // 5. JSON-LD validation + broken link scan on deepCheck pages
  if (deepCheck) {
    const ldBlocks = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
    if (ldBlocks.length === 0) {
      failures.push(`${path.relative(ROOT, filePath)}: missing JSON-LD`);
      return;
    }
    for (const blk of ldBlocks) {
      try {
        const parsed = JSON.parse(blk[1]);
        if (JSON.stringify(parsed).includes('aggregateRating')) {
          failures.push(`${path.relative(ROOT, filePath)}: disallowed fake aggregateRating in JSON-LD`);
          return;
        }
      } catch (e) {
        failures.push(`${path.relative(ROOT, filePath)}: invalid JSON-LD (${e.message})`);
        return;
      }
    }
    // Check links & script srcs
    const refs = [...html.matchAll(/\b(?:href|src)="([^"]+)"/gi)].map(m => m[1]);
    for (const ref of refs) {
      if (!resolveAssetOrInternal(ref, filePath)) {
        failures.push(`${path.relative(ROOT, filePath)}: broken internal reference '${ref}'`);
        return;
      }
    }
  }
  passed++;
}

let pagesChecked = 0;
const canonicalSeen = new Map(); // locale code -> Set(canonical URL)
for (const loc of LOCALES) {
  const prefix = loc.urlPrefix ? path.join(ROOT, loc.urlPrefix) : ROOT;
  // Home
  const homePath = path.join(prefix, 'index.html');
  check(fs.existsSync(homePath), `Missing homepage for ${loc.code}`);
  if (fs.existsSync(homePath)) { validatePageHtml(homePath, loc, 'home', '', true); pagesChecked++; }

  // Core + 404
  for (const c of CORE_PAGES) {
    const cp = path.join(prefix, `${c}.html`);
    check(fs.existsSync(cp), `Missing core page ${c} for ${loc.code}`);
    if (fs.existsSync(cp)) { validatePageHtml(cp, loc, 'core', c, true); pagesChecked++; }
  }
  const p404 = path.join(prefix, '404.html');
  check(fs.existsSync(p404), `Missing 404 page for ${loc.code}`);
  if (fs.existsSync(p404)) { validatePageHtml(p404, loc, '404', '404', false); pagesChecked++; }

  // Categories
  for (const cat of CATEGORY_IDS) {
    const catPath = path.join(prefix, 'categories', `${cat}.html`);
    check(fs.existsSync(catPath), `Missing category ${cat} for ${loc.code}`);
    if (fs.existsSync(catPath)) { validatePageHtml(catPath, loc, 'category', cat, loc.code === 'es' || loc.code === 'ar'); pagesChecked++; }
  }

  // Blog Index
  const blogIdxPath = path.join(prefix, 'blog', 'index.html');
  check(fs.existsSync(blogIdxPath), `Missing blog/index.html for ${loc.code}`);
  if (fs.existsSync(blogIdxPath)) { validatePageHtml(blogIdxPath, loc, 'blog-index', '', true); pagesChecked++; }

  // All 363 tools & all 363 blog guides
  for (let i = 0; i < allTools.length; i++) {
    const t = allTools[i];
    const tp = path.join(prefix, 'tools', `${t.slug}.html`);
    if (!fs.existsSync(tp)) {
      failures.push(`Missing tool page ${t.slug} for ${loc.code}`);
    } else {
      validatePageHtml(tp, loc, 'tool', t.slug, i % 30 === 0);
      pagesChecked++;
    }
  }
  for (let i = 0; i < BLOG_FILES.length; i++) {
    const bf = BLOG_FILES[i];
    const bp = path.join(prefix, 'blog', `${bf}.html`);
    if (!fs.existsSync(bp)) {
      failures.push(`Missing blog guide ${bf} for ${loc.code}`);
    } else {
      validatePageHtml(bp, loc, 'blog-article', bf, i % 30 === 0);
      pagesChecked++;
    }
  }
}

// 5b. Sitemap coverage: every validated page must be listed, and every sitemap URL
//     must correspond to a real page (both directions), with no duplicates.
for (const loc of LOCALES) {
  const childName = `sitemap-${loc.code.toLowerCase()}.xml`;
  const smPath = path.join(ROOT, 'sitemaps', childName);
  if (!fs.existsSync(smPath)) continue;
  const sm = fs.readFileSync(smPath, 'utf8');
  const smArr = [...sm.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
  const smUrls = new Set(smArr);
  if (smArr.length !== smUrls.size) {
    failures.push(`Sitemap ${childName} contains duplicate URLs`);
  }
  const pageUrls = canonicalSeen.get(loc.code) || new Set();
  for (const u of pageUrls) {
    if (!smUrls.has(u)) failures.push(`Sitemap ${childName} missing page URL: ${u}`);
  }
  for (const u of smUrls) {
    if (!pageUrls.has(u)) failures.push(`Sitemap ${childName} lists URL with no matching page: ${u}`);
  }
}

// 6. Check all JS files pass syntax check (node --check is fast via vm.Script or check critical runtimes)
const criticalJs = [
  'config/i18n-config.js',
  'assets/js/i18n-runtime.js',
  'assets/js/global-components.js',
  'assets/js/main.js',
  'assets/js/homepage-controller.js',
  'assets/js/tools/pdf-suite-engine.js',
  'assets/js/tools/image-conversion-engine.js',
  'server.js'
];
for (const jf of criticalJs) {
  try {
    new vm.Script(fs.readFileSync(path.join(ROOT, jf), 'utf8'));
    passed++;
  } catch (e) {
    failures.push(`JS syntax error in ${jf}: ${e.message}`);
  }
}

console.log(`\nPages validated across all 20 locales: ${pagesChecked}`);
console.log(`Passed checks: ${passed}`);
console.log(`Failed checks: ${failures.length}`);
if (warnings.length) {
  console.log(`Warnings: ${warnings.length}`);
}

if (failures.length > 0) {
  const logDir = path.join(ROOT, 'scratch');
  if (fs.existsSync(logDir)) {
    fs.writeFileSync(path.join(logDir, 'verify-multilingual-failures.log'), failures.join('\n'), 'utf8');
  }
  console.error('\nFirst 25 failures:');
  failures.slice(0, 25).forEach(f => console.error(` - ${f}`));
  console.error(`\n(${failures.length} total failures${fs.existsSync(logDir) ? '; full list written to scratch/verify-multilingual-failures.log' : ''})`);
  process.exit(1);
}
console.log('\nALL MULTILINGUAL SEO & STRUCTURE CHECKS PASSED!\n');
