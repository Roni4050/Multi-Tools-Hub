/**
 * Clean Corpus Analyzer & Extractor
 * Extracts full-sentence HTML blocks and factors out repetitive templates
 * to measure the exact minimal set of unique translatable strings.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
require(path.join(ROOT, 'assets/js/tools-catalog.js'));
const catalog = window.TOOLS_CATALOG;

// Check how tools/*.html blocks look:
// Specifically check <h1>, <p> intro, workspace controls, <article> blocks, sidebar blocks
const allUiNodes = new Map();
const allArticleNodes = new Map();

// Block-level extraction: collect leaf blocks (h1-h6, p, li, label, button, option, summary, th, td, a, span without block children)
const INLINE_TAGS = new Set(['strong', 'b', 'em', 'i', 'code', 'kbd', 'span', 'a', 'small', 'mark', 'abbr', 'sup', 'sub', 'br']);

function stripAttrsKeepSemantic(html) {
  // Keep <strong>, <em>, <code>, <kbd>, <br> cleanly; simplify <a ...>...</a> and <span ...>...</span>
  return html
    .replace(/<i\b[^>]*data-lucide[^>]*><\/i>/gi, '')
    .replace(/<svg[\s\S]*?<\/svg>/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// Extract leaf text & attribute strings cleanly, plus full <p>/<li>/<h*> when they only have <strong>/<code>/<kbd>/<em>
function extractFromHtml(html, targetMap) {
  // Remove scripts, styles, comments, svgs
  let clean = html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<svg[\s\S]*?<\/svg>/gi, '');

  // Extract attributes
  for (const m of clean.matchAll(/\b(placeholder|title|aria-label|alt)=("([^"]*)"|'([^']*)')/gi)) {
    const val = (m[3] !== undefined ? m[3] : m[4]).replace(/\s+/g, ' ').trim();
    if (val && /[a-zA-Z]{2,}/.test(val) && !/^(https?:\/\/|mailto:|#[0-9a-fA-F]{3,8}$|\.[a-z0-9]+$)/.test(val)) {
      targetMap.set(val, (targetMap.get(val) || 0) + 1);
    }
  }

  // Extract <p>, <li>, <h1>..<h6>, <summary>, <label>, <option>, <button> inner texts
  // Wait: for exact replacement during static build, we also want to know how many unique text nodes exist.
}

// Let's count unique strings in tools-ui.json after excluding template patterns
const toolsUi = JSON.parse(fs.readFileSync(path.join(ROOT, 'locales/en/tools-ui.json'), 'utf8'));
const keys = Object.keys(toolsUi);

let buckets = {
  welcomeTemplate: 0,
  guideCardTitle: 0,
  launchAttr: 0,
  pdfImgHowWorks: 0,
  pdfImgFaqQ1: 0,
  pdfImgFaqQ2: 0,
  pdfImgFaqQ3: 0,
  pdfImgUploadTitle: 0,
  pdfImgActionBtn: 0,
  pdfImgSupported: 0,
  seoTitleSuffix: 0,
  seoMetaEnjoy: 0,
  seoMetaUse: 0,
  ogAltSuffix: 0,
  rest: []
};

for (const k of keys) {
  if (/^Welcome to the free online /.test(k)) buckets.welcomeTemplate++;
  else if (/^Complete Guide to /.test(k)) buckets.guideCardTitle++;
  else if (/^Launch /.test(k)) buckets.launchAttr++;
  else if (/^How .+ Works$/.test(k)) buckets.pdfImgHowWorks++;
  else if (/^How does .+ conversion keep my files private\?$/.test(k)) buckets.pdfImgFaqQ1++;
  else if (/^Can I batch convert multiple .+/.test(k)) buckets.pdfImgFaqQ2++;
  else if (/^What are the format details and limitations for .+/.test(k)) buckets.pdfImgFaqQ3++;
  else if (/^Upload or Drag & Drop .+/.test(k)) buckets.pdfImgUploadTitle++;
  else if (/^Process & Convert with .+/.test(k)) buckets.pdfImgActionBtn++;
  else if (/^Supported inputs: /.test(k)) buckets.pdfImgSupported++;
  else if (/\| MultiTools Hub$/.test(k)) buckets.seoTitleSuffix++;
  else if (/^Free online .+ Enjoy fast, secure browser processing/.test(k)) buckets.seoMetaEnjoy++;
  else if (/^Use our free .+ Fast client-side processing/.test(k)) buckets.seoMetaUse++;
  else buckets.rest.push(k);
}

const restChars = buckets.rest.reduce((a, b) => a + b.length, 0);
console.log({
  total: keys.length,
  welcomeTemplate: buckets.welcomeTemplate,
  guideCardTitle: buckets.guideCardTitle,
  launchAttr: buckets.launchAttr,
  pdfImgHowWorks: buckets.pdfImgHowWorks,
  pdfImgFaqQ1: buckets.pdfImgFaqQ1,
  pdfImgFaqQ2: buckets.pdfImgFaqQ2,
  pdfImgFaqQ3: buckets.pdfImgFaqQ3,
  pdfImgUploadTitle: buckets.pdfImgUploadTitle,
  pdfImgActionBtn: buckets.pdfImgActionBtn,
  pdfImgSupported: buckets.pdfImgSupported,
  seoTitleSuffix: buckets.seoTitleSuffix,
  seoMetaEnjoy: buckets.seoMetaEnjoy,
  seoMetaUse: buckets.seoMetaUse,
  restCount: buckets.rest.length,
  restChars
});
