/**
 * MultiTools Hub Blog Generator
 * Generates /blog/index.html and 20 comprehensive, problem-solving SEO articles
 */
const fs = require('fs');
const path = require('path');

const BLOG_DIR = path.join(__dirname, 'blog');
if (!fs.existsSync(BLOG_DIR)) fs.mkdirSync(BLOG_DIR, { recursive: true });

// Common HTML Shell Template for Blog Articles
function renderArticleHtml(article) {
  const tocHtml = article.sections.map((s, idx) => `
    <li>
      <a href="#section-${idx + 1}" class="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-2">
        <span class="text-xs text-slate-400 font-mono">${idx + 1}.</span>
        <span>${s.heading}</span>
      </a>
    </li>
  `).join('');

  const sectionsHtml = article.sections.map((s, idx) => `
    <section id="section-${idx + 1}" class="scroll-mt-24 space-y-4">
      <h2 class="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">${s.heading}</h2>
      ${s.content}
    </section>
  `).join('');

  const faqItemsHtml = article.faqs.map(faq => `
    <details class="group border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-white dark:bg-slate-900">
      <summary class="flex items-center justify-between gap-4 p-5 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-850 font-semibold text-sm text-slate-900 dark:text-white select-none">
        <span>${faq.q}</span>
        <i data-lucide="chevron-down" class="w-4 h-4 chevron-icon text-slate-400 flex-shrink-0 transition-transform"></i>
      </summary>
      <div class="px-5 pb-5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-3">
        ${faq.a}
      </div>
    </details>
  `).join('');

  const faqJsonLd = {
    "@type": "FAQPage",
    "mainEntity": article.faqs.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a.replace(/<[^>]+>/g, '')
      }
    }))
  };

  const articleJsonLd = {
    "@type": "Article",
    "headline": article.title,
    "description": article.description,
    "image": "https://multitoolshub.de5.net/assets/images/og-image.png",
    "author": {
      "@type": "Organization",
      "name": "MultiTools Hub Editorial Team",
      "url": "https://multitoolshub.de5.net/"
    },
    "publisher": {
      "@type": "Organization",
      "name": "MultiTools Hub",
      "logo": {
        "@type": "ImageObject",
        "url": "https://multitoolshub.de5.net/assets/images/icon-512.png",
        "width": 512,
        "height": 512
      }
    },
    "datePublished": "2026-11-19",
    "dateModified": "2026-11-20",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://multitoolshub.de5.net/blog/${article.slug}`
    }
  };

  const breadcrumbJsonLd = {
    "@type": "BreadcrumbList",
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
        "name": "Blog & Guides",
        "item": "https://multitoolshub.de5.net/blog"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": article.title,
        "item": `https://multitoolshub.de5.net/blog/${article.slug}`
      }
    ]
  };

  return `<!DOCTYPE html>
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
  <title>${article.title} | MultiTools Hub</title>
  <meta name="description" content="${article.description}">
  <link rel="canonical" href="https://multitoolshub.de5.net/blog/${article.slug}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <link rel="icon" type="image/png" sizes="48x48" href="/assets/images/favicon-48x48.png">
  <link rel="icon" type="image/png" sizes="96x96" href="/assets/images/favicon-96x96.png">
  <link rel="icon" type="image/png" sizes="192x192" href="/assets/images/icon-192.png">
  <link rel="icon" type="image/svg+xml" href="/assets/images/favicon.svg">
  <link rel="shortcut icon" href="/favicon.ico">
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/images/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">

  <meta property="og:type" content="article">
  <meta property="og:site_name" content="MultiTools Hub">
  <meta property="og:locale" content="en_US">
  <meta property="og:url" content="https://multitoolshub.de5.net/blog/${article.slug}">
  <meta property="og:title" content="${article.title} | MultiTools Hub">
  <meta property="og:description" content="${article.description}">
  <meta property="og:image" content="https://multitoolshub.de5.net/assets/images/og-image.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${article.title}">
  
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${article.title} | MultiTools Hub">
  <meta name="twitter:description" content="${article.description}">
  <meta name="twitter:image" content="https://multitoolshub.de5.net/assets/images/og-image.png">

  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = { darkMode: 'class', theme: { extend: {} } }
  </script>
  <script src="https://unpkg.com/lucide@latest"></script>
  <link rel="stylesheet" href="/assets/css/style.css">

  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@graph": [
      ${JSON.stringify(articleJsonLd)},
      ${JSON.stringify(faqJsonLd)},
      ${JSON.stringify(breadcrumbJsonLd)}
    ]
  }
  </script>
</head>
<body class="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-200 min-h-screen flex flex-col font-sans">

  <!-- Sticky Glassmorphic Header -->
  <header class="sticky top-0 z-50 glass-nav border-b border-slate-200/80 dark:border-slate-800/80">
    <div class="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14 xl:px-16 h-16 flex items-center justify-between gap-4">
      <div class="flex items-center gap-3">
        <a href="/" class="flex items-center gap-2.5 group">
          <div class="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-sm transition-colors">
            <i data-lucide="layers" class="w-5 h-5"></i>
          </div>
          <span class="text-lg font-bold tracking-tight text-slate-900 dark:text-white hidden sm:inline">MultiTools Hub</span>
        </a>
        <a href="/" class="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/70 hover:text-indigo-600 dark:hover:text-indigo-400 text-slate-600 dark:text-slate-300 text-sm font-semibold transition-colors">
          <i data-lucide="home" class="w-3.5 h-3.5"></i>
          <span>Home</span>
        </a>
        <a href="/blog" class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 text-sm font-semibold transition-colors">
          <i data-lucide="book-open" class="w-3.5 h-3.5"></i>
          <span>Blog &amp; Guides</span>
        </a>
      </div>

      <nav class="hidden md:flex items-center gap-1 text-sm font-medium text-slate-600 dark:text-slate-300">
        <!-- Home Link -->
        <a href="/" class="flex items-center gap-1.5 px-3 py-2 rounded-lg hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors">
          <i data-lucide="home" class="w-4 h-4"></i>
          <span>Home</span>
        </a>

        <!-- PDF Suite Dropdown (5 Tools) -->
        <div class="relative group">
          <button type="button" class="flex items-center gap-1.5 px-3 py-2 rounded-lg hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors">
            <span>PDF Suite</span>
            <i data-lucide="chevron-down" class="w-4 h-4 opacity-70 group-hover:rotate-180 transition-transform"></i>
          </button>
          <div class="absolute left-0 top-full pt-2 hidden group-hover:block z-50">
            <div class="w-[360px] p-2.5 rounded-2xl bg-white/95 dark:bg-slate-900/95 border border-slate-200/90 dark:border-slate-800/90 shadow-2xl shadow-slate-900/10 dark:shadow-black/50 backdrop-blur-xl">
              <div class="px-2.5 py-1 mb-1.5 flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-1.5">
                <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">PDF Suite</span>
                <span class="text-[10px] font-medium text-indigo-600 dark:text-indigo-400">5 Tools</span>
              </div>
              <div class="space-y-1">
              <a href="/tools/all-in-one-pdf-converter.html" class="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 border border-transparent hover:border-slate-200/50 dark:hover:border-slate-700/50 transition-all group/item text-left">
                <div class="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 group-hover/item:scale-105 transition-transform mt-0.5">
                  <i data-lucide="file-cog" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400 transition-colors truncate">All-in-One PDF Converter</span>
                    <span class="px-1.5 py-0.2 rounded text-[9px] font-bold uppercase tracking-wider bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex-shrink-0">New</span>
                  </div>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">Images, vectors, PDF pages & text</p>
                </div>
              </a>
              <a href="/tools/invoice-receipt-generator.html" class="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 border border-transparent hover:border-slate-200/50 dark:hover:border-slate-700/50 transition-all group/item text-left">
                <div class="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 group-hover/item:scale-105 transition-transform mt-0.5">
                  <i data-lucide="receipt" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400 transition-colors truncate">PDF Invoice & Receipt Builder</span>
                    <span class="px-1.5 py-0.2 rounded text-[9px] font-bold uppercase tracking-wider bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex-shrink-0">New</span>
                  </div>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">US Letter itemized invoices & tax</p>
                </div>
              </a>
              <a href="/tools/signature-generator.html" class="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 border border-transparent hover:border-slate-200/50 dark:hover:border-slate-700/50 transition-all group/item text-left">
                <div class="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 group-hover/item:scale-105 transition-transform mt-0.5">
                  <i data-lucide="pen-tool" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400 transition-colors truncate">Digital Signature Maker</span>
                    <span class="px-1.5 py-0.2 rounded text-[9px] font-bold uppercase tracking-wider bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex-shrink-0">New</span>
                  </div>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">Draw or type signatures in SVG/PNG</p>
                </div>
              </a>
              <a href="/tools/pdf-merger-organizer.html" class="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 border border-transparent hover:border-slate-200/50 dark:hover:border-slate-700/50 transition-all group/item text-left">
                <div class="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 group-hover/item:scale-105 transition-transform mt-0.5">
                  <i data-lucide="file-stack" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400 transition-colors truncate">PDF Merger & Organizer</span>
                    
                  </div>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">Combine & reorder PDF files</p>
                </div>
              </a>
              <a href="/tools/pdf-splitter-images.html" class="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 border border-transparent hover:border-slate-200/50 dark:hover:border-slate-700/50 transition-all group/item text-left">
                <div class="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 group-hover/item:scale-105 transition-transform mt-0.5">
                  <i data-lucide="scissors" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400 transition-colors truncate">PDF Splitter & Images to PDF</span>
                    
                  </div>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">Extract ranges & convert JPGs</p>
                </div>
              </a>
              </div>
            </div>
          </div>
        </div>

        <!-- Image & Vector Dropdown (7 Tools, 2 Columns) -->
        <div class="relative group">
          <button type="button" class="flex items-center gap-1.5 px-3 py-2 rounded-lg hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors">
            <span>Image &amp; Vector</span>
            <i data-lucide="chevron-down" class="w-4 h-4 opacity-70 group-hover:rotate-180 transition-transform"></i>
          </button>
          <div class="absolute left-0 lg:left-1/2 lg:-translate-x-1/2 top-full pt-2 hidden group-hover:block z-50">
            <div class="w-[620px] max-w-[calc(100vw-2rem)] p-2.5 rounded-2xl bg-white/95 dark:bg-slate-900/95 border border-slate-200/90 dark:border-slate-800/90 shadow-2xl shadow-slate-900/10 dark:shadow-black/50 backdrop-blur-xl">
              <div class="px-2.5 py-1 mb-1.5 flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-1.5">
                <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Image &amp; Vector Suite</span>
                <span class="text-[10px] font-medium text-indigo-600 dark:text-indigo-400">7 Tools</span>
              </div>
              <div class="grid grid-cols-2 gap-1.5">
              <a href="/tools/image-converter.html" class="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 border border-transparent hover:border-slate-200/50 dark:hover:border-slate-700/50 transition-all group/item text-left">
                <div class="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 group-hover/item:scale-105 transition-transform mt-0.5">
                  <i data-lucide="refresh-cw" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400 transition-colors truncate">Image Format Converter</span>
                    <span class="px-1.5 py-0.2 rounded text-[9px] font-bold uppercase tracking-wider bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex-shrink-0">New</span>
                  </div>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">JPG, PNG, WebP & SVG bulk convert</p>
                </div>
              </a>
              <a href="/tools/favicon-generator.html" class="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 border border-transparent hover:border-slate-200/50 dark:hover:border-slate-700/50 transition-all group/item text-left">
                <div class="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 group-hover/item:scale-105 transition-transform mt-0.5">
                  <i data-lucide="sparkles" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400 transition-colors truncate">Favicon & PWA Icon Generator</span>
                    <span class="px-1.5 py-0.2 rounded text-[9px] font-bold uppercase tracking-wider bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex-shrink-0">New</span>
                  </div>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">16x16 to 512x512 & webmanifest</p>
                </div>
              </a>
              <a href="/tools/bulk-image-resizer.html" class="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 border border-transparent hover:border-slate-200/50 dark:hover:border-slate-700/50 transition-all group/item text-left">
                <div class="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 group-hover/item:scale-105 transition-transform mt-0.5">
                  <i data-lucide="scaling" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400 transition-colors truncate">Bulk Image Resizer</span>
                    
                  </div>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">Fast batch crop & dimensions</p>
                </div>
              </a>
              <a href="/tools/bulk-webp-converter.html" class="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 border border-transparent hover:border-slate-200/50 dark:hover:border-slate-700/50 transition-all group/item text-left">
                <div class="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 group-hover/item:scale-105 transition-transform mt-0.5">
                  <i data-lucide="sparkles" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400 transition-colors truncate">Bulk WebP Converter</span>
                    
                  </div>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">Compress & convert to WebP</p>
                </div>
              </a>
              <a href="/tools/image-watermark-exif-cleaner.html" class="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 border border-transparent hover:border-slate-200/50 dark:hover:border-slate-700/50 transition-all group/item text-left">
                <div class="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 group-hover/item:scale-105 transition-transform mt-0.5">
                  <i data-lucide="shield-check" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400 transition-colors truncate">EXIF Cleaner & Watermark</span>
                    
                  </div>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">Strip GPS & apply copyright</p>
                </div>
              </a>
              <a href="/tools/color-palette-extractor.html" class="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 border border-transparent hover:border-slate-200/50 dark:hover:border-slate-700/50 transition-all group/item text-left">
                <div class="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 group-hover/item:scale-105 transition-transform mt-0.5">
                  <i data-lucide="palette" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400 transition-colors truncate">Color Palette Extractor</span>
                    
                  </div>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">Sample hex codes & swatches</p>
                </div>
              </a>
              <a href="/tools/svg-color-changer.html" class="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 border border-transparent hover:border-slate-200/50 dark:hover:border-slate-700/50 transition-all group/item text-left">
                <div class="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 group-hover/item:scale-105 transition-transform mt-0.5">
                  <i data-lucide="feather" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400 transition-colors truncate">SVG Color Changer</span>
                    
                  </div>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">Recolor vectors & export PNG</p>
                </div>
              </a>
              </div>
            </div>
          </div>
        </div>

        <!-- Creator & Print Dropdown (8 Tools, 2 Columns) -->
        <div class="relative group">
          <button type="button" class="flex items-center gap-1.5 px-3 py-2 rounded-lg hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors">
            <span>Creator &amp; Print</span>
            <i data-lucide="chevron-down" class="w-4 h-4 opacity-70 group-hover:rotate-180 transition-transform"></i>
          </button>
          <div class="absolute left-0 lg:left-1/2 lg:-translate-x-1/2 top-full pt-2 hidden group-hover:block z-50">
            <div class="w-[640px] max-w-[calc(100vw-2rem)] p-2.5 rounded-2xl bg-white/95 dark:bg-slate-900/95 border border-slate-200/90 dark:border-slate-800/90 shadow-2xl shadow-slate-900/10 dark:shadow-black/50 backdrop-blur-xl">
              <div class="px-2.5 py-1 mb-1.5 flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-1.5">
                <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Creator &amp; Print Suite</span>
                <span class="text-[10px] font-medium text-indigo-600 dark:text-indigo-400">8 Tools</span>
              </div>
              <div class="grid grid-cols-2 gap-1.5">
              <a href="/tools/passport-photo-maker.html" class="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 border border-transparent hover:border-slate-200/50 dark:hover:border-slate-700/50 transition-all group/item text-left">
                <div class="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 group-hover/item:scale-105 transition-transform mt-0.5">
                  <i data-lucide="user-square" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400 transition-colors truncate">US 2x2 Passport Photo Maker</span>
                    <span class="px-1.5 py-0.2 rounded text-[9px] font-bold uppercase tracking-wider bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex-shrink-0">New</span>
                  </div>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">Biometric 2x2" & 4x6" print sheets</p>
                </div>
              </a>
              <a href="/tools/business-card-letterhead-maker.html" class="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 border border-transparent hover:border-slate-200/50 dark:hover:border-slate-700/50 transition-all group/item text-left">
                <div class="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 group-hover/item:scale-105 transition-transform mt-0.5">
                  <i data-lucide="credit-card" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400 transition-colors truncate">US Business Card & Letterhead</span>
                    <span class="px-1.5 py-0.2 rounded text-[9px] font-bold uppercase tracking-wider bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex-shrink-0">New</span>
                  </div>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">3.5x2" 10-up Avery sheets & PDF</p>
                </div>
              </a>
              <a href="/tools/shipping-label-envelope-printer.html" class="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 border border-transparent hover:border-slate-200/50 dark:hover:border-slate-700/50 transition-all group/item text-left">
                <div class="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 group-hover/item:scale-105 transition-transform mt-0.5">
                  <i data-lucide="printer" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400 transition-colors truncate">Shipping Label & Envelope Printer</span>
                    <span class="px-1.5 py-0.2 rounded text-[9px] font-bold uppercase tracking-wider bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex-shrink-0">New</span>
                  </div>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">4x6 thermal, Avery 5160 & envelopes</p>
                </div>
              </a>
              <a href="/tools/kdp-bleed-calculator.html" class="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 border border-transparent hover:border-slate-200/50 dark:hover:border-slate-700/50 transition-all group/item text-left">
                <div class="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 group-hover/item:scale-105 transition-transform mt-0.5">
                  <i data-lucide="book-open" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400 transition-colors truncate">Amazon KDP Bleed Calculator</span>
                    
                  </div>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">Spine width & cover blueprint</p>
                </div>
              </a>
              <a href="/tools/safe-zone-checker.html" class="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 border border-transparent hover:border-slate-200/50 dark:hover:border-slate-700/50 transition-all group/item text-left">
                <div class="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 group-hover/item:scale-105 transition-transform mt-0.5">
                  <i data-lucide="crop" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400 transition-colors truncate">Safe Zone Checker</span>
                    
                  </div>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">Shorts, Reels & TikTok UI guides</p>
                </div>
              </a>
              <a href="/tools/thumbnail-previewer.html" class="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 border border-transparent hover:border-slate-200/50 dark:hover:border-slate-700/50 transition-all group/item text-left">
                <div class="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 group-hover/item:scale-105 transition-transform mt-0.5">
                  <i data-lucide="layout" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400 transition-colors truncate">Thumbnail Previewer</span>
                    
                  </div>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">YouTube Desktop & Mobile mockups</p>
                </div>
              </a>
              <a href="/tools/aspect-ratio-calculator.html" class="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 border border-transparent hover:border-slate-200/50 dark:hover:border-slate-700/50 transition-all group/item text-left">
                <div class="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 group-hover/item:scale-105 transition-transform mt-0.5">
                  <i data-lucide="calculator" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400 transition-colors truncate">Aspect Ratio & 4MP Checker</span>
                    
                  </div>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">Microstock standard & upscales</p>
                </div>
              </a>
              <a href="/tools/qr-code-generator.html" class="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 border border-transparent hover:border-slate-200/50 dark:hover:border-slate-700/50 transition-all group/item text-left">
                <div class="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 group-hover/item:scale-105 transition-transform mt-0.5">
                  <i data-lucide="qr-code" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400 transition-colors truncate">Custom QR Code Generator</span>
                    
                  </div>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">WiFi, vCard, URLs in PNG/SVG</p>
                </div>
              </a>
              </div>
            </div>
          </div>
        </div>

        <!-- Finance & US Standards Dropdown (10 Tools, 2 Columns) -->
        <div class="relative group">
          <button type="button" class="flex items-center gap-1.5 px-3 py-2 rounded-lg hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors">
            <span>Finance &amp; US Standards</span>
            <i data-lucide="chevron-down" class="w-4 h-4 opacity-70 group-hover:rotate-180 transition-transform"></i>
          </button>
          <div class="absolute right-0 top-full pt-2 hidden group-hover:block z-50">
            <div class="w-[660px] max-w-[calc(100vw-2rem)] p-2.5 rounded-2xl bg-white/95 dark:bg-slate-900/95 border border-slate-200/90 dark:border-slate-800/90 shadow-2xl shadow-slate-900/10 dark:shadow-black/50 backdrop-blur-xl">
              <div class="px-2.5 py-1 mb-1.5 flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-1.5">
                <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Finance &amp; US Standards Suite</span>
                <span class="text-[10px] font-medium text-indigo-600 dark:text-indigo-400">10 Tools</span>
              </div>
              <div class="grid grid-cols-2 gap-1.5">
              <a href="/tools/sales-tax-tip-calculator.html" class="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 border border-transparent hover:border-slate-200/50 dark:hover:border-slate-700/50 transition-all group/item text-left">
                <div class="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 group-hover/item:scale-105 transition-transform mt-0.5">
                  <i data-lucide="calculator" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400 transition-colors truncate">Sales Tax & Tip Split</span>
                    <span class="px-1.5 py-0.2 rounded text-[9px] font-bold uppercase tracking-wider bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex-shrink-0">New</span>
                  </div>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">US state tax rates & dining tips</p>
                </div>
              </a>
              <a href="/tools/mortgage-loan-calculator.html" class="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 border border-transparent hover:border-slate-200/50 dark:hover:border-slate-700/50 transition-all group/item text-left">
                <div class="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 group-hover/item:scale-105 transition-transform mt-0.5">
                  <i data-lucide="home" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400 transition-colors truncate">US Mortgage & Loan Calculator</span>
                    <span class="px-1.5 py-0.2 rounded text-[9px] font-bold uppercase tracking-wider bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex-shrink-0">New</span>
                  </div>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">PITI payments & amortization</p>
                </div>
              </a>
              <a href="/tools/ecommerce-fee-calculator.html" class="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 border border-transparent hover:border-slate-200/50 dark:hover:border-slate-700/50 transition-all group/item text-left">
                <div class="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 group-hover/item:scale-105 transition-transform mt-0.5">
                  <i data-lucide="shopping-cart" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400 transition-colors truncate">Etsy, eBay & Amazon Fee Calculator</span>
                    <span class="px-1.5 py-0.2 rounded text-[9px] font-bold uppercase tracking-wider bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex-shrink-0">New</span>
                  </div>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">Seller fees & net profit margin</p>
                </div>
              </a>
              <a href="/tools/real-estate-commission-calculator.html" class="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 border border-transparent hover:border-slate-200/50 dark:hover:border-slate-700/50 transition-all group/item text-left">
                <div class="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 group-hover/item:scale-105 transition-transform mt-0.5">
                  <i data-lucide="badge-percent" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400 transition-colors truncate">Real Estate Commission Split</span>
                    <span class="px-1.5 py-0.2 rounded text-[9px] font-bold uppercase tracking-wider bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex-shrink-0">New</span>
                  </div>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">Agent, broker & tax deductions</p>
                </div>
              </a>
              <a href="/tools/us-timezone-meeting-planner.html" class="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 border border-transparent hover:border-slate-200/50 dark:hover:border-slate-700/50 transition-all group/item text-left">
                <div class="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 group-hover/item:scale-105 transition-transform mt-0.5">
                  <i data-lucide="clock" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400 transition-colors truncate">US Time Zone Planner</span>
                    <span class="px-1.5 py-0.2 rounded text-[9px] font-bold uppercase tracking-wider bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex-shrink-0">New</span>
                  </div>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">ET, CT, MT, PT, AK, HT scheduler</p>
                </div>
              </a>
              <a href="/tools/us-zip-areacode-lookup.html" class="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 border border-transparent hover:border-slate-200/50 dark:hover:border-slate-700/50 transition-all group/item text-left">
                <div class="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 group-hover/item:scale-105 transition-transform mt-0.5">
                  <i data-lucide="map-pin" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400 transition-colors truncate">ZIP & Area Code Lookup</span>
                    <span class="px-1.5 py-0.2 rounded text-[9px] font-bold uppercase tracking-wider bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex-shrink-0">New</span>
                  </div>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">States, cities & time zone lookup</p>
                </div>
              </a>
              <a href="/tools/us-vin-decoder-validator.html" class="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 border border-transparent hover:border-slate-200/50 dark:hover:border-slate-700/50 transition-all group/item text-left">
                <div class="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 group-hover/item:scale-105 transition-transform mt-0.5">
                  <i data-lucide="car" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400 transition-colors truncate">US VIN Decoder & Validator</span>
                    <span class="px-1.5 py-0.2 rounded text-[9px] font-bold uppercase tracking-wider bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex-shrink-0">New</span>
                  </div>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">NHTSA ISO-3779 17-digit check</p>
                </div>
              </a>
              <a href="/tools/lawn-paint-concrete-diy-estimator.html" class="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 border border-transparent hover:border-slate-200/50 dark:hover:border-slate-700/50 transition-all group/item text-left">
                <div class="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 group-hover/item:scale-105 transition-transform mt-0.5">
                  <i data-lucide="hammer" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400 transition-colors truncate">Lawn, Paint & Concrete Estimator</span>
                    <span class="px-1.5 py-0.2 rounded text-[9px] font-bold uppercase tracking-wider bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex-shrink-0">New</span>
                  </div>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">Coverage, yardage & project costs</p>
                </div>
              </a>
              <a href="/tools/military-time-date-calculator.html" class="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 border border-transparent hover:border-slate-200/50 dark:hover:border-slate-700/50 transition-all group/item text-left">
                <div class="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 group-hover/item:scale-105 transition-transform mt-0.5">
                  <i data-lucide="timer" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400 transition-colors truncate">Military Time & Date Calculator</span>
                    <span class="px-1.5 py-0.2 rounded text-[9px] font-bold uppercase tracking-wider bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex-shrink-0">New</span>
                  </div>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">24-hr time, Zulu & date duration</p>
                </div>
              </a>
              <a href="/tools/final-grade-exam-calculator.html" class="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 border border-transparent hover:border-slate-200/50 dark:hover:border-slate-700/50 transition-all group/item text-left">
                <div class="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 group-hover/item:scale-105 transition-transform mt-0.5">
                  <i data-lucide="graduation-cap" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400 transition-colors truncate">Final Exam Grade Calculator</span>
                    <span class="px-1.5 py-0.2 rounded text-[9px] font-bold uppercase tracking-wider bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex-shrink-0">New</span>
                  </div>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">Required score & GPA targets</p>
                </div>
              </a>
              </div>
            </div>
          </div>
        </div>

        <!-- Blog Link -->
        <a href="/blog" class="flex items-center gap-1.5 px-3 py-2 rounded-lg hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors">
          <i data-lucide="book-open" class="w-4 h-4"></i>
          <span>Blog</span>
        </a>

        <!-- About Link -->
        <a href="/about.html" class="px-3 py-2 rounded-lg hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors">About</a>

        <!-- Contact Link -->
        <a href="/contact.html" class="px-3 py-2 rounded-lg hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors">Contact</a>
      </nav>

      <div class="flex items-center gap-2">
        <button type="button" onclick="window.toggleTheme()" class="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors" title="Toggle Dark/Light Mode">
          <i data-lucide="moon" class="w-4 h-4 hidden dark:block"></i>
          <i data-lucide="sun" class="w-4 h-4 block dark:hidden"></i>
        </button>
        <a href="/" class="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors" title="All Tools">
          <i data-lucide="layout-grid" class="w-4 h-4"></i>
        </a>
      </div>
    </div>
  </header>

  <!-- Article Breadcrumb & Header -->
  <div class="bg-white dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800/80 py-8">
    <div class="max-w-4xl mx-auto px-4 sm:px-6">
      <nav class="flex items-center gap-2 text-xs text-slate-500 mb-4 flex-wrap">
        <a href="/" class="hover:text-indigo-600">Home</a>
        <span>/</span>
        <a href="/blog" class="hover:text-indigo-600">Blog</a>
        <span>/</span>
        <span class="text-indigo-600 dark:text-indigo-400 font-semibold">${article.category}</span>
      </nav>

      <div class="space-y-4">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
          <i data-lucide="tag" class="w-3.5 h-3.5"></i>
          <span>${article.category}</span>
        </div>

        <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
          ${article.title}
        </h1>

        <div class="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
          <span class="flex items-center gap-1.5">
            <i data-lucide="user" class="w-3.5 h-3.5 text-indigo-500"></i>
            <span>MultiTools Editorial Team</span>
          </span>
          <span>•</span>
          <span class="flex items-center gap-1.5">
            <i data-lucide="calendar" class="w-3.5 h-3.5"></i>
            <span>Updated Nov 2026</span>
          </span>
          <span>•</span>
          <span class="flex items-center gap-1.5">
            <i data-lucide="clock" class="w-3.5 h-3.5"></i>
            <span>${article.readTime}</span>
          </span>
        </div>
      </div>
    </div>
  </div>

  <!-- Main Article Body -->
  <main class="flex-1 py-10 max-w-4xl mx-auto px-4 sm:px-6 w-full">
    <article class="space-y-10">

      <!-- Lead Intro Paragraph -->
      <div class="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-normal border-l-4 border-indigo-500 pl-4 py-1 bg-indigo-50/40 dark:bg-indigo-950/20 rounded-r-xl">
        ${article.intro}
      </div>

      <!-- Top Primary Call-To-Action (CTA) Box -->
      <div class="p-6 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
        <div class="space-y-1 text-center sm:text-left">
          <span class="text-xs uppercase font-extrabold tracking-wider text-indigo-200">Interactive Solution</span>
          <h3 class="text-lg font-bold">Try the Free Online Tool Right Now</h3>
          <p class="text-xs text-indigo-100 max-w-md">100% Client-side processing. Zero file uploads, completely private and instant.</p>
        </div>
        <a href="${article.toolLink}" class="px-5 py-3 rounded-xl bg-white text-indigo-700 hover:bg-indigo-50 text-xs sm:text-sm font-bold flex items-center gap-2 transition-transform  flex-shrink-0 shadow-md">
          <span>${article.ctaText}</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </a>
      </div>

      <!-- Table of Contents -->
      <div class="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm">
        <h3 class="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2 mb-3">
          <i data-lucide="list" class="w-4 h-4 text-indigo-600"></i>
          <span>Table of Contents</span>
        </h3>
        <ol class="space-y-2 text-sm">
          ${tocHtml}
          <li>
            <a href="#section-faq" class="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-2">
              <span class="text-xs text-slate-400 font-mono">${article.sections.length + 1}.</span>
              <span>Frequently Asked Questions</span>
            </a>
          </li>
        </ol>
      </div>

      <!-- Article Detailed Content Sections -->
      <div class="space-y-10 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        ${sectionsHtml}
      </div>

      <!-- Bottom Secondary Call-To-Action (CTA) Box -->
      <div class="p-8 rounded-2xl bg-slate-900 dark:bg-slate-900 text-white border border-slate-800 shadow-xl space-y-4 text-center">
        <div class="w-12 h-12 mx-auto rounded-2xl bg-indigo-600/30 text-indigo-400 flex items-center justify-center">
          <i data-lucide="sparkles" class="w-6 h-6"></i>
        </div>
        <h3 class="text-xl font-bold">Ready to Put This Guide into Practice?</h3>
        <p class="text-sm text-slate-400 max-w-lg mx-auto">
          Skip manual work or expensive software subscriptions. Use our free, fast browser-based utility with no signup and complete privacy.
        </p>
        <div class="pt-2">
          <a href="${article.toolLink}" class="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm transition-all shadow-md shadow-indigo-600/20">
            <span>${article.ctaText}</span>
            <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </a>
        </div>
      </div>

      <!-- FAQ Section -->
      <section id="section-faq" class="scroll-mt-24 space-y-4 pt-6 border-t border-slate-200 dark:border-slate-800">
        <h2 class="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
          <i data-lucide="help-circle" class="w-5 h-5 text-indigo-600"></i>
          <span>Frequently Asked Questions</span>
        </h2>
        <div class="space-y-3">
          ${faqItemsHtml}
        </div>
      </section>

      <!-- Back to Blog & All Tools -->
      <div class="pt-8 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs sm:text-sm font-semibold">
        <a href="index.html" class="inline-flex items-center gap-1.5 text-slate-500 hover:text-indigo-600 transition-colors">
          <i data-lucide="arrow-left" class="w-4 h-4"></i>
          <span>Back to All Guides</span>
        </a>
        <a href="${article.toolLink}" class="inline-flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400 hover:underline">
          <span>Launch ${article.toolName}</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </a>
      </div>

    </article>
  </main>

  <!-- Footer -->
  <!-- Footer -->
  <!-- Footer -->
  <!-- Footer -->
  <!-- Footer -->
  <footer class="bg-white dark:bg-slate-950 border-t border-slate-200/80 dark:border-slate-800/80 pt-16 pb-12 text-sm text-slate-600 dark:text-slate-400">
    <div class="max-w-[1720px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14 xl:px-16">
      
      <!-- Top Branding & Value Prop Row -->
      <div class="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-12 border-b border-slate-200/80 dark:border-slate-800/80">
        <div class="max-w-xl space-y-2">
          <div class="flex items-center gap-2.5">
            <div class="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-sm">
              <i data-lucide="layers" class="w-5 h-5"></i>
            </div>
            <span class="text-xl font-bold tracking-tight text-slate-900 dark:text-white">MultiTools Hub</span>
            <span class="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">Suite</span>
          </div>
          <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            High-performance, 100% client-side utility suite for creators, developers, freelancers, and businesses. All files stay strictly in your browser — zero cloud uploads, complete privacy.
          </p>
        </div>

        <!-- Trust Badges & Social Links -->
        <div class="flex flex-wrap items-center gap-4">
          <div class="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-400 text-xs font-semibold">
            <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>100% Client-Side &amp; Private</span>
          </div>
          <div class="flex items-center gap-2">
            <!-- X (Twitter) -->
            <a href="https://x.com/Roni_rahman1" target="_blank" rel="noopener noreferrer" class="w-9 h-9 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center justify-center transition-all shadow-sm " title="Follow on X (Twitter)" aria-label="X (Twitter)">
              <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <!-- Threads -->
            <a href="https://www.threads.com/@minecraft_gameplay90?hl=en" target="_blank" rel="noopener noreferrer" class="w-9 h-9 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center justify-center transition-all shadow-sm " title="Follow on Threads" aria-label="Threads">
              <svg class="w-4 h-4 fill-current" viewBox="0 0 192 192" aria-hidden="true"><path d="M141.537 88.9883C140.71 88.5919 139.87 88.2104 139.019 87.8451C137.537 60.5382 122.616 44.905 97.5619 44.745C97.4484 44.7443 97.3355 44.7443 97.222 44.7443C82.2364 44.7443 69.7731 51.1409 62.102 62.7807L75.881 72.2328C81.6116 63.5383 90.6052 61.6848 97.2286 61.6848C97.3051 61.6848 97.3819 61.6848 97.4576 61.6855C105.707 61.7381 111.932 64.1366 115.961 68.814C118.893 72.2193 120.854 76.925 121.825 82.8638C114.511 81.6207 106.601 81.2385 98.145 81.7233C74.3247 83.0954 59.0111 96.9879 60.0396 116.292C60.5615 126.084 65.4397 134.508 73.775 140.011C80.8224 144.663 89.899 146.938 99.3323 146.423C111.79 145.74 121.563 140.987 128.381 132.296C133.559 125.696 136.834 117.143 138.28 106.366C144.217 109.949 148.617 114.664 151.047 120.332C155.179 129.967 155.42 145.8 142.501 158.708C131.182 170.016 117.576 174.908 97.0135 175.059C74.2042 174.89 56.9538 167.575 45.7381 153.317C35.2355 139.966 29.8077 120.682 29.6052 96C29.8077 71.3178 35.2355 52.0336 45.7381 38.6827C56.9538 24.4249 74.2039 17.11 97.0132 16.9405C119.988 17.1113 137.539 24.4614 149.184 38.788C154.894 45.8136 159.199 54.6488 162.037 64.9503L178.184 60.6422C174.744 47.9622 169.331 37.0357 161.965 27.974C147.036 9.60668 125.202 0.195148 97.0695 0H96.9569C68.8816 0.19447 47.2921 9.6418 32.7883 28.0793C19.8819 44.4864 13.2244 67.3157 13.0007 95.9325L13 96L13.0007 96.0675C13.2244 124.684 19.8819 147.514 32.7883 163.921C47.2921 182.358 68.8816 191.806 96.9569 192H97.0695C122.03 191.827 139.624 185.292 154.118 170.811C173.081 151.866 172.51 128.119 166.26 113.541C161.776 103.087 153.227 94.5962 141.537 88.9883ZM98.4405 129.507C88.0005 130.095 77.1544 125.409 76.6196 115.372C76.2232 107.93 81.9158 99.626 99.0812 98.6368C101.047 98.5234 102.976 98.468 104.871 98.468C111.106 98.468 116.939 99.0737 122.242 100.233C120.264 124.935 108.662 128.946 98.4405 129.507Z"/></svg>
            </a>
            <!-- Threads -->
            <a href="https://www.threads.com/@minecraft_gameplay90?hl=en" target="_blank" rel="noopener noreferrer" class="w-9 h-9 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center justify-center transition-all shadow-sm " title="Follow on Threads" aria-label="Threads">
              <svg class="w-4 h-4 fill-current" viewBox="0 0 192 192" aria-hidden="true"><path d="M141.537 88.9883C140.71 88.5919 139.87 88.2104 139.019 87.8451C137.537 60.5382 122.616 44.905 97.5619 44.745C97.4484 44.7443 97.3355 44.7443 97.222 44.7443C82.2364 44.7443 69.7731 51.1409 62.102 62.7807L75.881 72.2328C81.6116 63.5383 90.6052 61.6848 97.2286 61.6848C97.3051 61.6848 97.3819 61.6848 97.4576 61.6855C105.707 61.7381 111.932 64.1366 115.961 68.814C118.893 72.2193 120.854 76.925 121.825 82.8638C114.511 81.6207 106.601 81.2385 98.145 81.7233C74.3247 83.0954 59.0111 96.9879 60.0396 116.292C60.5615 126.084 65.4397 134.508 73.775 140.011C80.8224 144.663 89.899 146.938 99.3323 146.423C111.79 145.74 121.563 140.987 128.381 132.296C133.559 125.696 136.834 117.143 138.28 106.366C144.217 109.949 148.617 114.664 151.047 120.332C155.179 129.967 155.42 145.8 142.501 158.708C131.182 170.016 117.576 174.908 97.0135 175.059C74.2042 174.89 56.9538 167.575 45.7381 153.317C35.2355 139.966 29.8077 120.682 29.6052 96C29.8077 71.3178 35.2355 52.0336 45.7381 38.6827C56.9538 24.4249 74.2039 17.11 97.0132 16.9405C119.988 17.1113 137.539 24.4614 149.184 38.788C154.894 45.8136 159.199 54.6488 162.037 64.9503L178.184 60.6422C174.744 47.9622 169.331 37.0357 161.965 27.974C147.036 9.60668 125.202 0.195148 97.0695 0H96.9569C68.8816 0.19447 47.2921 9.6418 32.7883 28.0793C19.8819 44.4864 13.2244 67.3157 13.0007 95.9325L13 96L13.0007 96.0675C13.2244 124.684 19.8819 147.514 32.7883 163.921C47.2921 182.358 68.8816 191.806 96.9569 192H97.0695C122.03 191.827 139.624 185.292 154.118 170.811C173.081 151.866 172.51 128.119 166.26 113.541C161.776 103.087 153.227 94.5962 141.537 88.9883ZM98.4405 129.507C88.0005 130.095 77.1544 125.409 76.6196 115.372C76.2232 107.93 81.9158 99.626 99.0812 98.6368C101.047 98.5234 102.976 98.468 104.871 98.468C111.106 98.468 116.939 99.0737 122.242 100.233C120.264 124.935 108.662 128.946 98.4405 129.507Z"/></svg>
            </a>
            <!-- GitHub -->
            <a href="https://github.com/Roni4050" target="_blank" rel="noopener noreferrer" class="w-9 h-9 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center justify-center transition-all shadow-sm " title="View Source on GitHub" aria-label="GitHub">
              <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clip-rule="evenodd"/></svg>
            </a>
          </div>
        </div>
      </div>

      <!-- 5 Clean, Dedicated Navigation Columns -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-12 border-b border-slate-200/80 dark:border-slate-800/80">
        
        <!-- Col 1: Platform & 300 Tools Suite -->
        <div>
          <h4 class="font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider mb-4 flex items-center gap-1.5">
            <i data-lucide="layers" class="w-3.5 h-3.5 text-indigo-500"></i>
            <span>300 Online Tools</span>
          </h4>
          <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-3">
            MultiTools Hub is a comprehensive client-side productivity platform supporting 300 genuinely useful utilities for creators, developers, freelancers, and businesses.
          </p>
          <ul class="space-y-2 text-xs">
            <li><a href="#tools-grid" class="hover:text-indigo-600 dark:hover:text-indigo-400 font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1"><span>Browse All 300 Tools</span> <i data-lucide="arrow-right" class="w-3 h-3"></i></a></li>
            <li><a href="blog.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">300 Technical Guides &amp; Tutorials</a></li>
            <li><a href="sitemap.xml" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">XML Sitemap (606 Endpoints)</a></li>
          </ul>
        </div>

        <!-- Col 2: Tool Categories (Quick Filter Directory) -->
        <div>
          <h4 class="font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider mb-4 flex items-center gap-1.5">
            <i data-lucide="grid" class="w-3.5 h-3.5 text-indigo-500"></i>
            <span>Tool Categories</span>
          </h4>
          <div class="grid grid-cols-2 gap-x-2 gap-y-2 text-xs">
            <a href="#tools-grid" onclick="window.filterByCategory && window.filterByCategory('pdf')" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center gap-1"><span>PDF Suite</span></a>
            <a href="#tools-grid" onclick="window.filterByCategory && window.filterByCategory('image')" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center gap-1"><span>Image &amp; Vector</span></a>
            <a href="#tools-grid" onclick="window.filterByCategory && window.filterByCategory('creator')" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center gap-1"><span>Creator &amp; Print</span></a>
            <a href="#tools-grid" onclick="window.filterByCategory && window.filterByCategory('finance')" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center gap-1"><span>Finance &amp; Tax</span></a>
            <a href="#tools-grid" onclick="window.filterByCategory && window.filterByCategory('developer')" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center gap-1"><span>Developer &amp; Code</span></a>
            <a href="#tools-grid" onclick="window.filterByCategory && window.filterByCategory('seo')" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center gap-1"><span>SEO &amp; Webmaster</span></a>
            <a href="#tools-grid" onclick="window.filterByCategory && window.filterByCategory('converters')" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center gap-1"><span>Unit Converters</span></a>
            <a href="#tools-grid" onclick="window.filterByCategory && window.filterByCategory('text')" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center gap-1"><span>Text &amp; Content</span></a>
            <a href="#tools-grid" onclick="window.filterByCategory && window.filterByCategory('health')" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center gap-1"><span>Health &amp; Fitness</span></a>
            <a href="#tools-grid" onclick="window.filterByCategory && window.filterByCategory('productivity')" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center gap-1"><span>Productivity</span></a>
            <a href="#tools-grid" onclick="window.filterByCategory && window.filterByCategory('usa-lifestyle')" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center gap-1"><span>US Lifestyle</span></a>
            <a href="#tools-grid" onclick="window.filterByCategory && window.filterByCategory('global')" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center gap-1"><span>Global Trade</span></a>
          </div>
        </div>

        <!-- Col 3: Privacy & Security Architecture -->
        <div>
          <h4 class="font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider mb-4 flex items-center gap-1.5">
            <i data-lucide="shield-check" class="w-3.5 h-3.5 text-indigo-500"></i>
            <span>Privacy &amp; Security</span>
          </h4>
          <ul class="space-y-2.5 text-xs text-slate-600 dark:text-slate-400">
            <li class="flex items-start gap-2">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0"></span>
              <span><strong>100% Client-Side:</strong> All data is processed entirely in your web browser.</span>
            </li>
            <li class="flex items-start gap-2">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0"></span>
              <span><strong>0 Bytes Transit:</strong> Files and text inputs are never uploaded to remote cloud servers.</span>
            </li>
            <li class="flex items-start gap-2">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0"></span>
              <span><strong>Offline Capable:</strong> Fully operational even without an active internet connection.</span>
            </li>
            <li class="flex items-start gap-2">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0"></span>
              <span><strong>No Account Needed:</strong> Zero logins, cookies, tracking, or hidden paywalls.</span>
            </li>
          </ul>
        </div>

        <!-- Col 4: Company & Legal -->
        <div>
          <h4 class="font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider mb-4 flex items-center gap-1.5">
            <i data-lucide="scale" class="w-3.5 h-3.5 text-indigo-500"></i>
            <span>Company &amp; Legal</span>
          </h4>
          <ul class="space-y-2.5 text-xs">
            <li><a href="about.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">About MultiTools Hub</a></li>
            <li><a href="contact.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Contact &amp; Feedback</a></li>
            <li><a href="privacy.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Privacy Policy</a></li>
            <li><a href="terms.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Terms of Service</a></li>
            <li><a href="disclaimer.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Legal Disclaimer</a></li>
          </ul>
        </div>

      </div>

      <!-- Bottom Copyright & Privacy Guarantee Row -->
      <div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <div class="flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
          <span>© 2026 MultiTools Hub. All rights reserved. 100% Client-Side Private Utility Suite.</span>
        </div>
        <div class="flex items-center gap-6 text-xs">
          <a href="/privacy-policy.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Privacy</a>
          <a href="/terms.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Terms</a>
          <a href="/contact.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Contact</a>
          <span class="text-slate-400 dark:text-slate-600">|</span>
          <span class="text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            All Systems Operational
          </span>
        </div>
      </div>

    </div>
  </footer>

  <script src="/assets/js/main.js"></script>
</body>
</html>`;
}

