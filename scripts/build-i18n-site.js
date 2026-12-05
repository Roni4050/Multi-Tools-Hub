/**
 * MultiTools Hub — Complete 20-Language Static Site Generator
 * - Preserves all English URLs, content, analytics, ads.txt, and layouts
 * - Injects reciprocal hreflang annotations, language selector mount, and i18n-runtime.js on English pages
 * - Generates fully pre-rendered localized static pages for all 19 non-English languages:
 *     /{prefix}/index.html
 *     /{prefix}/{about,contact,privacy-policy,terms,disclaimer,404}.html
 *     /{prefix}/categories/{cat}.html (13)
 *     /{prefix}/blog/index.html
 *     /{prefix}/tools/{slug}.html (363)
 *     /{prefix}/blog/guide-{slug}.html (363)
 */

const fs = require('fs');
const path = require('path');

const {
  SITE_ORIGIN,
  DEFAULT_LOCALE,
  LOCALES,
  buildRoutePath,
  buildCanonicalUrl,
  buildHreflangTags
} = require('../config/i18n-config');

const {
  escapeHtml,
  escapeAttr,
  decodeBasicEntities,
  interpolate,
  createTranslator,
  rewriteHrefForLocale,
  translateHtmlFragment
} = require('./lib/html-translator');

const { buildToolHeaderAndDrawer, buildToolFooter } = require('./lib/chrome-builder');

const ROOT = path.resolve(__dirname, '..');
const LOCALES_DIR = path.join(ROOT, 'locales');

require(path.join(ROOT, 'assets/js/tools-catalog.js'));
const allTools = window.TOOLS_CATALOG;
const enCatalogMap = new Map(allTools.map(t => [t.slug, t]));

const CATEGORY_IDS = [
  'pdf', 'converters', 'developer', 'utility', 'finance', 'image',
  'creator', 'text', 'productivity', 'seo', 'usa-lifestyle', 'health', 'global'
];

const POPULAR_SLUGS = [
  'jpg-to-pdf', 'pdf-to-jpg', 'png-to-pdf', 'live-currency-converter',
  'qr-code-generator', 'json-formatter-validator', 'password-strength-analyzer',
  'base64-text-encoder-decoder', 'aspect-ratio-calculator',
  'vat-reverse-charge-calculator', 'word-character-counter', 'age-calculator'
];

const FEATURED_SLUGS = [
  'kdp-bleed-calculator', 'svg-to-png', 'unix-timestamp-converter',
  'css-box-shadow-generator', 'image-watermark-exif-cleaner',
  'cidr-ipv4-calculator', 'bulk-image-resizer'
];

const CATEGORY_ICONS = {
  pdf: 'file-text',
  converters: 'refresh-cw',
  developer: 'code-2',
  utility: 'wrench',
  finance: 'calculator',
  image: 'image',
  creator: 'palette',
  text: 'align-left',
  productivity: 'check-square',
  seo: 'search',
  'usa-lifestyle': 'flag',
  health: 'activity',
  global: 'globe'
};

const CATEGORY_COUNTS = {
  pdf: 32, converters: 84, developer: 30, utility: 84, finance: 33,
  image: 25, creator: 18, text: 12, productivity: 11, seo: 9,
  'usa-lifestyle': 9, health: 8, global: 8
};

const SVG_WRENCH_14 = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>';
const SVG_LAYERS_14 = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5" aria-hidden="true"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>';
const SVG_BOOKMARK_14 = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5" aria-hidden="true"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>';
const SVG_ARROW_14 = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';
const SVG_ARROW_CARD_14 = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-150" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';

function readJsonSafe(p, fb = {}) {
  if (!fs.existsSync(p)) return fb;
  return JSON.parse(fs.readFileSync(p, 'utf8'));
}

function loadLocaleData(code) {
  const dir = path.join(LOCALES_DIR, code);
  return {
    common: readJsonSafe(path.join(dir, 'common.json')),
    home: readJsonSafe(path.join(dir, 'home.json')),
    categories: readJsonSafe(path.join(dir, 'categories.json')),
    pages: readJsonSafe(path.join(dir, 'pages.json')),
    catalog: readJsonSafe(path.join(dir, 'catalog.json')),
    toolsUi: readJsonSafe(path.join(dir, 'tools-ui.json')),
    toolsJs: readJsonSafe(path.join(dir, 'tools-js.json')),
    blogTemplates: readJsonSafe(path.join(dir, 'blog-templates.json')),
    toolTemplates: readJsonSafe(path.join(dir, 'tool-templates.json'))
  };
}

function wrapHreflangBlock(tags) {
  return `<!-- i18n-hreflang-start -->\n${tags}\n  <!-- i18n-hreflang-end -->`;
}

function upsertHreflangInHead(html, hreflangBlock) {
  let out = html.replace(/\s*<!-- i18n-hreflang-start -->[\s\S]*?<!-- i18n-hreflang-end -->/g, '');
  // Remove any stray alternate hreflang links
  out = out.replace(/\s*<link\s+rel="alternate"\s+hreflang="[^"]+"\s+href="[^"]*">/gi, '');
  if (/<link\s+rel="canonical"[^>]*>/i.test(out)) {
    out = out.replace(/(<link\s+rel="canonical"[^>]*>)/i, `$1\n  ${hreflangBlock}`);
  } else {
    out = out.replace(/<\/head>/i, `  ${hreflangBlock}\n</head>`);
  }
  return out;
}

function upsertRuntimeScript(html, localeCode) {
  let out = html
    .replace(/\s*<script[^>]*src="[^"]*assets\/js\/i18n\/[^"]+\.js[^"]*"[^>]*><\/script>/gi, '')
    .replace(/\s*<script[^>]*src="[^"]*assets\/js\/i18n-runtime\.js[^"]*"[^>]*><\/script>/gi, '');

  const tags = localeCode === 'en'
    ? `<script src="/assets/js/i18n/en.js?v=1.0"></script>\n  <script src="/assets/js/i18n-runtime.js?v=1.0"></script>`
    : `<script src="/assets/js/i18n/${localeCode}.js?v=1.0"></script>\n  <script src="/assets/js/i18n-runtime.js?v=1.0"></script>`;

  if (/<script[^>]*src="[^"]*global-components\.js/i.test(out)) {
    out = out.replace(/(<script[^>]*src="[^"]*global-components\.js)/i, `${tags}\n  $1`);
  } else if (/<script[^>]*src="[^"]*main\.js/i.test(out)) {
    out = out.replace(/(<script[^>]*src="[^"]*main\.js)/i, `${tags}\n  $1`);
  } else {
    out = out.replace(/<\/body>/i, `  ${tags}\n</body>`);
  }
  return out;
}

