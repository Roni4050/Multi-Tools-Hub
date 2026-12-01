/**
 * MultiTools Hub — Static Category Pages Generator (Unslop Standard)
 * Generates 13 static, fully crawlable category landing pages.
 * Each page contains semantic static HTML links to every tool in that category.
 * Restrained dark graphite workbench, hairlines, tabular nums, honest layout.
 */

const fs = require('fs');
const path = require('path');

// Load tool catalog
require('./assets/js/tools-catalog.js');
const allTools = window.TOOLS_CATALOG;

const categoryMeta = {
  pdf: {
    name: 'PDF Suite',
    h1: 'Free Online PDF Tools & Document Converters',
    description: 'Convert, compress, merge, split, and extract PDF documents directly in your browser. Fast, secure, and 100% private client-side processing.',
    icon: 'file-text'
  },
  converters: {
    name: 'Converters Suite',
    h1: 'Free Online File, Unit & Format Converters',
    description: 'Universal conversion utilities for images, video formats, units, measurements, currencies, and data structures with instant browser conversion.',
    icon: 'refresh-cw'
  },
  developer: {
    name: 'Developer Suite',
    h1: 'Essential Online Developer Utilities & Formatters',
    description: 'Format, validate, debug, and inspect JSON, JWT, SQL, regex patterns, UUIDs, and network data with zero server telemetry.',
    icon: 'code-2'
  },
  utility: {
    name: 'Utilities Suite',
    h1: 'Everyday Practical Calculators & Online Tools',
    description: 'High-utility everyday helpers including QR code generators, password analyzers, barcodes, date calculators, and quick utilities.',
    icon: 'wrench'
  },
  image: {
    name: 'Image Tools Suite',
    h1: 'Free Browser-Based Image Editing & Resizing Tools',
    description: 'Resize, crop, convert, extract color palettes, and optimize images directly on your device with high-performance browser canvas technology.',
    icon: 'image'
  },
  finance: {
    name: 'Finance & Tax Suite',
    h1: 'Free Online Financial, Loan & Tax Calculators',
    description: 'Calculate sales tax, VAT, compound interest, mortgage payments, auto loans, profit margins, and cross-border commercial invoices.',
    icon: 'calculator'
  },
  creator: {
    name: 'Creator & Social Suite',
    h1: 'Specialized Utilities for Digital Creators & Publishers',
    description: 'Tools tailored for Amazon KDP publishers, Etsy merchants, video editors, and digital creators to calculate bleed, fees, tags, and safe zones.',
    icon: 'palette'
  },
  productivity: {
    name: 'Productivity Suite',
    h1: 'Focus, Time Management & Workflow Productivity Tools',
    description: 'Maximize daily output with Pomodoro timers, business days calculators, meeting schedulers, and focused time-tracking utilities.',
    icon: 'check-square'
  },
  seo: {
    name: 'SEO & Webmasters Suite',
    h1: 'Free Online SEO Utilities & Webmaster Tools',
    description: 'Generate XML sitemaps, robots.txt, .htaccess redirect rules, canonical tags, and preview Google SERP snippet rankings.',
    icon: 'search'
  },
  'usa-lifestyle': {
    name: 'USA Standards Suite',
    h1: 'United States Standards, Sizing & Tax Calculators',
    description: 'Calculators and templates specifically calibrated for US standards, Avery label layouts, W-2 tax estimates, and imperial dimensions.',
    icon: 'flag'
  },
  health: {
    name: 'Health & Fitness Suite',
    h1: 'Health, Nutrition & Body Metric Calculators',
    description: 'Calculate BMI, BMR, TDEE, body fat percentage, target heart rate, and daily caloric burn with verified physiological formulas.',
    icon: 'activity'
  },
  global: {
    name: 'Global Trade Suite',
    h1: 'International Trade, Customs Duty & Tariff Calculators',
    description: 'Look up HS codes, estimate import customs duty, navigate Incoterms 2020 rules, and perform international trade calculations.',
    icon: 'globe'
  },
  text: {
    name: 'Text & Lists Suite',
    h1: 'Text Manipulation, Diffing & List Cleaning Tools',
    description: 'Compare text diffs, remove duplicates, sort lines, convert character case, count words, and clean formatted strings in bulk.',
    icon: 'align-left'
  }
};

// Ensure categories directory exists
const outDir = path.join(__dirname, 'categories');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const SVG_BOOKMARK_14 = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5" aria-hidden="true"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>';
const SVG_ARROW_CARD_14 = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-150" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';
const SVG_ARROW_PLAIN_14 = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';

