/**
 * Extracts all English user-facing strings from the existing MultiTools Hub codebase
 * into structured JSON files under /locales/en/.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'locales', 'en');
fs.mkdirSync(OUT_DIR, { recursive: true });

require(path.join(ROOT, 'assets/js/tools-catalog.js'));
const catalog = window.TOOLS_CATALOG;

// 1. common.json (Global header, nav, mega-menus, footer, search, bookmarks, language selector, shared UI)
const common = {
  brand: {
    name: 'MultiTools Hub',
    toolsCountBadge: '363 tools',
    toolsCountCap: '363 Tools',
    announce: '363 in-browser tools — zero uploads, zero tracking',
    dismiss: 'Dismiss',
    tagline: '363 free, in-browser utilities for files, code, math, and media. Processing runs locally on your device without uploads or accounts.',
    footerTagline: 'Fast, private, 100% client-side web utility platform. All transformations and computations run directly in your browser with WebAssembly and Web Workers — zero server uploads.',
    copyright: '© 2026 MultiTools Hub',
    copyrightSub: 'Client-side processing · Local device execution.',
    allToolsOperational: 'All 363 Tools Operational',
    allToolsOperationalLower: 'All 363 tools operational',
    zeroUpload: 'Zero-upload',
    zeroCloudStorage: 'Zero Cloud Storage',
    gdprByDesign: 'GDPR by Design',
    browserToolsPill: '363 Browser Tools',
    zeroServerUploadsPill: 'Zero Server Uploads',
    localStorageOnlyPill: 'Local Storage Only',
    clientSideProcessingPill: 'Client-Side Processing'
  },
  nav: {
    home: 'Home',
    allCategories: 'All Categories',
    specializedSuitesTitle: '13 Specialized Tool Suites',
    inBrowserUtilities: '363 In-Browser Utilities',
    pdfSuite: 'PDF Suite',
    converters: 'Converters',
    developer: 'Developer',
    moreSuites: 'More Suites',
    blog: 'Blog',
    guidesAndBlog: 'Guides & Blog',
    about: 'About',
    aboutUs: 'About Us',
    aboutBrand: 'About MultiTools Hub',
    contact: 'Contact',
    contactSupport: 'Contact Support',
    saved: 'Saved',
    savedTools: 'Saved Tools',
    github: 'GitHub',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation',
    toolCategories: 'Tool Categories',
    toolSuites13: 'Tool Suites (13 Categories)',
    pages: 'Pages',
    browseAll363: 'Browse All 363',
    browseAll363Tools: 'Browse All 363 Tools',
    browseAllPdf: 'Browse all 32 PDF tools',
    browseAllConverters: 'Browse all 84 converters',
    browseAllDev: 'Browse all 30 dev tools',
    viewAllPdf: 'View all 32 PDF tools',
    viewAllConverters: 'View all 84 converters',
    viewAllDev: 'View all 30 dev tools',
    viewAllFinance: 'View all 33 finance tools',
    allPdfTools: 'All 32 PDF tools',
    allConverters: 'All 84 converters',
    allDevTools: 'All 30 dev tools',
    allFinanceTools: 'All 33 finance tools',
    pdfTagline: '100% In-Browser PDF Processing',
    convertersTagline: 'Images • Units • Time • Formatting',
    developerTagline: 'JSON • JWT • Regex • SQL • Hashing',
    moreSuitesTagline: '10 Specialized Suites',
    suitesCount: '10 suites',
    toolsIn10Suites: '217 tools across 10 suites',
    toolsSuffix: 'tools',
    otherSuites184: 'Other Suites (184)',
    legalAndInfo: 'Legal & Info',
    legalAndTrust: 'Legal & Trust',
    privacy: 'Privacy',
    privacyPolicy: 'Privacy Policy',
    privacyGuarantee: 'Privacy Guarantee',
    terms: 'Terms',
    termsOfService: 'Terms of Service',
    disclaimer: 'Disclaimer',
    sitemap: 'Sitemap'
  },
  lang: {
    label: 'Language',
    selectLanguage: 'Select language',
    currentLanguage: 'Current language',
    suggestionPrompt: 'Also available in {language}:',
    switchToLanguage: 'Switch to {language}',
    keepEnglish: 'Keep English',
    switchedToast: 'Language switched to {language}'
  },
  bookmarks: {
    saveTool: 'Save Tool',
    savedInBookmarks: 'Saved in Bookmarks',
    bookmarkThisTool: 'Bookmark this tool',
    openSavedTools: 'Open saved tools',
    closeSavedTools: 'Close saved tools',
    savedToolsTitle: 'Saved Tools',
    bookmarkedCount_one: '{count} tool bookmarked',
    bookmarkedCount_other: '{count} tools bookmarked',
    searchPlaceholder: 'Search your saved tools...',
    noMatching: 'No matching saved tools',
    noSavedYet: 'No Saved Tools Yet',
    tryDifferentKeyword: 'Try a different search keyword.',
    emptyHint: 'Click the "Save" button on any tool page or card to bookmark your most used tools here.',
    clearAll: 'Clear All',
    confirmClearAll: 'Are you sure you want to remove all saved tools?',
    clearedToast: 'All saved tools cleared',
    removedToast: 'Removed "{name}" from Saved Tools',
    removedGenericToast: 'Removed from Saved Tools',
    savedToast: 'Saved "{name}" for instant access!',
    openTool: 'Open Tool',
    remove: 'Remove',
    saveNamed: 'Save {name}',
    savedRemoveHint: 'Saved in Bookmarks (Click to remove)'
  },
  ui: {
    open: 'Open',
    backToHome: 'Back to Home',
    copiedToClipboard: 'Copied to clipboard!',
    copyFailed: 'Failed to copy to clipboard',
    freeOnlineTool: 'Free Online Tool',
    clientSideProcessing: 'Client-Side Processing',
    inBrowserPrivacy: '100% In-Browser Privacy',
    zeroServerUpload: 'Zero Server Upload',
    privacyBadge: '100% Client-Side Private',
    toolSpecifications: 'Tool Specifications',
    executionLabel: 'Execution:',
    inBrowserValue: '100% In-Browser',
    categoryLabel: 'Category:',
    cloudStorageLabel: 'Cloud Storage:',
    zeroUploadsValue: 'Zero Uploads',
    privacyGuarantee: 'Privacy Guarantee',
    privacyGuaranteeDesc: 'All data processing occurs locally in your browser memory. Your files and inputs are never stored or transmitted to external servers.',
    relatedTools: 'Related Tools',
    viewAll: 'View All',
    recommendedReading: 'Recommended Reading',
    readStepByStepGuide: 'Read Step-by-Step Guide',
    readGuide: 'Read Guide',
    minRead: '5 min read',
    guideIntro: 'Read our complete 2026 problem-solving tutorial with step-by-step instructions, practical use cases, and expert tips.'
  }
};

// 2. home.json
const home = {
  meta: {
    title: 'MultiTools Hub – 363 Free Online Tools for Everyday Tasks',
    description: 'Explore 363 free online tools for PDF conversion, image editing, calculators, and text utilities. No downloads or registration required. Fast, easy, and free.',
    ogAlt: 'MultiTools Hub Online Utility Suite'
  },
  hero: {
    eyebrow: '363 in-browser utilities · Client-side execution · Zero uploads',
    h1: 'Free Online Tools for Everyday Tasks',
    searchAriaLabel: 'Search all 363 free online tools',
    searchPlaceholder: 'Search 363 tools...',
    clearSearch: 'Clear search',
    matchingTools: 'Matching Tools',
    dismiss: 'Dismiss',
    allMatchingShown: 'All matching tools shown',
    kbdNavigate: 'navigate',
    kbdOpen: 'open',
    kbdClose: 'close',
    tryLabel: 'Try:',
    subtext: 'Explore 363 free online tools for PDF conversion, image editing, calculators, and text utilities. No downloads or registration required. Fast, easy, and free.'
  },
  recents: {
    title: 'Recently used tools',
    clearHistory: 'Clear History',
    clearedToast: 'Recent tools history cleared'
  },
  popular: {
    eyebrow: 'Curated selection',
    heading: 'Popular Everyday Tools'
  },
  categories: {
    eyebrow: '13 dedicated suites',
    heading: 'Browse by Category',
    subtext: 'All 363 tools organized into 13 dedicated suites with static crawlable pages.',
    toolsBadge: '{count} Tools',
    exploreSuite: 'Explore Suite'
  },
  featured: {
    eyebrow: 'Specialist utilities',
    heading: 'Featured Specialist Tools',
    subtext: 'Dedicated utilities for digital publishers, media editors, and systems engineers.'
  },
  directory: {
    eyebrow: 'Browse & filter',
    heading: 'All Tools Directory',
    showingInitial: 'Showing 24 of 363 tools',
    showingRange: 'Showing {shown} of {total} tools',
    showingRangeInCat: 'Showing {shown} of {total} tools in {category}',
    zeroToolsFound: '0 tools found matching your criteria',
    sortBy: 'Sort by:',
    sortRecommended: 'Recommended',
    sortNameAsc: 'Name (A–Z)',
    sortNameDesc: 'Name (Z–A)',
    sortCategory: 'Category',
    resetFilters: 'Reset Filters',
    scrollLeft: 'Scroll categories left',
    scrollRight: 'Scroll categories right',
    noResultsTitle: 'No Matching Tools Found',
    noResultsDesc: 'Try checking for typos or resetting your current category filter.',
    resetFilterAndSearch: 'Reset Filter & Search',
    loadMore: 'Load More Tools (+24)',
    favorites: 'Favorites',
    allTools: 'All Tools'
  },
  searchDropdown: {
    recentSearches: 'Recent Searches',
    clearAll: 'Clear All',
    removeQuery: 'Remove {query}',
    quickCategoryFilters: 'Quick category filters',
    tipPrefix: 'Tip: Type',
    tipMiddle: 'or',
    tipSuffix: 'for category filter',
    escToClose: 'to close',
    searchOrSelect: 'Search or select category',
    totalAvailable: '363 total tools available',
    oneToolFound: '1 tool found',
    toolsFoundFor: '{count} tools found for "{query}"',
    matchingRanked: '{count} matching tools ranked by relevance',
    noToolsMatching: 'No tools found matching "{query}"',
    noToolsHint: 'Try searching by general format (e.g., PDF, JPG, PNG, JSON, QR, Tax) or browse our 13 categories.',
    clearSearch: 'Clear Search'
  },
  architecture: {
    eyebrow: 'Client-side architecture',
    heading: 'Browser-Based Tools. Complete Control Over Your Files.',
    subtext: 'MultiTools Hub runs utilities directly in your browser. Perform file conversions, document edits, and calculations locally on your own machine.',
    card1Title: 'WebAssembly & Web Workers',
    card1Desc: 'Execute demanding calculations and conversions directly in your browser using modern WebAssembly and asynchronous background workers.',
    card2Title: 'Zero Server File Uploads',
    card2Desc: 'Supported tools process documents, images, and data locally on your device. Your files are never uploaded to remote servers.',
    card3Title: 'No Installation Required',
    card3Desc: 'Instant access across desktop and mobile browsers. No software installation, subscriptions, or account creation needed.',
    card4Title: 'Privacy by Default',
    card4Desc: 'Your bookmarks and history remain strictly inside your browser\'s local storage and are never transmitted to external telemetry services.'
  }
};

// 3. categories.json
const categories = {
  ui: {
    home: 'Home',
    categories: 'Categories',
    inBrowserToolsCount: '{count} In-Browser Tools',
    filterPlaceholder: 'Filter {count} {name} tools...',
    clearFilter: 'Clear filter',
    showingAll: 'Showing all {count} tools',
    showingFiltered: 'Showing {matched} of {total} tools',
    inBrowserBadge: '100% In-Browser',
    noMatchTitle: 'No Matching Tools in {name}',
    noMatchDesc: 'Try a different search term or browse other categories below.',
    resetFilter: 'Reset Filter',
    exploreTitle: 'Explore Other Specialized Suites',
    exploreDesc: '363 free client-side tools across 13 purposeful suites.',
    allTools: 'All Tools',
    pageTitleSuffix: '({count} Free Online Tools) | MultiTools Hub',
    metaDescSuffix: 'Explore {count} free in-browser tools. No uploads, fast, and 100% private.',
    collectionSuffix: '{name} Tools Collection'
  },
  items: {
    pdf: {
      shortName: 'PDF Suite',
      name: 'PDF Suite',
      h1: 'Free Online PDF Tools & Document Converters',
      homeDesc: 'Convert, compress, extract, merge, and split PDF documents.',
      description: 'Convert, compress, merge, split, and extract PDF documents directly in your browser. Fast, secure, and 100% private client-side processing.'
    },
    converters: {
      shortName: 'Converters',
      name: 'Converters Suite',
      h1: 'Free Online File, Unit & Format Converters',
      homeDesc: 'Transform images, units, currencies, measurements, and files.',
      description: 'Universal conversion utilities for images, video formats, units, measurements, currencies, and data structures with instant browser conversion.'
    },
    developer: {
      shortName: 'Developer',
      name: 'Developer Suite',
      h1: 'Essential Online Developer Utilities & Formatters',
      homeDesc: 'JSON, JWT, SQL formatters, regex testers, UUIDs, and dev tools.',
      description: 'Format, validate, debug, and inspect JSON, JWT, SQL, regex patterns, UUIDs, and network data with zero server telemetry.'
    },
    utility: {
      shortName: 'Utilities',
      name: 'Utilities Suite',
      h1: 'Everyday Practical Calculators & Online Tools',
      homeDesc: 'QR codes, barcodes, passwords, timers, calculators, and helpers.',
      description: 'High-utility everyday helpers including QR code generators, password analyzers, barcodes, date calculators, and quick utilities.'
    },
    finance: {
      shortName: 'Finance & Tax',
      name: 'Finance & Tax Suite',
      h1: 'Free Online Financial, Loan & Tax Calculators',
      homeDesc: 'Sales tax, VAT, compound interest, loans, and invoice calculators.',
      description: 'Calculate sales tax, VAT, compound interest, mortgage payments, auto loans, profit margins, and cross-border commercial invoices.'
    },
    image: {
      shortName: 'Image Tools',
      name: 'Image Tools Suite',
      h1: 'Free Browser-Based Image Editing & Resizing Tools',
      homeDesc: 'Resize, crop, compress, extract palettes, and edit images.',
      description: 'Resize, crop, convert, extract color palettes, and optimize images directly on your device with high-performance browser canvas technology.'
    },
    creator: {
      shortName: 'Creator',
      name: 'Creator & Social Suite',
      h1: 'Specialized Utilities for Digital Creators & Publishers',
      homeDesc: 'Amazon KDP bleed, YouTube tags, Etsy fees, and label makers.',
      description: 'Tools tailored for Amazon KDP publishers, Etsy merchants, video editors, and digital creators to calculate bleed, fees, tags, and safe zones.'
    },
    text: {
      shortName: 'Text & Lists',
      name: 'Text & Lists Suite',
      h1: 'Text Manipulation, Diffing & List Cleaning Tools',
      homeDesc: 'Diff compare, duplicate finders, case converters, and word counters.',
      description: 'Compare text diffs, remove duplicates, sort lines, convert character case, count words, and clean formatted strings in bulk.'
    },
    productivity: {
      shortName: 'Productivity',
      name: 'Productivity Suite',
      h1: 'Focus, Time Management & Workflow Productivity Tools',
      homeDesc: 'Pomodoro focus timers, date calculators, and meeting planners.',
      description: 'Maximize daily output with Pomodoro timers, business days calculators, meeting schedulers, and focused time-tracking utilities.'
    },
    seo: {
      shortName: 'SEO',
      name: 'SEO & Webmasters Suite',
      h1: 'Free Online SEO Utilities & Webmaster Tools',
      homeDesc: 'SERP previews, meta tags, sitemaps, robots.txt, and redirects.',
      description: 'Generate XML sitemaps, robots.txt, .htaccess redirect rules, canonical tags, and preview Google SERP snippet rankings.'
    },
    'usa-lifestyle': {
      shortName: 'USA Standards',
      name: 'USA Standards Suite',
      h1: 'United States Standards, Sizing & Tax Calculators',
      homeDesc: 'Avery labels, W-2 tax estimators, and US sizing calculations.',
      description: 'Calculators and templates specifically calibrated for US standards, Avery label layouts, W-2 tax estimates, and imperial dimensions.'
    },
    health: {
      shortName: 'Health',
      name: 'Health & Fitness Suite',
      h1: 'Health, Nutrition & Body Metric Calculators',
      homeDesc: 'BMI, BMR, TDEE, body fat, caloric burn, and hydration tools.',
      description: 'Calculate BMI, BMR, TDEE, body fat percentage, target heart rate, and daily caloric burn with verified physiological formulas.'
    },
    global: {
      shortName: 'Global Trade',
      name: 'Global Trade Suite',
      h1: 'International Trade, Customs Duty & Tariff Calculators',
      homeDesc: 'HS codes, import tariffs, customs duty, and Incoterms lookups.',
      description: 'Look up HS codes, estimate import customs duty, navigate Incoterms 2020 rules, and perform international trade calculations.'
    }
  }
};

// 4. catalog.json
const catalogDict = {};
for (const t of catalog) {
  catalogDict[t.slug] = {
    name: t.name,
    title: t.title,
    description: t.description
  };
}

// 5. Extract all HTML strings from tools/*.html
function tokenizeHtml(html) {
  const tokens = [];
  let i = 0;
  while (i < html.length) {
    if (html[i] === '<') {
      if (html.startsWith('<!--', i)) {
        const end = html.indexOf('-->', i + 4);
        i = end === -1 ? html.length : end + 3;
        continue;
      }
      let j = i + 1;
      let quote = null;
      while (j < html.length) {
        const ch = html[j];
        if (quote) {
          if (ch === quote) quote = null;
        } else {
          if (ch === '"' || ch === "'") quote = ch;
          else if (ch === '>') { j++; break; }
        }
        j++;
      }
      const tag = html.slice(i, j);
      const tagNameMatch = tag.match(/^<\/?\s*([a-zA-Z0-9-]+)/);
      const tagName = tagNameMatch ? tagNameMatch[1].toLowerCase() : '';
      if (!tag.startsWith('</') && (tagName === 'script' || tagName === 'style')) {
        const closeIdx = html.toLowerCase().indexOf(`</${tagName}`, j);
        i = closeIdx === -1 ? html.length : html.indexOf('>', closeIdx) + 1;
        continue;
      }
      tokens.push({ type: 'tag', raw: tag, tagName, isClose: tag.startsWith('</') });
      i = j;
    } else {
      const next = html.indexOf('<', i);
      const text = next === -1 ? html.slice(i) : html.slice(i, next);
      tokens.push({ type: 'text', raw: text });
      i = next === -1 ? html.length : next;
    }
  }
  return tokens;
}

const toolStrings = {};
function addToolString(raw) {
  const clean = raw.replace(/\s+/g, ' ').trim();
  if (!clean) return;
  if (!/[a-zA-Z]{2,}/.test(clean)) return;
  if (/^(https?:\/\/|mailto:|#[0-9a-fA-F]{3,8}$|\.[a-z0-9]+$)/.test(clean)) return;
  toolStrings[clean] = clean;
}

for (const t of catalog) {
  const html = fs.readFileSync(path.join(ROOT, 'tools', `${t.slug}.html`), 'utf8');
  // Head title + description + og:image:alt
  const titleM = html.match(/<title>([\s\S]*?)<\/title>/i);
  if (titleM) addToolString(titleM[1]);
  const descM = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  if (descM) addToolString(descM[1]);
  const ogAltM = html.match(/<meta\s+property="og:image:alt"\s+content="([^"]*)"/i);
  if (ogAltM) addToolString(ogAltM[1]);

  // JSON-LD FAQ questions & answers
  const ldMatch = html.match(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/i);
  if (ldMatch) {
    try {
      const ld = JSON.parse(ldMatch[1]);
      const graph = ld['@graph'] || [ld];
      for (const node of graph) {
        if (node['@type'] === 'FAQPage' && Array.isArray(node.mainEntity)) {
          for (const q of node.mainEntity) {
            if (q.name) addToolString(q.name);
            if (q.acceptedAnswer && q.acceptedAnswer.text) addToolString(q.acceptedAnswer.text);
          }
        }
      }
    } catch (e) {}
  }

  // <main> tokens
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/);
  if (!mainMatch) continue;
  const tokens = tokenizeHtml(mainMatch[1]);
  let inCodeOrPre = 0;
  let inTextarea = false;
  for (const tok of tokens) {
    if (tok.type === 'tag') {
      if (tok.tagName === 'code' || tok.tagName === 'pre') {
        if (!tok.isClose) inCodeOrPre++;
        else if (inCodeOrPre > 0) inCodeOrPre--;
      }
      if (tok.tagName === 'textarea') inTextarea = !tok.isClose;
      if (!tok.isClose) {
        for (const am of tok.raw.matchAll(/\b(placeholder|title|aria-label|alt)=("([^"]*)"|'([^']*)')/gi)) {
          const val = am[3] !== undefined ? am[3] : am[4];
          addToolString(val);
        }
      }
    } else {
      if (inCodeOrPre > 0 || inTextarea) continue;
      addToolString(tok.raw);
    }
  }
}

// 6. Extract core static pages (about, contact, privacy-policy, terms, disclaimer, 404, blog/index.html)
const pagesStrings = {};
function extractPage(filePath) {
  const html = fs.readFileSync(path.join(ROOT, filePath), 'utf8');
  const titleM = html.match(/<title>([\s\S]*?)<\/title>/i);
  if (titleM) pagesStrings[titleM[1].replace(/\s+/g, ' ').trim()] = titleM[1].replace(/\s+/g, ' ').trim();
  const descM = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  if (descM) pagesStrings[descM[1].replace(/\s+/g, ' ').trim()] = descM[1].replace(/\s+/g, ' ').trim();
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/);
  if (!mainMatch) return;
  const tokens = tokenizeHtml(mainMatch[1]);
  let inCodeOrPre = 0;
  for (const tok of tokens) {
    if (tok.type === 'tag') {
      if (tok.tagName === 'code' || tok.tagName === 'pre') {
        if (!tok.isClose) inCodeOrPre++;
        else if (inCodeOrPre > 0) inCodeOrPre--;
      }
      if (!tok.isClose) {
        for (const am of tok.raw.matchAll(/\b(placeholder|title|aria-label|alt)=("([^"]*)"|'([^']*)')/gi)) {
          const val = (am[3] !== undefined ? am[3] : am[4]).replace(/\s+/g, ' ').trim();
          if (val && /[a-zA-Z]{2,}/.test(val)) pagesStrings[val] = val;
        }
      }
    } else {
      if (inCodeOrPre > 0) continue;
      const clean = tok.raw.replace(/\s+/g, ' ').trim();
      if (clean && /[a-zA-Z]{2,}/.test(clean)) pagesStrings[clean] = clean;
    }
  }
}

['about.html', 'contact.html', 'privacy-policy.html', 'terms.html', 'disclaimer.html', '404.html'].forEach(extractPage);

// Also extract blog/index.html header/filter strings (excluding the 363 cards which come from catalog)
const blogIndexHtml = fs.readFileSync(path.join(ROOT, 'blog', 'index.html'), 'utf8');
const blogHeroMatch = blogIndexHtml.match(/<main[^>]*>([\s\S]*?)<div id="blog-grid"/);
if (blogHeroMatch) {
  for (const tok of tokenizeHtml(blogHeroMatch[1])) {
    if (tok.type === 'text') {
      const clean = tok.raw.replace(/\s+/g, ' ').trim();
      if (clean && /[a-zA-Z]{2,}/.test(clean)) pagesStrings[clean] = clean;
    } else if (!tok.isClose) {
      for (const am of tok.raw.matchAll(/\b(placeholder|title|aria-label|alt)=("([^"]*)"|'([^']*)')/gi)) {
        const val = (am[3] !== undefined ? am[3] : am[4]).replace(/\s+/g, ' ').trim();
        if (val && /[a-zA-Z]{2,}/.test(val)) pagesStrings[val] = val;
      }
    }
  }
}

// 7. Extract JS dynamic UI strings
const toolsJsStrings = {};
const referencedJs = new Set();
for (const t of catalog) {
  const html = fs.readFileSync(path.join(ROOT, 'tools', `${t.slug}.html`), 'utf8');
  for (const m of html.matchAll(/src="([^"]*assets\/js\/tools\/[^"?]+)/g)) {
    referencedJs.add(path.basename(m[1]));
  }
}

for (const f of referencedJs) {
  const code = fs.readFileSync(path.join(ROOT, 'assets/js/tools', f), 'utf8');
  for (const m of code.matchAll(/showToast\s*\(\s*(['"`])((?:\\.|(?!\1).)*)\1/g)) {
    const val = m[2].replace(/\s+/g, ' ').trim();
    if (val && /[a-zA-Z]{2,}/.test(val)) toolsJsStrings[val] = val;
  }
  for (const m of code.matchAll(/\.textContent\s*=\s*(['"`])((?:\\.|(?!\1).)*)\1/g)) {
    const val = m[2].replace(/\s+/g, ' ').trim();
    if (val && /[a-zA-Z]{2,}/.test(val)) toolsJsStrings[val] = val;
  }
  for (const m of code.matchAll(/throw\s+new\s+Error\s*\(\s*(['"`])((?:\\.|(?!\1).)*)\1/g)) {
    const val = m[2].replace(/\s+/g, ' ').trim();
    if (val && /[a-zA-Z]{2,}/.test(val)) toolsJsStrings[val] = val;
  }
}

// 8. Extract blog article strings
const blogStrings = {};
const blogFiles = fs.readdirSync(path.join(ROOT, 'blog')).filter(f => f.endsWith('.html') && f !== 'index.html');
for (const bf of blogFiles) {
  const html = fs.readFileSync(path.join(ROOT, 'blog', bf), 'utf8');
  const titleM = html.match(/<title>([\s\S]*?)<\/title>/i);
  if (titleM) blogStrings[titleM[1].replace(/\s+/g, ' ').trim()] = titleM[1].replace(/\s+/g, ' ').trim();
  const descM = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  if (descM) blogStrings[descM[1].replace(/\s+/g, ' ').trim()] = descM[1].replace(/\s+/g, ' ').trim();
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/);
  if (!mainMatch) continue;
  let inCode = 0;
  for (const tok of tokenizeHtml(mainMatch[1])) {
    if (tok.type === 'tag') {
      if (tok.tagName === 'code' || tok.tagName === 'pre') {
        if (!tok.isClose) inCode++; else if (inCode > 0) inCode--;
      }
    } else if (inCode === 0) {
      const clean = tok.raw.replace(/\s+/g, ' ').trim();
      if (clean && /[a-zA-Z]{2,}/.test(clean)) blogStrings[clean] = clean;
    }
  }
}

fs.writeFileSync(path.join(OUT_DIR, 'common.json'), JSON.stringify(common, null, 2), 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'home.json'), JSON.stringify(home, null, 2), 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'categories.json'), JSON.stringify(categories, null, 2), 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'catalog.json'), JSON.stringify(catalogDict, null, 2), 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'pages.json'), JSON.stringify(pagesStrings, null, 2), 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'tools-ui.json'), JSON.stringify(toolStrings, null, 2), 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'tools-js.json'), JSON.stringify(toolsJsStrings, null, 2), 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'blog.json'), JSON.stringify(blogStrings, null, 2), 'utf8');

console.log('Extracted English locale dictionaries to locales/en/:');
console.log({
  catalogTools: Object.keys(catalogDict).length,
  pagesStrings: Object.keys(pagesStrings).length,
  toolsUiStrings: Object.keys(toolStrings).length,
  toolsJsStrings: Object.keys(toolsJsStrings).length,
  blogStrings: Object.keys(blogStrings).length
});