// ── 1. ENGLISH AUGMENTATION (Zero content changes; only hreflang + runtime + selector mount) ──
function augmentEnglishPage(filePath, routeType, slug, hasInlineChrome = false) {
  let html = fs.readFileSync(filePath, 'utf8');
  // Ensure <html> carries explicit lang & dir (required by multilingual QA suite)
  html = html.replace(/<html\b[^>]*>/i, (tag) => {
    let t = tag;
    if (!/\blang="/i.test(t)) t = t.replace(/^<html/i, '<html lang="en"');
    if (!/\bdir="/i.test(t)) t = t.replace(/^<html/i, '<html dir="ltr"');
    return t;
  });
  if (routeType !== '404') {
    const hreflangBlock = wrapHreflangBlock(buildHreflangTags(routeType, slug));
    html = upsertHreflangInHead(html, hreflangBlock);
  }
  html = upsertRuntimeScript(html, 'en');

  if (hasInlineChrome) {
    if (!html.includes('id="lang-selector-mount"')) {
      html = html.replace(
        /(<button[^>]*id="saved-tools-trigger-btn")/i,
        `<div id="lang-selector-mount" class="flex-shrink-0"></div>\n        $1`
      );
    }
    if (!html.includes('id="mobile-lang-selector-mount"')) {
      html = html.replace(
        /(<div id="mobile-menu-drawer"[\s\S]*?)(<\/div>\s*<\/div>\s*<\/div>\s*(?=<main|<!-- Main|\s*<main))/i,
        `$1  <div id="mobile-lang-selector-mount"></div>\n    $2`
      );
      // Fallback if drawer ends differently
      if (!html.includes('id="mobile-lang-selector-mount"')) {
        html = html.replace(/(<main\b)/i, `<div id="mobile-lang-selector-mount" class="hidden"></div>\n  $1`);
      }
    }
  }

  fs.writeFileSync(filePath, html, 'utf8');
}

// ── 2. LOCALIZED HOMEPAGE GENERATOR ──────────────────────────────────────────
function buildLocalizedHomepage(loc, data) {
  const { common, home, categories, catalog } = data;
  const ui = common.ui || {};
  const bm = common.bookmarks || {};
  const catItems = (categories && categories.items) || {};
  const catUi = (categories && categories.ui) || {};
  const canonicalUrl = buildCanonicalUrl('home', '', loc.code);
  const hreflangBlock = wrapHreflangBlock(buildHreflangTags('home', ''));

  const getTool = (slug) => {
    const enT = enCatalogMap.get(slug);
    const trT = catalog[slug] || enT;
    return {
      slug,
      category: enT ? enT.category : 'utility',
      name: (trT && trT.name) || (enT && enT.name) || slug
    };
  };

  const renderHomeCard = (slug, iconSvg) => {
    const t = getTool(slug);
    const escapedName = escapeHtml(t.name);
    const catShort = escapeHtml((catItems[t.category] && catItems[t.category].shortName) || t.category);
    const saveTitle = escapeAttr(interpolate(bm.saveNamed || 'Save {name}', { name: t.name }));
    const openLabel = escapeHtml(ui.open || 'Open');
    const href = buildRoutePath('tool', t.slug, loc.code);
    return `
          <a href="${href}" class="tool-card group p-4 rounded-xl bg-[#141518] border border-white/[0.08] hover:border-white/[0.16] hover:bg-[#181a1d] transition-colors duration-150 flex flex-col justify-between block relative text-left cursor-pointer no-underline focus:outline-none focus:ring-1 focus:ring-indigo-500/50" data-slug="${t.slug}" data-category="${escapeAttr(t.category)}">
            <div>
              <div class="mb-3">
                <div class="tool-card-icon w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0">
                  ${iconSvg}
                </div>
              </div>
              <h3 class="text-sm font-medium text-zinc-100 leading-snug line-clamp-2">
                ${escapedName}
              </h3>
            </div>
            <div class="mt-3 pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2">
              <span class="tool-card-cat font-mono truncate min-w-0">${catShort}</span>
              <div class="flex items-center gap-1.5 flex-shrink-0">
                <button type="button" class="save-tool-card-btn p-1.5 rounded-md text-zinc-400 hover:text-amber-400 hover:bg-white/[0.06] transition-colors z-10" data-slug="${t.slug}" data-name="${escapeAttr(t.name)}" data-url="tools/${t.slug}.html" title="${saveTitle}">
                  ${SVG_BOOKMARK_14}
                </button>
                <span class="tool-card-open inline-flex items-center gap-1 text-xs font-medium" aria-hidden="true">
                  <span>${openLabel}</span>
                  ${SVG_ARROW_14}
                </span>
              </div>
            </div>
          </a>`;
  };

  const popularCardsHtml = POPULAR_SLUGS.map(s => renderHomeCard(s, SVG_WRENCH_14)).join('\n');
  const featuredCardsHtml = FEATURED_SLUGS.map(s => renderHomeCard(s, SVG_LAYERS_14)).join('\n');
  const initialGridCardsHtml = allTools.slice(0, 24).map(t => renderHomeCard(t.slug, SVG_WRENCH_14)).join('\n');

  const categoriesGridHtml = CATEGORY_IDS.map(id => {
    const cMeta = catItems[id] || {};
    const cName = escapeHtml(cMeta.shortName || cMeta.name || id);
    const cDesc = escapeHtml(cMeta.homeDesc || cMeta.description || '');
    const count = CATEGORY_COUNTS[id];
    const badge = escapeHtml(interpolate(home.categories.toolsBadge || '{count} Tools', { count }));
    const explore = escapeHtml(home.categories.exploreSuite || 'Explore Suite');
    const href = buildRoutePath('category', id, loc.code);
    return `
        <a href="${href}" class="p-4 rounded-xl bg-[#141518] border border-white/[0.08] hover:border-white/[0.18] hover:bg-[#181a1d] transition-colors duration-150 flex flex-col justify-between group block text-left no-underline">
          <div>
            <div class="flex items-center justify-between mb-3">
              <div class="w-8 h-8 rounded-lg bg-white/[0.04] text-zinc-300 border border-white/[0.08] flex items-center justify-center group-hover:text-white group-hover:border-white/[0.14] transition-colors">
                <i data-lucide="${CATEGORY_ICONS[id]}" class="w-4 h-4" stroke-width="1.5"></i>
              </div>
              <span class="px-2 py-0.5 text-xs font-mono font-medium rounded-md bg-white/[0.04] text-zinc-400 border border-white/[0.06] tabular-nums">${badge}</span>
            </div>
            <h3 class="text-sm font-medium text-zinc-100 group-hover:text-white transition-colors">${cName}</h3>
            <p class="mt-1 text-xs text-zinc-400 leading-relaxed">${cDesc}</p>
          </div>
          <div class="mt-3.5 pt-2.5 border-t border-white/[0.06] flex items-center justify-between">
            <span class="text-xs font-medium text-zinc-400 group-hover:text-zinc-200 transition-colors flex items-center justify-between w-full">
              <span>${explore}</span>
              ${SVG_ARROW_14}
            </span>
          </div>
        </a>`;
  }).join('\n');

  const pillsHtml = CATEGORY_IDS.map(id => {
    const cMeta = catItems[id] || {};
    const cName = escapeHtml(cMeta.shortName || id);
    const count = CATEGORY_COUNTS[id];
    return `          <button type="button" class="dir-filter-pill px-3 py-1.5 rounded-lg bg-[#141518] border border-white/[0.08] text-zinc-400 hover:text-zinc-200 hover:bg-[#181a1d] hover:border-white/[0.18] font-medium text-xs whitespace-nowrap transition-colors flex items-center gap-1.5" data-category="${id}">
            <span>${cName}</span>
            <span class="pill-badge px-1.5 py-0.5 rounded-full text-[10px] font-mono bg-white/[0.06] text-zinc-400 tabular-nums">${count}</span>
          </button>`;
  }).join('\n');

  const noscriptLinks = CATEGORY_IDS.map(id => {
    const cMeta = catItems[id] || {};
    return `<a href="${buildRoutePath('category', id, loc.code)}" class="px-3 py-1 bg-[#141518] border border-white/[0.08] text-indigo-400 hover:text-white rounded-lg text-xs">${escapeHtml(cMeta.shortName || id)} (${CATEGORY_COUNTS[id]})</a>`;
  }).join('\n              ');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${canonicalUrl}#website`,
        url: canonicalUrl,
        name: 'MultiTools Hub',
        description: home.meta.description,
        publisher: { '@id': `${SITE_ORIGIN}/#organization` },
        inLanguage: loc.code
      },
      {
        '@type': 'Organization',
        '@id': `${SITE_ORIGIN}/#organization`,
        name: 'MultiTools Hub',
        url: `${SITE_ORIGIN}/`,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_ORIGIN}/assets/images/icon-512.png`,
          width: 512,
          height: 512
        }
      },
      {
        '@type': 'WebApplication',
        '@id': `${canonicalUrl}#application`,
        name: 'MultiTools Hub',
        url: canonicalUrl,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'All modern browsers (Chrome, Edge, Firefox, Safari)',
        browserRequirements: 'Requires JavaScript. Requires HTML5.',
        description: home.meta.description,
        inLanguage: loc.code,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
      }
    ]
  };

  return `<!DOCTYPE html>
<html lang="${loc.code}" dir="${loc.dir}" class="dark scroll-smooth">
<head>
  <!-- Google tag (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-XWW83V3RKS"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XWW83V3RKS');
  </script>
  <meta charset="UTF-8">
  <script>try{if(sessionStorage.getItem('gh-announce-dismissed')==='1')document.documentElement.classList.add('gh-announce-dismissed');}catch(e){}</script>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(home.meta.title)}</title>
  <meta name="description" content="${escapeAttr(home.meta.description)}">
  <link rel="canonical" href="${canonicalUrl}">
  ${hreflangBlock}
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <link rel="icon" type="image/png" sizes="48x48" href="/assets/images/favicon-48x48.png">
  <link rel="icon" type="image/png" sizes="96x96" href="/assets/images/favicon-96x96.png">
  <link rel="icon" type="image/png" sizes="192x192" href="/assets/images/icon-192.png">
  <link rel="icon" type="image/svg+xml" href="/assets/images/favicon.svg">
  <link rel="shortcut icon" href="/favicon.ico">
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/images/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  
  <!-- Open Graph -->
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="MultiTools Hub">
  <meta property="og:locale" content="${loc.ogLocale}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:title" content="${escapeAttr(home.meta.title)}">
  <meta property="og:description" content="${escapeAttr(home.meta.description)}">
  <meta property="og:image" content="${SITE_ORIGIN}/assets/images/og-image.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${escapeAttr(home.meta.ogAlt || home.meta.title)}">
  
  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeAttr(home.meta.title)}">
  <meta name="twitter:description" content="${escapeAttr(home.meta.description)}">
  <meta name="twitter:image" content="${SITE_ORIGIN}/assets/images/og-image.png">

  <link rel="stylesheet" href="/assets/css/tailwind.min.css?v=1.0">
  <script src="/assets/js/vendor/lucide.min.js" defer></script>
  <link rel="stylesheet" href="/assets/css/style.css?v=4.2">
  <link rel="stylesheet" href="/assets/css/global-components.css?v=3.8">

  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
  <style>
    #pills-scroll-container::-webkit-scrollbar,
    .no-scrollbar::-webkit-scrollbar { display: none !important; width: 0 !important; height: 0 !important; }
    #pills-scroll-container, .no-scrollbar { -ms-overflow-style: none !important; scrollbar-width: none !important; }
  </style>
</head>
<body class="bg-[#0c0d0f] text-zinc-100 min-h-screen flex flex-col antialiased selection:bg-indigo-600 selection:text-white">

  <div id="global-header"></div>

  <main class="flex-1">
    <!-- 1. Hero Section -->
    <section class="relative z-30 pt-8 pb-10 md:pt-12 md:pb-14 border-b border-white/[0.06] bg-[#0c0d0f] overflow-visible">
      <div class="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <p class="text-xs font-mono text-zinc-400 mb-3 tabular-nums">
          ${escapeHtml(home.hero.eyebrow)}
        </p>
        <h1 class="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-zinc-100 max-w-3xl mx-auto leading-[1.15]">
          ${escapeHtml(home.hero.h1)}
        </h1>

        <div class="mt-6 w-full max-w-2xl mx-auto relative group">
          <div class="relative">
            <div class="relative flex items-center rounded-xl bg-[#141518] border border-white/[0.12] hover:border-white/[0.18] focus-within:!border-indigo-500 focus-within:!ring-2 focus-within:!ring-indigo-500/25 transition-colors duration-150">
              <div class="absolute left-3.5 text-zinc-400 group-focus-within:text-indigo-400 flex items-center pointer-events-none transition-colors">
                <i data-lucide="search" class="w-4 h-4" stroke-width="1.5"></i>
              </div>
              <input type="text" id="tool-search-input" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="search-quick-results" aria-label="${escapeAttr(home.hero.searchAriaLabel)}" autocomplete="off" spellcheck="false" placeholder="${escapeAttr(home.hero.searchPlaceholder)}" class="w-full pl-11 pr-24 py-3 sm:py-3.5 rounded-xl bg-transparent text-zinc-100 placeholder-zinc-500 focus:outline-none text-xs sm:text-sm font-normal">
              <div class="absolute right-3 flex items-center gap-1.5">
                <button type="button" id="search-clear-btn" class="hidden p-1 rounded-md text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.06] transition-colors" title="${escapeAttr(home.hero.clearSearch)}">
                  <i data-lucide="x" class="w-3.5 h-3.5" stroke-width="1.5"></i>
                </button>
                <kbd class="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono text-zinc-400 bg-white/[0.06] border border-white/[0.1] rounded">Ctrl K</kbd>
              </div>
            </div>

            <div id="search-quick-dropdown" class="hidden absolute left-0 right-0 top-full mt-2 z-[150] rounded-xl border border-white/[0.12] shadow-2xl overflow-hidden text-left bg-[#141518]">
              <div class="px-4 py-2 bg-[#181a1d] border-b border-white/[0.06] flex items-center justify-between text-xs">
                <div class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                  <span id="search-quick-count" class="font-medium text-zinc-300">${escapeHtml(home.hero.matchingTools)}</span>
                </div>
                <button type="button" id="search-panel-clear-btn" class="text-xs text-zinc-500 hover:text-zinc-300 flex items-center gap-1 transition-colors">
                  <span>${escapeHtml(home.hero.dismiss)}</span>
                  <i data-lucide="x" class="w-3.5 h-3.5" stroke-width="1.5"></i>
                </button>
              </div>
              <div id="search-quick-results" role="listbox" class="divide-y divide-white/[0.04] max-h-[420px] overflow-y-auto custom-scrollbar"></div>
              <div id="search-quick-footer" class="px-4 py-2 bg-[#0f1012] border-t border-white/[0.06] text-[11px] font-mono text-zinc-500 flex items-center justify-between">
                <span id="search-quick-footer-count">${escapeHtml(home.hero.allMatchingShown)}</span>
                <div class="flex items-center gap-3">
                  <span class="hidden sm:inline-flex items-center gap-1"><kbd class="bg-white/[0.05] border border-white/[0.08] px-1 py-0.5 rounded text-[10px]">↑↓</kbd> ${escapeHtml(home.hero.kbdNavigate)}</span>
                  <span class="hidden sm:inline-flex items-center gap-1"><kbd class="bg-white/[0.05] border border-white/[0.08] px-1 py-0.5 rounded text-[10px]">↵</kbd> ${escapeHtml(home.hero.kbdOpen)}</span>
                  <span class="hidden sm:inline-flex items-center gap-1"><kbd class="bg-white/[0.05] border border-white/[0.08] px-1 py-0.5 rounded text-[10px]">esc</kbd> ${escapeHtml(home.hero.kbdClose)}</span>
                </div>
              </div>
            </div>
          </div>

          <div id="search-popular-tags" class="mt-3 flex flex-wrap items-center justify-center gap-1.5 text-xs text-zinc-400">
            <span class="text-zinc-500 text-[11px] font-medium mr-1">${escapeHtml(home.hero.tryLabel)}</span>
            <button type="button" class="quick-suggest-btn px-2.5 py-1 rounded-md bg-[#141518] border border-white/[0.08] hover:border-white/[0.18] hover:text-zinc-100 hover:bg-[#181a1d] transition-colors text-[11px] font-medium text-zinc-400" data-query="PDF to JPG">PDF to JPG</button>
            <button type="button" class="quick-suggest-btn px-2.5 py-1 rounded-md bg-[#141518] border border-white/[0.08] hover:border-white/[0.18] hover:text-zinc-100 hover:bg-[#181a1d] transition-colors text-[11px] font-medium text-zinc-400" data-query="WebP">WebP</button>
            <button type="button" class="quick-suggest-btn px-2.5 py-1 rounded-md bg-[#141518] border border-white/[0.08] hover:border-white/[0.18] hover:text-zinc-100 hover:bg-[#181a1d] transition-colors text-[11px] font-medium text-zinc-400" data-query="JSON">JSON</button>
            <button type="button" class="quick-suggest-btn px-2.5 py-1 rounded-md bg-[#141518] border border-white/[0.08] hover:border-white/[0.18] hover:text-zinc-100 hover:bg-[#181a1d] transition-colors text-[11px] font-medium text-zinc-400" data-query="QR">QR</button>
            <button type="button" class="quick-suggest-btn px-2.5 py-1 rounded-md bg-[#141518] border border-white/[0.08] hover:border-white/[0.18] hover:text-zinc-100 hover:bg-[#181a1d] transition-colors text-[11px] font-medium text-zinc-400" data-query="Currency">${escapeHtml(getTool('live-currency-converter').name)}</button>
          </div>
        </div>

        <p class="mt-4 text-xs sm:text-sm text-zinc-400 max-w-2xl mx-auto leading-relaxed font-normal">
          ${escapeHtml(home.hero.subtext)}
        </p>
        <div id="search-announcer" class="sr-only" aria-live="polite"></div>
      </div>
    </section>

    <!-- 2. Recently Used Tools -->
    <section id="recently-used-section" class="hidden py-5 border-b border-white/[0.06] bg-[#0f1012]">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between mb-2.5">
          <div class="flex items-center gap-2">
            <i data-lucide="history" class="w-4 h-4 text-zinc-400" stroke-width="1.5"></i>
            <h2 class="text-xs font-medium text-zinc-300">${escapeHtml(home.recents.title)}</h2>
          </div>
          <button type="button" id="clear-recents-btn" class="text-xs text-zinc-500 hover:text-rose-400 transition-colors flex items-center gap-1">
            <i data-lucide="trash-2" class="w-3.5 h-3.5" stroke-width="1.5"></i>
            <span>${escapeHtml(home.recents.clearHistory)}</span>
          </button>
        </div>
        <div id="recent-tools-list" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2"></div>
      </div>
    </section>

    <!-- 3. Popular Tools -->
    <section id="popular-tools-section" class="py-6 md:py-8 border-b border-white/[0.06] bg-[#0f1012]">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mb-4">
          <div class="text-xs font-mono text-zinc-400 mb-1">${escapeHtml(home.popular.eyebrow)}</div>
          <h2 class="text-xl sm:text-2xl font-semibold text-zinc-100 tracking-tight">${escapeHtml(home.popular.heading)}</h2>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
          ${popularCardsHtml}
        </div>
      </div>
    </section>

    <!-- 4. Browse Categories -->
    <section id="suites-dir-section" class="py-6 md:py-8 border-b border-white/[0.06] bg-[#0c0d0f]">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
          <div>
            <div class="text-xs font-mono text-zinc-400 mb-1 tabular-nums">${escapeHtml(home.categories.eyebrow)}</div>
            <h2 class="text-xl sm:text-2xl font-semibold text-zinc-100 tracking-tight">${escapeHtml(home.categories.heading)}</h2>
          </div>
          <p class="text-xs text-zinc-400 max-w-md leading-relaxed sm:text-right">${escapeHtml(home.categories.subtext)}</p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
          ${categoriesGridHtml}
        </div>
      </div>
    </section>

    <!-- 5. Featured Specialist Tools -->
    <section id="featured-tools-section" class="py-6 md:py-8 border-b border-white/[0.06] bg-[#0f1012]">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
          <div>
            <div class="text-xs font-mono text-zinc-400 mb-1">${escapeHtml(home.featured.eyebrow)}</div>
            <h2 class="text-xl sm:text-2xl font-semibold text-zinc-100 tracking-tight">${escapeHtml(home.featured.heading)}</h2>
          </div>
          <p class="text-xs text-zinc-400 max-w-md leading-relaxed sm:text-right">${escapeHtml(home.featured.subtext)}</p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3">
          ${featuredCardsHtml}
        </div>
      </div>
    </section>

    <!-- 6. All Tools Directory -->
    <section id="catalog-section" class="py-6 md:py-8 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-4">
        <div>
          <div class="text-xs font-mono text-zinc-400 mb-1">${escapeHtml(home.directory.eyebrow)}</div>
          <h2 id="catalog-heading" class="text-xl sm:text-2xl font-semibold text-zinc-100 tracking-tight">${escapeHtml(home.directory.heading)}</h2>
          <p id="directory-match-counter" class="text-xs font-mono text-zinc-400 mt-1 tabular-nums">${escapeHtml(home.directory.showingInitial)}</p>
        </div>
        <div class="flex flex-wrap items-center gap-2.5">
          <div class="flex items-center gap-2">
            <label for="directory-sort" class="text-xs text-zinc-400">${escapeHtml(home.directory.sortBy)}</label>
            <div class="relative">
              <select id="directory-sort" class="appearance-none pl-3 pr-8 py-1.5 rounded-lg bg-[#141518] border border-white/[0.08] hover:border-white/[0.18] text-xs text-zinc-200 focus:outline-none focus:border-indigo-500/80 cursor-pointer transition-colors">
                <option value="recommended">${escapeHtml(home.directory.sortRecommended)}</option>
                <option value="name-asc">${escapeHtml(home.directory.sortNameAsc)}</option>
                <option value="name-desc">${escapeHtml(home.directory.sortNameDesc)}</option>
                <option value="category">${escapeHtml(home.directory.sortCategory)}</option>
              </select>
              <div class="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-400 flex items-center">
                <i data-lucide="chevron-down" class="w-3.5 h-3.5" stroke-width="1.5"></i>
              </div>
            </div>
          </div>
          <button type="button" id="directory-reset-btn" class="hidden px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] hover:border-white/[0.2] hover:bg-white/[0.08] text-xs font-medium text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5">
            <i data-lucide="rotate-ccw" class="w-3.5 h-3.5" stroke-width="1.5"></i>
            <span>${escapeHtml(home.directory.resetFilters)}</span>
          </button>
        </div>
      </div>

      <div class="relative group/pills mb-6 border-b border-white/[0.06] pb-2.5">
        <button type="button" id="pills-scroll-left" aria-label="${escapeAttr(home.directory.scrollLeft)}" class="opacity-0 pointer-events-none transition-opacity duration-150 absolute -left-2 sm:-left-3.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-[#181a1d] hover:bg-[#22252a] text-zinc-300 hover:text-white border border-white/[0.14] hover:border-white/[0.28] shadow-md flex items-center justify-center cursor-pointer">
          <i data-lucide="chevron-left" class="w-4 h-4" stroke-width="1.5"></i>
        </button>
        <div id="pills-fade-left" class="opacity-0 transition-opacity duration-200 pointer-events-none absolute left-0 top-0 bottom-2.5 w-12 sm:w-16 z-10 bg-gradient-to-r from-[#0c0d0f] via-[#0c0d0f]/80 to-transparent"></div>
        <div id="pills-scroll-container" class="flex items-center gap-1.5 overflow-x-auto scroll-smooth no-scrollbar select-none py-0.5 px-0.5" style="scrollbar-width: none; -ms-overflow-style: none;">
          <button type="button" class="dir-filter-pill px-3 py-1.5 rounded-lg bg-indigo-600 text-white border border-indigo-500 font-medium text-xs whitespace-nowrap transition-colors flex items-center gap-1.5" data-category="all">
            <span>${escapeHtml(home.directory.allTools)}</span>
            <span class="pill-badge px-1.5 py-0.5 rounded-full text-[10px] font-mono bg-white/20 text-white font-medium tabular-nums">363</span>
          </button>
${pillsHtml}
          <button type="button" class="dir-filter-pill px-3 py-1.5 rounded-lg bg-[#141518] border border-white/[0.08] text-zinc-400 hover:text-amber-400 hover:bg-[#181a1d] hover:border-white/[0.18] font-medium text-xs whitespace-nowrap transition-colors flex items-center gap-1.5" data-category="saved">
            <i data-lucide="bookmark" class="w-3.5 h-3.5 text-amber-500"></i>
            <span>${escapeHtml(home.directory.favorites)}</span>
            <span id="favorites-pill-count" class="pill-badge px-1.5 py-0.5 rounded-full text-[10px] font-mono bg-white/[0.06] text-zinc-400 tabular-nums">0</span>
          </button>
        </div>
        <div id="pills-fade-right" class="transition-opacity duration-200 pointer-events-none absolute right-0 top-0 bottom-2.5 w-12 sm:w-16 z-10 bg-gradient-to-l from-[#0c0d0f] via-[#0c0d0f]/80 to-transparent"></div>
        <button type="button" id="pills-scroll-right" aria-label="${escapeAttr(home.directory.scrollRight)}" class="transition-opacity duration-150 absolute -right-2 sm:-right-3.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-[#181a1d] hover:bg-[#22252a] text-zinc-300 hover:text-white border border-white/[0.14] hover:border-white/[0.28] shadow-md flex items-center justify-center cursor-pointer">
          <i data-lucide="chevron-right" class="w-4 h-4" stroke-width="1.5"></i>
        </button>
      </div>

      <div id="tools-grid" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
        ${initialGridCardsHtml}
        <noscript>
          <div class="col-span-full py-4 text-center text-zinc-400">
            <div class="mt-3 flex flex-wrap justify-center gap-2">
              ${noscriptLinks}
            </div>
          </div>
        </noscript>
      </div>

      <div id="no-search-results" class="hidden text-center py-16">
        <div class="w-12 h-12 mx-auto mb-3 rounded-xl bg-white/[0.04] text-zinc-400 border border-white/[0.08] flex items-center justify-center">
          <i data-lucide="search-x" class="w-6 h-6" stroke-width="1.5"></i>
        </div>
        <h3 class="text-base font-medium text-zinc-200">${escapeHtml(home.directory.noResultsTitle)}</h3>
        <p class="text-xs text-zinc-400 mt-1">${escapeHtml(home.directory.noResultsDesc)}</p>
        <button type="button" id="no-results-reset-btn" class="mt-4 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-colors">
          ${escapeHtml(home.directory.resetFilterAndSearch)}
        </button>
      </div>

      <div id="load-more-container" class="mt-8 text-center">
        <button type="button" id="load-more-btn" class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#141518] border border-white/[0.08] hover:border-white/[0.18] hover:bg-[#181a1d] text-zinc-200 text-xs sm:text-sm font-medium transition-colors">
          <span>${escapeHtml(home.directory.loadMore)}</span>
          <i data-lucide="chevron-down" class="w-4 h-4 text-zinc-400" stroke-width="1.5"></i>
        </button>
      </div>
    </section>

    <!-- 7. Client-Side Privacy Architecture -->
    <section class="py-10 md:py-12 border-t border-white/[0.06] bg-[#0c0d0f]">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div class="text-xs font-mono text-zinc-400 mb-2">${escapeHtml(home.architecture.eyebrow)}</div>
        <h2 class="text-xl sm:text-2xl md:text-3xl font-semibold text-zinc-100 tracking-tight">${escapeHtml(home.architecture.heading)}</h2>
        <p class="mt-2.5 text-xs sm:text-sm text-zinc-400 max-w-2xl mx-auto leading-relaxed">${escapeHtml(home.architecture.subtext)}</p>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8 text-left">
          <div class="p-4 rounded-xl bg-[#141518] border border-white/[0.08]">
            <div class="w-8 h-8 rounded-lg bg-white/[0.04] text-zinc-300 border border-white/[0.08] flex items-center justify-center mb-3"><i data-lucide="cpu" class="w-4 h-4" stroke-width="1.5"></i></div>
            <h3 class="text-sm font-medium text-zinc-100">${escapeHtml(home.architecture.card1Title)}</h3>
            <p class="mt-1.5 text-xs text-zinc-400 leading-relaxed">${escapeHtml(home.architecture.card1Desc)}</p>
          </div>
          <div class="p-4 rounded-xl bg-[#141518] border border-white/[0.08]">
            <div class="w-8 h-8 rounded-lg bg-white/[0.04] text-zinc-300 border border-white/[0.08] flex items-center justify-center mb-3"><i data-lucide="shield-check" class="w-4 h-4" stroke-width="1.5"></i></div>
            <h3 class="text-sm font-medium text-zinc-100">${escapeHtml(home.architecture.card2Title)}</h3>
            <p class="mt-1.5 text-xs text-zinc-400 leading-relaxed">${escapeHtml(home.architecture.card2Desc)}</p>
          </div>
          <div class="p-4 rounded-xl bg-[#141518] border border-white/[0.08]">
            <div class="w-8 h-8 rounded-lg bg-white/[0.04] text-zinc-300 border border-white/[0.08] flex items-center justify-center mb-3"><i data-lucide="globe" class="w-4 h-4" stroke-width="1.5"></i></div>
            <h3 class="text-sm font-medium text-zinc-100">${escapeHtml(home.architecture.card3Title)}</h3>
            <p class="mt-1.5 text-xs text-zinc-400 leading-relaxed">${escapeHtml(home.architecture.card3Desc)}</p>
          </div>
          <div class="p-4 rounded-xl bg-[#141518] border border-white/[0.08]">
            <div class="w-8 h-8 rounded-lg bg-white/[0.04] text-zinc-300 border border-white/[0.08] flex items-center justify-center mb-3"><i data-lucide="lock" class="w-4 h-4" stroke-width="1.5"></i></div>
            <h3 class="text-sm font-medium text-zinc-100">${escapeHtml(home.architecture.card4Title)}</h3>
            <p class="mt-1.5 text-xs text-zinc-400 leading-relaxed">${escapeHtml(home.architecture.card4Desc)}</p>
          </div>
        </div>
      </div>
    </section>
  </main>

  <div id="global-footer"></div>

  <script src="/assets/js/tools-catalog.js?v=3.7"></script>
  <script src="/assets/js/i18n/${loc.code}.js?v=1.0"></script>
  <script src="/assets/js/i18n-runtime.js?v=1.0"></script>
  <script src="/assets/js/global-components.js?v=3.8"></script>
  <script src="/assets/js/main.js?v=3.9"></script>
  <script src="/assets/js/homepage-controller.js?v=4.4"></script>
</body>
</html>`;
}