function escapeHTML(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const categories = Object.keys(categoryMeta);
let totalGenerated = 0;

categories.forEach(catId => {
  const meta = categoryMeta[catId];
  const tools = allTools.filter(t => t.category === catId);
  const canonicalUrl = `https://multitoolshub.de5.net/categories/${catId}`;
  const pageTitle = `${meta.name} (${tools.length} Free Online Tools) | MultiTools Hub`;
  const metaDesc = `${meta.description} Explore ${tools.length} free in-browser tools. No uploads, fast, and 100% private.`;

  // Schema.org structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${canonicalUrl}#page`,
        "url": canonicalUrl,
        "name": pageTitle,
        "description": metaDesc,
        "isPartOf": {
          "@type": "WebSite",
          "@id": "https://multitoolshub.de5.net/#website",
          "name": "MultiTools Hub",
          "url": "https://multitoolshub.de5.net/"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumbs`,
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://multitoolshub.de5.net/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Categories",
            "item": "https://multitoolshub.de5.net/#suites-dir-section"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": meta.name,
            "item": canonicalUrl
          }
        ]
      },
      {
        "@type": "ItemList",
        "@id": `${canonicalUrl}#tools`,
        "name": `${meta.name} Tools Collection`,
        "numberOfItems": tools.length,
        "itemListElement": tools.map((t, i) => ({
          "@type": "ListItem",
          "position": i + 1,
          "name": t.name,
          "url": `https://multitoolshub.de5.net/tools/${t.slug}`
        }))
      }
    ]
  };

  // Generate real HTML anchor tool cards: clicking anywhere navigates full-page directly to the tool
  const toolCardsHtml = tools.map(t => {
    const toolUrl = `/tools/${t.slug}`;
    const escapedName = escapeHTML(t.name);
    const escapedDesc = escapeHTML(t.description);
    const subcat = t.subcategory ? escapeHTML(t.subcategory) : escapeHTML(meta.name);

    return `
        <a href="${toolUrl}" class="tool-card group p-4 rounded-xl bg-[#141518] border border-white/[0.08] hover:border-white/[0.18] hover:bg-[#181a1d] transition-colors duration-150 flex flex-col justify-between block relative text-left cursor-pointer no-underline focus:outline-none focus:ring-1 focus:ring-indigo-500/50" data-tool-slug="${t.slug}" data-keywords="${escapeHTML((t.keywords || '') + ' ' + t.name).toLowerCase()}">
          <div>
            <div class="flex items-center justify-between mb-2.5">
              <div class="w-7 h-7 rounded-lg bg-white/[0.04] text-zinc-300 border border-white/[0.08] flex items-center justify-center flex-shrink-0 group-hover:text-indigo-400 group-hover:border-indigo-500/30 transition-colors">
                <i data-lucide="${meta.icon}" class="w-3.5 h-3.5"></i>
              </div>
              <span class="px-2 py-0.5 rounded-md text-[10px] font-mono font-medium bg-white/[0.04] text-zinc-400 border border-white/[0.06] tabular-nums">${subcat}</span>
            </div>
            <h2 class="text-sm font-semibold text-zinc-100 group-hover:text-indigo-300 transition-colors line-clamp-1">
              ${escapedName}
            </h2>
            <p class="mt-1 text-xs text-zinc-400 leading-relaxed line-clamp-2">
              ${escapedDesc}
            </p>
          </div>
          <div class="mt-3.5 pt-2.5 border-t border-white/[0.06] flex items-center justify-between">
            <span class="text-[11px] font-mono text-zinc-500">${meta.name}</span>
            <div class="flex items-center gap-1.5">
              <button type="button" class="save-tool-card-btn p-1.5 rounded-md text-zinc-500 hover:text-amber-400 hover:bg-white/[0.06] transition-colors z-10" data-slug="${t.slug}" data-name="${escapedName}" data-url="tools/${t.slug}.html" title="Save ${escapedName}">
                ${SVG_BOOKMARK_14}
              </button>
              <span class="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 group-hover:text-indigo-300 transition-colors" aria-hidden="true">
                <span>Open</span>
                ${SVG_ARROW_CARD_14}
              </span>
            </div>
          </div>
        </a>`;
  }).join('\n');

  // Related categories pills for cross-discovery (Unslop: 8px radius, quiet surface)
  const otherCategories = categories.filter(c => c !== catId).map(c => {
    const oMeta = categoryMeta[c];
    const cTools = allTools.filter(t => t.category === c);
    return `<a href="${c}" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141518] border border-white/[0.08] hover:border-white/[0.18] hover:bg-[#181a1d] text-xs font-medium text-zinc-300 hover:text-white transition-colors">
      <i data-lucide="${oMeta.icon}" class="w-3.5 h-3.5 text-zinc-400"></i>
      <span>${oMeta.name}</span>
      <span class="text-[10px] font-mono text-zinc-500 tabular-nums">(${cTools.length})</span>
    </a>`;
  }).join('\n          ');

  const pageHtml = `<!DOCTYPE html>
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
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHTML(pageTitle)}</title>
  <meta name="description" content="${escapeHTML(metaDesc)}">
  <link rel="canonical" href="${canonicalUrl}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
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
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:title" content="${escapeHTML(pageTitle)}">
  <meta property="og:description" content="${escapeHTML(metaDesc)}">
  <meta property="og:image" content="https://multitoolshub.de5.net/assets/images/og-image.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${escapeHTML(meta.name)} - MultiTools Hub">

  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHTML(pageTitle)}">
  <meta name="twitter:description" content="${escapeHTML(metaDesc)}">
  <meta name="twitter:image" content="https://multitoolshub.de5.net/assets/images/og-image.png">

  <!-- Tailwind CSS Precompiled -->
  <link rel="stylesheet" href="../assets/css/tailwind.min.css?v=1.0">

  <!-- Lucide Icons CDN with jsDelivr Fallback -->
  <script src="https://unpkg.com/lucide@latest"></script>
  <script>
    if (typeof lucide === 'undefined') {
      document.write('<script src="https://cdn.jsdelivr.net/npm/lucide@latest/dist/umd/lucide.min.js"><\\/script>');
    }
  </script>

  <!-- Stylesheets -->
  <link rel="stylesheet" href="../assets/css/style.css?v=3.7">
  <link rel="stylesheet" href="../assets/css/global-components.css?v=3.7">

  <!-- Schema.org JSON-LD -->
  <script type="application/ld+json">
  ${JSON.stringify(jsonLd, null, 2)}
  </script>
</head>
<body class="bg-[#0c0d0f] text-zinc-100 min-h-screen flex flex-col antialiased selection:bg-indigo-600 selection:text-white">

  <!-- Global Header -->
  <div id="global-header"></div>

  <main class="flex-1">
    <!-- Breadcrumb Header -->
    <div class="border-b border-white/[0.06] bg-[#0c0d0f]">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
        <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-xs text-zinc-400">
          <a href="../index.html" class="hover:text-white transition-colors flex items-center gap-1">
            <i data-lucide="home" class="w-3.5 h-3.5"></i>
            <span>Home</span>
          </a>
          <i data-lucide="chevron-right" class="w-3.5 h-3.5 text-zinc-600"></i>
          <a href="../index.html#suites-dir-section" class="hover:text-white transition-colors">Categories</a>
          <i data-lucide="chevron-right" class="w-3.5 h-3.5 text-zinc-600"></i>
          <span class="text-zinc-200 font-medium truncate" aria-current="page">${escapeHTML(meta.name)}</span>
        </nav>
      </div>
    </div>

    <!-- Category Hero Section (Solid workbench, no gradient) -->
    <section class="py-8 md:py-10 border-b border-white/[0.06] bg-[#0c0d0f]">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div class="max-w-3xl">
            <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-medium text-zinc-400 mb-2.5">
              <i data-lucide="${meta.icon}" class="w-3.5 h-3.5"></i>
              <span class="tabular-nums">${tools.length} In-Browser Tools</span>
            </div>
            <h1 class="text-2xl sm:text-3xl font-bold text-zinc-100 tracking-tight leading-tight">
              ${escapeHTML(meta.h1)}
            </h1>
            <p class="mt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed">
              ${escapeHTML(meta.description)}
            </p>
          </div>

          <!-- Quick In-Category Filter -->
          <div class="w-full md:w-80 flex-shrink-0">
            <label for="category-search-input" class="sr-only">Filter tools in ${escapeHTML(meta.name)}</label>
            <div class="relative">
              <i data-lucide="search" class="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none"></i>
              <input type="text" id="category-search-input" placeholder="Filter ${tools.length} ${escapeHTML(meta.name)} tools..." class="w-full pl-9 pr-8 py-2 rounded-lg bg-[#141518] border border-white/[0.08] text-zinc-100 placeholder-zinc-500 text-xs sm:text-sm focus:outline-none focus:border-indigo-500/80 focus:ring-1 focus:ring-indigo-500/30 transition-colors">
              <button type="button" id="cat-search-clear" class="hidden absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white" title="Clear filter">
                <i data-lucide="x" class="w-3.5 h-3.5"></i>
              </button>
            </div>
            <div class="mt-2 flex items-center justify-between text-[11px] text-zinc-500">
              <span id="category-match-count" class="tabular-nums">Showing all ${tools.length} tools</span>
              <span class="font-mono">100% In-Browser</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Main Tool Grid Section -->
    <section class="py-8 md:py-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
      <div id="category-tools-grid" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
        ${toolCardsHtml}
      </div>

      <!-- No Match Card -->
      <div id="category-no-results" class="hidden text-center py-16">
        <div class="w-12 h-12 mx-auto mb-3 rounded-xl bg-white/[0.04] text-zinc-400 border border-white/[0.08] flex items-center justify-center">
          <i data-lucide="search-x" class="w-6 h-6"></i>
        </div>
        <h3 class="text-base font-semibold text-zinc-200">No Matching Tools in ${escapeHTML(meta.name)}</h3>
        <p class="text-xs text-zinc-400 mt-1 max-w-sm mx-auto">Try a different search term or browse other categories below.</p>
        <button type="button" id="category-reset-btn" class="mt-4 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-colors">
          Reset Filter
        </button>
      </div>
    </section>

    <!-- Explore Other Categories -->
    <section class="py-10 border-t border-white/[0.06] bg-[#0c0d0f]">
      <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between mb-4">
          <div>
            <h2 class="text-sm font-semibold text-zinc-100">Explore Other Specialized Suites</h2>
            <p class="text-xs text-zinc-400 mt-0.5">363 free client-side tools across 13 purposeful suites.</p>
          </div>
          <a href="../index.html" class="text-xs font-medium text-zinc-400 hover:text-indigo-300 flex items-center gap-1 transition-colors">
            <span>All Tools</span>
            ${SVG_ARROW_PLAIN_14}
          </a>
        </div>
        <div class="flex flex-wrap gap-2">
          ${otherCategories}
        </div>
      </div>
    </section>
  </main>

  <!-- Global Footer -->
  <div id="global-footer"></div>

  <!-- Core Scripts -->
  <script src="../assets/js/global-components.js?v=3.7"></script>
  <script src="../assets/js/main.js?v=3.7"></script>

  <!-- In-Category Live Filter Script -->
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
        searchText: (
          (el.getAttribute('data-keywords') || '') + ' ' +
          (el.querySelector('h2')?.textContent || '') + ' ' +
          (el.querySelector('p')?.textContent || '')
        ).toLowerCase()
      }));
      const totalCount = cardIndex.length;

      function filterCategoryTools(q) {
        const query = q.trim().toLowerCase();
        let matched = 0;

        if (clearBtn) {
          clearBtn.classList.toggle('hidden', query.length === 0);
        }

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
            ? 'Showing ' + matched + ' of ' + totalCount + ' tools'
            : 'Showing all ' + totalCount + ' tools';
        }

        if (noResults) {
          noResults.classList.toggle('hidden', matched > 0);
        }
      }

      if (searchInput) {
        let filterTimer = null;
        searchInput.addEventListener('input', (e) => {
          const val = e.target.value;
          if (clearBtn) {
            clearBtn.classList.toggle('hidden', val.trim().length === 0);
          }
          clearTimeout(filterTimer);
          filterTimer = setTimeout(() => filterCategoryTools(val), 120);
        });
        searchInput.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') {
            clearTimeout(filterTimer);
            searchInput.value = '';
            filterCategoryTools('');
            searchInput.blur();
          }
        });
      }

      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          if (searchInput) {
            searchInput.value = '';
            filterCategoryTools('');
            searchInput.focus();
          }
        });
      }

      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          if (searchInput) {
            searchInput.value = '';
            filterCategoryTools('');
            searchInput.focus();
          }
        });
      }

      // Global hotkeys '/' and Ctrl+K focus search
      document.addEventListener('keydown', (e) => {
        const activeTag = document.activeElement ? document.activeElement.tagName : '';
        const isEditing = activeTag === 'INPUT' || activeTag === 'TEXTAREA' || (document.activeElement && document.activeElement.isContentEditable);
        if ((e.key === '/' && !isEditing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
          e.preventDefault();
          if (searchInput) {
            searchInput.focus();
            searchInput.select();
          }
        }
      });
    });
  </script>
</body>
</html>`;

  const outFile = path.join(outDir, `${catId}.html`);
  fs.writeFileSync(outFile, pageHtml, 'utf8');
  totalGenerated++;
  console.log(`[OK] Generated category page: categories/${catId}.html (${tools.length} tools)`);
});

console.log(`Successfully generated all ${totalGenerated} category pages with unslop design standards.`);
