/**
 * MultiTools Hub — Homepage Builder (Unslop Design Standard)
 * Generates the clean, high-performance, accessible, progressive index.html
 * - 1440px balanced max-width container (px-4 sm:px-6 lg:px-8) across all sections
 * - 100% Native HTML anchor tool cards for full-page instant navigation to /tools/:slug
 * - Restrained, deliberate, utilitarian design: graphite surfaces, hairlines, physical keycaps
 * - Zero decorative glows, gradients, or pulsating animations
 */

const fs = require('fs');

require('./assets/js/tools-catalog.js');
const allTools = window.TOOLS_CATALOG;

// 12 Curated Everyday Essentials
const popularSlugs = [
  'jpg-to-pdf',
  'pdf-to-jpg',
  'png-to-pdf',
  'live-currency-converter',
  'qr-code-generator',
  'json-formatter-validator',
  'password-strength-analyzer',
  'base64-text-encoder-decoder',
  'aspect-ratio-calculator',
  'vat-reverse-charge-calculator',
  'word-character-counter',
  'age-calculator'
];

// 7 Featured Specialist Tools
const featuredSlugs = [
  'kdp-bleed-calculator',
  'svg-to-png',
  'unix-timestamp-converter',
  'css-box-shadow-generator',
  'image-watermark-exif-cleaner',
  'cidr-ipv4-calculator',
  'bulk-image-resizer'
];

const catalogMap = new Map(allTools.map(t => [t.slug, t]));

const categoryConfig = [
  { id: 'all', name: 'All Tools', icon: 'grid' },
  { id: 'pdf', name: 'PDF Suite', icon: 'file-text', count: 32, desc: 'Convert, compress, extract, merge, and split PDF documents.' },
  { id: 'converters', name: 'Converters', icon: 'refresh-cw', count: 84, desc: 'Transform images, units, currencies, measurements, and files.' },
  { id: 'developer', name: 'Developer', icon: 'code-2', count: 30, desc: 'JSON, JWT, SQL formatters, regex testers, UUIDs, and dev tools.' },
  { id: 'utility', name: 'Utilities', icon: 'wrench', count: 84, desc: 'QR codes, barcodes, passwords, timers, calculators, and helpers.' },
  { id: 'finance', name: 'Finance & Tax', icon: 'calculator', count: 33, desc: 'Sales tax, VAT, compound interest, loans, and invoice calculators.' },
  { id: 'image', name: 'Image Tools', icon: 'image', count: 25, desc: 'Resize, crop, compress, extract palettes, and edit images.' },
  { id: 'creator', name: 'Creator & Social', icon: 'palette', count: 18, desc: 'Amazon KDP bleed, YouTube tags, Etsy fees, and label makers.' },
  { id: 'text', name: 'Text & Lists', icon: 'align-left', count: 12, desc: 'Diff compare, duplicate finders, case converters, and word counters.' },
  { id: 'productivity', name: 'Productivity', icon: 'check-square', count: 11, desc: 'Pomodoro focus timers, date calculators, and meeting planners.' },
  { id: 'seo', name: 'SEO & Web', icon: 'search', count: 9, desc: 'SERP previews, meta tags, sitemaps, robots.txt, and redirects.' },
  { id: 'usa-lifestyle', name: 'USA Standards', icon: 'flag', count: 9, desc: 'Avery labels, W-2 tax estimators, and US sizing calculations.' },
  { id: 'health', name: 'Health & Fitness', icon: 'activity', count: 8, desc: 'BMI, BMR, TDEE, body fat, caloric burn, and hydration tools.' },
  { id: 'global', name: 'Global Trade', icon: 'globe', count: 8, desc: 'HS codes, import tariffs, customs duty, and Incoterms lookups.' }
];

