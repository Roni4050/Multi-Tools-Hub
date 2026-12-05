/**
 * MultiTools Hub — Localized Header, Mobile Drawer & Footer Builders
 * Used by build-i18n-site.js for localized tool pages and blog articles,
 * preserving the exact responsive Tailwind layout and adding #lang-selector-mount.
 */

const { buildRoutePath } = require('../../config/i18n-config');
const { escapeHtml, interpolate } = require('./html-translator');

function buildToolHeaderAndDrawer(loc, localeData) {
  const common = localeData.common || {};
  const nav = common.nav || {};
  const brand = common.brand || {};
  const bm = common.bookmarks || {};
  const catItems = (localeData.categories && localeData.categories.items) || {};

  const homeUrl = buildRoutePath('home', '', loc.code);
  const blogUrl = buildRoutePath('blog-index', '', loc.code);
  const aboutUrl = buildRoutePath('core', 'about', loc.code);
  const contactUrl = buildRoutePath('core', 'contact', loc.code);
  const privacyUrl = buildRoutePath('core', 'privacy-policy', loc.code);
  const termsUrl = buildRoutePath('core', 'terms', loc.code);

  const catCounts = [
    ['pdf', 32, 'PDF Suite'],
    ['converters', 84, 'Converters'],
    ['developer', 30, 'Developer'],
    ['utility', 84, 'Utilities'],
    ['finance', 33, 'Finance & Tax'],
    ['image', 25, 'Image Tools'],
    ['creator', 18, 'Creator'],
    ['text', 12, 'Text & Lists'],
    ['productivity', 11, 'Productivity'],
    ['seo', 9, 'SEO'],
    ['usa-lifestyle', 9, 'USA Standards'],
    ['health', 8, 'Health'],
    ['global', 8, 'Global Trade']
  ];

  const desktopCatLinks = catCounts.map(([id, cnt, fb]) => {
    const label = escapeHtml((catItems[id] && catItems[id].shortName) || fb);
    const href = buildRoutePath('category', id, loc.code);
    return `                <a href="${href}" class="flex items-center justify-between p-2 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white transition-colors">
                  <span class="font-medium">${label}</span><span class="text-[11px] font-mono text-slate-500">${cnt}</span>
                </a>`;
  }).join('\n');

  const mobileCatLinks = catCounts.map(([id, cnt, fb]) => {
    const label = escapeHtml((catItems[id] && catItems[id].shortName) || fb);
    const href = buildRoutePath('category', id, loc.code);
    return `            <a href="${href}" class="py-1 px-2 rounded hover:bg-slate-800 text-slate-300 hover:text-white flex justify-between"><span class="truncate">${label}</span><span class="font-mono text-slate-500 text-[10px]">${cnt}</span></a>`;
  }).join('\n');

  return `  <!-- Header -->
  <header class="sticky top-0 z-50 bg-[#0b0f19] border-b border-slate-800 transition-colors">
    <div class="w-full max-w-[1760px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 h-14 flex items-center justify-between gap-4">
      
      <!-- Brand Logo Lockup -->
      <a href="${homeUrl}" class="flex items-center gap-3 group flex-shrink-0">
        <div class="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-sm group-hover:bg-indigo-500 transition-all flex-shrink-0">
          <i data-lucide="layers" class="w-5 h-5"></i>
        </div>
        <div class="flex items-center gap-2.5">
          <span class="text-base font-bold tracking-tight text-white group-hover:text-indigo-400 transition-colors">${escapeHtml(brand.name || 'MultiTools Hub')}</span>
          <span class="hidden sm:inline-block px-2 py-0.5 text-xs font-mono font-semibold rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">${escapeHtml(brand.toolsCountCap || '363 Tools')}</span>
        </div>
      </a>

      <!-- Desktop Primary Navigation -->
      <nav class="hidden lg:flex items-center gap-1.5 xl:gap-2 text-sm font-semibold text-slate-200">
        <a href="${homeUrl}" class="px-2.5 py-1.5 rounded-lg text-xs sm:text-[13px] hover:text-white hover:bg-slate-800/80 transition-all">
          ${escapeHtml(nav.home || 'Home')}
        </a>

        <!-- 13 Categories Suite Dropdown -->
        <div class="relative group">
          <button type="button" class="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs sm:text-[13px] hover:text-white hover:bg-slate-800/80 transition-all" aria-expanded="false">
            <i data-lucide="grid" class="w-4 h-4 text-indigo-400"></i>
            <span>${escapeHtml(nav.allCategories || 'All Categories')}</span>
            <i data-lucide="chevron-down" class="w-4 h-4 text-slate-400 group-hover:text-white opacity-70 group-hover:rotate-180 transition-transform duration-200"></i>
          </button>
          
          <div class="absolute ${loc.dir === 'rtl' ? 'right-0' : 'left-0'} top-full pt-2 hidden group-hover:block z-[100]">
            <div class="w-[520px] max-w-[calc(100vw-2rem)] p-4 rounded-2xl bg-[#0b0f19] border border-slate-800 shadow-2xl">
              <div class="px-1 pb-2.5 mb-2.5 flex items-center justify-between border-b border-slate-800">
                <span class="text-xs font-bold text-white uppercase tracking-wider">${escapeHtml(nav.specializedSuitesTitle || '13 Specialized Tool Suites')}</span>
                <span class="text-xs font-mono text-indigo-400">${escapeHtml(nav.inBrowserUtilities || '363 In-Browser Utilities')}</span>
              </div>
              <div class="grid grid-cols-2 gap-1 text-xs">
${desktopCatLinks}
                <a href="${homeUrl}#catalog-section" class="flex items-center justify-between p-2 rounded-lg bg-indigo-600/10 text-indigo-400 font-semibold hover:bg-indigo-600/20 transition-colors">
                  <span>${escapeHtml(nav.browseAll363 || 'Browse All 363')}</span><i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                </a>
              </div>
            </div>
          </div>
        </div>

        <a href="${blogUrl}" class="px-2.5 py-1.5 rounded-lg text-xs sm:text-[13px] hover:text-white hover:bg-slate-800/80 transition-all">
          ${escapeHtml(nav.guidesAndBlog || 'Guides & Blog')}
        </a>
        <a href="${aboutUrl}" class="px-2.5 py-1.5 rounded-lg text-xs sm:text-[13px] hover:text-white hover:bg-slate-800/80 transition-all">
          ${escapeHtml(nav.about || 'About')}
        </a>
        <a href="${contactUrl}" class="px-2.5 py-1.5 rounded-lg text-xs sm:text-[13px] hover:text-white hover:bg-slate-800/80 transition-all">
          ${escapeHtml(nav.contact || 'Contact')}
        </a>
      </nav>

      <!-- Right Header Controls -->
      <div class="flex items-center gap-2 sm:gap-3">
        <div id="lang-selector-mount" class="flex-shrink-0"></div>

        <button type="button" id="saved-tools-trigger-btn" class="saved-tools-trigger flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-800 bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-amber-400 text-xs sm:text-sm font-semibold transition-all shadow-sm" title="${escapeHtml(nav.savedTools || 'Saved Tools')}">
          <i data-lucide="bookmark" class="w-4 h-4 text-amber-500"></i>
          <span class="hidden md:inline">${escapeHtml(nav.saved || 'Saved')}</span>
          <span class="saved-tools-count-badge px-2 py-0.5 text-xs font-mono font-bold rounded-full bg-amber-500 text-slate-950" style="display:none;">0</span>
        </button>

        <a href="https://github.com/Roni4050" target="_blank" rel="noopener noreferrer" class="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-800 bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white text-xs sm:text-sm font-semibold transition-all shadow-sm" title="GitHub">
          <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clip-rule="evenodd"/></svg>
          <span>GitHub</span>
        </a>

        <button type="button" id="mobile-menu-btn" class="lg:hidden inline-flex items-center justify-center p-2 rounded-xl border border-slate-800 bg-slate-900/90 text-slate-200 hover:text-white hover:bg-slate-800 transition-all" title="${escapeHtml(nav.openMenu || 'Open navigation menu')}">
          <i data-lucide="menu" class="w-5 h-5"></i>
        </button>
      </div>

    </div>
  </header>

  <!-- Mobile Drawer Navigation -->
  <div id="mobile-menu-backdrop" class="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm hidden transition-opacity"></div>
  <div id="mobile-menu-drawer" class="fixed top-0 right-0 z-50 h-full w-80 max-w-[85vw] bg-[#0b0f19] border-l border-slate-800 p-6 flex flex-col justify-between transform translate-x-full transition-transform duration-300 overflow-y-auto">
    <div>
      <div class="flex items-center justify-between pb-4 border-b border-slate-800">
        <a href="${homeUrl}" class="flex items-center gap-2.5">
          <div class="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
            <i data-lucide="layers" class="w-4 h-4"></i>
          </div>
          <span class="font-bold text-white text-base">${escapeHtml(brand.name || 'MultiTools Hub')}</span>
        </a>
        <button type="button" id="mobile-menu-close" class="inline-flex items-center justify-center p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors" title="${escapeHtml(nav.closeMenu || 'Close navigation')}">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <div class="mt-4 space-y-2">
        <a href="${homeUrl}" class="flex items-center gap-2.5 py-2 px-3 rounded-lg bg-indigo-500/10 text-indigo-400 font-semibold text-xs">
          <i data-lucide="home" class="w-4 h-4"></i>
          <span>${escapeHtml(nav.home || 'Home')}</span>
        </a>
        <button type="button" id="saved-tools-mobile-trigger" class="saved-tools-trigger w-full flex items-center justify-between py-2 px-3 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 font-semibold text-xs transition-colors">
          <div class="flex items-center gap-2">
            <i data-lucide="bookmark" class="w-4 h-4 text-amber-500"></i>
            <span>${escapeHtml(bm.savedToolsTitle || 'Saved Tools')}</span>
          </div>
          <span class="saved-tools-count-badge px-1.5 py-0.5 text-[10px] font-mono font-bold rounded-full bg-amber-500 text-slate-950" style="display:none;">0</span>
        </button>
        <a href="${blogUrl}" class="flex items-center gap-2.5 py-2 px-3 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white font-medium text-xs transition-colors">
          <i data-lucide="book-open" class="w-4 h-4 text-indigo-400"></i>
          <span>${escapeHtml(nav.guidesAndBlog || 'Guides & Blog')}</span>
        </a>

        <div class="pt-2 border-t border-slate-800/80">
          <p class="text-[11px] font-semibold text-slate-400 mb-2 flex items-center justify-between">
            <span>${escapeHtml(nav.toolSuites13 || 'Tool Suites (13 Categories)')}</span>
            <span class="text-[10px] font-mono text-indigo-400">${escapeHtml(brand.toolsCountCap || '363 Tools')}</span>
          </p>
          <div class="grid grid-cols-2 gap-1 text-xs">
${mobileCatLinks}
          </div>
        </div>

        <div class="pt-3 border-t border-slate-800 space-y-1 text-xs">
          <a href="${aboutUrl}" class="block py-1 text-slate-400 hover:text-white">${escapeHtml(nav.aboutBrand || 'About MultiTools Hub')}</a>
          <a href="${contactUrl}" class="block py-1 text-slate-400 hover:text-white">${escapeHtml(nav.contactSupport || 'Contact Support')}</a>
          <a href="${privacyUrl}" class="block py-1 text-slate-400 hover:text-white">${escapeHtml(nav.privacyPolicy || 'Privacy Policy')}</a>
          <a href="${termsUrl}" class="block py-1 text-slate-400 hover:text-white">${escapeHtml(nav.termsOfService || 'Terms of Service')}</a>
        </div>
        <div id="mobile-lang-selector-mount"></div>
      </div>
    </div>
  </div>`;
}

