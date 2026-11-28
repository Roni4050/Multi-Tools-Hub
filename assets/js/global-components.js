/**
 * MultiTools Hub — Global Header & Footer Components
 * Senior UI/UX + Frontend Architecture
 * Version: 2.0 | Premium Production Build
 *
 * Design System:
 *   - Brand: Indigo-600 (#4f46e5) primary, Slate-950 (#0b0f19) canvas
 *   - Typography: Plus Jakarta Sans (body), JetBrains Mono (data/badges)
 *   - Accent: Amber-500 for bookmarks, Emerald-400 for status indicators
 *   - Motion: 150ms ease-out for micro-interactions, 300ms for drawers
 *
 * Usage:
 *   Include this script before </body>. It auto-detects the page root path
 *   and injects the header + footer into #global-header and #global-footer.
 *   Falls back gracefully if those IDs don't exist.
 */

(function () {
  'use strict';

  /* ─────────────────────────────────────────────────────────────
     1. PATH HELPER  — works from /, /index.html, /blog/, and /tools/
  ───────────────────────────────────────────────────────────── */
  const isSubdir = window.location.pathname.includes('/tools/') || window.location.pathname.includes('/blog/');
  const ROOT = (window.location.protocol === 'file:') ? (isSubdir ? '../' : './') : '/';
  const BLOG_HREF = (window.location.protocol === 'file:') ? (isSubdir ? '../blog' : './blog') : '/blog';

  /* ─────────────────────────────────────────────────────────────
     2. MEGA-MENU DATA
  ───────────────────────────────────────────────────────────── */
  const NAV_MENUS = [
    {
      id: 'pdf',
      label: 'PDF Suite',
      count: 32,
      icon: 'file-text',
      color: 'text-rose-400',
      tagline: '100% In-Browser PDF Processing',
      cols: 3,
      items: [
        ['AVIF to PDF', 'tools/avif-to-pdf'],
        ['BMP to PDF', 'tools/bmp-to-pdf'],
        ['GIF to PDF', 'tools/gif-to-pdf'],
        ['HEIC to PDF', 'tools/heic-to-pdf'],
        ['HTML to PDF', 'tools/html-to-pdf'],
        ['ICO to PDF', 'tools/ico-to-pdf'],
        ['ICS to PDF', 'tools/ics-to-pdf'],
        ['JPG to PDF', 'tools/jpg-to-pdf'],
        ['LaTeX to PDF', 'tools/latex-to-pdf'],
        ['LOG to PDF', 'tools/log-to-pdf'],
        ['Markdown to PDF', 'tools/markdown-to-pdf'],
        ['PDF to AVIF', 'tools/pdf-to-avif'],
        ['PDF to BMP', 'tools/pdf-to-bmp'],
        ['PDF to GIF', 'tools/pdf-to-gif'],
        ['PDF to ICO', 'tools/pdf-to-ico'],
        ['PDF to JPG', 'tools/pdf-to-jpg'],
        ['PDF to Markdown', 'tools/pdf-to-markdown'],
        ['PDF to PNG', 'tools/pdf-to-png'],
        ['PDF to SRT', 'tools/pdf-to-srt'],
        ['PDF to SVG', 'tools/pdf-to-svg'],
        ['PDF to TIFF', 'tools/pdf-to-tiff'],
        ['PDF to TXT', 'tools/pdf-to-txt'],
        ['PDF to WebP', 'tools/pdf-to-webp'],
        ['PNG to PDF', 'tools/png-to-pdf'],
        ['RSS to PDF', 'tools/rss-to-pdf'],
        ['SRT to PDF', 'tools/srt-to-pdf'],
        ['SVG to PDF', 'tools/svg-to-pdf'],
        ['TIFF to PDF', 'tools/tiff-to-pdf'],
        ['TXT to PDF', 'tools/txt-to-pdf'],
        ['VCF to PDF', 'tools/vcf-to-pdf'],
        ['VTT to PDF', 'tools/vtt-to-pdf'],
        ['WebP to PDF', 'tools/webp-to-pdf'],
      ],
      viewAllLabel: 'Browse all 32 PDF tools',
      viewAllHref: 'index.html#category=pdf',
      viewAllCategory: 'pdf',
      width: 'w-[680px]',
    },
    {
      id: 'converters',
      label: 'Converters',
      count: 84,
      icon: 'refresh-cw',
      color: 'text-sky-400',
      tagline: 'Images • Units • Time • Formatting',
      cols: 4,
      items: [
        ['Angle Converter', 'tools/angle-converter'],
        ['Area Converter', 'tools/area-converter'],
        ['AVIF to BMP', 'tools/avif-to-bmp'],
        ['AVIF to GIF', 'tools/avif-to-gif'],
        ['AVIF to JPG', 'tools/avif-to-jpg'],
        ['AVIF to PNG', 'tools/avif-to-png'],
        ['AVIF to WebP', 'tools/avif-to-webp'],
        ['BMP to AVIF', 'tools/bmp-to-avif'],
        ['BMP to GIF', 'tools/bmp-to-gif'],
        ['BMP to JPG', 'tools/bmp-to-jpg'],
        ['BMP to TIFF', 'tools/bmp-to-tiff'],
        ['CSV to JSON', 'tools/csv-to-json'],
        ['Energy Converter', 'tools/energy-converter'],
        ['GIF to TIFF', 'tools/gif-to-tiff'],
        ['HEIC to BMP', 'tools/heic-to-bmp'],
        ['HEIC to ICO', 'tools/heic-to-ico'],
        ['HEIC to WebP', 'tools/heic-to-webp'],
        ['JPG to AVIF', 'tools/jpg-to-avif'],
        ['JPG to BMP', 'tools/jpg-to-bmp'],
        ['JPG to GIF', 'tools/jpg-to-gif'],
        ['JPG to ICO', 'tools/jpg-to-ico'],
        ['JPG to PNG', 'tools/jpg-to-png'],
        ['JPG to WebP', 'tools/jpg-to-webp'],
        ['JSON to YAML', 'tools/json-yaml-converter'],
        ['Length Converter', 'tools/length-converter'],
        ['Live Currency', 'tools/live-currency-converter'],
        ['Number Base Converter', 'tools/number-base-converter'],
        ['PNG to AVIF', 'tools/png-to-avif'],
        ['PNG to BMP', 'tools/png-to-bmp'],
        ['PNG to GIF', 'tools/png-to-gif'],
        ['PNG to ICO', 'tools/png-to-ico'],
        ['PNG to JPG', 'tools/png-to-jpg'],
        ['PNG to WebP', 'tools/png-to-webp'],
        ['Pressure Converter', 'tools/pressure-converter'],
        ['PX to REM', 'tools/px-to-rem-converter'],
        ['Roman Numerals', 'tools/roman-numeral-converter'],
        ['Speed Converter', 'tools/speed-converter'],
        ['SVG to AVIF', 'tools/svg-to-avif'],
        ['SVG to JPG', 'tools/svg-to-jpg'],
        ['SVG to PNG', 'tools/svg-to-png'],
        ['SVG to WebP', 'tools/svg-to-webp'],
        ['Temperature Converter', 'tools/temperature-converter'],
        ['TIFF to JPG', 'tools/tiff-to-jpg'],
        ['URL Encoder/Decoder', 'tools/url-encoder-decoder'],
        ['Volume Converter', 'tools/volume-converter'],
        ['WebP to JPG', 'tools/webp-to-jpg'],
        ['WebP to PNG', 'tools/webp-to-png'],
        ['Weight Converter', 'tools/weight-mass-converter'],
      ],
      viewAllLabel: 'Browse all 84 converters',
      viewAllHref: 'index.html#category=converters',
      viewAllCategory: 'converters',
      width: 'w-[920px]',
    },
    {
      id: 'developer',
      label: 'Developer',
      count: 30,
      icon: 'code-2',
      color: 'text-emerald-400',
      tagline: 'JSON • JWT • Regex • SQL • Hashing',
      cols: 3,
      items: [
        ['JSON Formatter', 'tools/json-formatter-validator'],
        ['JWT Debugger', 'tools/jwt-debugger-decoder'],
        ['Regex Tester', 'tools/regex-tester'],
        ['SQL Formatter', 'tools/sql-query-formatter'],
        ['UUID Generator', 'tools/uuid-nanoid-generator'],
        ['Cron Job Builder', 'tools/cron-expression-builder'],
        ['HTML Entities', 'tools/html-entities-encoder-decoder'],
        ['Base64 Encoder', 'tools/base64-text-encoder-decoder'],
        ['Base64 to Image', 'tools/base64-to-image'],
        ['Binary/Hex/Oct', 'tools/binary-octal-hex-translator'],
        ['CIDR Calculator', 'tools/cidr-ipv4-calculator'],
        ['Color Contrast Checker', 'tools/color-contrast-checker'],
        ['CORS Header Explainer', 'tools/cors-header-explainer'],
        ['CSP Header Builder', 'tools/csp-header-builder'],
        ['HTTP Status Codes', 'tools/http-status-codes'],
        ['Dummy User JSON', 'tools/dummy-user-json-generator'],
        ['Markdown Previewer', 'tools/markdown-to-html-previewer'],
        ['Browser Storage Inspector', 'tools/browser-storage-inspector'],
        ['JWT Claim Inspector', 'tools/jwt-expiry-claim-inspector'],
        ['MAC Address Lookup', 'tools/mac-address-formatter-lookup'],
        ['Sitemap Generator', 'tools/xml-sitemap-generator'],
        ['Unix Timestamp', 'tools/unix-timestamp-converter'],
        ['User Agent', 'tools/user-agent-inspector'],
        ['UTM Builder', 'tools/utm-campaign-url-builder'],
        ['XML Formatter', 'tools/xml-formatter-validator'],
      ],
      viewAllLabel: 'Browse all 30 dev tools',
      viewAllHref: 'index.html#category=developer',
      viewAllCategory: 'developer',
      width: 'w-[720px]',
    },
    {
      id: 'more',
      label: 'More Suites',
      count: 247,
      icon: 'grid-3x3',
      color: 'text-violet-400',
      tagline: '11 Specialized Suites',
      isCategoryMenu: true,
      categories: [
        { label: 'Utilities', count: 84, cat: 'utility' },
        { label: 'Image Tools', count: 25, cat: 'image' },
        { label: 'Finance & Tax', count: 33, cat: 'finance' },
        { label: 'Creator', count: 18, cat: 'creator' },
        { label: 'Productivity', count: 11, cat: 'productivity' },
        { label: 'SEO', count: 9, cat: 'seo' },
        { label: 'USA Standards', count: 9, cat: 'usa-lifestyle' },
        { label: 'Health & Fitness', count: 8, cat: 'health' },
        { label: 'Global Trade', count: 8, cat: 'global' },
        { label: 'Text & Lists', count: 12, cat: 'text' },
      ],
      width: 'w-[480px]',
    },
  ];

  /* ─────────────────────────────────────────────────────────────
     3. HEADER HTML BUILDER
  ───────────────────────────────────────────────────────────── */
  function buildMegaMenuItems(menu) {
    if (menu.isCategoryMenu) {
      return menu.categories.map(c => `
        <a href="${ROOT}?category=${c.cat}#category=${c.cat}"
           data-category="${c.cat}"
           class="gmm-cat-item flex items-center justify-between p-2.5 rounded-xl hover:bg-white/5 transition-colors group/cat cursor-pointer">
          <span class="text-sm text-slate-300 group-hover/cat:text-white font-medium transition-colors">${c.label}</span>
          <span class="text-[11px] font-mono text-slate-500 group-hover/cat:text-slate-400 transition-colors tabular-nums">${c.count}</span>
        </a>`).join('');
    }

    const colClass = menu.cols === 4 ? 'grid-cols-2 md:grid-cols-4' : menu.cols === 3 ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-2';
    const textSize = menu.cols === 4 ? 'text-[11px]' : 'text-xs';
    const paddingSize = menu.cols === 4 ? 'p-1.5' : 'p-2';

    const items = menu.items.map(([label, href]) => `
      <a href="${ROOT}${href}"
         class="flex items-center gap-2 ${paddingSize} rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors group/item truncate"
         title="${label}">
        <i data-lucide="${menu.icon}" class="w-3.5 h-3.5 ${menu.color} flex-shrink-0 opacity-70 group-hover/item:opacity-100 transition-opacity"></i>
        <span class="${textSize} font-medium truncate">${label}</span>
      </a>`).join('');

    return `<div class="grid ${colClass} gap-x-2 gap-y-0.5 max-h-[58vh] overflow-y-auto pr-1 custom-scrollbar">${items}</div>`;
  }

  function buildDesktopMegaMenus() {
    return NAV_MENUS.map((menu, i) => {
      const alignClass = i === 0 ? 'left-0' : i === NAV_MENUS.length - 1 ? 'right-0' : 'left-1/2 -translate-x-1/2';
      const itemsHTML = buildMegaMenuItems(menu);
      const footerHTML = menu.isCategoryMenu
        ? `<div class="mt-3 pt-3 border-t border-white/5 flex items-center justify-between">
             <span class="text-xs text-slate-500">${menu.count} tools across 11 suites</span>
             <a href="${ROOT}?category=all#category=all"
                data-category="all"
                class="gmm-cat-item text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors">
               <span>Browse All 363</span>
               <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
             </a>
           </div>`
        : `<div class="mt-3 pt-3 border-t border-white/5 flex items-center justify-between">
             <span class="text-xs text-slate-500">${menu.tagline}</span>
             <a href="${ROOT}?category=${menu.viewAllCategory}#category=${menu.viewAllCategory}"
                data-category="${menu.viewAllCategory}"
                class="gmm-view-all text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1.5 transition-colors">
               <span>${menu.viewAllLabel}</span>
               <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
             </a>
           </div>`;

      return `
        <div class="gmm-trigger relative" data-menu-id="${menu.id}">
          <button type="button" class="gmm-btn flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 xl:py-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/5 text-[13px] xl:text-sm font-semibold transition-all duration-150" aria-expanded="false" aria-haspopup="true">
            <i data-lucide="${menu.icon}" class="w-4 h-4 ${menu.color}"></i>
            <span>${menu.label} <span class="font-mono text-slate-500 font-normal text-xs">(${menu.count})</span></span>
            <i data-lucide="chevron-down" class="w-3.5 h-3.5 text-slate-500 gmm-chevron transition-transform duration-200"></i>
          </button>

          <div class="gmm-panel absolute ${alignClass} top-full pt-2 opacity-0 invisible scale-[0.98] translate-y-1 transition-all duration-200 z-[200]">
            <div class="${menu.width} max-w-[calc(100vw-2rem)] gmm-card p-5 rounded-2xl">
              <div class="flex items-center justify-between pb-3 mb-3 border-b border-white/5">
                <div class="flex items-center gap-2.5">
                  <i data-lucide="${menu.icon}" class="w-4 h-4 ${menu.color}"></i>
                  <span class="text-sm font-semibold text-white">${menu.label}</span>
                  <span class="gmm-badge px-2 py-0.5 text-[10px] font-mono font-semibold rounded-md">${menu.count} Tools</span>
                </div>
                <span class="text-xs text-slate-500 font-mono">${menu.isCategoryMenu ? '11 Suites' : menu.tagline}</span>
              </div>
              ${itemsHTML}
              ${footerHTML}
            </div>
          </div>
        </div>`;
    }).join('\n');
  }

  function buildMobileMenuSections() {
    const sections = [
      { label: 'Home', icon: 'home', href: `${ROOT}index.html`, isActive: true },
    ];

    const categories = [
      { label: 'PDF Suite', count: 32, icon: 'file-text', color: 'text-rose-400', cat: 'pdf' },
      { label: 'Converters', count: 84, icon: 'refresh-cw', color: 'text-sky-400', cat: 'converters' },
      { label: 'Developer', count: 30, icon: 'code-2', color: 'text-emerald-400', cat: 'developer' },
      { label: 'Utilities', count: 84, icon: 'wrench', color: 'text-orange-400', cat: 'utility' },
      { label: 'Finance & Tax', count: 33, icon: 'calculator', color: 'text-yellow-400', cat: 'finance' },
      { label: 'Creator', count: 18, icon: 'palette', color: 'text-pink-400', cat: 'creator' },
      { label: 'Image Tools', count: 25, icon: 'image', color: 'text-cyan-400', cat: 'image' },
      { label: 'SEO', count: 9, icon: 'search', color: 'text-lime-400', cat: 'seo' },
      { label: 'Health', count: 8, icon: 'heart-pulse', color: 'text-red-400', cat: 'health' },
      { label: 'Text & Lists', count: 12, icon: 'type', color: 'text-purple-400', cat: 'text' },
    ];

    const catHTML = categories.map(c => `
      <a href="${ROOT}?category=${c.cat}#category=${c.cat}"
         data-category="${c.cat}"
         class="gm-cat-link flex items-center justify-between py-2.5 px-3 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white transition-colors cursor-pointer">
        <div class="flex items-center gap-3">
          <i data-lucide="${c.icon}" class="w-4 h-4 ${c.color} flex-shrink-0"></i>
          <span class="text-sm font-medium">${c.label}</span>
        </div>
        <span class="text-[10px] font-mono text-slate-600 tabular-nums">${c.count}</span>
      </a>`).join('');

    return `
      <div class="mb-5">
        <a href="${ROOT}index.html" class="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 font-semibold text-sm">
          <i data-lucide="home" class="w-4 h-4"></i>
          <span>Home</span>
        </a>
      </div>

      <div class="mb-5">
        <button type="button" id="mm-saved-mobile" class="saved-tools-trigger w-full flex items-center justify-between py-2.5 px-3 rounded-xl bg-amber-500/10 hover:bg-amber-500/15 text-amber-400 font-semibold text-sm transition-colors">
          <div class="flex items-center gap-2.5">
            <i data-lucide="bookmark" class="w-4 h-4 text-amber-500"></i>
            <span>Saved Tools</span>
          </div>
          <span class="saved-tools-count-badge px-2 py-0.5 text-[10px] font-mono font-bold rounded-full bg-amber-500 text-slate-950" style="display:none;">0</span>
        </button>
      </div>

      <div class="mb-2">
        <p class="text-[10px] font-mono font-semibold text-slate-600 uppercase tracking-widest px-3 mb-2">Tool Categories</p>
        <div class="space-y-0.5">
          ${catHTML}
        </div>
      </div>

      <div class="mt-5 pt-5 border-t border-white/5 space-y-0.5">
        <p class="text-[10px] font-mono font-semibold text-slate-600 uppercase tracking-widest px-3 mb-2">Pages</p>
        <a href="${BLOG_HREF}" class="flex items-center gap-3 py-2.5 px-3 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white transition-colors">
          <i data-lucide="book-open" class="w-4 h-4 text-indigo-400 flex-shrink-0"></i>
          <span class="text-sm font-medium">Guides & Blog</span>
        </a>
        <a href="${ROOT}about" class="flex items-center gap-3 py-2.5 px-3 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white transition-colors">
          <i data-lucide="info" class="w-4 h-4 text-indigo-400 flex-shrink-0"></i>
          <span class="text-sm font-medium">About</span>
        </a>
        <a href="${ROOT}contact" class="flex items-center gap-3 py-2.5 px-3 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white transition-colors">
          <i data-lucide="mail" class="w-4 h-4 text-indigo-400 flex-shrink-0"></i>
          <span class="text-sm font-medium">Contact Support</span>
        </a>
      </div>`;
  }

  function buildHeader() {
    return `
<!-- ═══════════════════════════════════════════════════════
     GLOBAL HEADER v2.0 — MultiTools Hub
═══════════════════════════════════════════════════════ -->
<header id="site-header" class="gh-header sticky top-0 z-[150]" role="banner">

  <!-- Top announcement bar (can be hidden via JS) -->
  <div id="gh-announce" class="gh-announce-bar hidden">
    <div class="max-w-[1760px] mx-auto px-4 h-9 flex items-center justify-center gap-3 text-xs text-slate-300">
      <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0"></span>
      <span>363 free in-browser tools — zero uploads, zero tracking, 100% private.</span>
      <button type="button" id="gh-announce-close" class="ml-2 text-slate-500 hover:text-white transition-colors p-0.5" title="Dismiss">
        <i data-lucide="x" class="w-3.5 h-3.5"></i>
      </button>
    </div>
  </div>

  <!-- ── Main Nav Bar ── -->
  <div class="gh-nav-bar">
    <div class="gh-nav-inner w-full max-w-[1760px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 h-[68px] flex items-center justify-between gap-4">

      <!-- Brand Lockup -->
      <a href="${ROOT}index.html" class="gh-logo flex items-center gap-3 flex-shrink-0 group" aria-label="MultiTools Hub — Home">
        <div class="gh-logo-icon w-10 h-10 rounded-xl flex items-center justify-center text-white relative overflow-hidden flex-shrink-0">
          <i data-lucide="layers" class="w-5 h-5 relative z-10"></i>
        </div>
        <div class="flex items-center gap-2.5">
          <span class="text-[17px] font-bold tracking-tight text-white group-hover:text-indigo-300 transition-colors duration-150">MultiTools Hub</span>
          <span class="gh-tool-badge hidden sm:inline-flex items-center px-2 py-0.5 text-[10px] font-mono font-semibold rounded-md">363 Tools</span>
        </div>
      </a>

      <!-- Desktop Navigation -->
      <nav class="gh-nav-desktop hidden lg:flex items-center gap-0.5 xl:gap-1 text-[13px] xl:text-sm font-semibold text-slate-300" aria-label="Main Navigation">

        <a href="${ROOT}index.html" class="gh-nav-link px-2.5 xl:px-3 py-1.5 xl:py-2 rounded-xl transition-all duration-150">
          Home
        </a>

        ${buildDesktopMegaMenus()}

        <a href="${BLOG_HREF}" class="gh-nav-link px-2.5 xl:px-3 py-1.5 xl:py-2 rounded-xl transition-all duration-150">
          Blog
        </a>
        <a href="${ROOT}about" class="gh-nav-link px-2.5 xl:px-3 py-1.5 xl:py-2 rounded-xl transition-all duration-150">
          About
        </a>
        <a href="${ROOT}contact" class="gh-nav-link px-2.5 xl:px-3 py-1.5 xl:py-2 rounded-xl transition-all duration-150">
          Contact
        </a>
      </nav>

      <!-- Right-side Controls -->
      <div class="flex items-center gap-2.5 flex-shrink-0">

        <!-- Bookmarks -->
        <button type="button" id="gh-bookmark-btn" class="saved-tools-trigger gh-ctrl-btn flex items-center gap-2 text-sm transition-all duration-150" title="Saved bookmarks">
          <i data-lucide="bookmark" class="w-4 h-4 text-amber-400"></i>
          <span class="hidden md:inline font-semibold text-slate-300">Saved</span>
          <span class="saved-tools-count-badge gh-bookmark-count px-1.5 py-0.5 text-[10px] font-mono font-bold rounded-full bg-amber-500 text-slate-950" style="display:none;">0</span>
        </button>

        <!-- GitHub -->
        <a href="https://github.com/Roni4050" target="_blank" rel="noopener noreferrer"
           class="hidden sm:inline-flex gh-ctrl-btn items-center gap-2 text-sm font-semibold transition-all duration-150" title="GitHub Repository">
          <svg class="w-4 h-4 fill-current text-slate-400" viewBox="0 0 24 24" aria-hidden="true">
            <path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clip-rule="evenodd"/>
          </svg>
          <span class="text-slate-300">GitHub</span>
        </a>

        <!-- Mobile Hamburger -->
        <button type="button" id="gh-mobile-open" class="gh-mobile-toggle gh-ctrl-btn p-2 transition-all duration-150" title="Open Menu" aria-label="Open navigation menu" aria-expanded="false">
          <i data-lucide="menu" class="w-5 h-5 text-slate-300"></i>
        </button>

      </div>
    </div>
  </div>

  <!-- Progress bar (page scroll indicator) -->
  <div id="gh-progress" class="gh-progress-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-label="Reading progress"></div>

</header>

<!-- ───────────────────────────────────────────────────────
     MOBILE DRAWER
─────────────────────────────────────────────────────── -->
<div id="gm-backdrop" class="gm-backdrop fixed inset-0 z-[160] bg-slate-950/80 backdrop-blur-sm hidden" aria-hidden="true"></div>

<aside id="gm-drawer" class="gm-drawer fixed top-0 right-0 z-[170] h-full w-80 max-w-[88vw] flex flex-col transform translate-x-full" role="dialog" aria-modal="true" aria-label="Navigation Menu">

  <!-- Drawer Header -->
  <div class="flex items-center justify-between p-5 border-b border-white/5 flex-shrink-0">
    <a href="${ROOT}index.html" class="flex items-center gap-2.5">
      <div class="w-8 h-8 rounded-xl gm-logo-icon flex items-center justify-center text-white flex-shrink-0">
        <i data-lucide="layers" class="w-4 h-4"></i>
      </div>
      <span class="font-bold text-white text-base">MultiTools Hub</span>
    </a>
    <button type="button" id="gm-close" class="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors" title="Close menu" aria-label="Close navigation">
      <i data-lucide="x" class="w-5 h-5"></i>
    </button>
  </div>

  <!-- Drawer Body (scrollable) -->
  <div class="flex-1 overflow-y-auto p-4 custom-scrollbar">
    ${buildMobileMenuSections()}
  </div>

  <!-- Drawer Footer -->
  <div class="flex-shrink-0 p-4 border-t border-white/5">
    <div class="flex items-center gap-2 justify-center">
      <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
      <span class="text-xs text-slate-500">All 363 tools operational</span>
      <span class="w-1.5 h-1.5 rounded-full bg-indigo-400 ml-1"></span>
      <span class="text-xs text-slate-500">Zero-upload</span>
    </div>
  </div>

</aside>`;
  }

  /* ─────────────────────────────────────────────────────────────
     4. FOOTER HTML BUILDER
  ───────────────────────────────────────────────────────────── */
  function buildFooter() {
    return `
<!-- ═══════════════════════════════════════════════════════
     GLOBAL FOOTER v2.0 — MultiTools Hub
═══════════════════════════════════════════════════════ -->
<footer id="site-footer" class="gf-footer" role="contentinfo">

  <!-- Top Trust Strip -->
  <div class="gf-trust-strip border-b border-white/5">
    <div class="max-w-[1760px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 py-5">
      <div class="flex flex-wrap items-center justify-center gap-3 md:gap-5">
        <div class="gf-trust-pill flex items-center gap-2 px-4 py-2 rounded-full text-xs text-slate-300 font-medium">
          <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse flex-shrink-0"></span>
          <span>All 363 Tools Operational</span>
        </div>
        <div class="gf-trust-pill flex items-center gap-2 px-4 py-2 rounded-full text-xs text-slate-300 font-medium">
          <i data-lucide="shield-check" class="w-3.5 h-3.5 text-emerald-400 flex-shrink-0"></i>
          <span>Zero Cloud Storage</span>
        </div>
        <div class="gf-trust-pill flex items-center gap-2 px-4 py-2 rounded-full text-xs text-slate-300 font-medium">
          <i data-lucide="lock" class="w-3.5 h-3.5 text-indigo-400 flex-shrink-0"></i>
          <span>GDPR by Design</span>
        </div>
        <div class="gf-trust-pill flex items-center gap-2 px-4 py-2 rounded-full text-xs text-slate-300 font-medium">
          <i data-lucide="cpu" class="w-3.5 h-3.5 text-sky-400 flex-shrink-0"></i>
          <span>WebAssembly Powered</span>
        </div>
      </div>
    </div>
  </div>

  <!-- Main Footer Body -->
  <div class="max-w-[1760px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 pt-14 pb-10">

    <!-- Brand & Description -->
    <div class="flex flex-col lg:flex-row items-start gap-10 lg:gap-16 pb-12 border-b border-white/5">

      <!-- Brand Column -->
      <div class="flex-shrink-0 max-w-xs">
        <a href="${ROOT}index.html" class="inline-flex items-center gap-3 mb-4 group">
          <div class="gf-logo-icon w-10 h-10 rounded-xl flex items-center justify-center text-white flex-shrink-0">
            <i data-lucide="layers" class="w-5 h-5"></i>
          </div>
          <div>
            <span class="block text-lg font-bold text-white group-hover:text-indigo-300 transition-colors leading-tight">MultiTools Hub</span>
            <span class="text-[10px] font-mono text-slate-500">multitoolshub.de5.net</span>
          </div>
        </a>
        <p class="text-sm text-slate-500 leading-relaxed">
          363 free, in-browser utilities for creators & professionals. All processing happens on your device — no uploads, no accounts, no tracking.
        </p>
        <div class="mt-5 flex items-center gap-3">
          <a href="https://github.com/Roni4050" target="_blank" rel="noopener noreferrer"
             class="gf-social-btn flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-150">
            <svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clip-rule="evenodd"/>
            </svg>
            <span>GitHub</span>
          </a>
          <a href="${ROOT}contact"
             class="gf-social-btn flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-150">
            <i data-lucide="mail" class="w-3.5 h-3.5"></i>
            <span>Contact</span>
          </a>
        </div>
      </div>

      <!-- Footer Link Grid -->
      <div class="flex-1 w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">

        <!-- PDF & Images -->
        <div class="space-y-3">
          <div class="flex items-center gap-2">
            <i data-lucide="file-text" class="w-3.5 h-3.5 text-rose-400 flex-shrink-0"></i>
            <p class="text-xs font-semibold text-slate-200 uppercase tracking-wider">PDF Suite</p>
          </div>
          <ul class="space-y-2">
            <li><a href="${ROOT}tools/jpg-to-pdf" class="gf-link text-xs text-slate-500 hover:text-slate-200 transition-colors">JPG to PDF</a></li>
            <li><a href="${ROOT}tools/pdf-to-jpg" class="gf-link text-xs text-slate-500 hover:text-slate-200 transition-colors">PDF to JPG</a></li>
            <li><a href="${ROOT}tools/png-to-pdf" class="gf-link text-xs text-slate-500 hover:text-slate-200 transition-colors">PNG to PDF</a></li>
            <li><a href="${ROOT}tools/pdf-to-png" class="gf-link text-xs text-slate-500 hover:text-slate-200 transition-colors">PDF to PNG</a></li>
            <li><a href="${ROOT}tools/svg-to-pdf" class="gf-link text-xs text-slate-500 hover:text-slate-200 transition-colors">SVG to PDF</a></li>
            <li><a href="${ROOT}tools/html-to-pdf" class="gf-link text-xs text-slate-500 hover:text-slate-200 transition-colors">HTML to PDF</a></li>
            <li>
              <a href="${ROOT}index.html#category=pdf"
                 onclick="if(typeof window.filterByCategory==='function'&&!window.location.pathname.includes('/tools/')){event.preventDefault();window.filterByCategory('pdf');}"
                 class="text-xs font-semibold text-indigo-400 hover:text-indigo-300 inline-flex items-center gap-1 transition-colors">
                <span>All 32 PDF tools</span>
                <i data-lucide="arrow-right" class="w-3 h-3"></i>
              </a>
            </li>
          </ul>
        </div>

        <!-- Converters -->
        <div class="space-y-3">
          <div class="flex items-center gap-2">
            <i data-lucide="refresh-cw" class="w-3.5 h-3.5 text-sky-400 flex-shrink-0"></i>
            <p class="text-xs font-semibold text-slate-200 uppercase tracking-wider">Converters</p>
          </div>
          <ul class="space-y-2">
            <li><a href="${ROOT}tools/csv-to-json" class="gf-link text-xs text-slate-500 hover:text-slate-200 transition-colors">CSV to JSON</a></li>
            <li><a href="${ROOT}tools/json-yaml-converter" class="gf-link text-xs text-slate-500 hover:text-slate-200 transition-colors">JSON to YAML</a></li>
            <li><a href="${ROOT}tools/base64-text-encoder-decoder" class="gf-link text-xs text-slate-500 hover:text-slate-200 transition-colors">Base64 Encoder</a></li>
            <li><a href="${ROOT}tools/url-encoder-decoder" class="gf-link text-xs text-slate-500 hover:text-slate-200 transition-colors">URL Encoder</a></li>
            <li><a href="${ROOT}tools/live-currency-converter" class="gf-link text-xs text-slate-500 hover:text-slate-200 transition-colors">Currency Converter</a></li>
            <li><a href="${ROOT}tools/temperature-converter" class="gf-link text-xs text-slate-500 hover:text-slate-200 transition-colors">Temperature</a></li>
            <li>
              <a href="${ROOT}index.html#category=converters"
                 onclick="if(typeof window.filterByCategory==='function'&&!window.location.pathname.includes('/tools/')){event.preventDefault();window.filterByCategory('converters');}"
                 class="text-xs font-semibold text-indigo-400 hover:text-indigo-300 inline-flex items-center gap-1 transition-colors">
                <span>All 84 converters</span>
                <i data-lucide="arrow-right" class="w-3 h-3"></i>
              </a>
            </li>
          </ul>
        </div>

        <!-- Developer -->
        <div class="space-y-3">
          <div class="flex items-center gap-2">
            <i data-lucide="code-2" class="w-3.5 h-3.5 text-emerald-400 flex-shrink-0"></i>
            <p class="text-xs font-semibold text-slate-200 uppercase tracking-wider">Developer</p>
          </div>
          <ul class="space-y-2">
            <li><a href="${ROOT}tools/json-formatter-validator" class="gf-link text-xs text-slate-500 hover:text-slate-200 transition-colors">JSON Formatter</a></li>
            <li><a href="${ROOT}tools/jwt-debugger-decoder" class="gf-link text-xs text-slate-500 hover:text-slate-200 transition-colors">JWT Debugger</a></li>
            <li><a href="${ROOT}tools/regex-tester" class="gf-link text-xs text-slate-500 hover:text-slate-200 transition-colors">Regex Tester</a></li>
            <li><a href="${ROOT}tools/uuid-nanoid-generator" class="gf-link text-xs text-slate-500 hover:text-slate-200 transition-colors">UUID Generator</a></li>
            <li><a href="${ROOT}tools/password-generator" class="gf-link text-xs text-slate-500 hover:text-slate-200 transition-colors">Password Generator</a></li>
            <li><a href="${ROOT}tools/cron-expression-builder" class="gf-link text-xs text-slate-500 hover:text-slate-200 transition-colors">Cron Builder</a></li>
            <li>
              <a href="${ROOT}index.html#category=developer"
                 onclick="if(typeof window.filterByCategory==='function'&&!window.location.pathname.includes('/tools/')){event.preventDefault();window.filterByCategory('developer');}"
                 class="text-xs font-semibold text-indigo-400 hover:text-indigo-300 inline-flex items-center gap-1 transition-colors">
                <span>All 30 dev tools</span>
                <i data-lucide="arrow-right" class="w-3 h-3"></i>
              </a>
            </li>
          </ul>
        </div>

        <!-- Finance & Creator -->
        <div class="space-y-3">
          <div class="flex items-center gap-2">
            <i data-lucide="calculator" class="w-3.5 h-3.5 text-yellow-400 flex-shrink-0"></i>
            <p class="text-xs font-semibold text-slate-200 uppercase tracking-wider">Finance</p>
          </div>
          <ul class="space-y-2">
            <li><a href="${ROOT}tools/vat-reverse-charge-calculator" class="gf-link text-xs text-slate-500 hover:text-slate-200 transition-colors">VAT Calculator</a></li>
            <li><a href="${ROOT}tools/compound-interest-calculator" class="gf-link text-xs text-slate-500 hover:text-slate-200 transition-colors">Compound Interest</a></li>
            <li><a href="${ROOT}tools/mortgage-loan-calculator" class="gf-link text-xs text-slate-500 hover:text-slate-200 transition-colors">Mortgage Calculator</a></li>
            <li><a href="${ROOT}tools/invoice-receipt-generator" class="gf-link text-xs text-slate-500 hover:text-slate-200 transition-colors">Invoice Generator</a></li>
            <li><a href="${ROOT}tools/stripe-paypal-fee-calculator" class="gf-link text-xs text-slate-500 hover:text-slate-200 transition-colors">Stripe Fee Calc</a></li>
            <li><a href="${ROOT}tools/freelance-rate-calculator" class="gf-link text-xs text-slate-500 hover:text-slate-200 transition-colors">Freelance Rate</a></li>
            <li>
              <a href="${ROOT}index.html#category=finance"
                 onclick="if(typeof window.filterByCategory==='function'&&!window.location.pathname.includes('/tools/')){event.preventDefault();window.filterByCategory('finance');}"
                 class="text-xs font-semibold text-indigo-400 hover:text-indigo-300 inline-flex items-center gap-1 transition-colors">
                <span>All 33 finance tools</span>
                <i data-lucide="arrow-right" class="w-3 h-3"></i>
              </a>
            </li>
          </ul>
        </div>

        <!-- Legal & Pages -->
        <div class="space-y-3">
          <div class="flex items-center gap-2">
            <i data-lucide="shield" class="w-3.5 h-3.5 text-violet-400 flex-shrink-0"></i>
            <p class="text-xs font-semibold text-slate-200 uppercase tracking-wider">Legal & Trust</p>
          </div>
          <ul class="space-y-2">
            <li><a href="${ROOT}about" class="gf-link text-xs text-slate-500 hover:text-slate-200 transition-colors">About Us</a></li>
            <li><a href="${BLOG_HREF}" class="gf-link text-xs text-slate-500 hover:text-slate-200 transition-colors">Guides & Blog</a></li>
            <li><a href="${ROOT}privacy.html" class="gf-link text-xs text-slate-500 hover:text-slate-200 transition-colors">Privacy Guarantee</a></li>
            <li><a href="${ROOT}privacy-policy" class="gf-link text-xs text-slate-500 hover:text-slate-200 transition-colors">Privacy Policy</a></li>
            <li><a href="${ROOT}terms" class="gf-link text-xs text-slate-500 hover:text-slate-200 transition-colors">Terms of Service</a></li>
            <li><a href="${ROOT}disclaimer" class="gf-link text-xs text-slate-500 hover:text-slate-200 transition-colors">Disclaimer</a></li>
            <li><a href="${ROOT}contact" class="gf-link text-xs text-slate-500 hover:text-slate-200 transition-colors">Contact Support</a></li>
          </ul>
        </div>

      </div>
    </div>

    <!-- Bottom Copyright Bar -->
    <div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
      <p class="text-[11px] text-slate-600 font-mono">
        © 2026 MultiTools Hub. All rights reserved.
        <span class="hidden sm:inline mx-2 text-slate-700">•</span>
        <span class="block sm:inline">Zero logs · 100% client-side · Your data never leaves your device.</span>
      </p>
      <div class="flex items-center gap-5 text-[11px] text-slate-600">
        <a href="${ROOT}privacy.html" class="hover:text-slate-400 transition-colors">Privacy</a>
        <a href="${ROOT}terms" class="hover:text-slate-400 transition-colors">Terms</a>
        <a href="${ROOT}disclaimer" class="hover:text-slate-400 transition-colors">Disclaimer</a>
        <a href="${ROOT}sitemap.xml" target="_blank" class="hover:text-slate-400 transition-colors">Sitemap</a>
      </div>
    </div>

  </div>

</footer>`;
  }

  /* ─────────────────────────────────────────────────────────────
     5. INJECT HTML INTO DOM PLACEHOLDERS
  ───────────────────────────────────────────────────────────── */
  function inject() {
    const headerEl = document.getElementById('global-header');
    const footerEl = document.getElementById('global-footer');

    if (headerEl) {
      headerEl.outerHTML = buildHeader();
    }
    if (footerEl) {
      footerEl.outerHTML = buildFooter();
    }
  }

  /* ─────────────────────────────────────────────────────────────
     6. MEGA-MENU INTERACTION (hover intent, click toggle, keyboard support)
  ───────────────────────────────────────────────────────────── */
  function initMegaMenus() {
    const triggers = document.querySelectorAll('.gmm-trigger');
    let closeTimeout = null;

    window.closeAllMegaMenus = function () {
      clearTimeout(closeTimeout);
      triggers.forEach(t => {
        const p = t.querySelector('.gmm-panel');
        const c = t.querySelector('.gmm-chevron');
        const b = t.querySelector('.gmm-btn');
        if (p) {
          p.classList.add('opacity-0', 'invisible', 'scale-[0.98]', 'translate-y-1');
          p.classList.remove('opacity-100', 'visible', 'scale-100', 'translate-y-0');
        }
        if (c) c.style.transform = '';
        if (b) b.setAttribute('aria-expanded', 'false');
      });
    };

    triggers.forEach(trigger => {
      const btn = trigger.querySelector('.gmm-btn');
      const panel = trigger.querySelector('.gmm-panel');
      const chevron = trigger.querySelector('.gmm-chevron');

      if (!btn || !panel) return;

      let lastOpenedAt = 0;

      function openMenu() {
        lastOpenedAt = Date.now();
        clearTimeout(closeTimeout);
        // Close all other mega menus first
        triggers.forEach(t => {
          if (t !== trigger) {
            const p = t.querySelector('.gmm-panel');
            const c = t.querySelector('.gmm-chevron');
            const b = t.querySelector('.gmm-btn');
            if (p) {
              p.classList.add('opacity-0', 'invisible', 'scale-[0.98]', 'translate-y-1');
              p.classList.remove('opacity-100', 'visible', 'scale-100', 'translate-y-0');
            }
            if (c) c.style.transform = '';
            if (b) b.setAttribute('aria-expanded', 'false');
          }
        });
        panel.classList.remove('opacity-0', 'invisible', 'scale-[0.98]', 'translate-y-1');
        panel.classList.add('opacity-100', 'visible', 'scale-100', 'translate-y-0');
        if (chevron) chevron.style.transform = 'rotate(180deg)';
        btn.setAttribute('aria-expanded', 'true');
      }

      function closeMenuNow() {
        clearTimeout(closeTimeout);
        panel.classList.add('opacity-0', 'invisible', 'scale-[0.98]', 'translate-y-1');
        panel.classList.remove('opacity-100', 'visible', 'scale-100', 'translate-y-0');
        if (chevron) chevron.style.transform = '';
        btn.setAttribute('aria-expanded', 'false');
      }

      function closeMenu() {
        closeTimeout = setTimeout(closeMenuNow, 140);
      }

      function toggleMenu(e) {
        if (e) {
          e.preventDefault();
          e.stopPropagation();
        }
        const isOpen = btn.getAttribute('aria-expanded') === 'true';
        // If opened by hover/tap within the last 400ms, keep it open!
        if (isOpen && (Date.now() - lastOpenedAt > 400)) {
          closeMenuNow();
        } else if (!isOpen) {
          openMenu();
        }
      }

      // Explicit click toggle
      btn.addEventListener('click', toggleMenu);

      // Desktop hover intent
      trigger.addEventListener('mouseenter', openMenu);
      trigger.addEventListener('mouseleave', closeMenu);
      panel.addEventListener('mouseenter', () => clearTimeout(closeTimeout));
      panel.addEventListener('mouseleave', closeMenu);

      // Keyboard: Enter/Space opens/closes, Escape closes
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleMenu();
        }
        if (e.key === 'Escape') {
          closeMenuNow();
        }
      });
    });

    // Handle clicks on category items inside More Suites, view-all links, or mobile drawer
    document.querySelectorAll('.gmm-cat-item, .gmm-view-all, .gm-cat-link').forEach(item => {
      item.addEventListener('click', (e) => {
        const cat = item.getAttribute('data-category');
        if (!cat) return;
        try { sessionStorage.setItem('activeCategory', cat); } catch (err) {}
        const path = window.location.pathname;
        const isHomePage = path === '/' || path.endsWith('/') || path.endsWith('index.html') || path.endsWith('/index');
        if (isHomePage && typeof window.filterByCategory === 'function') {
          e.preventDefault();
          if (window.closeAllMegaMenus) window.closeAllMegaMenus();
          if (window.closeMobileMenu) window.closeMobileMenu();
          window.filterByCategory(cat);
          if (window.history && window.history.replaceState) {
            window.history.replaceState(null, '', ROOT + '?category=' + encodeURIComponent(cat) + '#category=' + encodeURIComponent(cat));
          }
        } else {
          if (window.closeAllMegaMenus) window.closeAllMegaMenus();
          if (window.closeMobileMenu) window.closeMobileMenu();
        }
      });
    });

    // Click outside closes all mega menus
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.gmm-trigger')) {
        if (window.closeAllMegaMenus) window.closeAllMegaMenus();
      }
    });
  }

  /* ─────────────────────────────────────────────────────────────
     7. MOBILE DRAWER
  ───────────────────────────────────────────────────────────── */
  function initMobileDrawer() {
    const openBtn = document.getElementById('gh-mobile-open');
    const closeBtn = document.getElementById('gm-close');
    const backdrop = document.getElementById('gm-backdrop');
    const drawer = document.getElementById('gm-drawer');

    if (!openBtn || !drawer) return;

    window.closeMobileMenu = function () {
      drawer.classList.remove('gm-drawer--open');
      backdrop.classList.add('hidden');
      backdrop.setAttribute('aria-hidden', 'true');
      openBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };

    function openMenu() {
      backdrop.classList.remove('hidden');
      backdrop.setAttribute('aria-hidden', 'false');
      requestAnimationFrame(() => drawer.classList.add('gm-drawer--open'));
      openBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }

    openBtn.addEventListener('click', openMenu);
    if (closeBtn) closeBtn.addEventListener('click', window.closeMobileMenu);
    if (backdrop) backdrop.addEventListener('click', window.closeMobileMenu);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') window.closeMobileMenu();
    });
  }

  /* ─────────────────────────────────────────────────────────────
     8. SCROLL-AWARE HEADER (shrink + progress bar)
  ───────────────────────────────────────────────────────────── */
  function initScrollBehavior() {
    const header = document.getElementById('site-header');
    const progressBar = document.getElementById('gh-progress');
    if (!header) return;

    let lastScrollY = 0;
    let ticking = false;

    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? (scrollY / docH) * 100 : 0;

        // Shrink header when scrolled
        if (scrollY > 60) {
          header.classList.add('gh-header--scrolled');
        } else {
          header.classList.remove('gh-header--scrolled');
        }

        // Hide header on fast scroll down, show on scroll up
        if (scrollY > 200 && scrollY > lastScrollY + 5) {
          header.classList.add('gh-header--hidden');
        } else if (scrollY < lastScrollY - 2) {
          header.classList.remove('gh-header--hidden');
        }

        // Progress bar
        if (progressBar) {
          progressBar.style.width = `${Math.min(pct, 100)}%`;
          progressBar.setAttribute('aria-valuenow', Math.round(pct));
        }

        lastScrollY = scrollY;
        ticking = false;
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // initial run
  }

  /* ─────────────────────────────────────────────────────────────
     9. ANNOUNCEMENT BAR
  ───────────────────────────────────────────────────────────── */
  function initAnnouncementBar() {
    const bar = document.getElementById('gh-announce');
    const closeBtn = document.getElementById('gh-announce-close');
    if (!bar) return;

    // Show only if not dismissed (session-scoped)
    if (!sessionStorage.getItem('gh-announce-dismissed')) {
      bar.classList.remove('hidden');
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        bar.style.maxHeight = bar.offsetHeight + 'px';
        requestAnimationFrame(() => {
          bar.style.transition = 'max-height 0.25s ease, opacity 0.2s ease';
          bar.style.maxHeight = '0';
          bar.style.opacity = '0';
          bar.style.overflow = 'hidden';
        });
        setTimeout(() => bar.classList.add('hidden'), 300);
        sessionStorage.setItem('gh-announce-dismissed', '1');
      });
    }
  }

  /* ─────────────────────────────────────────────────────────────
     10. GLOBAL SEARCH SHORTCUT CONTROLLER (Ctrl+K and /)
  ───────────────────────────────────────────────────────────── */
  function initGlobalSearchShortcuts() {
    document.addEventListener('keydown', (e) => {
      // Don't trigger if user is actively typing in an input or textarea
      const activeTag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
      const isInput = activeTag === 'input' || activeTag === 'textarea' || document.activeElement?.isContentEditable;

      const isSearchShortcut = ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) || (!isInput && e.key === '/');

      if (isSearchShortcut) {
        e.preventDefault();
        const mainSearch = document.getElementById('tool-search-input');
        if (mainSearch) {
          mainSearch.focus();
          mainSearch.select();
          mainSearch.scrollIntoView({ behavior: 'smooth', block: 'center' });
          const wrapper = mainSearch.closest('.group') || mainSearch.parentElement;
          if (wrapper) {
            wrapper.classList.add('ring-2', 'ring-indigo-500');
            setTimeout(() => wrapper.classList.remove('ring-2', 'ring-indigo-500'), 1200);
          }
        } else {
          // If on another page, navigate to home with search focused
          window.location.href = ROOT + 'index.html#tool-search-input';
        }
      }
    });
  }

  /* ─────────────────────────────────────────────────────────────
     11. ACTIVE NAV HIGHLIGHTING
  ───────────────────────────────────────────────────────────── */
  function initActiveNav() {
    const path = window.location.pathname;
    const navLinks = document.querySelectorAll('.gh-nav-link');

    navLinks.forEach(link => {
      const href = link.getAttribute('href') || '';
      const cleanPath = path.replace(/\/$/, '') || '/';
      const cleanHref = href.replace(/^\.\.\//, '/').replace(/^\.\//, '/').replace(/\/$/, '');

      if (
        (href.includes('blog') && path.includes('blog')) ||
        (href.includes('about') && path.includes('about')) ||
        (href.includes('contact') && path.includes('contact')) ||
        (href.includes('index') && (path === '/' || path.endsWith('index.html')))
      ) {
        link.classList.add('gh-nav-link--active');
      }
    });
  }

  /* ─────────────────────────────────────────────────────────────
     12. BOOTSTRAP
  ───────────────────────────────────────────────────────────── */
  function bootstrap() {
    inject();

    // Re-init lucide icons after injection with fallback
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    } else {
      let attempts = 0;
      const checkLucide = setInterval(() => {
        attempts++;
        if (typeof lucide !== 'undefined') {
          lucide.createIcons();
          clearInterval(checkLucide);
        } else if (attempts === 10) {
          // Dynamic fallback to jsDelivr if unpkg timed out or blocked
          const fbScript = document.createElement('script');
          fbScript.src = 'https://cdn.jsdelivr.net/npm/lucide@latest/dist/umd/lucide.min.js';
          fbScript.onload = () => { if (typeof lucide !== 'undefined') lucide.createIcons(); };
          document.head.appendChild(fbScript);
        } else if (attempts > 50) {
          clearInterval(checkLucide);
        }
      }, 100);
    }

    initMegaMenus();
    initMobileDrawer();
    initScrollBehavior();
    initAnnouncementBar();
    initGlobalSearchShortcuts();
    initActiveNav();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }

})();
