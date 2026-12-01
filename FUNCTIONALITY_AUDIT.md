# Functionality Audit — MultiTools Hub

**Production Website:** `https://multitoolshub.de5.net/`  
**Audit Date:** 2026-12-01  
**Status:** Phase 2 Initial Audit (Pre-Implementation)

---

## 1. Architecture & Script Coverage Inventory

- **Total Active Tools:** 363 (100% mapped to HTML files in `tools/` and JS engines in `assets/js/tools/`).
- **Shared Multi-Tool Engines:**
  - `assets/js/tools/pdf-suite-engine.js` powers **32** PDF tools (`categories/pdf`).
  - `assets/js/tools/image-conversion-engine.js` powers **48** image converter tools (`categories/converters`).
- **Dedicated Tool Scripts:** **283** tools each load a dedicated JS module in `assets/js/tools/<slug>.js`.
- **Syntax Validation:** All 305 files in `assets/js/tools/` and 4 core JS files passed Node `vm.Script` syntax parsing (0 syntax errors).
- **External Upload / Privacy Check:** 0 tools upload user files to external servers; 100% of processing runs client-side.
- **Unused / Legacy JS Files:** 20 unreferenced JS files exist in `assets/js/tools/` (e.g., `pdf-merger-organizer.js`, `pdf-splitter-images.js`, `pdf-to-grayscale.js`, `html-to-pdf.js`, `markdown-to-pdf.js`, `currency-converter.js`, etc.).

---

## 2. Confirmed Functionality Bugs

### [HIGH] FUNC-001: `*-to-gif` and `pdf-to-gif` Output PNG Bytes Disguised as `.gif`
- **Affected Files & URLs:**
  - `assets/js/tools/image-conversion-engine.js` (lines 210–223): affects `avif-to-gif`, `bmp-to-gif`, `jpg-to-gif`, `png-to-gif`, `svg-to-gif`, `tiff-to-gif`, `webp-to-gif`.
  - `assets/js/tools/pdf-suite-engine.js` (lines 701–705): affects `pdf-to-gif` (`/tools/pdf-to-gif`).
- **Root Cause:** Browsers (Chrome, Firefox, Edge) do not support `canvas.toBlob(cb, 'image/gif')`, returning `null` or PNG. Both engines fall back to `canvas.toBlob(cb, 'image/png')` and label the output `type: 'image/gif'` with a `.gif` filename!
- **Recommended Fix:** Implement a genuine pure-JS GIF89a encoder (with 256-color palette quantization + LZW compression) in both engines so `.gif` downloads have authentic `GIF89a` magic bytes and decode as true GIF images.
- **Verification Status:** Confirmed via code inspection; pending fix and magic-byte verification.

### [HIGH] FUNC-002: `*-to-avif` and `pdf-to-avif` Silently Output WebP Bytes Named `.avif` When AVIF Encoding Is Unsupported
- **Affected Files & URLs:**
  - `assets/js/tools/image-conversion-engine.js` (lines 316–321): affects `bmp-to-avif`, `jpg-to-avif`, `png-to-avif`, `svg-to-avif`, `webp-to-avif`.
  - `assets/js/tools/pdf-suite-engine.js` (lines 706–710): affects `pdf-to-avif` (`/tools/pdf-to-avif`).
- **Root Cause:** When `canvas.toBlob(..., 'image/avif')` is unsupported by the host browser/OS codec, both engines silently fall back to `image/webp` while keeping the `.avif` file extension.
- **Recommended Fix:** Verify `blob && blob.type === 'image/avif'`; if unsupported by the browser, throw a clear, honest error advising the user to use a browser with native AVIF encoding (e.g., modern Chrome/Firefox) or convert to WebP/PNG instead of producing mislabeled files.
- **Verification Status:** Confirmed via code inspection; pending fix.

### [HIGH] FUNC-003: `contact.html` Contact Form Simulates Submission Without Sending Anything
- **Affected File & URL:** `contact.html` (`/contact`, lines 333–344)
- **Root Cause:** Form submit handler calls `e.preventDefault()`, shows a toast `"Your message has been received. Our team will get back to you shortly."`, and resets the form — with no backend, email dispatch, or issue link.
- **Recommended Fix:** Preserve zero-backend static architecture while making the form genuinely useful and honest: allow generating a pre-formatted support message with one-click Copy / direct channel links (X, Threads, GitHub Issues) and clearly indicate client-side message preparation rather than claiming server delivery.
- **Verification Status:** Confirmed; pending fix.

### [MEDIUM] FUNC-004: `bmi-calculator.js` Misclassifies BMI `29.90`–`29.99` as `"Normal Weight"`
- **Affected Files & URL:** `assets/js/tools/bmi-calculator.js` (line 29), `/tools/bmi-calculator`
- **Root Cause:** Condition `else if (bmi >= 25 && bmi < 29.9)` leaves a gap between `29.9` and `30.0`, causing `BMI = 29.95` to fall back to the default `'Normal Weight'`.
- **Verification:** Confirmed via Node test (`h=100cm, w=29.95kg` returned `Normal Weight`).
- **Recommended Fix:** Change condition to `bmi >= 25 && bmi < 30`.
- **Verification Status:** Confirmed failing test; pending fix.