function escapeHTML(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const SVG_WRENCH_14 = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>';
const SVG_LAYERS_14 = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5" aria-hidden="true"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>';
const SVG_BOOKMARK_14 = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5" aria-hidden="true"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>';
const SVG_ARROW_14 = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';

// Generate static Popular Cards (Unslop: Quiet graphite workbench surface, inline SVGs for zero hydration cost)
const popularCardsHtml = popularSlugs.map(slug => {
  const t = catalogMap.get(slug);
  if (!t) return '';
  const escapedName = escapeHTML(t.name);
  const escapedDesc = escapeHTML(t.description);
  const cat = escapeHTML(t.category);
  return `
          <a href="/tools/${t.slug}" class="tool-card group p-4 rounded-xl bg-[#141518] border border-white/[0.08] hover:border-white/[0.18] hover:bg-[#181a1d] transition-colors duration-150 flex flex-col justify-between block relative text-left cursor-pointer no-underline focus:outline-none focus:ring-1 focus:ring-indigo-500/50" data-slug="${t.slug}">
            <div>
              <div class="flex items-center justify-between mb-2.5">
                <div class="w-7 h-7 rounded-lg bg-white/[0.04] text-zinc-300 border border-white/[0.08] flex items-center justify-center flex-shrink-0 group-hover:text-white group-hover:border-white/[0.14] transition-colors">
                  ${SVG_WRENCH_14}
                </div>
                <span class="px-2 py-0.5 rounded-md text-[10px] font-mono font-medium bg-white/[0.04] text-zinc-400 border border-white/[0.06] tabular-nums">${cat}</span>
              </div>
              <h3 class="text-sm font-medium text-zinc-100 group-hover:text-white transition-colors line-clamp-1">
                ${escapedName}
              </h3>
              <p class="mt-1 text-xs text-zinc-400 leading-relaxed line-clamp-2">
                ${escapedDesc}
              </p>
            </div>
            <div class="mt-3.5 pt-2.5 border-t border-white/[0.06] flex items-center justify-between">
              <span class="text-[11px] font-mono text-zinc-500">${cat}</span>
              <div class="flex items-center gap-1.5">
                <button type="button" class="save-tool-card-btn p-1.5 rounded-md text-zinc-500 hover:text-amber-400 hover:bg-white/[0.06] transition-colors z-10" data-slug="${t.slug}" data-name="${escapedName}" data-url="tools/${t.slug}.html" title="Save ${escapedName}">
                  ${SVG_BOOKMARK_14}
                </button>
                <span class="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 group-hover:text-zinc-200 transition-colors" aria-hidden="true">
                  <span>Open</span>
                  ${SVG_ARROW_14}
                </span>
              </div>
            </div>
          </a>`;
}).join('\n');

// Generate static Featured Cards (Unslop: Honest utility icon, quiet graphite surface)
const featuredCardsHtml = featuredSlugs.map(slug => {
  const t = catalogMap.get(slug);
  if (!t) return '';
  const escapedName = escapeHTML(t.name);
  const escapedDesc = escapeHTML(t.description);
  const cat = escapeHTML(t.category);
  return `
          <a href="/tools/${t.slug}" class="tool-card group p-4 rounded-xl bg-[#141518] border border-white/[0.08] hover:border-white/[0.18] hover:bg-[#181a1d] transition-colors duration-150 flex flex-col justify-between block relative text-left cursor-pointer no-underline focus:outline-none focus:ring-1 focus:ring-indigo-500/50" data-slug="${t.slug}">
            <div>
              <div class="flex items-center justify-between mb-2.5">
                <div class="w-7 h-7 rounded-lg bg-white/[0.04] text-zinc-300 border border-white/[0.08] flex items-center justify-center flex-shrink-0 group-hover:text-white group-hover:border-white/[0.14] transition-colors">
                  ${SVG_LAYERS_14}
                </div>
                <span class="px-2 py-0.5 rounded-md text-[10px] font-mono font-medium bg-white/[0.04] text-zinc-400 border border-white/[0.06] tabular-nums">${cat}</span>
              </div>
              <h3 class="text-sm font-medium text-zinc-100 group-hover:text-white transition-colors line-clamp-1">
                ${escapedName}
              </h3>
              <p class="mt-1 text-xs text-zinc-400 leading-relaxed line-clamp-2">
                ${escapedDesc}
              </p>
            </div>
            <div class="mt-3.5 pt-2.5 border-t border-white/[0.06] flex items-center justify-between">
              <span class="text-[11px] font-mono text-zinc-500">${cat}</span>
              <div class="flex items-center gap-1.5">
                <button type="button" class="save-tool-card-btn p-1.5 rounded-md text-zinc-500 hover:text-amber-400 hover:bg-white/[0.06] transition-colors z-10" data-slug="${t.slug}" data-name="${escapedName}" data-url="tools/${t.slug}.html" title="Save ${escapedName}">
                  ${SVG_BOOKMARK_14}
                </button>
                <span class="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 group-hover:text-zinc-200 transition-colors" aria-hidden="true">
                  <span>Open</span>
                  ${SVG_ARROW_14}
                </span>
              </div>
            </div>
          </a>`;
}).join('\n');

// Generate static Browse Categories Cards (Links to /categories/<category>)
const categoriesGridHtml = categoryConfig.filter(c => c.id !== 'all').map(c => {
  return `
        <a href="/categories/${c.id}" class="p-4 rounded-xl bg-[#141518] border border-white/[0.08] hover:border-white/[0.18] hover:bg-[#181a1d] transition-colors duration-150 flex flex-col justify-between group block text-left no-underline">
          <div>
            <div class="flex items-center justify-between mb-3">
              <div class="w-8 h-8 rounded-lg bg-white/[0.04] text-zinc-300 border border-white/[0.08] flex items-center justify-center group-hover:text-white group-hover:border-white/[0.14] transition-colors">
                <i data-lucide="${c.icon}" class="w-4 h-4" stroke-width="1.5"></i>
              </div>
              <span class="px-2 py-0.5 text-xs font-mono font-medium rounded-md bg-white/[0.04] text-zinc-400 border border-white/[0.06] tabular-nums">${c.count} Tools</span>
            </div>
            <h3 class="text-sm font-medium text-zinc-100 group-hover:text-white transition-colors">${c.name}</h3>
            <p class="mt-1 text-xs text-zinc-400 leading-relaxed">${c.desc}</p>
          </div>
          <div class="mt-3.5 pt-2.5 border-t border-white/[0.06] flex items-center justify-between">
            <span class="text-xs font-medium text-zinc-400 group-hover:text-zinc-200 transition-colors flex items-center justify-between w-full">
              <span>Explore Suite</span>
              ${SVG_ARROW_14}
            </span>
          </div>
        </a>`;
}).join('\n');

// Pre-render first 24 directory tool cards for instant bot crawling & zero-JS rendering
const initialGridCardsHtml = allTools.slice(0, 24).map(t => {
  const escapedName = escapeHTML(t.name);
  const escapedDesc = escapeHTML(t.description);
  const cat = escapeHTML(t.category);
  const subcat = t.subcategory ? escapeHTML(t.subcategory) : cat;
  return `
      <a href="/tools/${t.slug}" class="tool-card group p-4 rounded-xl bg-[#141518] border border-white/[0.08] hover:border-white/[0.18] hover:bg-[#181a1d] transition-colors duration-150 flex flex-col justify-between block relative text-left cursor-pointer no-underline focus:outline-none focus:ring-1 focus:ring-indigo-500/50" data-slug="${t.slug}" data-category="${cat}">
        <div>
          <div class="flex items-center justify-between mb-2.5">
            <div class="w-7 h-7 rounded-lg bg-white/[0.04] text-zinc-300 border border-white/[0.08] flex items-center justify-center flex-shrink-0 group-hover:text-white group-hover:border-white/[0.14] transition-colors">
              ${SVG_WRENCH_14}
            </div>
            <span class="px-2 py-0.5 rounded-md text-[10px] font-mono font-medium bg-white/[0.04] text-zinc-400 border border-white/[0.06] tabular-nums">${subcat}</span>
          </div>
          <h3 class="text-sm font-medium text-zinc-100 group-hover:text-white transition-colors line-clamp-1">
            ${escapedName}
          </h3>
          <p class="mt-1 text-xs text-zinc-400 leading-relaxed line-clamp-2">
            ${escapedDesc}
          </p>
        </div>
        <div class="mt-3.5 pt-2.5 border-t border-white/[0.06] flex items-center justify-between">
          <span class="text-[11px] font-mono text-zinc-500">${cat}</span>
          <div class="flex items-center gap-1.5">
            <button type="button" class="save-tool-card-btn p-1.5 rounded-md text-zinc-500 hover:text-amber-400 hover:bg-white/[0.06] transition-colors z-10" data-slug="${t.slug}" data-name="${escapedName}" data-url="tools/${t.slug}.html" title="Save ${escapedName}">
              ${SVG_BOOKMARK_14}
            </button>
            <span class="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 group-hover:text-zinc-200 transition-colors" aria-hidden="true">
              <span>Open</span>
              ${SVG_ARROW_14}
            </span>
          </div>
        </div>
      </a>`;
}).join('\n');

const homepageHtml = `<!DOCTYPE html>
<html lang="en" class="dark scroll-smooth">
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
  <title>363 Free Online Tools for Everyday Tasks</title>
  <meta name="description" content="Explore 363 free online tools for PDF conversion, image editing, calculators, text utilities, and more. No downloads or registration required. Fast, simple, and free to use.">
  <link rel="canonical" href="https://multitoolshub.de5.net/">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <meta name="yandex-verification" content="e34013a9e96149a8">
  <link rel="icon" type="image/png" sizes="48x48" href="/assets/images/favicon-48x48.png">
  <link rel="icon" type="image/png" sizes="96x96" href="/assets/images/favicon-96x96.png">
  <link rel="icon" type="image/png" sizes="192x192" href="/assets/images/icon-192.png">
  <link rel="icon" type="image/svg+xml" href="/assets/images/favicon.svg">
  <link rel="shortcut icon" href="/favicon.ico">
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/images/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  
  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="MultiTools Hub">
  <meta property="og:locale" content="en_US">
  <meta property="og:url" content="https://multitoolshub.de5.net/">
  <meta property="og:title" content="MultiTools Hub – 363 Free Online Tools for Everyday Tasks">
  <meta property="og:description" content="Explore 363 free online tools for PDF conversion, image editing, calculators, text utilities, and more. No downloads or registration required. Fast, simple, and free to use.">
  <meta property="og:image" content="https://multitoolshub.de5.net/assets/images/og-image.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="MultiTools Hub Online Utility Suite">
  
  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="MultiTools Hub – 363 Free Online Tools for Everyday Tasks">
  <meta name="twitter:description" content="Explore 363 free online tools for PDF conversion, image editing, calculators, text utilities, and more. No downloads or registration required. Fast, simple, and free to use.">
  <meta name="twitter:image" content="https://multitoolshub.de5.net/assets/images/og-image.png">

  <!-- Tailwind CSS Precompiled -->
  <link rel="stylesheet" href="assets/css/tailwind.min.css?v=1.0">

  <!-- Lucide Icons CDN with jsDelivr Fallback (deferred to keep initial LCP unblocked) -->
  <script src="https://unpkg.com/lucide@latest" defer></script>
  <script>
    if (typeof lucide === 'undefined') {
      document.write('<script src="https://cdn.jsdelivr.net/npm/lucide@latest/dist/umd/lucide.min.js"><\\/script>');
    }
  </script>
  
  <!-- Custom Stylesheets -->
  <link rel="stylesheet" href="assets/css/style.css?v=3.7">
  <link rel="stylesheet" href="assets/css/global-components.css?v=3.7">

  <!-- Schema.org JSON-LD -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://multitoolshub.de5.net/#website",
        "url": "https://multitoolshub.de5.net/",
        "name": "MultiTools Hub",
        "description": "363 free browser-based online tools for productivity, file conversion, editing, and developer utilities.",
        "publisher": {
          "@id": "https://multitoolshub.de5.net/#organization"
        },
        "inLanguage": "en-US"
      },
      {
        "@type": "Organization",
        "@id": "https://multitoolshub.de5.net/#organization",
        "name": "MultiTools Hub",
        "url": "https://multitoolshub.de5.net/",
        "logo": {
          "@type": "ImageObject",
          "url": "https://multitoolshub.de5.net/assets/images/icon-512.png",
          "width": 512,
          "height": 512
        },
        "description": "High-performance client-side utility suite engineered for privacy, speed, and creator independence."
      },
      {
        "@type": "WebApplication",
        "@id": "https://multitoolshub.de5.net/#application",
        "name": "MultiTools Hub Online Suite",
        "url": "https://multitoolshub.de5.net/",
        "applicationCategory": "UtilitiesApplication",
        "operatingSystem": "All modern browsers (Chrome, Edge, Firefox, Safari)",
        "browserRequirements": "Requires JavaScript. Requires HTML5.",
        "description": "Explore 363 free online tools for PDF, image editing, file conversion, developer utilities, SEO, and productivity. Private browser-based processing.",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        }
      }
    ]
  }
  </script>
  <style>
    #pills-scroll-container::-webkit-scrollbar,
    .no-scrollbar::-webkit-scrollbar {
      display: none !important;
      width: 0 !important;
      height: 0 !important;
    }
    #pills-scroll-container,
    .no-scrollbar {
      -ms-overflow-style: none !important;
      scrollbar-width: none !important;
    }
  </style>
</head>
<body class="bg-[#0c0d0f] text-zinc-100 min-h-screen flex flex-col antialiased selection:bg-indigo-600 selection:text-white">

  <!-- Global Header (Injected by global-components.js) -->
  <div id="global-header"></div>

  <main class="flex-1">
    
    <!-- 1. Hero Section (Unslop: Solid dark graphite workbench, no gradient wash) -->
    <section class="relative z-30 pt-8 pb-10 md:pt-12 md:pb-14 border-b border-white/[0.06] bg-[#0c0d0f] overflow-visible">

      <div class="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        <!-- Quiet Technical Summary -->
        <p class="text-xs font-mono text-zinc-400 mb-3 tabular-nums">
          363 in-browser utilities · Client-side execution · Zero uploads
        </p>

        <!-- Main Heading (H1) -->
        <h1 class="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-zinc-100 max-w-3xl mx-auto leading-[1.15]">
          Free Online Tools for Everyday Tasks
        </h1>

        <!-- Intelligent Global Search Field -->
        <div class="mt-6 w-full max-w-2xl mx-auto relative group">
          <div class="relative">
            <div class="relative flex items-center rounded-xl bg-[#141518] border border-white/[0.12] hover:border-white/[0.18] focus-within:!border-indigo-500 focus-within:!ring-2 focus-within:!ring-indigo-500/25 transition-colors duration-150">
              <div class="absolute left-3.5 text-zinc-400 group-focus-within:text-indigo-400 flex items-center pointer-events-none transition-colors">
                <i data-lucide="search" class="w-4 h-4" stroke-width="1.5"></i>
              </div>
              <input type="text" id="tool-search-input" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="search-quick-results" aria-label="Search all 363 free online tools" autocomplete="off" spellcheck="false" placeholder="Search 363 tools..." class="w-full pl-11 pr-24 py-3 sm:py-3.5 rounded-xl bg-transparent text-zinc-100 placeholder-zinc-500 focus:outline-none text-xs sm:text-sm font-normal">
              
              <!-- Clear Button & Physical Keycap Indicator -->
              <div class="absolute right-3 flex items-center gap-1.5">
                <button type="button" id="search-clear-btn" class="hidden p-1 rounded-md text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.06] transition-colors" title="Clear search">
                  <i data-lucide="x" class="w-3.5 h-3.5" stroke-width="1.5"></i>
                </button>
                <kbd class="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono text-zinc-400 bg-white/[0.06] border border-white/[0.1] rounded">Ctrl K</kbd>
              </div>
            </div>

            <!-- Floating Quick Dropdown -->
            <div id="search-quick-dropdown" class="hidden absolute left-0 right-0 top-full mt-2 z-[150] rounded-xl border border-white/[0.12] shadow-2xl overflow-hidden text-left bg-[#141518]">
              <div class="px-4 py-2 bg-[#181a1d] border-b border-white/[0.06] flex items-center justify-between text-xs">
                <div class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                  <span id="search-quick-count" class="font-medium text-zinc-300">Matching Tools</span>
                </div>
                <button type="button" id="search-panel-clear-btn" class="text-xs text-zinc-500 hover:text-zinc-300 flex items-center gap-1 transition-colors">
                  <span>Dismiss</span>
                  <i data-lucide="x" class="w-3.5 h-3.5" stroke-width="1.5"></i>
                </button>
              </div>

              <!-- Scrollable Quick Search Results List -->
              <div id="search-quick-results" role="listbox" class="divide-y divide-white/[0.04] max-h-[420px] overflow-y-auto custom-scrollbar">
                <!-- Dynamically populated -->
              </div>

              <div id="search-quick-footer" class="px-4 py-2 bg-[#0f1012] border-t border-white/[0.06] text-[11px] font-mono text-zinc-500 flex items-center justify-between">
                <span id="search-quick-footer-count">All matching tools shown</span>
                <div class="flex items-center gap-3">
                  <span class="hidden sm:inline-flex items-center gap-1"><kbd class="bg-white/[0.05] border border-white/[0.08] px-1 py-0.5 rounded text-[10px]">↑↓</kbd> navigate</span>
                  <span class="hidden sm:inline-flex items-center gap-1"><kbd class="bg-white/[0.05] border border-white/[0.08] px-1 py-0.5 rounded text-[10px]">↵</kbd> open</span>
                  <span class="hidden sm:inline-flex items-center gap-1"><kbd class="bg-white/[0.05] border border-white/[0.08] px-1 py-0.5 rounded text-[10px]">esc</kbd> close</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Instant Search Suggestions -->
          <div id="search-popular-tags" class="mt-3 flex flex-wrap items-center justify-center gap-1.5 text-xs text-zinc-400">
            <span class="text-zinc-500 text-[11px] font-medium mr-1">Try:</span>
            <button type="button" class="quick-suggest-btn px-2.5 py-1 rounded-md bg-[#141518] border border-white/[0.08] hover:border-white/[0.18] hover:text-zinc-100 hover:bg-[#181a1d] transition-colors text-[11px] font-medium text-zinc-400" data-query="PDF to JPG">PDF to JPG</button>
            <button type="button" class="quick-suggest-btn px-2.5 py-1 rounded-md bg-[#141518] border border-white/[0.08] hover:border-white/[0.18] hover:text-zinc-100 hover:bg-[#181a1d] transition-colors text-[11px] font-medium text-zinc-400" data-query="WebP">WebP</button>
            <button type="button" class="quick-suggest-btn px-2.5 py-1 rounded-md bg-[#141518] border border-white/[0.08] hover:border-white/[0.18] hover:text-zinc-100 hover:bg-[#181a1d] transition-colors text-[11px] font-medium text-zinc-400" data-query="JSON">JSON Formatter</button>
            <button type="button" class="quick-suggest-btn px-2.5 py-1 rounded-md bg-[#141518] border border-white/[0.08] hover:border-white/[0.18] hover:text-zinc-100 hover:bg-[#181a1d] transition-colors text-[11px] font-medium text-zinc-400" data-query="QR Code">QR Code</button>
            <button type="button" class="quick-suggest-btn px-2.5 py-1 rounded-md bg-[#141518] border border-white/[0.08] hover:border-white/[0.18] hover:text-zinc-100 hover:bg-[#181a1d] transition-colors text-[11px] font-medium text-zinc-400" data-query="Currency">Currency</button>
            <button type="button" class="quick-suggest-btn px-2.5 py-1 rounded-md bg-[#141518] border border-white/[0.08] hover:border-white/[0.18] hover:text-zinc-100 hover:bg-[#181a1d] transition-colors text-[11px] font-medium text-zinc-400" data-query="Aspect Ratio">Aspect Ratio</button>
            <button type="button" class="quick-suggest-btn px-2.5 py-1 rounded-md bg-[#141518] border border-white/[0.08] hover:border-white/[0.18] hover:text-zinc-100 hover:bg-[#181a1d] transition-colors text-[11px] font-medium text-zinc-400" data-query="Tax">Tax</button>
          </div>
        </div>

        <!-- Supporting Text -->
        <p class="mt-4 text-xs sm:text-sm text-zinc-400 max-w-2xl mx-auto leading-relaxed font-normal">
          Explore 363 free online tools for PDF conversion, image editing, calculators, text utilities, and more. No downloads or registration required. Fast, simple, and free to use.
        </p>

        <!-- Accessible Screen Reader Live Announcer -->
        <div id="search-announcer" class="sr-only" aria-live="polite"></div>

      </div>
    </section>

    <!-- 2. Recently Used Tools Section -->
    <section id="recently-used-section" class="hidden py-5 border-b border-white/[0.06] bg-[#0f1012]">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between mb-2.5">
          <div class="flex items-center gap-2">
            <i data-lucide="history" class="w-4 h-4 text-zinc-400" stroke-width="1.5"></i>
            <h2 class="text-xs font-medium text-zinc-300">Recently used tools</h2>
          </div>
          <button type="button" id="clear-recents-btn" class="text-xs text-zinc-500 hover:text-rose-400 transition-colors flex items-center gap-1">
            <i data-lucide="trash-2" class="w-3.5 h-3.5" stroke-width="1.5"></i>
            <span>Clear History</span>
          </button>
        </div>
        <div id="recent-tools-list" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
          <!-- Dynamically populated synchronously before Popular Tools paint to prevent CLS -->
        </div>
        <script>
          (function(){try{var r=JSON.parse(localStorage.getItem('mth_recent_tools_v1')||'[]');if(!r||!r.length)return;var s=document.getElementById('recently-used-section'),l=document.getElementById('recent-tools-list');if(!s||!l)return;var e=function(v){return String(v||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');};s.classList.remove('hidden');l.innerHTML=r.slice(0,6).map(function(i){var n=e(i.name||i.slug),g=e(i.slug);return '<a href="/tools/'+g+'" class="flex items-center gap-2 p-2 rounded-lg bg-[#141518] border border-white/[0.08] hover:border-white/[0.18] hover:bg-[#181a1d] transition-colors group block text-left no-underline"><div class="w-6 h-6 rounded-md bg-white/[0.04] text-zinc-400 border border-white/[0.06] flex items-center justify-center flex-shrink-0 group-hover:text-zinc-200 transition-colors"><i data-lucide="wrench" class="w-3 h-3" stroke-width="1.5"></i></div><div class="min-w-0 flex-1"><div class="text-xs font-medium text-zinc-200 group-hover:text-white transition-colors truncate">'+n+'</div><div class="text-[10px] text-zinc-500 truncate font-mono">'+g+'</div></div></a>';}).join('');}catch(err){}})();
        </script>
      </div>
    </section>

    <!-- 3. Popular Tools Section -->
    <section id="popular-tools-section" class="py-6 md:py-8 border-b border-white/[0.06] bg-[#0f1012]">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mb-4">
          <div class="text-xs font-mono text-zinc-400 mb-1">
            Curated selection
          </div>
          <h2 class="text-xl sm:text-2xl font-semibold text-zinc-100 tracking-tight">Popular Everyday Tools</h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
          ${popularCardsHtml}
        </div>
      </div>
    </section>

    <!-- 4. Browse Categories Section -->
    <section id="suites-dir-section" class="py-6 md:py-8 border-b border-white/[0.06] bg-[#0c0d0f]">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
          <div>
            <div class="text-xs font-mono text-zinc-400 mb-1 tabular-nums">
              13 dedicated suites
            </div>
            <h2 class="text-xl sm:text-2xl font-semibold text-zinc-100 tracking-tight">Browse by Category</h2>
          </div>
          <p class="text-xs text-zinc-400 max-w-md leading-relaxed sm:text-right">
            All 363 tools organized into 13 dedicated suites with static crawlable pages.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
          ${categoriesGridHtml}
        </div>
      </div>
    </section>

    <!-- 5. Featured Specialist Tools Section -->
    <section id="featured-tools-section" class="py-6 md:py-8 border-b border-white/[0.06] bg-[#0f1012]">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
          <div>
            <div class="text-xs font-mono text-zinc-400 mb-1">
              Specialist utilities
            </div>
            <h2 class="text-xl sm:text-2xl font-semibold text-zinc-100 tracking-tight">Featured Specialist Tools</h2>
          </div>
          <p class="text-xs text-zinc-400 max-w-md leading-relaxed sm:text-right">
            Dedicated utilities for digital publishers, media editors, and systems engineers.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3">
          ${featuredCardsHtml}
        </div>
      </div>
    </section>

    <!-- 6. All Tools Directory Section -->
    <section id="catalog-section" class="py-6 md:py-8 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
      
      <!-- Directory Header & Controls -->
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-4">
        <div>
          <div class="text-xs font-mono text-zinc-400 mb-1">
            Browse &amp; filter
          </div>
          <h2 id="catalog-heading" class="text-xl sm:text-2xl font-semibold text-zinc-100 tracking-tight">All Tools Directory</h2>
          <p id="directory-match-counter" class="text-xs font-mono text-zinc-400 mt-1 tabular-nums">Showing 24 of 363 tools</p>
        </div>

        <!-- Controls: Search / Sorting / Reset -->
        <div class="flex flex-wrap items-center gap-2.5">
          <div class="flex items-center gap-2">
            <label for="directory-sort" class="text-xs text-zinc-400">Sort by:</label>
            <div class="relative">
              <select id="directory-sort" class="appearance-none pl-3 pr-8 py-1.5 rounded-lg bg-[#141518] border border-white/[0.08] hover:border-white/[0.18] text-xs text-zinc-200 focus:outline-none focus:border-indigo-500/80 cursor-pointer transition-colors">
                <option value="recommended">Recommended</option>
                <option value="name-asc">Name (A–Z)</option>
                <option value="name-desc">Name (Z–A)</option>
                <option value="category">Category</option>
              </select>
              <div class="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-400 flex items-center">
                <i data-lucide="chevron-down" class="w-3.5 h-3.5" stroke-width="1.5"></i>
              </div>
            </div>
          </div>
          <button type="button" id="directory-reset-btn" class="hidden px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] hover:border-white/[0.2] hover:bg-white/[0.08] text-xs font-medium text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5">
            <i data-lucide="rotate-ccw" class="w-3.5 h-3.5" stroke-width="1.5"></i>
            <span>Reset Filters</span>
          </button>
        </div>
      </div>

      <!-- Category Filter Pills Bar with Side Scroll Navigation Buttons -->
      <div class="relative group/pills mb-6 border-b border-white/[0.06] pb-2.5">
        
        <!-- Left Scroll Button -->
        <button type="button" id="pills-scroll-left" aria-label="Scroll categories left" class="opacity-0 pointer-events-none transition-opacity duration-150 absolute -left-2 sm:-left-3.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-[#181a1d] hover:bg-[#22252a] text-zinc-300 hover:text-white border border-white/[0.14] hover:border-white/[0.28] shadow-md flex items-center justify-center cursor-pointer">
          <i data-lucide="chevron-left" class="w-4 h-4" stroke-width="1.5"></i>
        </button>

        <!-- Left Fade Gradient Mask -->
        <div id="pills-fade-left" class="opacity-0 transition-opacity duration-200 pointer-events-none absolute left-0 top-0 bottom-2.5 w-12 sm:w-16 z-10 bg-gradient-to-r from-[#0c0d0f] via-[#0c0d0f]/80 to-transparent"></div>

        <!-- Scrollable Pills Container -->
        <div id="pills-scroll-container" class="flex items-center gap-1.5 overflow-x-auto scroll-smooth no-scrollbar select-none py-0.5 px-0.5" style="scrollbar-width: none; -ms-overflow-style: none;">
          <button type="button" class="dir-filter-pill px-3 py-1.5 rounded-lg bg-indigo-600 text-white border border-indigo-500 font-medium text-xs whitespace-nowrap transition-colors flex items-center gap-1.5" data-category="all">
            <span>All Tools</span>
            <span class="pill-badge px-1.5 py-0.5 rounded-full text-[10px] font-mono bg-white/20 text-white font-medium tabular-nums">363</span>
          </button>
          <button type="button" class="dir-filter-pill px-3 py-1.5 rounded-lg bg-[#141518] border border-white/[0.08] text-zinc-400 hover:text-zinc-200 hover:bg-[#181a1d] hover:border-white/[0.18] font-medium text-xs whitespace-nowrap transition-colors flex items-center gap-1.5" data-category="pdf">
            <span>PDF Suite</span>
            <span class="pill-badge px-1.5 py-0.5 rounded-full text-[10px] font-mono bg-white/[0.06] text-zinc-400 tabular-nums">32</span>
          </button>
          <button type="button" class="dir-filter-pill px-3 py-1.5 rounded-lg bg-[#141518] border border-white/[0.08] text-zinc-400 hover:text-zinc-200 hover:bg-[#181a1d] hover:border-white/[0.18] font-medium text-xs whitespace-nowrap transition-colors flex items-center gap-1.5" data-category="converters">
            <span>Converters</span>
            <span class="pill-badge px-1.5 py-0.5 rounded-full text-[10px] font-mono bg-white/[0.06] text-zinc-400 tabular-nums">84</span>
          </button>
          <button type="button" class="dir-filter-pill px-3 py-1.5 rounded-lg bg-[#141518] border border-white/[0.08] text-zinc-400 hover:text-zinc-200 hover:bg-[#181a1d] hover:border-white/[0.18] font-medium text-xs whitespace-nowrap transition-colors flex items-center gap-1.5" data-category="developer">
            <span>Developer</span>
            <span class="pill-badge px-1.5 py-0.5 rounded-full text-[10px] font-mono bg-white/[0.06] text-zinc-400 tabular-nums">30</span>
          </button>
          <button type="button" class="dir-filter-pill px-3 py-1.5 rounded-lg bg-[#141518] border border-white/[0.08] text-zinc-400 hover:text-zinc-200 hover:bg-[#181a1d] hover:border-white/[0.18] font-medium text-xs whitespace-nowrap transition-colors flex items-center gap-1.5" data-category="utility">
            <span>Utilities</span>
            <span class="pill-badge px-1.5 py-0.5 rounded-full text-[10px] font-mono bg-white/[0.06] text-zinc-400 tabular-nums">84</span>
          </button>
          <button type="button" class="dir-filter-pill px-3 py-1.5 rounded-lg bg-[#141518] border border-white/[0.08] text-zinc-400 hover:text-zinc-200 hover:bg-[#181a1d] hover:border-white/[0.18] font-medium text-xs whitespace-nowrap transition-colors flex items-center gap-1.5" data-category="finance">
            <span>Finance &amp; Tax</span>
            <span class="pill-badge px-1.5 py-0.5 rounded-full text-[10px] font-mono bg-white/[0.06] text-zinc-400 tabular-nums">33</span>
          </button>
          <button type="button" class="dir-filter-pill px-3 py-1.5 rounded-lg bg-[#141518] border border-white/[0.08] text-zinc-400 hover:text-zinc-200 hover:bg-[#181a1d] hover:border-white/[0.18] font-medium text-xs whitespace-nowrap transition-colors flex items-center gap-1.5" data-category="image">
            <span>Image Tools</span>
            <span class="pill-badge px-1.5 py-0.5 rounded-full text-[10px] font-mono bg-white/[0.06] text-zinc-400 tabular-nums">25</span>
          </button>
          <button type="button" class="dir-filter-pill px-3 py-1.5 rounded-lg bg-[#141518] border border-white/[0.08] text-zinc-400 hover:text-zinc-200 hover:bg-[#181a1d] hover:border-white/[0.18] font-medium text-xs whitespace-nowrap transition-colors flex items-center gap-1.5" data-category="creator">
            <span>Creator</span>
            <span class="pill-badge px-1.5 py-0.5 rounded-full text-[10px] font-mono bg-white/[0.06] text-zinc-400 tabular-nums">18</span>
          </button>
          <button type="button" class="dir-filter-pill px-3 py-1.5 rounded-lg bg-[#141518] border border-white/[0.08] text-zinc-400 hover:text-zinc-200 hover:bg-[#181a1d] hover:border-white/[0.18] font-medium text-xs whitespace-nowrap transition-colors flex items-center gap-1.5" data-category="text">
            <span>Text &amp; Lists</span>
            <span class="pill-badge px-1.5 py-0.5 rounded-full text-[10px] font-mono bg-white/[0.06] text-zinc-400 tabular-nums">12</span>
          </button>
          <button type="button" class="dir-filter-pill px-3 py-1.5 rounded-lg bg-[#141518] border border-white/[0.08] text-zinc-400 hover:text-zinc-200 hover:bg-[#181a1d] hover:border-white/[0.18] font-medium text-xs whitespace-nowrap transition-colors flex items-center gap-1.5" data-category="productivity">
            <span>Productivity</span>
            <span class="pill-badge px-1.5 py-0.5 rounded-full text-[10px] font-mono bg-white/[0.06] text-zinc-400 tabular-nums">11</span>
          </button>
          <button type="button" class="dir-filter-pill px-3 py-1.5 rounded-lg bg-[#141518] border border-white/[0.08] text-zinc-400 hover:text-zinc-200 hover:bg-[#181a1d] hover:border-white/[0.18] font-medium text-xs whitespace-nowrap transition-colors flex items-center gap-1.5" data-category="seo">
            <span>SEO</span>
            <span class="pill-badge px-1.5 py-0.5 rounded-full text-[10px] font-mono bg-white/[0.06] text-zinc-400 tabular-nums">9</span>
          </button>
          <button type="button" class="dir-filter-pill px-3 py-1.5 rounded-lg bg-[#141518] border border-white/[0.08] text-zinc-400 hover:text-zinc-200 hover:bg-[#181a1d] hover:border-white/[0.18] font-medium text-xs whitespace-nowrap transition-colors flex items-center gap-1.5" data-category="usa-lifestyle">
            <span>USA Standards</span>
            <span class="pill-badge px-1.5 py-0.5 rounded-full text-[10px] font-mono bg-white/[0.06] text-zinc-400 tabular-nums">9</span>
          </button>
          <button type="button" class="dir-filter-pill px-3 py-1.5 rounded-lg bg-[#141518] border border-white/[0.08] text-zinc-400 hover:text-zinc-200 hover:bg-[#181a1d] hover:border-white/[0.18] font-medium text-xs whitespace-nowrap transition-colors flex items-center gap-1.5" data-category="health">
            <span>Health</span>
            <span class="pill-badge px-1.5 py-0.5 rounded-full text-[10px] font-mono bg-white/[0.06] text-zinc-400 tabular-nums">8</span>
          </button>
          <button type="button" class="dir-filter-pill px-3 py-1.5 rounded-lg bg-[#141518] border border-white/[0.08] text-zinc-400 hover:text-zinc-200 hover:bg-[#181a1d] hover:border-white/[0.18] font-medium text-xs whitespace-nowrap transition-colors flex items-center gap-1.5" data-category="global">
            <span>Global Trade</span>
            <span class="pill-badge px-1.5 py-0.5 rounded-full text-[10px] font-mono bg-white/[0.06] text-zinc-400 tabular-nums">8</span>
          </button>
          <button type="button" class="dir-filter-pill px-3 py-1.5 rounded-lg bg-[#141518] border border-white/[0.08] text-zinc-400 hover:text-amber-400 hover:bg-[#181a1d] hover:border-white/[0.18] font-medium text-xs whitespace-nowrap transition-colors flex items-center gap-1.5" data-category="saved">
            <i data-lucide="bookmark" class="w-3.5 h-3.5 text-amber-500"></i>
            <span>Favorites</span>
            <span id="favorites-pill-count" class="pill-badge px-1.5 py-0.5 rounded-full text-[10px] font-mono bg-white/[0.06] text-zinc-400 tabular-nums">0</span>
          </button>
        </div>

        <!-- Right Fade Gradient Mask -->
        <div id="pills-fade-right" class="transition-opacity duration-200 pointer-events-none absolute right-0 top-0 bottom-2.5 w-12 sm:w-16 z-10 bg-gradient-to-l from-[#0c0d0f] via-[#0c0d0f]/80 to-transparent"></div>

        <!-- Right Scroll Button -->
        <button type="button" id="pills-scroll-right" aria-label="Scroll categories right" class="transition-opacity duration-150 absolute -right-2 sm:-right-3.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-[#181a1d] hover:bg-[#22252a] text-zinc-300 hover:text-white border border-white/[0.14] hover:border-white/[0.28] shadow-md flex items-center justify-center cursor-pointer">
          <i data-lucide="chevron-right" class="w-4 h-4" stroke-width="1.5"></i>
        </button>
      </div>

      <!-- Progressive Dynamic Tools Grid -->
      <div id="tools-grid" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
        <!-- Pre-rendered for instant crawler indexing & zero-JS progressive enhancement -->
        ${initialGridCardsHtml}
        <noscript>
          <div class="col-span-full py-4 text-center text-zinc-400">
            <p class="text-xs font-semibold text-zinc-300">Browse all 13 specialized tool suites:</p>
            <div class="mt-3 flex flex-wrap justify-center gap-2">
              <a href="/categories/pdf" class="px-3 py-1 bg-[#141518] border border-white/[0.08] text-indigo-400 hover:text-white rounded-lg text-xs">PDF Suite (32)</a>
              <a href="/categories/converters" class="px-3 py-1 bg-[#141518] border border-white/[0.08] text-indigo-400 hover:text-white rounded-lg text-xs">Converters (84)</a>
              <a href="/categories/developer" class="px-3 py-1 bg-[#141518] border border-white/[0.08] text-indigo-400 hover:text-white rounded-lg text-xs">Developer (30)</a>
              <a href="/categories/utility" class="px-3 py-1 bg-[#141518] border border-white/[0.08] text-indigo-400 hover:text-white rounded-lg text-xs">Utilities (84)</a>
              <a href="/categories/finance" class="px-3 py-1 bg-[#141518] border border-white/[0.08] text-indigo-400 hover:text-white rounded-lg text-xs">Finance &amp; Tax (33)</a>
              <a href="/categories/image" class="px-3 py-1 bg-[#141518] border border-white/[0.08] text-indigo-400 hover:text-white rounded-lg text-xs">Image Tools (25)</a>
              <a href="/categories/creator" class="px-3 py-1 bg-[#141518] border border-white/[0.08] text-indigo-400 hover:text-white rounded-lg text-xs">Creator (18)</a>
              <a href="/categories/text" class="px-3 py-1 bg-[#141518] border border-white/[0.08] text-indigo-400 hover:text-white rounded-lg text-xs">Text &amp; Lists (12)</a>
              <a href="/categories/productivity" class="px-3 py-1 bg-[#141518] border border-white/[0.08] text-indigo-400 hover:text-white rounded-lg text-xs">Productivity (11)</a>
              <a href="/categories/seo" class="px-3 py-1 bg-[#141518] border border-white/[0.08] text-indigo-400 hover:text-white rounded-lg text-xs">SEO &amp; Web (9)</a>
              <a href="/categories/usa-lifestyle" class="px-3 py-1 bg-[#141518] border border-white/[0.08] text-indigo-400 hover:text-white rounded-lg text-xs">USA Standards (9)</a>
              <a href="/categories/health" class="px-3 py-1 bg-[#141518] border border-white/[0.08] text-indigo-400 hover:text-white rounded-lg text-xs">Health (8)</a>
              <a href="/categories/global" class="px-3 py-1 bg-[#141518] border border-white/[0.08] text-indigo-400 hover:text-white rounded-lg text-xs">Global Trade (8)</a>
            </div>
          </div>
        </noscript>
      </div>


      <!-- Single Unique No-Results Container -->
      <div id="no-search-results" class="hidden text-center py-16">
        <div class="w-12 h-12 mx-auto mb-3 rounded-xl bg-white/[0.04] text-zinc-400 border border-white/[0.08] flex items-center justify-center">
          <i data-lucide="search-x" class="w-6 h-6" stroke-width="1.5"></i>
        </div>
        <h3 class="text-base font-medium text-zinc-200">No Matching Tools Found</h3>
        <p class="text-xs text-zinc-400 mt-1">Try checking for typos or resetting your current category filter.</p>
        <button type="button" id="no-results-reset-btn" class="mt-4 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-colors">
          Reset Filter &amp; Search
        </button>
      </div>

      <!-- Load More Trigger Button -->
      <div id="load-more-container" class="mt-8 text-center">
        <button type="button" id="load-more-btn" class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#141518] border border-white/[0.08] hover:border-white/[0.18] hover:bg-[#181a1d] text-zinc-200 text-xs sm:text-sm font-medium transition-colors">
          <span>Load More Tools (+24)</span>
          <i data-lucide="chevron-down" class="w-4 h-4 text-zinc-400" stroke-width="1.5"></i>
        </button>
      </div>

    </section>

    <!-- 7. Client-Side Privacy Architecture Section -->
    <section class="py-10 md:py-12 border-t border-white/[0.06] bg-[#0c0d0f]">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div class="text-xs font-mono text-zinc-400 mb-2">
          Client-side architecture
        </div>
        <h2 class="text-xl sm:text-2xl md:text-3xl font-semibold text-zinc-100 tracking-tight">
          Browser-Based Tools. Complete Control Over Your Files.
        </h2>
        <p class="mt-2.5 text-xs sm:text-sm text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          MultiTools Hub runs utilities directly in your browser. Perform file conversions, document edits, and calculations locally on your own machine.
        </p>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8 text-left">
          <div class="p-4 rounded-xl bg-[#141518] border border-white/[0.08] flex flex-col justify-between">
            <div>
              <div class="w-8 h-8 rounded-lg bg-white/[0.04] text-zinc-300 border border-white/[0.08] flex items-center justify-center mb-3">
                <i data-lucide="cpu" class="w-4 h-4" stroke-width="1.5"></i>
              </div>
              <h3 class="text-sm font-medium text-zinc-100">WebAssembly &amp; Web Workers</h3>
              <p class="mt-1.5 text-xs text-zinc-400 leading-relaxed">
                Execute demanding calculations and conversions directly in your browser using modern WebAssembly and asynchronous background workers.
              </p>
            </div>
          </div>

          <div class="p-4 rounded-xl bg-[#141518] border border-white/[0.08] flex flex-col justify-between">
            <div>
              <div class="w-8 h-8 rounded-lg bg-white/[0.04] text-zinc-300 border border-white/[0.08] flex items-center justify-center mb-3">
                <i data-lucide="shield-check" class="w-4 h-4" stroke-width="1.5"></i>
              </div>
              <h3 class="text-sm font-medium text-zinc-100">Zero Server File Uploads</h3>
              <p class="mt-1.5 text-xs text-zinc-400 leading-relaxed">
                Supported tools process documents, images, and data locally on your device. Your files are never uploaded to remote servers.
              </p>
            </div>
          </div>

          <div class="p-4 rounded-xl bg-[#141518] border border-white/[0.08] flex flex-col justify-between">
            <div>
              <div class="w-8 h-8 rounded-lg bg-white/[0.04] text-zinc-300 border border-white/[0.08] flex items-center justify-center mb-3">
                <i data-lucide="globe" class="w-4 h-4" stroke-width="1.5"></i>
              </div>
              <h3 class="text-sm font-medium text-zinc-100">No Installation Required</h3>
              <p class="mt-1.5 text-xs text-zinc-400 leading-relaxed">
                Instant access across desktop and mobile browsers. No software installation, subscriptions, or account creation needed.
              </p>
            </div>
          </div>

          <div class="p-4 rounded-xl bg-[#141518] border border-white/[0.08] flex flex-col justify-between">
            <div>
              <div class="w-8 h-8 rounded-lg bg-white/[0.04] text-zinc-300 border border-white/[0.08] flex items-center justify-center mb-3">
                <i data-lucide="lock" class="w-4 h-4" stroke-width="1.5"></i>
              </div>
              <h3 class="text-sm font-medium text-zinc-100">Privacy by Default</h3>
              <p class="mt-1.5 text-xs text-zinc-400 leading-relaxed">
                Your bookmarks and history remain strictly inside your browser's local storage and are never transmitted to external telemetry services.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

  </main>

  <!-- Global Footer (Injected by global-components.js) -->
  <div id="global-footer"></div>

  <!-- Central Registry & Global Scripts -->
  <script src="assets/js/tools-catalog.js?v=3.7"></script>
  <script src="assets/js/global-components.js?v=3.7"></script>
  <script src="assets/js/main.js?v=3.7"></script>

  <!-- Homepage Interactive Controller: Progressive Directory + Global Search -->
  <script src="assets/js/homepage-controller.js?v=3.8"></script>
</body>
</html>`;

fs.writeFileSync('index.html', homepageHtml, 'utf8');
console.log('Successfully generated clean, progressive index.html with unslop design standards!');