// ── 3. LOCALIZED CATEGORY PAGE GENERATOR ─────────────────────────────────────
function buildLocalizedCategory(loc, data, catId) {
  const { common, categories, catalog } = data;
  const ui = common.ui || {};
  const bm = common.bookmarks || {};
  const catUi = categories.ui || {};
  const meta = (categories.items && categories.items[catId]) || {};
  const icon = CATEGORY_ICONS[catId] || 'wrench';

  const tools = allTools.filter(t => t.category === catId);
  const canonicalUrl = buildCanonicalUrl('category', catId, loc.code);
  const homeUrl = buildCanonicalUrl('home', '', loc.code);
  const hreflangBlock = wrapHreflangBlock(buildHreflangTags('category', catId));

  const pageTitle = `${meta.name} ${interpolate(catUi.pageTitleSuffix || '({count} Free Online Tools) | MultiTools Hub', { count: tools.length })}`;
  const metaDesc = `${meta.description} ${interpolate(catUi.metaDescSuffix || 'Explore {count} free in-browser tools.', { count: tools.length })}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${canonicalUrl}#page`,
        url: canonicalUrl,
        name: pageTitle,
        description: metaDesc,
        inLanguage: loc.code,
        isPartOf: {
          '@type': 'WebSite',
          '@id': `${homeUrl}#website`,
          name: 'MultiTools Hub',
          url: homeUrl
        }
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumbs`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: catUi.home || 'Home', item: homeUrl },
          { '@type': 'ListItem', position: 2, name: catUi.categories || 'Categories', item: `${homeUrl}#suites-dir-section` },
          { '@type': 'ListItem', position: 3, name: meta.name, item: canonicalUrl }
        ]
      },
      {
        '@type': 'ItemList',
        '@id': `${canonicalUrl}#tools`,
        name: interpolate(catUi.collectionSuffix || '{name} Tools Collection', { name: meta.name }),
        numberOfItems: tools.length,
        itemListElement: tools.map((t, i) => {
          const trT = catalog[t.slug] || t;
          return {
            '@type': 'ListItem',
            position: i + 1,
            name: trT.name || t.name,
            url: buildCanonicalUrl('tool', t.slug, loc.code)
          };
        })
      }
    ]
  };

  const toolCardsHtml = tools.map(t => {
    const trT = catalog[t.slug] || t;
    const tName = trT.name || t.name;
    const escapedName = escapeHtml(tName);
    const toolUrl = buildRoutePath('tool', t.slug, loc.code);
    const saveTitle = escapeAttr(interpolate(bm.saveNamed || 'Save {name}', { name: tName }));
    const openLabel = escapeHtml(ui.open || 'Open');
    const kw = escapeAttr(`${tName} ${t.name} ${t.keywords || ''}`.toLowerCase());
    return `
        <a href="${toolUrl}" class="tool-card group p-4 rounded-xl bg-[#141518] border border-white/[0.08] hover:border-white/[0.16] hover:bg-[#181a1d] transition-colors duration-150 flex flex-col justify-between block relative text-left cursor-pointer no-underline focus:outline-none focus:ring-1 focus:ring-indigo-500/50" data-tool-slug="${t.slug}" data-keywords="${kw}">
          <div>
            <div class="mb-3">
              <div class="tool-card-icon w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0">
                <i data-lucide="${icon}" class="w-3.5 h-3.5"></i>
              </div>
            </div>
            <h2 class="text-sm font-medium text-zinc-100 leading-snug line-clamp-2">${escapedName}</h2>
          </div>
          <div class="mt-3 pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2">
            <span class="tool-card-cat font-mono truncate min-w-0">${escapeHtml(meta.shortName || meta.name)}</span>
            <div class="flex items-center gap-1.5 flex-shrink-0">
              <button type="button" class="save-tool-card-btn p-1.5 rounded-md text-zinc-400 hover:text-amber-400 hover:bg-white/[0.06] transition-colors z-10" data-slug="${t.slug}" data-name="${escapeAttr(tName)}" data-url="tools/${t.slug}.html" title="${saveTitle}">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5" aria-hidden="true"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>
              </button>
              <span class="tool-card-open inline-flex items-center gap-1 text-xs font-medium" aria-hidden="true">
                <span>${openLabel}</span>
                ${SVG_ARROW_CARD_14}
              </span>
            </div>
          </div>
        </a>`;
  }).join('\n');

  const otherCategories = CATEGORY_IDS.filter(c => c !== catId).map(c => {
    const oMeta = (categories.items && categories.items[c]) || {};
    const cCount = CATEGORY_COUNTS[c];
    return `<a href="${buildRoutePath('category', c, loc.code)}" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141518] border border-white/[0.08] hover:border-white/[0.18] hover:bg-[#181a1d] text-xs font-medium text-zinc-300 hover:text-white transition-colors">
      <i data-lucide="${CATEGORY_ICONS[c]}" class="w-3.5 h-3.5 text-zinc-400"></i>
      <span>${escapeHtml(oMeta.shortName || oMeta.name || c)}</span>
      <span class="text-[10px] font-mono text-zinc-500 tabular-nums">(${cCount})</span>
    </a>`;
  }).join('\n          ');

  const homePath = buildRoutePath('home', '', loc.code);
  const showingAllText = interpolate(catUi.showingAll || 'Showing all {count} tools', { count: tools.length });
  const filterPlaceholder = interpolate(catUi.filterPlaceholder || 'Filter {count} {name} tools...', { count: tools.length, name: meta.name });

  return `<!DOCTYPE html>
<html lang="${loc.code}" dir="${loc.dir}" class="dark scroll-smooth">
<head>
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-XWW83V3RKS"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XWW83V3RKS');
  </script>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(pageTitle)}</title>
  <meta name="description" content="${escapeAttr(metaDesc)}">
  <link rel="canonical" href="${canonicalUrl}">
  ${hreflangBlock}
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <link rel="icon" type="image/png" sizes="48x48" href="/assets/images/favicon-48x48.png">
  <link rel="icon" type="image/png" sizes="96x96" href="/assets/images/favicon-96x96.png">
  <link rel="icon" type="image/png" sizes="192x192" href="/assets/images/icon-192.png">
  <link rel="icon" type="image/svg+xml" href="/assets/images/favicon.svg">
  <link rel="shortcut icon" href="/favicon.ico">
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/images/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">

  <meta property="og:type" content="website">
  <meta property="og:site_name" content="MultiTools Hub">
  <meta property="og:locale" content="${loc.ogLocale}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:title" content="${escapeAttr(pageTitle)}">
  <meta property="og:description" content="${escapeAttr(metaDesc)}">
  <meta property="og:image" content="${SITE_ORIGIN}/assets/images/og-image.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${escapeAttr(meta.name)} - MultiTools Hub">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeAttr(pageTitle)}">
  <meta name="twitter:description" content="${escapeAttr(metaDesc)}">
  <meta name="twitter:image" content="${SITE_ORIGIN}/assets/images/og-image.png">

  <link rel="stylesheet" href="/assets/css/tailwind.min.css?v=1.0">
  <script src="/assets/js/vendor/lucide.min.js" defer></script>
  <link rel="stylesheet" href="/assets/css/style.css?v=4.2">
  <link rel="stylesheet" href="/assets/css/global-components.css?v=3.8">

  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
</head>
<body class="bg-[#0c0d0f] text-zinc-100 min-h-screen flex flex-col antialiased selection:bg-indigo-600 selection:text-white">

  <div id="global-header"></div>

  <main class="flex-1">
    <div class="border-b border-white/[0.06] bg-[#0c0d0f]">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
        <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-xs text-zinc-400">
          <a href="${homePath}" class="hover:text-white transition-colors flex items-center gap-1">
            <i data-lucide="home" class="w-3.5 h-3.5"></i>
            <span>${escapeHtml(catUi.home || 'Home')}</span>
          </a>
          <i data-lucide="chevron-right" class="w-3.5 h-3.5 text-zinc-600"></i>
          <a href="${homePath}#suites-dir-section" class="hover:text-white transition-colors">${escapeHtml(catUi.categories || 'Categories')}</a>
          <i data-lucide="chevron-right" class="w-3.5 h-3.5 text-zinc-600"></i>
          <span class="text-zinc-200 font-medium truncate" aria-current="page">${escapeHtml(meta.name)}</span>
        </nav>
      </div>
    </div>

    <section class="py-8 md:py-10 border-b border-white/[0.06] bg-[#0c0d0f]">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div class="max-w-3xl">
            <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-medium text-zinc-400 mb-2.5">
              <i data-lucide="${icon}" class="w-3.5 h-3.5"></i>
              <span class="tabular-nums">${escapeHtml(interpolate(catUi.inBrowserToolsCount || '{count} In-Browser Tools', { count: tools.length }))}</span>
            </div>
            <h1 class="text-2xl sm:text-3xl font-bold text-zinc-100 tracking-tight leading-tight">${escapeHtml(meta.h1)}</h1>
            <p class="mt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed">${escapeHtml(meta.description)}</p>
          </div>

          <div class="w-full md:w-80 flex-shrink-0">
            <label for="category-search-input" class="sr-only">${escapeHtml(filterPlaceholder)}</label>
            <div class="relative">
              <i data-lucide="search" class="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none"></i>
              <input type="text" id="category-search-input" placeholder="${escapeAttr(filterPlaceholder)}" class="w-full pl-9 pr-8 py-2 rounded-lg bg-[#141518] border border-white/[0.08] text-zinc-100 placeholder-zinc-500 text-xs sm:text-sm focus:outline-none focus:border-indigo-500/80 focus:ring-1 focus:ring-indigo-500/30 transition-colors">
              <button type="button" id="cat-search-clear" class="hidden absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white" title="${escapeAttr(catUi.clearFilter || 'Clear filter')}">
                <i data-lucide="x" class="w-3.5 h-3.5"></i>
              </button>
            </div>
            <div class="mt-2 flex items-center justify-between text-[11px] text-zinc-500">
              <span id="category-match-count" class="tabular-nums">${escapeHtml(showingAllText)}</span>
              <span class="font-mono">${escapeHtml(catUi.inBrowserBadge || '100% In-Browser')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-8 md:py-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
      <div id="category-tools-grid" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
        ${toolCardsHtml}
      </div>

      <div id="category-no-results" class="hidden text-center py-16">
        <div class="w-12 h-12 mx-auto mb-3 rounded-xl bg-white/[0.04] text-zinc-400 border border-white/[0.08] flex items-center justify-center">
          <i data-lucide="search-x" class="w-6 h-6"></i>
        </div>
        <h3 class="text-base font-semibold text-zinc-200">${escapeHtml(interpolate(catUi.noMatchTitle || 'No Matching Tools in {name}', { name: meta.name }))}</h3>
        <p class="text-xs text-zinc-400 mt-1 max-w-sm mx-auto">${escapeHtml(catUi.noMatchDesc || 'Try a different search term or browse other categories below.')}</p>
        <button type="button" id="category-reset-btn" class="mt-4 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-colors">${escapeHtml(catUi.resetFilter || 'Reset Filter')}</button>
      </div>
    </section>

    <section class="py-10 border-t border-white/[0.06] bg-[#0c0d0f]">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between mb-4">
          <div>
            <h2 class="text-sm font-semibold text-zinc-100">${escapeHtml(catUi.exploreTitle || 'Explore Other Specialized Suites')}</h2>
            <p class="text-xs text-zinc-400 mt-0.5">${escapeHtml(catUi.exploreDesc || '363 free client-side tools across 13 purposeful suites.')}</p>
          </div>
          <a href="${homePath}" class="text-xs font-medium text-zinc-400 hover:text-indigo-300 flex items-center gap-1 transition-colors">
            <span>${escapeHtml(catUi.allTools || 'All Tools')}</span>
            ${SVG_ARROW_14}
          </a>
        </div>
        <div class="flex flex-wrap gap-2">
          ${otherCategories}
        </div>
      </div>
    </section>
  </main>

  <div id="global-footer"></div>

  <script src="/assets/js/i18n/${loc.code}.js?v=1.0"></script>
  <script src="/assets/js/i18n-runtime.js?v=1.0"></script>
  <script src="/assets/js/global-components.js?v=3.8"></script>
  <script src="/assets/js/main.js?v=3.9"></script>
  <script>
    document.addEventListener('DOMContentLoaded', () => {
      const searchInput = document.getElementById('category-search-input');
      const clearBtn = document.getElementById('cat-search-clear');
      const matchCount = document.getElementById('category-match-count');
      const resetBtn = document.getElementById('category-reset-btn');
      const noResults = document.getElementById('category-no-results');
      const cards = Array.from(document.querySelectorAll('#category-tools-grid .tool-card'));
      const cardIndex = cards.map(el => ({
        el,
        hidden: el.classList.contains('hidden'),
        searchText: ((el.getAttribute('data-keywords') || '') + ' ' + (el.querySelector('h2')?.textContent || '')).toLowerCase()
      }));
      const totalCount = cardIndex.length;
      const _t = (k, v, fb) => (typeof window.MTH_T === 'function' ? window.MTH_T(k, v, fb) : fb);

      function filterCategoryTools(q) {
        const query = q.trim().toLowerCase();
        let matched = 0;
        if (clearBtn) clearBtn.classList.toggle('hidden', query.length === 0);
        for (let i = 0; i < cardIndex.length; i++) {
          const item = cardIndex[i];
          const isMatch = !query || item.searchText.includes(query);
          if (isMatch) matched++;
          if (item.hidden === isMatch) {
            item.hidden = !isMatch;
            item.el.classList.toggle('hidden', item.hidden);
          }
        }
        if (matchCount) {
          matchCount.textContent = query
            ? _t('categories.ui.showingFiltered', { matched, total: totalCount }, 'Showing ' + matched + ' of ' + totalCount + ' tools')
            : _t('categories.ui.showingAll', { count: totalCount }, 'Showing all ' + totalCount + ' tools');
        }
        if (noResults) noResults.classList.toggle('hidden', matched > 0);
      }
      if (searchInput) {
        let timer = null;
        searchInput.addEventListener('input', e => {
          const val = e.target.value;
          if (clearBtn) clearBtn.classList.toggle('hidden', val.trim().length === 0);
          clearTimeout(timer);
          timer = setTimeout(() => filterCategoryTools(val), 120);
        });
        searchInput.addEventListener('keydown', e => {
          if (e.key === 'Escape') { clearTimeout(timer); searchInput.value = ''; filterCategoryTools(''); searchInput.blur(); }
        });
      }
      if (clearBtn) clearBtn.addEventListener('click', () => { if (searchInput) { searchInput.value = ''; filterCategoryTools(''); searchInput.focus(); } });
      if (resetBtn) resetBtn.addEventListener('click', () => { if (searchInput) { searchInput.value = ''; filterCategoryTools(''); searchInput.focus(); } });
    });
  </script>
</body>
</html>`;
}

