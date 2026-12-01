# UI / UX Audit — MultiTools Hub

**Production Website:** `https://multitoolshub.de5.net/`  
**Audit Date:** 2026-12-01  
**Status:** Phase 2 Initial Audit (Pre-Implementation)

---

## 1. Confirmed UI/UX & Accessibility Issues

### [HIGH] UX-001: Empty / Fake Advertisement Placeholders Occupy Prominent Space Across Homepage & All 363 Tools
- **Affected Files & URLs:**
  - `index.html` (lines 1934–1939): 100px tall dashed `"Advertisement Space • Responsive In-Feed Placement"` banner inside the directory.
  - All 363 `tools/*.html`: 280px+ tall dashed `"Advertisement Space / Future Ad Placement Slot"` card at the top of the right sidebar (`#tool-sidebar-ad-slot`).
- **Impact:** Creates dead empty space above the Privacy Box & Related Tools on every tool page and disrupts the homepage tool grid.
- **Recommended Fix:** Remove all ad placeholder containers and associated `.ad-slot-*` CSS rules (`assets/css/style.css`) so the sidebar starts directly with the Privacy Box and Related Tools.
- **Verification Status:** Confirmed; pending removal.

### [HIGH] UX-002: Global CSS Rule `.grid.lg\:grid-cols-3` Breaks 256 Inner 3-Column Tool Grids on Desktop
- **Affected Files:** `assets/css/style.css` (lines 284–289) affecting **256 tool pages** (`tools/auto-loan-calculator.html`, `tools/age-calculator.html`, `tools/bmi-calculator.html`, `tools/word-character-counter.html`, etc.).
- **Root Cause:**
  ```css
  @media (min-width: 1024px) {
    .grid.lg\:grid-cols-3 {
      grid-template-columns: minmax(0, 1fr) 320px !important;
    }
  }
  ```
  Because 256 tool pages use `lg:grid-cols-3` BOTH on the outer workspace+sidebar container AND on inner 3-column sections (e.g. Related Tools cards or 3-column result grids), this `!important` rule forces inner 3-column grids into an awkward `1fr 320px` 2-column layout on screens `>= 1024px`.
- **Recommended Fix:** Scope the sidebar rule strictly to the outer workspace grid (`main > .grid.lg\:grid-cols-3` or `.grid.lg\:grid-cols-3.items-start`) so inner 3-column grids render properly as 3 equal columns.
- **Verification Status:** Confirmed; pending fix.

### [HIGH] UX-003: Duplicate Mobile Drawer IDs Across All 363 Blog Guides & 7 Core Pages
- **Affected Files & URLs:** All 363 `blog/guide-*.html`, plus `about.html`, `contact.html`, `disclaimer.html`, `privacy-policy.html`, `privacy.html`, `terms.html`, `404.html`.
- **Root Cause:**
  - `about.html`, `contact.html`, `disclaimer.html`, `privacy-policy.html`, `privacy.html`, `terms.html`, `404.html` include `<div id="global-header"></div>` (which injects `#gm-drawer`) AND still contain a legacy hardcoded `<div id="mobile-menu-drawer">` + 8–10 duplicate `<!-- Header -->` comments.
  - All 363 `blog/guide-*.html` contain two copies of `#mobile-menu-backdrop`, `#mobile-menu-drawer`, `#mobile-menu-close`, and `#saved-tools-mobile-trigger`.
- **Impact:** Invalid HTML duplicate IDs, potential mobile drawer event listener conflicts, and bloated HTML.
- **Recommended Fix:** Remove duplicate mobile drawer blocks on all 363 blog pages and legacy drawer markup on core pages that use `#global-header`.
- **Verification Status:** Confirmed; pending fix.

### [MEDIUM] UX-004: Navigation Count & Category Coverage Bugs in `assets/js/global-components.js`
- **Affected File:** `assets/js/global-components.js`
- **Details:**
  1. Line 185: `"More Suites"` badge displays `247` tools and `"11 Specialized Suites"`, whereas the 10 remaining suites actually sum to **217** tools (`32 + 84 + 30 + 217 = 363`).
  2. Lines 290–301: `buildMobileMenuSections()` lists only **10 of the 13 categories**, omitting `Productivity (11)`, `USA Standards (9)`, and `Global Trade (8)` from mobile navigation.
  3. Lines 152 & 607: `JWT Debugger` links to `tools/jwt-debugger-decoder` (redirected) instead of `tools/jwt-payload-decoder`.
  4. Lines 654 & 673: Privacy links point to `privacy.html` (redirected) instead of `privacy-policy`.
- **Recommended Fix:** Correct counts (`217`, `10 Suites`), add all 13 categories to the mobile drawer, and update links to canonical URLs.
- **Verification Status:** Confirmed; pending fix.

### [MEDIUM] UX-005: Stray `>` Text Rendered at Top of All 363 Blog Guide Pages & Invalid `</div></ul>` in 80 Tool Pages
- **Affected Files:**
  - All 363 `blog/guide-*.html`: double `>>` on 5 `<meta>` tags leaks visible `>` characters in browsers.
  - 80 PDF & Image Converter `tools/*.html`: `<div class="...">...</div></ul>` places a `<div>` directly inside `<ul>` inside the Privacy Box.
- **Recommended Fix:** Clean `>>` to `>` across all 363 blog pages and move the tip `<div>` outside `</ul>` across all 80 tool pages.
- **Verification Status:** Confirmed; pending fix.

### [LOW] UX-006: `tools/jpg-to-pdf.html` (and PDF/Image Converter Tools) Self-Link in Related Tools Box
- **Affected Files:** `tools/jpg-to-pdf.html` (line 530) and potentially sibling PDF/converter tools list the current tool inside "Related Tools".
- **Recommended Fix:** Filter out the current tool's own link from its Related Tools card where applicable.
- **Verification Status:** Confirmed on `jpg-to-pdf.html`; check across 80 engine pages during Phase 3.

---

## 2. Responsive & Accessibility Check Plan (Phase 4)

All 8 target viewports (`320px`, `375px`, `390px`, `430px`, `768px`, `1024px`, `1366px`, `1920px`) will be verified for horizontal overflow (`scrollWidth <= innerWidth`), navigation drawer usability, dropzone accessibility, and contrast after Phase 3 fixes.