// Blog Hub Page (blog/index.html) Template
function renderBlogIndexHtml(articles) {
  const articleCardsHtml = articles.map(a => `
    <article class="blog-card group p-5 rounded-xl bg-[#141518] border border-white/[0.08] hover:border-white/[0.18] hover:bg-[#181a1d] transition-all duration-150 flex flex-col justify-between text-left" data-category="${a.categorySlug}" data-keywords="${((a.title||'') + ' ' + (a.description||'') + ' ' + (a.category||'') + ' ' + (a.slug||'')).toLowerCase().replace(/"/g, '')}">
      <div>
        <div class="flex items-center justify-between gap-2 mb-3">
          <span class="px-2 py-0.5 rounded-md text-[10px] font-mono font-medium bg-white/[0.04] text-zinc-400 border border-white/[0.06] uppercase tracking-wider">
            ${a.category}
          </span>
          <span class="inline-flex items-center gap-1 text-[11px] font-mono text-zinc-500">
            <i data-lucide="clock" class="w-3 h-3 text-zinc-500"></i>
            <span>${a.readTime || '5 min read'}</span>
          </span>
        </div>
        <h2 class="text-sm sm:text-base font-semibold text-zinc-100 group-hover:text-indigo-300 transition-colors leading-snug line-clamp-2">
          <a href="/blog/${a.slug}" class="hover:underline">
            ${a.title}
          </a>
        </h2>
        <p class="mt-2 text-xs text-zinc-400 leading-relaxed line-clamp-2">
          ${a.description}
        </p>
      </div>

      <div class="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs">
        <span class="text-[11px] font-mono text-zinc-500">Nov 2026</span>
        <a href="/blog/${a.slug}" class="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 group-hover:text-indigo-300 transition-colors">
          <span>Read Guide</span>
          <i data-lucide="arrow-right" class="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-150"></i>
        </a>
      </div>
    </article>
  `).join('');

  return `<!DOCTYPE html>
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
  <title>Tutorials &amp; Technical Guides | MultiTools Hub</title>
  <meta name="description" content="In-depth tutorials, technical guides, and problem-solving articles for video creators, print publishers, e-commerce sellers, and developers. 100% client-side tips and tools.">
  <link rel="canonical" href="https://multitoolshub.de5.net/blog">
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
  <meta property="og:locale" content="en_US">
  <meta property="og:url" content="https://multitoolshub.de5.net/blog">
  <meta property="og:title" content="Tutorials &amp; Technical Guides | MultiTools Hub">
  <meta property="og:description" content="In-depth tutorials on PDF manipulation, image optimization, social safe zones, e-commerce fees, and print specifications.">
  <meta property="og:image" content="https://multitoolshub.de5.net/assets/images/og-image.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="MultiTools Hub Tutorials & Guides">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Tutorials &amp; Technical Guides | MultiTools Hub">
  <meta name="twitter:description" content="In-depth tutorials on PDF manipulation, image optimization, social safe zones, e-commerce fees, and print specifications.">
  <meta name="twitter:image" content="https://multitoolshub.de5.net/assets/images/og-image.png">

  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = { darkMode: 'class', theme: { extend: {} } }
  </script>
  <script src="https://unpkg.com/lucide@latest"></script>
  <link rel="stylesheet" href="/assets/css/style.css">

  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "name": "MultiTools Hub Technical Guides",
        "url": "https://multitoolshub.de5.net/blog",
        "description": "Comprehensive technical guides for digital creators, photographers, publishers, and developers.",
        "publisher": {
          "@type": "Organization",
          "name": "MultiTools Hub",
          "url": "https://multitoolshub.de5.net/",
          "logo": {
            "@type": "ImageObject",
            "url": "https://multitoolshub.de5.net/assets/images/icon-512.png",
            "width": 512,
            "height": 512
          }
        }
      },
      {
        "@type": "BreadcrumbList",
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
            "name": "Blog & Guides",
            "item": "https://multitoolshub.de5.net/blog"
          }
        ]
      }
    ]
  }
  </script>
</head>
<body class="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-200 min-h-screen flex flex-col font-sans">

  <!-- Header -->
  <header class="sticky top-0 z-50 glass-nav border-b border-slate-200/80 dark:border-slate-800/80">
    <div class="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14 xl:px-16 h-16 flex items-center justify-between gap-4">
      <div class="flex items-center gap-3">
        <a href="/" class="flex items-center gap-2.5 group">
          <div class="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-sm transition-colors">
            <i data-lucide="layers" class="w-5 h-5"></i>
          </div>
          <span class="text-lg font-bold tracking-tight text-slate-900 dark:text-white hidden sm:inline">MultiTools Hub</span>
        </a>
        <a href="/" class="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/70 hover:text-indigo-600 dark:hover:text-indigo-400 text-slate-600 dark:text-slate-300 text-sm font-semibold transition-colors">
          <i data-lucide="home" class="w-3.5 h-3.5"></i>
          <span>Home</span>
        </a>
        <a href="/blog" class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 text-sm font-semibold transition-colors">
          <i data-lucide="book-open" class="w-3.5 h-3.5"></i>
          <span>Blog &amp; Guides</span>
        </a>
      </div>

      <nav class="hidden md:flex items-center gap-1 text-sm font-medium text-slate-600 dark:text-slate-300">
        <!-- PDF Suite Dropdown (5 Tools) -->
        <div class="relative group">
          <button class="flex items-center gap-1.5 px-3 py-2 rounded-lg hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors">
            <span>PDF Suite</span>
            <i data-lucide="chevron-down" class="w-4 h-4 opacity-70"></i>
          </button>
          <div class="absolute left-0 top-full pt-1.5 hidden group-hover:block w-72 z-50">
            <div class="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-1 text-left">
              <a href="/tools/all-in-one-pdf-converter" class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors">
                <i data-lucide="file-cog" class="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0"></i>
                <div>
                  <div class="text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                    <span>All-in-One PDF Converter</span>
                    <span class="px-1.5 py-0.2 rounded text-[10px] bg-indigo-100 dark:bg-indigo-950 text-indigo-600 font-bold">New</span>
                  </div>
                  <div class="text-[11px] text-slate-500">Images, vectors, PDF pages &amp; text</div>
                </div>
              </a>
              <a href="/tools/invoice-receipt-generator" class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors">
                <i data-lucide="receipt" class="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0"></i>
                <div>
                  <div class="text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                    <span>PDF Invoice &amp; Receipt Builder</span>
                    <span class="px-1.5 py-0.2 rounded text-[10px] bg-indigo-100 dark:bg-indigo-950 text-indigo-600 font-bold">New</span>
                  </div>
                  <div class="text-[11px] text-slate-500">US Letter itemized invoices &amp; tax</div>
                </div>
              </a>
              <a href="/tools/signature-generator" class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors">
                <i data-lucide="pen-tool" class="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0"></i>
                <div>
                  <div class="text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                    <span>Digital Signature Maker</span>
                    <span class="px-1.5 py-0.2 rounded text-[10px] bg-indigo-100 dark:bg-indigo-950 text-indigo-600 font-bold">New</span>
                  </div>
                  <div class="text-[11px] text-slate-500">Draw or type signatures in SVG/PNG</div>
                </div>
              </a>
              <a href="/tools/pdf-merger-organizer" class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors">
                <i data-lucide="file-stack" class="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0"></i>
                <div>
                  <div class="text-xs font-semibold text-slate-900 dark:text-slate-100">PDF Merger &amp; Organizer</div>
                  <div class="text-[11px] text-slate-500">Combine &amp; reorder PDF files</div>
                </div>
              </a>
              <a href="/tools/pdf-splitter-images" class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors">
                <i data-lucide="scissors" class="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0"></i>
                <div>
                  <div class="text-xs font-semibold text-slate-900 dark:text-slate-100">PDF Splitter &amp; Images to PDF</div>
                  <div class="text-[11px] text-slate-500">Extract ranges &amp; convert JPGs</div>
                </div>
              </a>
            </div>
          </div>
        </div>

        <!-- Image & Vector Dropdown (7 Tools) -->
        <div class="relative group">
          <button class="flex items-center gap-1.5 px-3 py-2 rounded-lg hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors">
            <span>Image &amp; Vector</span>
            <i data-lucide="chevron-down" class="w-4 h-4 opacity-70"></i>
          </button>
          <div class="absolute left-0 top-full pt-1.5 hidden group-hover:block w-76 z-50">
            <div class="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-1 text-left">
              <a href="/tools/image-converter" class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors">
                <i data-lucide="refresh-cw" class="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0"></i>
                <div>
                  <div class="text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                    <span>Image Format Converter</span>
                    <span class="px-1.5 rounded text-[10px] bg-indigo-100 dark:bg-indigo-950 text-indigo-600 font-bold">New</span>
                  </div>
                  <div class="text-[11px] text-slate-500">JPG, PNG, WEBP &amp; SVG bulk convert</div>
                </div>
              </a>
              <a href="/tools/favicon-generator" class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors">
                <i data-lucide="sparkles" class="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0"></i>
                <div>
                  <div class="text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                    <span>Favicon &amp; PWA Icon Generator</span>
                    <span class="px-1.5 rounded text-[10px] bg-indigo-100 dark:bg-indigo-950 text-indigo-600 font-bold">New</span>
                  </div>
                  <div class="text-[11px] text-slate-500">16x16 to 512x512 &amp; webmanifest</div>
                </div>
              </a>
              <a href="/tools/bulk-image-resizer" class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors">
                <i data-lucide="scaling" class="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0"></i>
                <div>
                  <div class="text-xs font-semibold text-slate-900 dark:text-slate-100">Bulk Image Resizer</div>
                  <div class="text-[11px] text-slate-500">Fast batch crop &amp; dimensions</div>
                </div>
              </a>
              <a href="/tools/bulk-webp-converter" class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors">
                <i data-lucide="sparkles" class="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0"></i>
                <div>
                  <div class="text-xs font-semibold text-slate-900 dark:text-slate-100">Bulk WebP Converter</div>
                  <div class="text-[11px] text-slate-500">Compress &amp; convert to WebP</div>
                </div>
              </a>
              <a href="/tools/image-watermark-exif-cleaner" class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors">
                <i data-lucide="shield-check" class="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0"></i>
                <div>
                  <div class="text-xs font-semibold text-slate-900 dark:text-slate-100">EXIF Cleaner &amp; Watermark</div>
                  <div class="text-[11px] text-slate-500">Strip GPS &amp; apply copyright</div>
                </div>
              </a>
              <a href="/tools/color-palette-extractor" class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors">
                <i data-lucide="palette" class="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0"></i>
                <div>
                  <div class="text-xs font-semibold text-slate-900 dark:text-slate-100">Color Palette Extractor</div>
                  <div class="text-[11px] text-slate-500">Sample hex codes &amp; swatches</div>
                </div>
              </a>
              <a href="/tools/svg-color-changer" class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors">
                <i data-lucide="feather" class="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0"></i>
                <div>
                  <div class="text-xs font-semibold text-slate-900 dark:text-slate-100">SVG Color Changer</div>
                  <div class="text-[11px] text-slate-500">Recolor vectors &amp; export PNG</div>
                </div>
              </a>
            </div>
          </div>
        </div>

        <!-- Creator & Print Dropdown (8 Tools) -->
        <div class="relative group">
          <button class="flex items-center gap-1.5 px-3 py-2 rounded-lg hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors">
            <span>Creator &amp; Print</span>
            <i data-lucide="chevron-down" class="w-4 h-4 opacity-70"></i>
          </button>
          <div class="absolute left-0 top-full pt-1.5 hidden group-hover:block w-76 z-50">
            <div class="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-1 text-left">
              <a href="/tools/passport-photo-maker" class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors">
                <i data-lucide="user-square" class="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0"></i>
                <div>
                  <div class="text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                    <span>US 2x2 Passport Photo Maker</span>
                    <span class="px-1.5 rounded text-[10px] bg-indigo-100 dark:bg-indigo-950 text-indigo-600 font-bold">New</span>
                  </div>
                  <div class="text-[11px] text-slate-500">Biometric 2x2" &amp; 4x6" print sheets</div>
                </div>
              </a>
              <a href="/tools/business-card-letterhead-maker" class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors">
                <i data-lucide="credit-card" class="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0"></i>
                <div>
                  <div class="text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                    <span>US Business Card &amp; Letterhead</span>
                    <span class="px-1.5 rounded text-[10px] bg-indigo-100 dark:bg-indigo-950 text-indigo-600 font-bold">New</span>
                  </div>
                  <div class="text-[11px] text-slate-500">3.5x2" 10-up Avery sheets &amp; PDF</div>
                </div>
              </a>
              <a href="/tools/shipping-label-envelope-printer" class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors">
                <i data-lucide="printer" class="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0"></i>
                <div>
                  <div class="text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                    <span>Shipping Label &amp; Envelope Printer</span>
                    <span class="px-1.5 rounded text-[10px] bg-indigo-100 dark:bg-indigo-950 text-indigo-600 font-bold">New</span>
                  </div>
                  <div class="text-[11px] text-slate-500">4x6 thermal, Avery 5160 &amp; envelopes</div>
                </div>
              </a>
              <a href="/tools/kdp-bleed-calculator" class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors">
                <i data-lucide="book-open" class="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0"></i>
                <div>
                  <div class="text-xs font-semibold text-slate-900 dark:text-slate-100">Amazon KDP Bleed Calculator</div>
                  <div class="text-[11px] text-slate-500">Spine width &amp; cover blueprint</div>
                </div>
              </a>
              <a href="/tools/safe-zone-checker" class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors">
                <i data-lucide="crop" class="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0"></i>
                <div>
                  <div class="text-xs font-semibold text-slate-900 dark:text-slate-100">Safe Zone Checker</div>
                  <div class="text-[11px] text-slate-500">Shorts, Reels &amp; TikTok UI guides</div>
                </div>
              </a>
              <a href="/tools/thumbnail-previewer" class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors">
                <i data-lucide="layout" class="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0"></i>
                <div>
                  <div class="text-xs font-semibold text-slate-900 dark:text-slate-100">Thumbnail Previewer</div>
                  <div class="text-[11px] text-slate-500">YouTube Desktop &amp; Mobile mockups</div>
                </div>
              </a>
              <a href="/tools/aspect-ratio-calculator" class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors">
                <i data-lucide="calculator" class="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0"></i>
                <div>
                  <div class="text-xs font-semibold text-slate-900 dark:text-slate-100">Aspect Ratio &amp; 4MP Checker</div>
                  <div class="text-[11px] text-slate-500">Microstock standard &amp; upscales</div>
                </div>
              </a>
              <a href="/tools/qr-code-generator" class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors">
                <i data-lucide="qr-code" class="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0"></i>
                <div>
                  <div class="text-xs font-semibold text-slate-900 dark:text-slate-100">Custom QR Code Generator</div>
                  <div class="text-[11px] text-slate-500">WiFi, vCard, URLs in PNG/SVG</div>
                </div>
              </a>
            </div>
          </div>
        </div>

        <!-- Finance & US Standards Dropdown (10 Tools) -->
        <div class="relative group">
          <button class="flex items-center gap-1.5 px-3 py-2 rounded-lg hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors">
            <span>Finance &amp; US Standards</span>
            <i data-lucide="chevron-down" class="w-4 h-4 opacity-70"></i>
          </button>
          <div class="absolute left-0 top-full pt-1.5 hidden group-hover:block w-80 max-h-[75vh] overflow-y-auto z-50">
            <div class="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-1 text-left">
              <a href="/tools/sales-tax-tip-calculator" class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors">
                <i data-lucide="calculator" class="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0"></i>
                <div>
                  <div class="text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                    <span>Sales Tax &amp; Tip Split</span>
                    <span class="px-1.5 rounded text-[10px] bg-indigo-100 dark:bg-indigo-950 text-indigo-600 font-bold">New</span>
                  </div>
                  <div class="text-[11px] text-slate-500">50 states tax &amp; dining tip splits</div>
                </div>
              </a>
              <a href="/tools/mortgage-loan-calculator" class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors">
                <i data-lucide="home" class="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0"></i>
                <div>
                  <div class="text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                    <span>US Mortgage &amp; Loan Calculator</span>
                    <span class="px-1.5 rounded text-[10px] bg-indigo-100 dark:bg-indigo-950 text-indigo-600 font-bold">New</span>
                  </div>
                  <div class="text-[11px] text-slate-500">PITI payments, taxes &amp; amortization</div>
                </div>
              </a>
              <a href="/tools/ecommerce-fee-calculator" class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors">
                <i data-lucide="shopping-bag" class="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0"></i>
                <div>
                  <div class="text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                    <span>Etsy, eBay &amp; Amazon Fee Calculator</span>
                    <span class="px-1.5 rounded text-[10px] bg-indigo-100 dark:bg-indigo-950 text-indigo-600 font-bold">New</span>
                  </div>
                  <div class="text-[11px] text-slate-500">Commissions, margin &amp; break-even</div>
                </div>
              </a>
              <a href="/tools/real-estate-commission-calculator" class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors">
                <i data-lucide="badge-dollar-sign" class="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0"></i>
                <div>
                  <div class="text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                    <span>Real Estate Commission Split</span>
                    <span class="px-1.5 rounded text-[10px] bg-indigo-100 dark:bg-indigo-950 text-indigo-600 font-bold">New</span>
                  </div>
                  <div class="text-[11px] text-slate-500">Agent splits, desk fees &amp; 1099 tax</div>
                </div>
              </a>
              <a href="/tools/us-timezone-meeting-planner" class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors">
                <i data-lucide="clock" class="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0"></i>
                <div>
                  <div class="text-xs font-semibold text-slate-900 dark:text-slate-100">US Time Zone Planner</div>
                  <div class="text-[11px] text-slate-500">ET, CT, MT, PT, AKT, HST sync</div>
                </div>
              </a>
              <a href="/tools/us-zip-areacode-lookup" class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors">
                <i data-lucide="map-pin" class="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0"></i>
                <div>
                  <div class="text-xs font-semibold text-slate-900 dark:text-slate-100">ZIP &amp; Area Code Lookup</div>
                  <div class="text-[11px] text-slate-500">300+ area codes &amp; 5-digit ZIPs</div>
                </div>
              </a>
              <a href="/tools/us-vin-decoder-validator" class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors">
                <i data-lucide="car" class="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0"></i>
                <div>
                  <div class="text-xs font-semibold text-slate-900 dark:text-slate-100">US VIN Decoder &amp; Validator</div>
                  <div class="text-[11px] text-slate-500">NHTSA Modulo 11 check digit</div>
                </div>
              </a>
              <a href="/tools/lawn-paint-concrete-diy-estimator" class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors">
                <i data-lucide="hammer" class="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0"></i>
                <div>
                  <div class="text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                    <span>Lawn, Paint &amp; Concrete Estimator</span>
                    <span class="px-1.5 rounded text-[10px] bg-indigo-100 dark:bg-indigo-950 text-indigo-600 font-bold">New</span>
                  </div>
                  <div class="text-[11px] text-slate-500">Area sq ft, gallons &amp; cubic yards</div>
                </div>
              </a>
              <a href="/tools/military-time-date-calculator" class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors">
                <i data-lucide="calendar-clock" class="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0"></i>
                <div>
                  <div class="text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                    <span>Military Time &amp; Date Calculator</span>
                    <span class="px-1.5 rounded text-[10px] bg-indigo-100 dark:bg-indigo-950 text-indigo-600 font-bold">New</span>
                  </div>
                  <div class="text-[11px] text-slate-500">24-hour clock, duration &amp; countdowns</div>
                </div>
              </a>
              <a href="/tools/final-grade-exam-calculator" class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors">
                <i data-lucide="graduation-cap" class="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0"></i>
                <div>
                  <div class="text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                    <span>Final Exam Grade Calculator</span>
                    <span class="px-1.5 rounded text-[10px] bg-indigo-100 dark:bg-indigo-950 text-indigo-600 font-bold">New</span>
                  </div>
                  <div class="text-[11px] text-slate-500">Required score &amp; weighted GPA</div>
                </div>
              </a>
            </div>
          </div>
        </div>

        <a href="/blog" class="px-3 py-2 rounded-lg text-indigo-600 dark:text-indigo-400 font-semibold bg-indigo-50/80 dark:bg-indigo-950/60 transition-colors">Blog</a>
        <a href="/about" class="px-3 py-2 rounded-lg hover:text-indigo-600 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors">About</a>
      </nav>

      <div class="flex items-center gap-2">
        <button type="button" onclick="window.toggleTheme()" class="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors" title="Toggle Dark/Light Mode">
          <i data-lucide="moon" class="w-4 h-4 hidden dark:block"></i>
          <i data-lucide="sun" class="w-4 h-4 block dark:hidden"></i>
        </button>
        <a href="/" class="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors" title="All Tools">
          <i data-lucide="layout-grid" class="w-4 h-4"></i>
        </a>
      </div>
    </div>
  </header>

  <!-- Hero Section -->
  <section class="py-16 md:py-20 bg-grid-pattern border-b border-slate-200/80 dark:border-slate-800/80 text-center">
    <div class="max-w-5xl mx-auto px-4 sm:px-6">
      <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 mb-4 shadow-sm">
        <i data-lucide="book-marked" class="w-3.5 h-3.5"></i>
        <span>${articles.length} Detailed Problem-Solving Tutorials</span>
      </div>

      <h1 class="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
        MultiTools Hub <span class="text-indigo-600 dark:text-indigo-400">Guides &amp; Tutorials</span>
      </h1>
      <p class="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
        Practical, in-depth step-by-step guides for creators, microstock contributors, self-publishers, freelancers, and developers.
      </p>

      <!-- Instant Live Search Bar -->
      <div class="mt-8 max-w-xl mx-auto px-4">
        <div class="relative flex items-center">
          <i data-lucide="search" class="w-5 h-5 text-slate-400 absolute left-4 pointer-events-none"></i>
          <input type="text" id="blog-search-input" placeholder="Search 300 tutorials & guides (e.g. PDF, Tax, JSON, QR, Health)..." class="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 shadow-sm transition-all">
        </div>
      </div>

      <!-- Category Filter Tabs -->
      <div class="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm font-medium px-4">
        <button type="button" class="category-filter-btn px-4 py-2 rounded-xl bg-indigo-600 text-white shadow-sm transition-all" data-category="all">
          All ${articles.length} Guides
        </button>
        <button type="button" class="category-filter-btn px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-indigo-400 transition-all" data-category="pdf">
          PDF Suite
        </button>
        <button type="button" class="category-filter-btn px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-indigo-400 transition-all" data-category="image">
          Image &amp; Vector
        </button>
        <button type="button" class="category-filter-btn px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-indigo-400 transition-all" data-category="creator">
          Creator &amp; Print
        </button>
        <button type="button" class="category-filter-btn px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-indigo-400 transition-all" data-category="finance">
          Finance &amp; Tax
        </button>
        <button type="button" class="category-filter-btn px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-indigo-400 transition-all" data-category="developer">
          Developer &amp; Security
        </button>
        <button type="button" class="category-filter-btn px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-indigo-400 transition-all" data-category="seo">
          SEO &amp; Webmaster
        </button>
        <button type="button" class="category-filter-btn px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-indigo-400 transition-all" data-category="text">
          Text &amp; Content
        </button>
        <button type="button" class="category-filter-btn px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-indigo-400 transition-all" data-category="converters">
          Unit Converters
        </button>
        <button type="button" class="category-filter-btn px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-indigo-400 transition-all" data-category="health">
          Health &amp; Fitness
        </button>
        <button type="button" class="category-filter-btn px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-indigo-400 transition-all" data-category="productivity">
          Productivity &amp; Code
        </button>
        <button type="button" class="category-filter-btn px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-indigo-400 transition-all" data-category="usa-lifestyle">
          USA Education &amp; Life
        </button>
        <button type="button" class="category-filter-btn px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-indigo-400 transition-all" data-category="global">
          Global Trade &amp; Travel
        </button>
        <button type="button" class="category-filter-btn px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-indigo-400 transition-all" data-category="utility">
          General Utilities
        </button>
      </div>
    </div>
  </section>

  <!-- Blog Cards Grid -->
  <main class="flex-1 py-14 w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14 xl:px-16 w-full">
    <div id="blog-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      ${articleCardsHtml}
    </div>
  </main>

  <!-- Footer -->
  <!-- Footer -->
  <!-- Footer -->
  <footer class="bg-white dark:bg-slate-950 border-t border-slate-200/80 dark:border-slate-800/80 pt-16 pb-12 text-sm text-slate-600 dark:text-slate-400">
    <div class="max-w-[1720px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14 xl:px-16">
      
      <!-- Top Branding & Value Prop Row -->
      <div class="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-12 border-b border-slate-200/80 dark:border-slate-800/80">
        <div class="max-w-xl space-y-2">
          <div class="flex items-center gap-2.5">
            <div class="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-sm">
              <i data-lucide="layers" class="w-5 h-5"></i>
            </div>
            <span class="text-xl font-bold tracking-tight text-slate-900 dark:text-white">MultiTools Hub</span>
            <span class="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">Suite</span>
          </div>
          <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            High-performance, 100% client-side utility suite for creators, developers, freelancers, and businesses. All files stay strictly in your browser — zero cloud uploads, complete privacy.
          </p>
        </div>

        <!-- Trust Badges & Social Links -->
        <div class="flex flex-wrap items-center gap-4">
          <div class="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-400 text-xs font-semibold">
            <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>100% Client-Side &amp; Private</span>
          </div>
          <div class="flex items-center gap-2">
            <!-- X (Twitter) -->
            <a href="https://x.com/Roni_rahman1" target="_blank" rel="noopener noreferrer" class="w-9 h-9 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center justify-center transition-all shadow-sm " title="Follow on X (Twitter)" aria-label="X (Twitter)">
              <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <!-- Threads -->
            <a href="https://www.threads.com/@minecraft_gameplay90?hl=en" target="_blank" rel="noopener noreferrer" class="w-9 h-9 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center justify-center transition-all shadow-sm " title="Follow on Threads" aria-label="Threads">
              <svg class="w-4 h-4 fill-current" viewBox="0 0 192 192" aria-hidden="true"><path d="M141.537 88.9883C140.71 88.5919 139.87 88.2104 139.019 87.8451C137.537 60.5382 122.616 44.905 97.5619 44.745C97.4484 44.7443 97.3355 44.7443 97.222 44.7443C82.2364 44.7443 69.7731 51.1409 62.102 62.7807L75.881 72.2328C81.6116 63.5383 90.6052 61.6848 97.2286 61.6848C97.3051 61.6848 97.3819 61.6848 97.4576 61.6855C105.707 61.7381 111.932 64.1366 115.961 68.814C118.893 72.2193 120.854 76.925 121.825 82.8638C114.511 81.6207 106.601 81.2385 98.145 81.7233C74.3247 83.0954 59.0111 96.9879 60.0396 116.292C60.5615 126.084 65.4397 134.508 73.775 140.011C80.8224 144.663 89.899 146.938 99.3323 146.423C111.79 145.74 121.563 140.987 128.381 132.296C133.559 125.696 136.834 117.143 138.28 106.366C144.217 109.949 148.617 114.664 151.047 120.332C155.179 129.967 155.42 145.8 142.501 158.708C131.182 170.016 117.576 174.908 97.0135 175.059C74.2042 174.89 56.9538 167.575 45.7381 153.317C35.2355 139.966 29.8077 120.682 29.6052 96C29.8077 71.3178 35.2355 52.0336 45.7381 38.6827C56.9538 24.4249 74.2039 17.11 97.0132 16.9405C119.988 17.1113 137.539 24.4614 149.184 38.788C154.894 45.8136 159.199 54.6488 162.037 64.9503L178.184 60.6422C174.744 47.9622 169.331 37.0357 161.965 27.974C147.036 9.60668 125.202 0.195148 97.0695 0H96.9569C68.8816 0.19447 47.2921 9.6418 32.7883 28.0793C19.8819 44.4864 13.2244 67.3157 13.0007 95.9325L13 96L13.0007 96.0675C13.2244 124.684 19.8819 147.514 32.7883 163.921C47.2921 182.358 68.8816 191.806 96.9569 192H97.0695C122.03 191.827 139.624 185.292 154.118 170.811C173.081 151.866 172.51 128.119 166.26 113.541C161.776 103.087 153.227 94.5962 141.537 88.9883ZM98.4405 129.507C88.0005 130.095 77.1544 125.409 76.6196 115.372C76.2232 107.93 81.9158 99.626 99.0812 98.6368C101.047 98.5234 102.976 98.468 104.871 98.468C111.106 98.468 116.939 99.0737 122.242 100.233C120.264 124.935 108.662 128.946 98.4405 129.507Z"/></svg>
            </a>
            <!-- Threads -->
            <a href="https://www.threads.com/@minecraft_gameplay90?hl=en" target="_blank" rel="noopener noreferrer" class="w-9 h-9 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center justify-center transition-all shadow-sm " title="Follow on Threads" aria-label="Threads">
              <svg class="w-4 h-4 fill-current" viewBox="0 0 192 192" aria-hidden="true"><path d="M141.537 88.9883C140.71 88.5919 139.87 88.2104 139.019 87.8451C137.537 60.5382 122.616 44.905 97.5619 44.745C97.4484 44.7443 97.3355 44.7443 97.222 44.7443C82.2364 44.7443 69.7731 51.1409 62.102 62.7807L75.881 72.2328C81.6116 63.5383 90.6052 61.6848 97.2286 61.6848C97.3051 61.6848 97.3819 61.6848 97.4576 61.6855C105.707 61.7381 111.932 64.1366 115.961 68.814C118.893 72.2193 120.854 76.925 121.825 82.8638C114.511 81.6207 106.601 81.2385 98.145 81.7233C74.3247 83.0954 59.0111 96.9879 60.0396 116.292C60.5615 126.084 65.4397 134.508 73.775 140.011C80.8224 144.663 89.899 146.938 99.3323 146.423C111.79 145.74 121.563 140.987 128.381 132.296C133.559 125.696 136.834 117.143 138.28 106.366C144.217 109.949 148.617 114.664 151.047 120.332C155.179 129.967 155.42 145.8 142.501 158.708C131.182 170.016 117.576 174.908 97.0135 175.059C74.2042 174.89 56.9538 167.575 45.7381 153.317C35.2355 139.966 29.8077 120.682 29.6052 96C29.8077 71.3178 35.2355 52.0336 45.7381 38.6827C56.9538 24.4249 74.2039 17.11 97.0132 16.9405C119.988 17.1113 137.539 24.4614 149.184 38.788C154.894 45.8136 159.199 54.6488 162.037 64.9503L178.184 60.6422C174.744 47.9622 169.331 37.0357 161.965 27.974C147.036 9.60668 125.202 0.195148 97.0695 0H96.9569C68.8816 0.19447 47.2921 9.6418 32.7883 28.0793C19.8819 44.4864 13.2244 67.3157 13.0007 95.9325L13 96L13.0007 96.0675C13.2244 124.684 19.8819 147.514 32.7883 163.921C47.2921 182.358 68.8816 191.806 96.9569 192H97.0695C122.03 191.827 139.624 185.292 154.118 170.811C173.081 151.866 172.51 128.119 166.26 113.541C161.776 103.087 153.227 94.5962 141.537 88.9883ZM98.4405 129.507C88.0005 130.095 77.1544 125.409 76.6196 115.372C76.2232 107.93 81.9158 99.626 99.0812 98.6368C101.047 98.5234 102.976 98.468 104.871 98.468C111.106 98.468 116.939 99.0737 122.242 100.233C120.264 124.935 108.662 128.946 98.4405 129.507Z"/></svg>
            </a>
            <!-- GitHub -->
            <a href="https://github.com/Roni4050" target="_blank" rel="noopener noreferrer" class="w-9 h-9 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center justify-center transition-all shadow-sm " title="View Source on GitHub" aria-label="GitHub">
              <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clip-rule="evenodd"/></svg>
            </a>
          </div>
        </div>
      </div>

      <!-- 5 Clean, Dedicated Navigation Columns -->
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 py-12 border-b border-slate-200/80 dark:border-slate-800/80">
        
        <!-- Col 1: PDF Suite (5 Tools) -->
        <div>
          <h4 class="font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider mb-4 flex items-center gap-1.5">
            <i data-lucide="file-text" class="w-3.5 h-3.5 text-indigo-500"></i>
            <span>PDF Suite</span>
          </h4>
          <ul class="space-y-2.5 text-xs">
            <li><a href="/tools/all-in-one-pdf-converter.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">All-in-One PDF Converter</a></li>
            <li><a href="/tools/invoice-receipt-generator.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">PDF Invoice &amp; Receipt Builder</a></li>
            <li><a href="/tools/signature-generator.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Digital Signature Maker</a></li>
            <li><a href="/tools/pdf-merger-organizer.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">PDF Merger &amp; Organizer</a></li>
            <li><a href="/tools/pdf-splitter-images.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">PDF Splitter &amp; Images to PDF</a></li>
          </ul>
        </div>

        <!-- Col 2: Image & Vector (7 Tools) -->
        <div>
          <h4 class="font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider mb-4 flex items-center gap-1.5">
            <i data-lucide="image" class="w-3.5 h-3.5 text-indigo-500"></i>
            <span>Image &amp; Vector</span>
          </h4>
          <ul class="space-y-2.5 text-xs">
            <li><a href="/tools/image-converter.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Image Format Converter</a></li>
            <li><a href="/tools/favicon-generator.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Favicon &amp; PWA Icon Generator</a></li>
            <li><a href="/tools/bulk-image-resizer.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Bulk Image Resizer</a></li>
            <li><a href="/tools/bulk-webp-converter.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Bulk WebP Converter</a></li>
            <li><a href="/tools/image-watermark-exif-cleaner.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">EXIF Cleaner &amp; Watermark</a></li>
            <li><a href="/tools/color-palette-extractor.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Color Palette Extractor</a></li>
            <li><a href="/tools/svg-color-changer.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">SVG Color Changer</a></li>
          </ul>
        </div>

        <!-- Col 3: Creator & Print (8 Tools) -->
        <div>
          <h4 class="font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider mb-4 flex items-center gap-1.5">
            <i data-lucide="printer" class="w-3.5 h-3.5 text-indigo-500"></i>
            <span>Creator &amp; Print</span>
          </h4>
          <ul class="space-y-2.5 text-xs">
            <li><a href="/tools/passport-photo-maker.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">US 2x2 Passport Photo Maker</a></li>
            <li><a href="/tools/business-card-letterhead-maker.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">US Business Card &amp; Letterhead</a></li>
            <li><a href="/tools/shipping-label-envelope-printer.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Shipping Label &amp; Envelope Printer</a></li>
            <li><a href="/tools/kdp-bleed-calculator.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Amazon KDP Bleed Calculator</a></li>
            <li><a href="/tools/safe-zone-checker.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Safe Zone Checker</a></li>
            <li><a href="/tools/thumbnail-previewer.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Thumbnail Previewer</a></li>
            <li><a href="/tools/aspect-ratio-calculator.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Aspect Ratio &amp; 4MP Checker</a></li>
            <li><a href="/tools/qr-code-generator.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Custom QR Code Generator</a></li>
          </ul>
        </div>

        <!-- Col 4: Finance & US Standards (10 Tools) -->
        <div>
          <h4 class="font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider mb-4 flex items-center gap-1.5">
            <i data-lucide="calculator" class="w-3.5 h-3.5 text-indigo-500"></i>
            <span>Finance &amp; Standards</span>
          </h4>
          <ul class="space-y-2.5 text-xs">
            <li><a href="/tools/sales-tax-tip-calculator.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Sales Tax &amp; Tip Split</a></li>
            <li><a href="/tools/mortgage-loan-calculator.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">US Mortgage &amp; Loan Calculator</a></li>
            <li><a href="/tools/ecommerce-fee-calculator.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Etsy, eBay &amp; Amazon Fee Calculator</a></li>
            <li><a href="/tools/real-estate-commission-calculator.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Real Estate Commission Split</a></li>
            <li><a href="/tools/us-timezone-meeting-planner.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">US Time Zone Planner</a></li>
            <li><a href="/tools/us-zip-areacode-lookup.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">ZIP &amp; Area Code Lookup</a></li>
            <li><a href="/tools/us-vin-decoder-validator.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">US VIN Decoder &amp; Validator</a></li>
            <li><a href="/tools/lawn-paint-concrete-diy-estimator.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Lawn, Paint &amp; Concrete DIY</a></li>
            <li><a href="/tools/military-time-date-calculator.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Military Time &amp; Date Calculator</a></li>
            <li><a href="/tools/final-grade-exam-calculator.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Final Exam Grade Calculator</a></li>
          </ul>
        </div>

        <!-- Col 5: Company & Legal (Dedicated, Clean Column!) -->
        <div>
          <h4 class="font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider mb-4 flex items-center gap-1.5">
            <i data-lucide="shield" class="w-3.5 h-3.5 text-indigo-500"></i>
            <span>Company &amp; Legal</span>
          </h4>
          <ul class="space-y-2.5 text-xs">
            <li><a href="/blog" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Blog &amp; Technical Guides</a></li>
            <li><a href="/about.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">About MultiTools Hub</a></li>
            <li><a href="/contact.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Contact Support</a></li>
            <li><a href="/privacy-policy.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Privacy Policy</a></li>
            <li><a href="/terms.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Terms of Service</a></li>
            <li><a href="/disclaimer.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Legal Disclaimer</a></li>
          </ul>
        </div>

      </div>

      <!-- Bottom Copyright & Privacy Guarantee Row -->
      <div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <div class="flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
          <span>© 2026 MultiTools Hub. All rights reserved. 100% Client-Side Private Utility Suite.</span>
        </div>
        <div class="flex items-center gap-6 text-xs">
          <a href="/privacy-policy.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Privacy</a>
          <a href="/terms.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Terms</a>
          <a href="/contact.html" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Contact</a>
          <span class="text-slate-400 dark:text-slate-600">|</span>
          <span class="text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            All Systems Operational
          </span>
        </div>
      </div>

    </div>
  </footer>

  <script src="/assets/js/main.js"></script>
  <script>
    document.addEventListener('DOMContentLoaded', () => {
      const filterBtns = document.querySelectorAll('.category-filter-btn');
      const cards = document.querySelectorAll('.blog-card');
      const searchInput = document.getElementById('blog-search-input');

      let currentCategory = 'all';
      let currentQuery = '';

      function filterBlogCards() {
        const queryTerms = currentQuery ? currentQuery.split(/\s+/).filter(Boolean) : [];
        cards.forEach(card => {
          const cardCat = card.getAttribute('data-category') || '';
          const cardKeywords = (card.getAttribute('data-keywords') || '') + ' ' + (card.innerText || card.textContent || '').toLowerCase();
          
          const matchesCat = (currentCategory === 'all') || (cardCat === currentCategory);
          let matchesQuery = true;
          if (queryTerms.length > 0) {
            matchesQuery = queryTerms.every(term => cardKeywords.includes(term));
          }

          if (matchesCat && matchesQuery) {
            card.classList.remove('hidden');
          } else {
            card.classList.add('hidden');
          }
        });
      }

      filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          filterBtns.forEach(b => {
            b.classList.remove('bg-indigo-600', 'text-white', 'shadow-sm');
            b.classList.add('bg-white', 'dark:bg-slate-900', 'text-slate-600', 'dark:text-slate-300');
          });
          btn.classList.add('bg-indigo-600', 'text-white', 'shadow-sm');
          btn.classList.remove('bg-white', 'dark:bg-slate-900', 'text-slate-600', 'dark:text-slate-300');

          currentCategory = btn.getAttribute('data-category');
          filterBlogCards();
        });
      });

      if (searchInput) {
        searchInput.addEventListener('input', (e) => {
          currentQuery = e.target.value.toLowerCase().trim();
          filterBlogCards();
        });
      }
    });
  </script>
</body>
</html>`;
}

module.exports = {
  renderArticleHtml,
  renderBlogIndexHtml,
  BLOG_DIR
};