// ── 4. LOCALIZED CORE PAGES (about, contact, privacy-policy, terms, disclaimer, 404) ──
function buildLocalizedCorePage(loc, data, pageKey, translator) {
  const srcPath = path.join(ROOT, `${pageKey}.html`);
  let html = fs.readFileSync(srcPath, 'utf8');
  const homeUrl = buildCanonicalUrl('home', '', loc.code);
  const canonicalUrl = buildCanonicalUrl('core', pageKey, loc.code);

  // Update <html lang dir>
  html = html.replace(/<html\b[^>]*>/i, `<html lang="${loc.code}" dir="${loc.dir}" class="dark scroll-smooth">`);

  // Translate <title>, description, og:*, twitter:*
  html = html.replace(/<title>([\s\S]*?)<\/title>/i, (_, t) => `<title>${escapeHtml(translator.translatePlainString(t))}</title>`);
  html = html.replace(/<meta\s+name="description"\s+content="([^"]*)"/i, (_, d) => `<meta name="description" content="${escapeAttr(translator.translatePlainString(d))}"`);
  html = html.replace(/<meta\s+property="og:locale"\s+content="[^"]*"/i, `<meta property="og:locale" content="${loc.ogLocale}"`);
  html = html.replace(/<meta\s+property="og:url"\s+content="[^"]*"/i, `<meta property="og:url" content="${canonicalUrl}"`);
  html = html.replace(/<meta\s+property="og:title"\s+content="([^"]*)"/i, (_, d) => `<meta property="og:title" content="${escapeAttr(translator.translatePlainString(d))}"`);
  html = html.replace(/<meta\s+property="og:description"\s+content="([^"]*)"/i, (_, d) => `<meta property="og:description" content="${escapeAttr(translator.translatePlainString(d))}"`);
  html = html.replace(/<meta\s+property="og:image:alt"\s+content="([^"]*)"/i, (_, d) => `<meta property="og:image:alt" content="${escapeAttr(translator.translatePlainString(d))}"`);
  html = html.replace(/<meta\s+name="twitter:title"\s+content="([^"]*)"/i, (_, d) => `<meta name="twitter:title" content="${escapeAttr(translator.translatePlainString(d))}"`);
  html = html.replace(/<meta\s+name="twitter:description"\s+content="([^"]*)"/i, (_, d) => `<meta name="twitter:description" content="${escapeAttr(translator.translatePlainString(d))}"`);

  if (pageKey !== '404') {
    html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"/i, `<link rel="canonical" href="${canonicalUrl}"`);
    html = upsertHreflangInHead(html, wrapHreflangBlock(buildHreflangTags('core', pageKey)));
  }

  // Normalize asset paths in <head> & <body>
  html = html.replace(/\b(href|src)="(\.\.\/)?assets\//gi, '$1="/assets/');

  // Update JSON-LD if present
  html = html.replace(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/i, (m, rawJson) => {
    try {
      const ld = JSON.parse(rawJson);
      const graph = ld['@graph'] || [ld];
      for (const node of graph) {
        if (node['@type'] && node['@type'] !== 'BreadcrumbList') {
          if (node['@id']) node['@id'] = `${canonicalUrl}#webpage`;
          if (node.url) node.url = canonicalUrl;
          if (node.name) node.name = translator.translatePlainString(node.name);
          if (node.description) node.description = translator.translatePlainString(node.description);
          node.inLanguage = loc.code;
          if (node.isPartOf) {
            node.isPartOf['@id'] = `${homeUrl}#website`;
            node.isPartOf.url = homeUrl;
          }
        }
        if (node['@type'] === 'BreadcrumbList' && Array.isArray(node.itemListElement)) {
          node.itemListElement.forEach((el, idx) => {
            el.name = translator.translatePlainString(el.name);
            el.item = idx === 0 ? homeUrl : canonicalUrl;
          });
        }
      }
      return `<script type="application/ld+json">\n${JSON.stringify(ld, null, 2)}\n  </script>`;
    } catch (e) {
      return m;
    }
  });

  // Translate <main>...</main>
  html = html.replace(/<main\b[\s\S]*?<\/main>/i, (mainBlock) => {
    let trMain = translateHtmlFragment(mainBlock, translator, loc.urlPrefix, null, '/');
    if (pageKey === 'contact') {
      // Also translate inline contact toast string
      trMain = trMain;
    }
    return trMain;
  });

  if (pageKey === 'contact') {
    const trToast = translator.translatePlainString('Formatted message copied! Paste it into GitHub, X, or Threads.');
    html = html.replace(
      `'Formatted message copied! Paste it into GitHub, X, or Threads.'`,
      JSON.stringify(trToast)
    );
  }

  html = upsertRuntimeScript(html, loc.code);
  return html;
}