function buildToolFooter(loc, localeData) {
  const common = localeData.common || {};
  const nav = common.nav || {};
  const brand = common.brand || {};
  const catItems = (localeData.categories && localeData.categories.items) || {};
  const catalog = localeData.catalog || {};

  const tName = (slug, fb) => escapeHtml((catalog[slug] && catalog[slug].name) || fb);
  const tUrl = (slug) => buildRoutePath('tool', slug, loc.code);
  const cUrl = (cat) => buildRoutePath('category', cat, loc.code);
  const catShort = (cat, fb) => escapeHtml((catItems[cat] && catItems[cat].shortName) || fb);

  const aboutUrl = buildRoutePath('core', 'about', loc.code);
  const contactUrl = buildRoutePath('core', 'contact', loc.code);
  const privacyUrl = buildRoutePath('core', 'privacy-policy', loc.code);
  const termsUrl = buildRoutePath('core', 'terms', loc.code);
  const disclaimerUrl = buildRoutePath('core', 'disclaimer', loc.code);

  return `  <!-- Global Footer -->
  <footer class="bg-slate-950 border-t border-slate-800/80 pt-10 pb-8 text-sm text-slate-400">
    <div class="max-w-[1760px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
      
      <!-- Top Branding, Value Prop & Live Status Row -->
      <div class="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-8 border-b border-slate-800/80">
        <div class="max-w-xl space-y-2">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-sm shadow-indigo-600/30">
              <i data-lucide="layers" class="w-4 h-4"></i>
            </div>
            <span class="text-lg font-bold tracking-tight text-white">${escapeHtml(brand.name || 'MultiTools Hub')}</span>
            <span class="px-2 py-0.5 text-xs font-mono font-semibold rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">${escapeHtml(brand.toolsCountCap || '363 Tools')}</span>
          </div>
          <p class="text-xs text-slate-400 leading-relaxed">
            ${escapeHtml(brand.footerTagline || 'Fast, private, 100% client-side web utility platform.')}
          </p>
        </div>

        <!-- Trust Badges & Status -->
        <div class="flex flex-wrap items-center gap-2.5">
          <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300">
            <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span>${escapeHtml(brand.allToolsOperational || 'All 363 Tools Operational')}</span>
          </div>
          <span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300">
            <i data-lucide="shield-check" class="w-3.5 h-3.5 text-emerald-400"></i>
            <span>${escapeHtml(brand.zeroCloudStorage || 'Zero Cloud Storage')}</span>
          </span>
          <span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300">
            <i data-lucide="lock" class="w-3.5 h-3.5 text-indigo-400"></i>
            <span>${escapeHtml(brand.gdprByDesign || 'GDPR by Design')}</span>
          </span>
        </div>
      </div>

      <!-- 6 Directory Columns -->
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 py-8 border-b border-slate-800/80 text-xs">
        
        <div class="space-y-2">
          <p class="font-semibold text-slate-200">${catShort('pdf', 'PDF Suite')} (32)</p>
          <ul class="space-y-1.5 text-slate-400">
            <li><a href="${tUrl('jpg-to-pdf')}" class="hover:text-indigo-400 transition-colors">${tName('jpg-to-pdf', 'JPG to PDF')}</a></li>
            <li><a href="${tUrl('pdf-to-jpg')}" class="hover:text-indigo-400 transition-colors">${tName('pdf-to-jpg', 'PDF to JPG')}</a></li>
            <li><a href="${tUrl('png-to-pdf')}" class="hover:text-indigo-400 transition-colors">${tName('png-to-pdf', 'PNG to PDF')}</a></li>
            <li><a href="${tUrl('pdf-to-png')}" class="hover:text-indigo-400 transition-colors">${tName('pdf-to-png', 'PDF to PNG')}</a></li>
            <li><a href="${tUrl('svg-to-pdf')}" class="hover:text-indigo-400 transition-colors">${tName('svg-to-pdf', 'SVG to PDF')}</a></li>
            <li><a href="${tUrl('html-to-pdf')}" class="hover:text-indigo-400 transition-colors">${tName('html-to-pdf', 'HTML to PDF')}</a></li>
            <li class="pt-1"><a href="${cUrl('pdf')}" class="text-indigo-400 hover:text-indigo-300 font-semibold inline-flex items-center gap-1"><span>${escapeHtml(nav.viewAllPdf || 'View all 32 PDF tools')}</span> <i data-lucide="arrow-right" class="w-3 h-3"></i></a></li>
          </ul>
        </div>

        <div class="space-y-2">
          <p class="font-semibold text-slate-200">${catShort('converters', 'Converters')} (84)</p>
          <ul class="space-y-1.5 text-slate-400">
            <li><a href="${tUrl('csv-to-json')}" class="hover:text-indigo-400 transition-colors">${tName('csv-to-json', 'CSV to JSON')}</a></li>
            <li><a href="${tUrl('json-yaml-converter')}" class="hover:text-indigo-400 transition-colors">${tName('json-yaml-converter', 'JSON to YAML')}</a></li>
            <li><a href="${tUrl('markdown-to-html-previewer')}" class="hover:text-indigo-400 transition-colors">${tName('markdown-to-html-previewer', 'Markdown to HTML')}</a></li>
            <li><a href="${tUrl('base64-text-encoder-decoder')}" class="hover:text-indigo-400 transition-colors">${tName('base64-text-encoder-decoder', 'Base64 Encoder')}</a></li>
            <li><a href="${tUrl('url-encoder-decoder')}" class="hover:text-indigo-400 transition-colors">${tName('url-encoder-decoder', 'URL Encoder')}</a></li>
            <li><a href="${tUrl('time-unit-converter')}" class="hover:text-indigo-400 transition-colors">${tName('time-unit-converter', 'Unit Converter')}</a></li>
            <li class="pt-1"><a href="${cUrl('converters')}" class="text-indigo-400 hover:text-indigo-300 font-semibold inline-flex items-center gap-1"><span>${escapeHtml(nav.viewAllConverters || 'View all 84 converters')}</span> <i data-lucide="arrow-right" class="w-3 h-3"></i></a></li>
          </ul>
        </div>

        <div class="space-y-2">
          <p class="font-semibold text-slate-200">${catShort('developer', 'Developer')} (30)</p>
          <ul class="space-y-1.5 text-slate-400">
            <li><a href="${tUrl('json-formatter-validator')}" class="hover:text-indigo-400 transition-colors">${tName('json-formatter-validator', 'JSON Formatter')}</a></li>
            <li><a href="${tUrl('jwt-payload-decoder')}" class="hover:text-indigo-400 transition-colors">${tName('jwt-payload-decoder', 'JWT Debugger')}</a></li>
            <li><a href="${tUrl('regex-tester')}" class="hover:text-indigo-400 transition-colors">${tName('regex-tester', 'Regex Tester')}</a></li>
            <li><a href="${tUrl('sql-query-formatter')}" class="hover:text-indigo-400 transition-colors">${tName('sql-query-formatter', 'SQL Formatter')}</a></li>
            <li><a href="${tUrl('uuid-nanoid-generator')}" class="hover:text-indigo-400 transition-colors">${tName('uuid-nanoid-generator', 'UUID Generator')}</a></li>
            <li><a href="${tUrl('cron-expression-builder')}" class="hover:text-indigo-400 transition-colors">${tName('cron-expression-builder', 'Cron Job Builder')}</a></li>
            <li class="pt-1"><a href="${cUrl('developer')}" class="text-indigo-400 hover:text-indigo-300 font-semibold inline-flex items-center gap-1"><span>${escapeHtml(nav.viewAllDev || 'View all 30 dev tools')}</span> <i data-lucide="arrow-right" class="w-3 h-3"></i></a></li>
          </ul>
        </div>

        <div class="space-y-2">
          <p class="font-semibold text-slate-200">${catShort('finance', 'Finance & Tax')} (33)</p>
          <ul class="space-y-1.5 text-slate-400">
            <li><a href="${tUrl('vat-reverse-charge-calculator')}" class="hover:text-indigo-400 transition-colors">${tName('vat-reverse-charge-calculator', 'VAT Calculator')}</a></li>
            <li><a href="${tUrl('sales-tax-tip-calculator')}" class="hover:text-indigo-400 transition-colors">${tName('sales-tax-tip-calculator', 'Sales Tax Calculator')}</a></li>
            <li><a href="${tUrl('compound-interest-calculator')}" class="hover:text-indigo-400 transition-colors">${tName('compound-interest-calculator', 'Compound Interest')}</a></li>
            <li><a href="${tUrl('mortgage-loan-calculator')}" class="hover:text-indigo-400 transition-colors">${tName('mortgage-loan-calculator', 'Mortgage Calculator')}</a></li>
            <li><a href="${tUrl('stripe-paypal-fee-calculator')}" class="hover:text-indigo-400 transition-colors">${tName('stripe-paypal-fee-calculator', 'Stripe Fee Calculator')}</a></li>
            <li><a href="${tUrl('invoice-receipt-generator')}" class="hover:text-indigo-400 transition-colors">${tName('invoice-receipt-generator', 'Invoice Generator')}</a></li>
            <li class="pt-1"><a href="${cUrl('finance')}" class="text-indigo-400 hover:text-indigo-300 font-semibold inline-flex items-center gap-1"><span>${escapeHtml(nav.viewAllFinance || 'View all 33 finance tools')}</span> <i data-lucide="arrow-right" class="w-3 h-3"></i></a></li>
          </ul>
        </div>

        <div class="space-y-2">
          <p class="font-semibold text-slate-200">${escapeHtml(nav.otherSuites184 || 'Other Suites (184)')}</p>
          <ul class="space-y-1.5 text-slate-400">
            <li><a href="${cUrl('utility')}" class="hover:text-indigo-400 transition-colors flex items-center justify-between"><span>${catShort('utility', 'Utilities')}</span> <span class="text-[10px] font-mono text-slate-500">84</span></a></li>
            <li><a href="${cUrl('image')}" class="hover:text-indigo-400 transition-colors flex items-center justify-between"><span>${catShort('image', 'Image Tools')}</span> <span class="text-[10px] font-mono text-slate-500">25</span></a></li>
            <li><a href="${cUrl('creator')}" class="hover:text-indigo-400 transition-colors flex items-center justify-between"><span>${catShort('creator', 'Creator')}</span> <span class="text-[10px] font-mono text-slate-500">18</span></a></li>
            <li><a href="${cUrl('text')}" class="hover:text-indigo-400 transition-colors flex items-center justify-between"><span>${catShort('text', 'Text & Lists')}</span> <span class="text-[10px] font-mono text-slate-500">12</span></a></li>
            <li><a href="${cUrl('productivity')}" class="hover:text-indigo-400 transition-colors flex items-center justify-between"><span>${catShort('productivity', 'Productivity')}</span> <span class="text-[10px] font-mono text-slate-500">11</span></a></li>
            <li><a href="${cUrl('usa-lifestyle')}" class="hover:text-indigo-400 transition-colors flex items-center justify-between"><span>${catShort('usa-lifestyle', 'USA Standards')}</span> <span class="text-[10px] font-mono text-slate-500">9</span></a></li>
            <li><a href="${cUrl('seo')}" class="hover:text-indigo-400 transition-colors flex items-center justify-between"><span>${catShort('seo', 'SEO')}</span> <span class="text-[10px] font-mono text-slate-500">9</span></a></li>
            <li><a href="${cUrl('health')}" class="hover:text-indigo-400 transition-colors flex items-center justify-between"><span>${catShort('health', 'Health')}</span> <span class="text-[10px] font-mono text-slate-500">8</span></a></li>
            <li><a href="${cUrl('global')}" class="hover:text-indigo-400 transition-colors flex items-center justify-between"><span>${catShort('global', 'Global Trade')}</span> <span class="text-[10px] font-mono text-slate-500">8</span></a></li>
          </ul>
        </div>

        <div class="space-y-2">
          <p class="font-semibold text-slate-200">${escapeHtml(nav.legalAndTrust || 'Legal & Trust')}</p>
          <ul class="space-y-1.5 text-slate-400">
            <li><a href="${aboutUrl}" class="hover:text-indigo-400 transition-colors">${escapeHtml(nav.aboutBrand || 'About MultiTools Hub')}</a></li>
            <li><a href="${privacyUrl}" class="hover:text-indigo-400 transition-colors">${escapeHtml(nav.privacyGuarantee || 'Privacy Guarantee')}</a></li>
            <li><a href="${privacyUrl}" class="hover:text-indigo-400 transition-colors">${escapeHtml(nav.privacyPolicy || 'Privacy Policy')}</a></li>
            <li><a href="${termsUrl}" class="hover:text-indigo-400 transition-colors">${escapeHtml(nav.termsOfService || 'Terms of Service')}</a></li>
            <li><a href="${disclaimerUrl}" class="hover:text-indigo-400 transition-colors">${escapeHtml(nav.disclaimer || 'Disclaimer')}</a></li>
            <li><a href="${contactUrl}" class="hover:text-indigo-400 transition-colors">${escapeHtml(nav.contactSupport || 'Contact Support')}</a></li>
          </ul>
        </div>

      </div>

      <!-- Bottom Meta Copyright Strip -->
      <div class="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <p>${escapeHtml(brand.copyright || '© 2026 MultiTools Hub')} · ${escapeHtml(brand.copyrightSub || 'Client-side processing · Local device execution.')}</p>
        <div class="flex items-center gap-6">
          <a href="${privacyUrl}" class="hover:text-slate-300 transition-colors">${escapeHtml(nav.privacy || 'Privacy')}</a>
          <a href="${termsUrl}" class="hover:text-slate-300 transition-colors">${escapeHtml(nav.terms || 'Terms')}</a>
          <a href="${disclaimerUrl}" class="hover:text-slate-300 transition-colors">${escapeHtml(nav.disclaimer || 'Disclaimer')}</a>
          <a href="/sitemap.xml" target="_blank" class="hover:text-slate-300 transition-colors">${escapeHtml(nav.sitemap || 'Sitemap')}</a>
        </div>
      </div>

    </div>
  </footer>`;
}

module.exports = {
  buildToolHeaderAndDrawer,
  buildToolFooter
};