### [MEDIUM] FUNC-005: `image-conversion-engine.js` Batch ZIP Relies Only on External CDN (`cdnjs`)
- **Affected File:** `assets/js/tools/image-conversion-engine.js` (lines 46–55)
- **Root Cause:** `ensureJSZip()` only tries `https://cdnjs.cloudflare.com/...`, ignoring the local `../assets/js/vendor/jszip.min.js` already bundled in the repo (unlike `pdf-suite-engine.js` which tries local vendor first).
- **Recommended Fix:** Load `../assets/js/vendor/jszip.min.js` first with CDN fallback.
- **Verification Status:** Confirmed; pending fix.

### [MEDIUM] FUNC-006: `html-to-pdf` and `markdown-to-pdf` in `pdf-suite-engine.js` Render Raw Markup Tags Instead of Formatted Text
- **Affected Files & URLs:** `assets/js/tools/pdf-suite-engine.js` (lines 825–839), `/tools/html-to-pdf`, `/tools/markdown-to-pdf`
- **Details:** Uploading an `.html` or `.md` file dumps raw `<!DOCTYPE html>`, `<div>`, or `#`/`**` characters into plain text PDF lines.
- **Recommended Fix:** Strip HTML `<script>`/`<style>` and parse headings/paragraphs/lists cleanly from HTML and Markdown into styled `pdf-lib` typography (headings, bold/lists, paragraphs) so the generated PDF is cleanly formatted.
- **Verification Status:** Confirmed; pending improvement.

### [MEDIUM] FUNC-007: `military-time-date-calculator.js` Hardcodes 2026 US Federal Holiday Dates
- **Affected File & URL:** `assets/js/tools/military-time-date-calculator.js` (lines 139–151), `/tools/military-time-date-calculator`
- **Details:** Floating holidays (MLK Day, Presidents' Day, Memorial Day, Labor Day, Columbus Day, Thanksgiving) are hardcoded to 2026 MM-DD values (`01-19`, `02-16`, `05-25`, etc.), which will be off by 1–6 days for any other year selected.
- **Recommended Fix:** Compute US Federal Holidays dynamically for each year `cur.getFullYear()`.
- **Verification Status:** Confirmed; pending fix.

### [LOW] FUNC-008: `favicon-generator.html` Missing `#fav-manifest-code` Preview Element & Relies on Unbundled CDN JSZip Fallback
- **Affected Files & URL:** `tools/favicon-generator.html`, `assets/js/tools/favicon-generator.js` (line 232), `/tools/favicon-generator`
- **Details:** `updateManifestPreview()` writes to `#fav-manifest-code` which does not exist in the HTML (safe null check prevents crash, but user cannot preview `site.webmanifest` in-page).
- **Recommended Fix:** Add the `#fav-manifest-code` preview block in `tools/favicon-generator.html` (or verify `jszip.min.js` inclusion).
- **Verification Status:** Confirmed; pending fix.

---

## 3. Sample Verification Results (Phase 1 Baseline)

| Tool Slug | Category | Test Case | Result |
|---|---|---|---|
| `compound-interest-calculator` | finance | `$10,000`, 5% APR, 5 yrs monthly | **PASS** (`$12,833.59`) |
| `auto-loan-calculator` | finance | `$30k` price, `$5k` down, 6%, 60m, 0% tax | **PASS** (`$483.32`) |
| `vat-reverse-charge-calculator` | finance | `€1,000` at 20% B2C vs B2B | **PASS** (`€1,200.00 / €1,000.00`) |
| `bmi-calculator` | health | `180cm/75kg` + edge `29.95` | **FAIL** (`29.95` → `Normal Weight`) |
| `temperature-converter` | converters | `100°C` to `°F` | **PASS** (`212`) |
| `length-converter` | converters | `1 km` to `m` | **PASS** (`1000`) |
| `json-formatter-validator` | developer | Pretty-print `{"a":1,"b":[2,3]}` | **PASS** |
| `jwt-payload-decoder` | developer | Decode HS256 JWT header + payload | **PASS** |
| `base64-text-encoder-decoder` | developer | Encode `Hello MultiTools!` | **PASS** (`SGVsbG8gTXVsdGlUb29scyE=`) |
| `word-character-counter` | text | Count words & paragraphs | **PASS** (`5 words, 2 paras`) |
| `military-time-date-calculator` | usa-lifestyle | `2:30 PM` → `1430` | **PASS** (`1430`) |

---

## 4. Potential Risks Requiring Browser Testing in Phase 4

- **HEIC Decoding (`heic-to-bmp`, `heic-to-ico`, `heic-to-pdf`, `heic-to-webp`):** Neither `pdf-suite-engine.js` nor `image-conversion-engine.js` bundles `heic2any` locally (`tools/heic-to-*.html` do not load `heic2any`). Decoding `.heic` relies on native OS/browser `<img>` support (works on Safari/macOS; fails with decode error on Chrome/Edge Windows unless browser supports HEIF). Tool UI & copy should state this limitation accurately.
- **PDF Tools Scope:** The 32 tools in `categories/pdf` are conversion tools (`*-to-pdf` and `pdf-to-*`) powered by `pdf-suite-engine.js`. Dedicated merge/split/rotate/watermark/metadata JS files exist in `assets/js/tools/` as unreferenced legacy files; no broken pages exist, and all 32 active PDF tools must be verified in a real headless browser in Phase 4.