// ── 5. LOCALIZED BLOG INDEX GENERATOR ────────────────────────────────────────
function buildLocalizedBlogIndex(loc, data) {
  const { common, categories, catalog, blogTemplates } = data;
  const ui = common.ui || {};
  const nav = common.nav || {};
  const catItems = (categories && categories.items) || {};
  const canonicalUrl = buildCanonicalUrl('blog-index', '', loc.code);
  const homeUrl = buildCanonicalUrl('home', '', loc.code);
  const hreflangBlock = wrapHreflangBlock(buildHreflangTags('blog-index', ''));

  const BLOG_INDEX_TITLE = 'Tutorials & Technical Guides | MultiTools Hub';
  const BLOG_INDEX_DESC = 'Explore 363 comprehensive technical guides, step-by-step tutorials, format specifications, and security insights for all MultiTools Hub in-browser tools.';
  const BLOG_INDEX_SUB = 'Comprehensive step-by-step workflows, format specifications, and privacy insights for all 363 client-side tools.';
  const trTitle = data.pages[BLOG_INDEX_TITLE] || BLOG_INDEX_TITLE;
  const trDesc = data.pages[BLOG_INDEX_DESC] || BLOG_INDEX_DESC;
  const trBadge = data.pages['In-Depth Documentation • 363 Tutorials & Technical Guides'] || 'In-Depth Documentation • 363 Tutorials & Technical Guides';
  const trH1 = data.pages['Technical Guides & Practical Tutorials'] || 'Technical Guides & Practical Tutorials';
  const trSub = data.pages[BLOG_INDEX_SUB] || BLOG_INDEX_SUB;
  const trSearchPh = data.pages['Search 363 guides (e.g. PDF to SVG, AVIF, Tax, QR, Regex)...'] || 'Search 363 guides...';
  const trAllGuides = data.pages['All 363 Guides'] || 'All 363 Guides';
  const trClearFilter = data.pages['Clear Filter'] || 'Clear Filter';
  const trReadGuide = ui.readGuide || 'Read Guide';
  const trOpenTool = (common.bookmarks && common.bookmarks.openTool) || 'Open Tool';
  const trMinRead = ui.minRead || '5 min read';
  const completeTpl = blogTemplates['blog.completeGuideToTpl'] || 'Complete Guide to {name}';

  const filterButtonsHtml = CATEGORY_IDS.map(id => {
    const cName = escapeHtml((catItems[id] && catItems[id].shortName) || id);
    return `          <button type="button" class="category-filter-btn px-3 py-1.5 rounded-lg bg-[#141518] border border-white/[0.08] text-zinc-400 hover:text-white hover:border-white/[0.18] transition-colors" data-category="${id}">${cName} (${CATEGORY_COUNTS[id]})</button>`;
  }).join('\n');

  const cardsHtml = allTools.map(t => {
    const trT = catalog[t.slug] || t;
    const tName = trT.name || t.name;
    const tDesc = trT.description || t.description;
    const catName = (catItems[t.category] && catItems[t.category].name) || (catItems[t.category] && catItems[t.category].shortName) || t.category;
    const guideHref = buildRoutePath('blog-article', `guide-${t.slug}`, loc.code);
    const toolHref = buildRoutePath('tool', t.slug, loc.code);
    const cardTitle = interpolate(completeTpl, { name: tName });
    const kw = escapeAttr(`${tName} ${tDesc} ${t.name} ${t.keywords || ''} guide-${t.slug}`.toLowerCase());
    return `
      <article class="blog-card group p-5 rounded-xl bg-[#141518] border border-white/[0.08] hover:border-white/[0.18] hover:bg-[#181a1d] transition-all duration-150 flex flex-col justify-between text-left" data-category="${escapeAttr(t.category)}" data-keywords="${kw}">
        <div>
          <div class="flex items-center justify-between gap-2 mb-3">
            <span class="px-2 py-0.5 rounded-md text-[10px] font-mono font-medium bg-white/[0.04] text-zinc-400 border border-white/[0.06] uppercase tracking-wider">${escapeHtml(catName)}</span>
            <span class="inline-flex items-center gap-1 text-[11px] font-mono text-zinc-500">
              <i data-lucide="clock" class="w-3 h-3 text-zinc-500"></i>
              <span>${escapeHtml(trMinRead)}</span>
            </span>
          </div>
          <h2 class="text-sm sm:text-base font-semibold text-zinc-100 group-hover:text-indigo-300 transition-colors leading-snug line-clamp-2">
            <a href="${guideHref}" class="hover:underline">${escapeHtml(cardTitle)}</a>
          </h2>
          <p class="mt-2 text-xs text-zinc-400 leading-relaxed line-clamp-2">${escapeHtml(tDesc)}</p>
        </div>
        <div class="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs">
          <a href="${toolHref}" class="inline-flex items-center gap-1 text-[11px] font-mono text-zinc-500 hover:text-indigo-400 transition-colors">
            <span>${escapeHtml(trOpenTool)}</span>
            <i data-lucide="arrow-up-right" class="w-3 h-3"></i>
          </a>
          <a href="${guideHref}" class="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 group-hover:text-indigo-300 transition-colors">
            <span>${escapeHtml(trReadGuide)}</span>
            <i data-lucide="arrow-right" class="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-150"></i>
          </a>
        </div>
      </article>`;
  }).join('\n');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: trTitle,
    description: trDesc,
    url: canonicalUrl,
    inLanguage: loc.code,
    publisher: { '@type': 'Organization', name: 'MultiTools Hub', url: homeUrl }
  };

  return `<!DOCTYPE html>
<html lang="${loc.code}" dir="${loc.dir}" class="dark scroll-smooth">
<head>
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-XWW83V3RKS"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XWW83V3RKS');
  </script>
  <meta charset="UTF-8">
  <script>try{if(sessionStorage.getItem('gh-announce-dismissed')==='1')document.documentElement.classList.add('gh-announce-dismissed');}catch(e){}</script>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(trTitle)}</title>
  <meta name="description" content="${escapeAttr(trDesc)}">
  <link rel="canonical" href="${canonicalUrl}">
  ${hreflangBlock}
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <link rel="icon" type="image/png" sizes="48x48" href="/assets/images/favicon-48x48.png">
  <link rel="icon" type="image/png" sizes="96x96" href="/assets/images/favicon-96x96.png">
  <link rel="icon" type="image/png" sizes="192x192" href="/assets/images/icon-192.png">
  <link rel="icon" type="image/svg+xml" href="/assets/images/favicon.svg">
  <link rel="shortcut icon" href="/favicon.ico">
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/images/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">

  <meta property="og:type" content="website">
  <meta property="og:site_name" content="MultiTools Hub">
  <meta property="og:locale" content="${loc.ogLocale}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:title" content="${escapeAttr(trTitle)}">
  <meta property="og:description" content="${escapeAttr(trDesc)}">
  <meta property="og:image" content="${SITE_ORIGIN}/assets/images/og-image.png">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeAttr(trTitle)}">
  <meta name="twitter:description" content="${escapeAttr(trDesc)}">
  <meta name="twitter:image" content="${SITE_ORIGIN}/assets/images/og-image.png">

  <link rel="stylesheet" href="/assets/css/tailwind.min.css?v=1.0">
  <script src="/assets/js/vendor/lucide.min.js" defer></script>
  <link rel="stylesheet" href="/assets/css/style.css?v=4.2">
  <link rel="stylesheet" href="/assets/css/global-components.css?v=3.8">
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body class="bg-[#0c0d0f] text-zinc-100 min-h-screen flex flex-col antialiased selection:bg-indigo-600 selection:text-white">
  <div id="global-header"></div>
  <main class="flex-1">
    <section class="py-10 md:py-14 border-b border-white/[0.06] bg-[#0c0d0f]">
      <div class="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] text-xs font-medium text-zinc-400 mb-4">
          <i data-lucide="book-open" class="w-3.5 h-3.5 text-indigo-400"></i>
          <span>${escapeHtml(trBadge)}</span>
        </div>
        <h1 class="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-zinc-100 max-w-3xl mx-auto leading-tight">${escapeHtml(trH1)}</h1>
        <p class="mt-3 text-sm sm:text-base text-zinc-400 max-w-2xl mx-auto leading-relaxed">${escapeHtml(trSub)}</p>

        <div class="mt-6 w-full max-w-xl mx-auto relative group">
          <div class="relative flex items-center rounded-xl bg-[#141518] border border-white/[0.1] hover:border-white/[0.18] focus-within:!border-indigo-500/80 focus-within:ring-1 focus-within:ring-indigo-500/30 transition-colors duration-150">
            <div class="absolute left-3.5 text-zinc-500 group-focus-within:text-indigo-400 flex items-center pointer-events-none transition-colors">
              <i data-lucide="search" class="w-4 h-4"></i>
            </div>
            <input type="text" id="blog-search-input" autocomplete="off" spellcheck="false" placeholder="${escapeAttr(trSearchPh)}" class="w-full pl-11 pr-24 py-3 rounded-xl bg-transparent text-zinc-100 placeholder-zinc-500 focus:outline-none text-xs sm:text-sm font-normal">
            <div class="absolute right-3 flex items-center gap-1.5">
              <button type="button" id="search-clear-btn" class="hidden p-1 rounded-md text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.06] transition-colors"><i data-lucide="x" class="w-3.5 h-3.5"></i></button>
              <kbd class="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono text-zinc-400 bg-white/[0.04] border border-white/[0.1] rounded">Ctrl K</kbd>
            </div>
          </div>
          <div id="search-results-info" class="hidden mt-2 flex items-center justify-between text-xs text-zinc-400 px-1">
            <span id="search-count-text" class="font-medium text-zinc-300"></span>
            <button type="button" id="search-reset-link" class="text-indigo-400 hover:text-indigo-300 text-xs font-semibold flex items-center gap-1 transition-colors">
              <span>${escapeHtml(trClearFilter)}</span><i data-lucide="x" class="w-3 h-3"></i>
            </button>
          </div>
        </div>

        <div class="mt-6 flex flex-wrap items-center justify-center gap-1.5 text-xs font-medium max-w-4xl mx-auto px-2">
          <button type="button" class="category-filter-btn px-3 py-1.5 rounded-lg bg-indigo-600 text-white font-semibold transition-colors" data-category="all">${escapeHtml(trAllGuides)}</button>
${filterButtonsHtml}
        </div>
      </div>
    </section>

    <section class="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div id="blog-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
${cardsHtml}
      </div>
      <div id="no-results-box" class="hidden text-center py-16">
        <h3 class="text-base font-semibold text-zinc-200 mb-2">${escapeHtml((data.home && data.home.directory && data.home.directory.noResultsTitle) || 'No Matching Tools Found')}</h3>
        <button type="button" id="empty-reset-btn" class="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-colors">${escapeHtml(trClearFilter)}</button>
      </div>
    </section>
  </main>

  <div id="global-footer"></div>
  <script src="/assets/js/i18n/${loc.code}.js?v=1.0"></script>
  <script src="/assets/js/i18n-runtime.js?v=1.0"></script>
  <script src="/assets/js/global-components.js?v=3.8"></script>
  <script src="/assets/js/main.js?v=3.9"></script>
  <script>
    document.addEventListener('DOMContentLoaded', () => {
      const searchInput = document.getElementById('blog-search-input');
      const searchClearBtn = document.getElementById('search-clear-btn');
      const searchResultsInfo = document.getElementById('search-results-info');
      const searchCountText = document.getElementById('search-count-text');
      const searchResetLink = document.getElementById('search-reset-link');
      const emptyResetBtn = document.getElementById('empty-reset-btn');
      const noResultsBox = document.getElementById('no-results-box');
      const cards = document.querySelectorAll('.blog-card');
      const filterBtns = document.querySelectorAll('.category-filter-btn');
      let currentCategory = 'all', currentQuery = '';

      function filterCards() {
        let visibleCount = 0;
        const queryTerms = currentQuery ? currentQuery.split(/\\s+/).filter(Boolean) : [];
        cards.forEach(card => {
          const cat = card.getAttribute('data-category');
          const kw = card.getAttribute('data-keywords') || '';
          const title = (card.querySelector('h2')?.textContent || '').toLowerCase();
          const desc = (card.querySelector('p')?.textContent || '').toLowerCase();
          const searchTarget = (kw + ' ' + title + ' ' + desc).toLowerCase();
          const ok = (currentCategory === 'all' || cat === currentCategory) && (queryTerms.length === 0 || queryTerms.every(t => searchTarget.includes(t)));
          card.classList.toggle('hidden', !ok);
          if (ok) visibleCount++;
        });
        if (searchClearBtn) searchClearBtn.classList.toggle('hidden', currentQuery.length === 0);
        if (searchResultsInfo) {
          if (currentQuery.length > 0 || currentCategory !== 'all') {
            searchResultsInfo.classList.remove('hidden');
            if (searchCountText) searchCountText.textContent = visibleCount + ' / ' + cards.length;
          } else {
            searchResultsInfo.classList.add('hidden');
          }
        }
        if (noResultsBox) noResultsBox.classList.toggle('hidden', visibleCount > 0);
      }

      function resetSearch() {
        currentQuery = ''; currentCategory = 'all';
        if (searchInput) searchInput.value = '';
        filterBtns.forEach(b => {
          const isAll = b.getAttribute('data-category') === 'all';
          b.classList.toggle('bg-indigo-600', isAll);
          b.classList.toggle('text-white', isAll);
          b.classList.toggle('font-semibold', isAll);
          b.classList.toggle('bg-[#141518]', !isAll);
          b.classList.toggle('border-white/[0.08]', !isAll);
          b.classList.toggle('text-zinc-400', !isAll);
        });
        filterCards();
      }
      if (searchClearBtn) searchClearBtn.addEventListener('click', () => { if (searchInput) { searchInput.value = ''; currentQuery = ''; filterCards(); searchInput.focus(); } });
      if (searchResetLink) searchResetLink.addEventListener('click', resetSearch);
      if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetSearch);
      if (searchInput) searchInput.addEventListener('input', e => { currentQuery = e.target.value.trim().toLowerCase(); filterCards(); });
      filterBtns.forEach(btn => btn.addEventListener('click', () => {
        currentCategory = btn.getAttribute('data-category');
        filterBtns.forEach(b => {
          const m = b.getAttribute('data-category') === currentCategory;
          b.classList.toggle('bg-indigo-600', m); b.classList.toggle('text-white', m); b.classList.toggle('font-semibold', m);
          b.classList.toggle('bg-[#141518]', !m); b.classList.toggle('border-white/[0.08]', !m); b.classList.toggle('text-zinc-400', !m);
        });
        filterCards();
      }));
      if (window.lucide) window.lucide.createIcons();
    });
  </script>
</body>
</html>`;
}

