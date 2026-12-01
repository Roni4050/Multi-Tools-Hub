# Performance Audit — MultiTools Hub

**Production Website:** `https://multitoolshub.de5.net/`  
**Audit Date:** 2026-12-01  
**Status:** Phase 2 Initial Audit (Pre-Implementation)

---

## 1. Asset & Dependency Inventory

| Asset / Resource | Size (Uncompressed) | Loading Behavior |
|---|---:|---|
| `assets/css/tailwind.min.css` | 86.4 KB | Linked in `<head>` **AND** double-imported via `@import 'tailwind.min.css'` in `style.css` |
| `assets/css/style.css` | 8.9 KB | Linked in `<head>`; contains render-blocking `@import url('https://fonts.googleapis.com/...')` |
| `assets/css/global-components.css` | 10.7 KB | Linked in `<head>` on core, category, and blog hub pages |
| `https://unpkg.com/lucide@latest` | External CDN | Render-blocking `<script>` in `<head>` without `defer` across 750+ pages |
| `assets/js/vendor/pdf-lib.min.js` | 512.8 KB | Render-blocking `<script>` in `<head>` on 32 PDF tool pages (even though `pdf-suite-engine.js` lazy-loads it) |
| `assets/js/vendor/pdf.min.js` | 312.5 KB | Render-blocking `<script>` in `<head>` on 32 PDF tool pages |
| `assets/js/vendor/jszip.min.js` | 95.3 KB | Render-blocking `<script>` in `<head>` on 32 PDF tool pages |
| `assets/js/vendor/pdf.worker.min.js` | 1,061.7 KB | Loaded lazily as Web Worker by `pdf.js` on demand |
| `assets/js/tools-catalog.js` | 193.6 KB | Loaded at end of `<body>` on `index.html` |
| `assets/js/homepage-controller.js` | 40.1 KB | Loaded at end of `<body>` on `index.html` |
| `assets/js/global-components.js` | 54.9 KB | Loaded at end of `<body>` on core/category pages |
| `assets/js/main.js` | 27.5 KB | Loaded at end of `<body>` site-wide |
| `blog.html` & `blog/index.html` | 869.1 KB each | Large static HTML payload containing all 363 full guide cards inline |

---

## 2. Confirmed Performance Bottlenecks

### [HIGH] PERF-001: Duplicate CSS Loading (`@import 'tailwind.min.css'`) & Render-Blocking Google Fonts `@import`
- **Affected File:** `assets/css/style.css` (lines 1–2)
- **Details:**
  1. `@import 'tailwind.min.css';` triggers a redundant stylesheet parse/request because every HTML page already loads `tailwind.min.css?v=1.0` directly via `<link rel="stylesheet">`.
  2. `@import url('https://fonts.googleapis.com/css2?...')` inside `style.css` creates a sequential network waterfall (HTML → `style.css` → `fonts.googleapis.com` CSS → `fonts.gstatic.com` WOFF2) and blocks rendering.
- **Recommended Fix:** Remove `@import 'tailwind.min.css';` from `style.css`; keep Google Fonts non-blocking or use `font-display: swap` / system fallbacks cleanly without blocking CSSOM construction.
- **Verification Status:** Confirmed; pending fix.

### [HIGH] PERF-002: Render-Blocking External & Heavy Vendor Scripts in `<head>`
- **Affected Files:**
  - `https://unpkg.com/lucide@latest` (and synchronous `document.write` fallback) in `<head>` across `index.html`, `categories/*.html`, `tools/*.html`, `blog/*.html`, and core pages.
  - `../assets/js/vendor/pdf-lib.min.js` (512.8 KB), `pdf.min.js` (312.5 KB), and `jszip.min.js` (95.3 KB) = **920.6 KB** of synchronous render-blocking scripts in `<head>` on the 32 PDF tool pages — even though `pdf-suite-engine.js` already lazy-loads them on demand (`ensurePdfLib()`, `ensurePdfJs()`, `ensureJSZip()`).
- **Impact:** Directly degrades **LCP**, **FCP**, and **INP** on mobile connections.
- **Recommended Fix:** Add `defer` to `lucide` script tags (and remove synchronous `document.write` blocking fallback in favor of async fallback already handled in `global-components.js` / DOMContentLoaded), and defer or lazy-load the 920 KB vendor PDF libraries so initial render is instant.
- **Verification Status:** Confirmed; pending fix.

### [MEDIUM] PERF-003: Unnecessary Ad-Slot CLS CSS & Empty Reserved Min-Height Containers
- **Affected Files:** `assets/css/style.css`, `index.html`, all 363 `tools/*.html`
- **Details:** `.ad-slot-card` (`min-height: 280px`) and `.ad-slot-banner` (`min-height: 100px`) reserve layout height for non-existent ads.
- **Recommended Fix:** Remove unused ad CSS and containers.
- **Verification Status:** Confirmed; pending fix.

### [LOW] PERF-004: Redundant `MutationObserver` on `document.documentElement` & Repeated `lucide.createIcons()` Calls
- **Affected File:** `assets/js/main.js` (lines 21–28, 76, 258, 291, 353, 397, 468, 688)
- **Details:** `enforcePermanentDarkMode()` attaches a `MutationObserver` forever on `<html>` (`class="dark"` is already static in HTML), and `lucide.createIcons()` scans the entire DOM multiple times during page load instead of scoping or running once.
- **Recommended Fix:** Keep `lockDark()` lightweight without unnecessary global observers if safe, and ensure caching headers in `_headers` remain Cloudflare Pages optimal.

---

## 3. Core Web Vitals Targets & Testing Note

- **Targets:** LCP `<= 2.5s`, CLS `<= 0.1`, INP `<= 200ms`.
- **Measurement Note:** Real Lighthouse / Web Vitals timings cannot be fabricated offline; Phase 4 will verify asset byte reductions, elimination of render-blocking scripts, and zero layout shift / overflow locally.