// ── 6. LOCALIZED TOOL PAGE BUILDER ───────────────────────────────────────────
function buildLocalizedToolPage(loc, data, tool, translator) {
  const srcPath = path.join(ROOT, 'tools', `${tool.slug}.html`);
  let html = fs.readFileSync(srcPath, 'utf8');
  const trTool = (data.catalog && data.catalog[tool.slug]) || tool;
  const toolCtx = {
    slug: tool.slug,
    enName: tool.name,
    trName: trTool.name || tool.name,
    trDesc: trTool.description || tool.description
  };

  const canonicalUrl = buildCanonicalUrl('tool', tool.slug, loc.code);
  const homeUrl = buildCanonicalUrl('home', '', loc.code);
  const catUrl = buildCanonicalUrl('category', tool.category, loc.code);
  const catMeta = (data.categories && data.categories.items && data.categories.items[tool.category]) || {};
  const catDisplayName = catMeta.name || catMeta.shortName || tool.category;

  // Title & description
  let trTitle = '';
  const titleM = html.match(/<title>([\s\S]*?)<\/title>/i);
  if (titleM) {
    const rawT = titleM[1].trim();
    trTitle = translator.exactMap.get(rawT) || translator.exactMap.get(decodeBasicEntities(rawT)) ||
      interpolate((data.toolTemplates && data.toolTemplates['tool.titleSuffix']) || '{name} | MultiTools Hub', { name: toolCtx.trName });
  } else {
    trTitle = `${toolCtx.trName} | MultiTools Hub`;
  }

  let trDesc = '';
  const descM = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  if (descM) {
    const rawD = descM[1].trim();
    trDesc = translator.exactMap.get(rawD) || translator.exactMap.get(decodeBasicEntities(rawD)) || toolCtx.trDesc;
  } else {
    trDesc = toolCtx.trDesc;
  }

  // Head updates
  html = html.replace(/<html\b[^>]*>/i, `<html lang="${loc.code}" dir="${loc.dir}" class="dark scroll-smooth">`);
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(trTitle)}</title>`);
  html = html.replace(/<meta\s+name="description"\s+content="[^"]*"/i, `<meta name="description" content="${escapeAttr(trDesc)}"`);
  html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"/i, `<link rel="canonical" href="${canonicalUrl}"`);
  html = upsertHreflangInHead(html, wrapHreflangBlock(buildHreflangTags('tool', tool.slug)));
  html = html.replace(/<meta\s+property="og:locale"\s+content="[^"]*"/i, `<meta property="og:locale" content="${loc.ogLocale}"`);
  html = html.replace(/<meta\s+property="og:url"\s+content="[^"]*"/i, `<meta property="og:url" content="${canonicalUrl}"`);
  html = html.replace(/<meta\s+property="og:title"\s+content="[^"]*"/i, `<meta property="og:title" content="${escapeAttr(trTitle)}"`);
  html = html.replace(/<meta\s+property="og:description"\s+content="[^"]*"/i, `<meta property="og:description" content="${escapeAttr(trDesc)}"`);
  html = html.replace(/<meta\s+property="og:image:alt"\s+content="[^"]*"/i, `<meta property="og:image:alt" content="${escapeAttr(trTitle)}"`);
  html = html.replace(/<meta\s+name="twitter:title"\s+content="[^"]*"/i, `<meta name="twitter:title" content="${escapeAttr(trTitle)}"`);
  html = html.replace(/<meta\s+name="twitter:description"\s+content="[^"]*"/i, `<meta name="twitter:description" content="${escapeAttr(trDesc)}"`);

  // Normalize asset paths in <head>
  html = html.replace(/\b(href|src)="(\.\.\/)?assets\//gi, '$1="/assets/');

  // Update JSON-LD
  html = html.replace(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/i, (m, rawJson) => {
    try {
      const ld = JSON.parse(rawJson);
      const graph = ld['@graph'] || [ld];
      for (const node of graph) {
        if (node['@type'] === 'WebApplication' || node['@type'] === 'SoftwareApplication') {
          node['@id'] = `${canonicalUrl}#application`;
          node.name = toolCtx.trName;
          node.url = canonicalUrl;
          node.description = trDesc;
          node.inLanguage = loc.code;
        } else if (node['@type'] === 'BreadcrumbList' && Array.isArray(node.itemListElement)) {
          node['@id'] = `${canonicalUrl}#breadcrumbs`;
          node.itemListElement.forEach((el, idx) => {
            if (idx === 0) {
              el.name = (data.common && data.common.nav && data.common.nav.home) || 'Home';
              el.item = homeUrl;
            } else if (idx === node.itemListElement.length - 1) {
              el.name = toolCtx.trName;
              el.item = canonicalUrl;
            } else {
              el.name = catDisplayName;
              el.item = catUrl;
            }
          });
        } else if (node['@type'] === 'FAQPage' && Array.isArray(node.mainEntity)) {
          if (node['@id']) node['@id'] = `${canonicalUrl}#faq`;
          node.mainEntity.forEach(q => {
            if (q.name) q.name = translator.translatePlainString(q.name, toolCtx);
            if (q.acceptedAnswer && q.acceptedAnswer.text) {
              q.acceptedAnswer.text = translator.translatePlainString(q.acceptedAnswer.text, toolCtx);
            }
          });
        }
      }
      return `<script type="application/ld+json">\n${JSON.stringify(ld, null, 2)}\n  </script>`;
    } catch (e) {
      return m;
    }
  });

  // Replace inline header + mobile drawer with clean localized header + drawer
  const localizedChrome = buildToolHeaderAndDrawer(loc, data);
  html = html.replace(/<header\b[\s\S]*?(?=<main\b)/i, localizedChrome + '\n\n  ');

  // Translate <main>...</main>
  html = html.replace(/<main\b[\s\S]*?<\/main>/i, (mainBlock) => {
    return translateHtmlFragment(mainBlock, translator, loc.urlPrefix, toolCtx, '/tools/');
  });

  // Replace inline footer with clean localized footer
  const localizedFooter = buildToolFooter(loc, data);
  html = html.replace(/<footer\b[\s\S]*?<\/footer>/i, localizedFooter);

  // Normalize trailing script paths and inject localized i18n bundle + runtime
  html = html.replace(/\bsrc="(\.\.\/)?assets\//gi, 'src="/assets/');
  html = upsertRuntimeScript(html, loc.code);

  return html;
}

// ── 7. LOCALIZED BLOG ARTICLE BUILDER ────────────────────────────────────────
function buildLocalizedBlogArticle(loc, data, slug, translator) {
  const srcPath = path.join(ROOT, 'blog', `${slug}.html`);
  let html = fs.readFileSync(srcPath, 'utf8');
  const toolSlug = slug.replace(/^guide-/, '');
  const enTool = enCatalogMap.get(toolSlug) || { name: toolSlug, description: '' };
  const trTool = (data.catalog && data.catalog[toolSlug]) || enTool;
  const toolCtx = {
    slug: toolSlug,
    enName: enTool.name,
    trName: trTool.name || enTool.name,
    trDesc: trTool.description || enTool.description
  };

  const canonicalUrl = buildCanonicalUrl('blog-article', slug, loc.code);
  const homeUrl = buildCanonicalUrl('home', '', loc.code);
  const blogUrl = buildCanonicalUrl('blog-index', '', loc.code);
  const bt = data.blogTemplates || {};

  // Compute localized title & description
  let trTitle = interpolate(bt['blog.metaTitleTpl'] || 'How to Use {name}: Complete Guide & Tutorial | MultiTools Hub', { name: toolCtx.trName });
  const titleM = html.match(/<title>([\s\S]*?)<\/title>/i);
  if (titleM) {
    const rawT = decodeBasicEntities(titleM[1].trim());
    if (/^Guide to /i.test(rawT) && bt['blog.metaTitleGuideTpl']) {
      trTitle = interpolate(bt['blog.metaTitleGuideTpl'], { name: toolCtx.trName });
    } else if (translator.exactMap.get(rawT)) {
      trTitle = translator.exactMap.get(rawT);
    }
  }

  let trDesc = interpolate(bt['blog.metaDescTpl'] || 'Master our free online {name} with this comprehensive technical tutorial.', { name: toolCtx.trName });
  const descM = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  if (descM) {
    const rawD = decodeBasicEntities(descM[1].trim());
    if (translator.exactMap.get(rawD)) trDesc = translator.exactMap.get(rawD);
    else if (/^Learn how to get the most out of/i.test(rawD) && bt['blog.metaDescAltTpl']) {
      trDesc = interpolate(bt['blog.metaDescAltTpl'], { name: toolCtx.trName });
    } else if (/Discover step-by-step practical workflows, security benefits, performance considerations, and professional best practices\.$/i.test(rawD) && bt['blog.metaDescPdfImgTpl']) {
      trDesc = interpolate(bt['blog.metaDescPdfImgTpl'], { desc: toolCtx.trDesc });
    }
  }

  html = html.replace(/<html\b[^>]*>/i, `<html lang="${loc.code}" dir="${loc.dir}" class="dark scroll-smooth">`);
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(trTitle)}</title>`);
  html = html.replace(/<meta\s+name="description"\s+content="[^"]*"/i, `<meta name="description" content="${escapeAttr(trDesc)}"`);
  html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"/i, `<link rel="canonical" href="${canonicalUrl}"`);
  html = upsertHreflangInHead(html, wrapHreflangBlock(buildHreflangTags('blog-article', slug)));
  html = html.replace(/<meta\s+property="og:locale"\s+content="[^"]*"/i, `<meta property="og:locale" content="${loc.ogLocale}"`);
  html = html.replace(/<meta\s+property="og:url"\s+content="[^"]*"/i, `<meta property="og:url" content="${canonicalUrl}"`);
  html = html.replace(/<meta\s+property="og:title"\s+content="[^"]*"/i, `<meta property="og:title" content="${escapeAttr(trTitle)}"`);
  html = html.replace(/<meta\s+property="og:description"\s+content="[^"]*"/i, `<meta property="og:description" content="${escapeAttr(trDesc)}"`);
  html = html.replace(/<meta\s+name="twitter:title"\s+content="[^"]*"/i, `<meta name="twitter:title" content="${escapeAttr(trTitle)}"`);
  html = html.replace(/<meta\s+name="twitter:description"\s+content="[^"]*"/i, `<meta name="twitter:description" content="${escapeAttr(trDesc)}"`);
  html = html.replace(/\b(href|src)="(\.\.\/)?assets\//gi, '$1="/assets/');

  // Update JSON-LD
  html = html.replace(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/i, (m, rawJson) => {
    try {
      const ld = JSON.parse(rawJson);
      const graph = ld['@graph'] || [ld];
      for (const node of graph) {
        if (node['@type'] === 'Article') {
          node.headline = trTitle.replace(/\s*\|\s*MultiTools Hub$/i, '');
          node.description = trDesc;
          node.inLanguage = loc.code;
          if (node.mainEntityOfPage) node.mainEntityOfPage['@id'] = canonicalUrl;
          if (node.author) node.author.url = homeUrl;
        } else if (node['@type'] === 'FAQPage' && Array.isArray(node.mainEntity)) {
          node.mainEntity.forEach(q => {
            if (q.name) q.name = translator.translatePlainString(q.name, toolCtx);
            if (q.acceptedAnswer && q.acceptedAnswer.text) {
              q.acceptedAnswer.text = translator.translatePlainString(q.acceptedAnswer.text, toolCtx);
            }
          });
        } else if (node['@type'] === 'BreadcrumbList' && Array.isArray(node.itemListElement)) {
          node.itemListElement.forEach((el, idx) => {
            if (idx === 0) {
              el.name = (data.common && data.common.nav && data.common.nav.home) || 'Home';
              el.item = homeUrl;
            } else if (idx === 1) {
              el.name = (data.common && data.common.nav && data.common.nav.guidesAndBlog) || 'Blog & Guides';
              el.item = blogUrl;
            } else {
              el.name = toolCtx.trName;
              el.item = canonicalUrl;
            }
          });
        }
      }
      return `<script type="application/ld+json">\n${JSON.stringify(ld, null, 2)}\n  </script>`;
    } catch (e) {
      return m;
    }
  });

  // Replace header + drawer
  const localizedChrome = buildToolHeaderAndDrawer(loc, data);
  html = html.replace(/<header\b[\s\S]*?(?=<main\b)/i, localizedChrome + '\n\n  ');

  // Translate <main>...</main>
  html = html.replace(/<main\b[\s\S]*?<\/main>/i, (mainBlock) => {
    return translateHtmlFragment(mainBlock, translator, loc.urlPrefix, toolCtx, '/blog/');
  });

  // Replace footer
  const localizedFooter = buildToolFooter(loc, data);
  html = html.replace(/<footer\b[\s\S]*?<\/footer>/i, localizedFooter);

  html = html.replace(/\bsrc="(\.\.\/)?assets\//gi, 'src="/assets/');
  html = upsertRuntimeScript(html, loc.code);
  return html;
}

// ── MAIN ORCHESTRATOR ────────────────────────────────────────────────────────
function main() {
  const args = process.argv.slice(2);
  const onlyLangs = args.length ? new Set(args) : null;

  const blogGuideFiles = fs.readdirSync(path.join(ROOT, 'blog')).filter(f => f.endsWith('.html') && f !== 'index.html');

  // 1. Augment English pages if no filter or 'en' included
  if (!onlyLangs || onlyLangs.has('en')) {
    console.log('Updating English pages with hreflang + runtime + language selector mount...');
    augmentEnglishPage(path.join(ROOT, 'index.html'), 'home', '', false);
    for (const core of ['about', 'contact', 'privacy-policy', 'terms', 'disclaimer', '404']) {
      augmentEnglishPage(path.join(ROOT, `${core}.html`), core === '404' ? '404' : 'core', core, false);
    }
    for (const cat of CATEGORY_IDS) {
      augmentEnglishPage(path.join(ROOT, 'categories', `${cat}.html`), 'category', cat, false);
    }
    augmentEnglishPage(path.join(ROOT, 'blog', 'index.html'), 'blog-index', '', false);
    augmentEnglishPage(path.join(ROOT, 'blog.html'), 'blog-index', '', false);

    for (const t of allTools) {
      augmentEnglishPage(path.join(ROOT, 'tools', `${t.slug}.html`), 'tool', t.slug, true);
    }
    for (const bf of blogGuideFiles) {
      const bSlug = bf.replace(/\.html$/, '');
      augmentEnglishPage(path.join(ROOT, 'blog', bf), 'blog-article', bSlug, true);
    }
    console.log('✓ English pages updated (747 files + 404).');
  }

  // 2. Build localized static trees for all 19 non-English languages
  let totalGenerated = 0;
  for (const loc of LOCALES) {
    if (loc.code === DEFAULT_LOCALE) continue;
    if (onlyLangs && !onlyLangs.has(loc.code)) continue;

    const data = loadLocaleData(loc.code);
    const translator = createTranslator(data, Object.fromEntries(enCatalogMap));
    const langOutDir = path.join(ROOT, loc.urlPrefix);

    fs.mkdirSync(langOutDir, { recursive: true });
    fs.mkdirSync(path.join(langOutDir, 'categories'), { recursive: true });
    fs.mkdirSync(path.join(langOutDir, 'tools'), { recursive: true });
    fs.mkdirSync(path.join(langOutDir, 'blog'), { recursive: true });

    // Homepage
    fs.writeFileSync(path.join(langOutDir, 'index.html'), buildLocalizedHomepage(loc, data), 'utf8');
    totalGenerated++;

    // Core pages
    for (const core of ['about', 'contact', 'privacy-policy', 'terms', 'disclaimer', '404']) {
      fs.writeFileSync(path.join(langOutDir, `${core}.html`), buildLocalizedCorePage(loc, data, core, translator), 'utf8');
      totalGenerated++;
    }

    // Categories (13)
    for (const cat of CATEGORY_IDS) {
      fs.writeFileSync(path.join(langOutDir, 'categories', `${cat}.html`), buildLocalizedCategory(loc, data, cat), 'utf8');
      totalGenerated++;
    }

    // Blog index
    fs.writeFileSync(path.join(langOutDir, 'blog', 'index.html'), buildLocalizedBlogIndex(loc, data), 'utf8');
    totalGenerated++;

    // Tool pages (363)
    for (const t of allTools) {
      fs.writeFileSync(path.join(langOutDir, 'tools', `${t.slug}.html`), buildLocalizedToolPage(loc, data, t, translator), 'utf8');
      totalGenerated++;
    }

    // Blog guides (363)
    for (const bf of blogGuideFiles) {
      const bSlug = bf.replace(/\.html$/, '');
      fs.writeFileSync(path.join(langOutDir, 'blog', bf), buildLocalizedBlogArticle(loc, data, bSlug, translator), 'utf8');
      totalGenerated++;
    }

    console.log(`✓ Built /${loc.urlPrefix}/ (${1 + 6 + 13 + 1 + allTools.length + blogGuideFiles.length} pages)`);
  }

  console.log(`Done! Total localized HTML pages generated: ${totalGenerated}`);
}

main();
