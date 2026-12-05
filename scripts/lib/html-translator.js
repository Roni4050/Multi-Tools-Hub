/**
 * MultiTools Hub — Safe HTML Tokenizer & Translator + Shared Localized Chrome Builders
 * Translates text nodes and safe UI attributes (placeholder, title, aria-label, alt)
 * while preserving all DOM IDs, CSS classes, JS hooks, <code>/<pre>/<textarea>, and <option value="...">.
 */

const fs = require('fs');
const path = require('path');

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeAttr(str) {
  return escapeHtml(str).replace(/'/g, '&#39;');
}

function decodeBasicEntities(str) {
  return String(str || '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function interpolate(tpl, vars) {
  if (!tpl || !vars) return tpl;
  return String(tpl).replace(/\{([a-zA-Z0-9_]+)\}/g, (m, k) => (Object.prototype.hasOwnProperty.call(vars, k) ? vars[k] : m));
}

/**
 * Builds a fast translation resolver function `tr(rawText, ctx)` for a given locale.
 */
function createTranslator(localeData, enCatalog) {
  const {
    common = {},
    home = {},
    categories = {},
    pages = {},
    catalog = {},
    toolsUi = {},
    toolsJs = {},
    blogTemplates = {},
    toolTemplates = {}
  } = localeData;

  const exactMap = new Map();

  // Populate exact lookup map (highest priority last or first cleanly)
  function addEntries(obj) {
    if (!obj || typeof obj !== 'object') return;
    for (const [k, v] of Object.entries(obj)) {
      if (typeof v === 'string' && k) {
        exactMap.set(k, v);
        const decoded = decodeBasicEntities(k);
        if (decoded !== k) exactMap.set(decoded, decodeBasicEntities(v));
      }
    }
  }

  addEntries(pages);
  addEntries(toolsJs);
  addEntries(toolsUi);

  // Also map all static (non-placeholder) English blog & tool template entries -> localized values
  try {
    const enDir = path.resolve(__dirname, '..', '..', 'locales', 'en');
    const enBt = JSON.parse(fs.readFileSync(path.join(enDir, 'blog-templates.json'), 'utf8'));
    const enTt = JSON.parse(fs.readFileSync(path.join(enDir, 'tool-templates.json'), 'utf8'));
    for (const [k, enVal] of Object.entries(enBt)) {
      if (typeof enVal === 'string' && !enVal.includes('{') && blogTemplates[k]) {
        exactMap.set(enVal, blogTemplates[k]);
        exactMap.set(decodeBasicEntities(enVal), decodeBasicEntities(blogTemplates[k]));
      }
    }
    for (const [k, enVal] of Object.entries(enTt)) {
      if (typeof enVal === 'string' && !enVal.includes('{') && toolTemplates[k]) {
        exactMap.set(enVal, toolTemplates[k]);
        exactMap.set(decodeBasicEntities(enVal), decodeBasicEntities(toolTemplates[k]));
      }
    }
  } catch (e) {}

  // Common UI phrases
  const ui = common.ui || {};
  const nav = common.nav || {};
  const bm = common.bookmarks || {};
  const catItems = (categories && categories.items) || {};

  const commonExact = {
    'Home': nav.home,
    'Tools': 'Tools',
    'Back to Home': ui.backToHome,
    'Save Tool': bm.saveTool,
    'Saved in Bookmarks': bm.savedInBookmarks,
    'Bookmark this tool': bm.bookmarkThisTool,
    'Free Online Tool': ui.freeOnlineTool,
    'Client-Side Processing': ui.clientSideProcessing,
    '100% In-Browser Privacy': ui.inBrowserPrivacy,
    'Zero Server Upload': ui.zeroServerUpload,
    '100% Client-Side Private': ui.privacyBadge,
    'Tool Specifications': ui.toolSpecifications,
    'Execution:': ui.executionLabel,
    '100% In-Browser': ui.inBrowserValue,
    'Category:': ui.categoryLabel,
    'Cloud Storage:': ui.cloudStorageLabel,
    'Zero Uploads': ui.zeroUploadsValue,
    'Privacy Guarantee': ui.privacyGuarantee,
    'All data processing occurs locally in your browser memory. Your files and inputs are never stored or transmitted to external servers.': ui.privacyGuaranteeDesc,
    'Related Tools': ui.relatedTools,
    'View All': ui.viewAll,
    'Recommended Reading': ui.recommendedReading,
    'Read Step-by-Step Guide': ui.readStepByStepGuide,
    'Read Guide': ui.readGuide,
    'Open Tool': bm.openTool,
    '5 min read': ui.minRead,
    'Open': ui.open,
    'Blog & Guides': nav.guidesAndBlog,
    'Blog &amp; Guides': nav.guidesAndBlog,
    'Guides & Blog': nav.guidesAndBlog,
    'Breadcrumb': 'Breadcrumb',
    'All Categories': nav.allCategories,
    'Contact Support': nav.contactSupport,
    'Privacy Policy': nav.privacyPolicy,
    'Terms of Service': nav.termsOfService,
    'About Us': nav.aboutUs,
    'Disclaimer': nav.disclaimer,
    'Read our complete 2026 problem-solving tutorial with step-by-step instructions, practical use cases, and expert tips.': ui.guideIntro
  };
  for (const [k, v] of Object.entries(commonExact)) {
    if (v) exactMap.set(k, v);
  }

  // Category names & short names
  for (const [catId, item] of Object.entries(catItems)) {
    if (item && item.shortName) {
      exactMap.set(catId, item.shortName);
    }
    if (item && item.name) {
      exactMap.set(item.name, item.name);
    }
  }
  const enCatNames = {
    'PDF Suite': catItems.pdf?.shortName,
    'Converters': catItems.converters?.shortName,
    'Developer': catItems.developer?.shortName,
    'Utilities': catItems.utility?.shortName,
    'Finance & Tax': catItems.finance?.shortName,
    'Image Tools': catItems.image?.shortName,
    'Creator': catItems.creator?.shortName,
    'Creator & Social': catItems.creator?.name,
    'Text & Lists': catItems.text?.shortName,
    'Productivity': catItems.productivity?.shortName,
    'SEO': catItems.seo?.shortName,
    'SEO & Webmaster': catItems.seo?.name,
    'SEO & Webmasters': catItems.seo?.name,
    'USA Standards': catItems['usa-lifestyle']?.shortName,
    'Health': catItems.health?.shortName,
    'Health & Fitness': catItems.health?.name,
    'Health & Lifestyle': catItems.health?.name,
    'Global Trade': catItems.global?.shortName
  };
  for (const [enN, trN] of Object.entries(enCatNames)) {
    if (trN) exactMap.set(enN, trN);
  }

  // Catalog names & descriptions
  const enNameToTr = new Map();
  for (const [slug, enObj] of Object.entries(enCatalog)) {
    const trObj = catalog[slug] || enObj;
    if (enObj.name && trObj.name) {
      exactMap.set(enObj.name, trObj.name);
      enNameToTr.set(enObj.name, trObj.name);
    }
    if (enObj.title && trObj.title) exactMap.set(enObj.title, trObj.title);
    if (enObj.description && trObj.description) exactMap.set(enObj.description, trObj.description);
  }

  function translateTemplatePatterns(text, toolCtx) {
    const trName = (toolCtx && toolCtx.trName) || '';
    const enName = (toolCtx && toolCtx.enName) || '';
    const trDesc = (toolCtx && toolCtx.trDesc) || '';

    // Tool page templates
    if (/^Welcome to the free online /.test(text) && toolTemplates['tool.welcomeTpl']) {
      return interpolate(toolTemplates['tool.welcomeTpl'], { name: trName });
    }
    if (/^Complete Guide to (.+)$/.test(text) && blogTemplates['blog.completeGuideToTpl']) {
      const target = RegExp.$1;
      const resolved = enNameToTr.get(target) || exactMap.get(target) || target;
      return interpolate(blogTemplates['blog.completeGuideToTpl'], { name: resolved });
    }
    if (/^Launch (.+) Now$/.test(text) && blogTemplates['blog.launchNowTpl']) {
      const target = RegExp.$1;
      const resolved = enNameToTr.get(target) || exactMap.get(target) || target;
      return interpolate(blogTemplates['blog.launchNowTpl'], { name: resolved });
    }
    if (/^Launch Free (.+)$/.test(text) && blogTemplates['blog.launchFreeTpl']) {
      const target = RegExp.$1;
      const resolved = enNameToTr.get(target) || exactMap.get(target) || target;
      return interpolate(blogTemplates['blog.launchFreeTpl'], { name: resolved });
    }
    if (/^How (.+) Works$/.test(text) && toolTemplates['tool.howWorksTpl']) {
      const target = RegExp.$1;
      const resolved = enNameToTr.get(target) || exactMap.get(target) || target;
      return interpolate(toolTemplates['tool.howWorksTpl'], { name: resolved });
    }
    if (/^Upload or Drag & Drop (.+) Files$/.test(text) && toolTemplates['tool.uploadDragTitleTpl']) {
      const target = RegExp.$1;
      const resolved = enNameToTr.get(target) || exactMap.get(target) || target;
      return interpolate(toolTemplates['tool.uploadDragTitleTpl'], { name: resolved });
    }
    if (/^Process & Convert with (.+)$/.test(text) && toolTemplates['tool.processConvertBtnTpl']) {
      const target = RegExp.$1;
      const resolved = enNameToTr.get(target) || exactMap.get(target) || target;
      return interpolate(toolTemplates['tool.processConvertBtnTpl'], { name: resolved });
    }
    if (/^Supported inputs: (.+?) • Output: (.+?) • Multiple files supported$/.test(text) && toolTemplates['tool.supportedInputsTpl']) {
      return interpolate(toolTemplates['tool.supportedInputsTpl'], { inputs: RegExp.$1, output: RegExp.$2 });
    }
    if (/^How does (.+) conversion keep my files private\?$/.test(text) && toolTemplates['tool.faqKeepPrivateQ']) {
      const target = RegExp.$1;
      const resolved = enNameToTr.get(target) || exactMap.get(target) || target;
      return interpolate(toolTemplates['tool.faqKeepPrivateQ'], { name: resolved });
    }
    if (/^Can I batch convert multiple (.+) files.*\?$/.test(text) && toolTemplates['tool.faqBatchQ']) {
      return interpolate(toolTemplates['tool.faqBatchQ'], { fmt: RegExp.$1 });
    }
    if (/^What are the format details and limitations for (.+)\?$/.test(text) && toolTemplates['tool.faqDetailsQ']) {
      const target = RegExp.$1;
      const resolved = enNameToTr.get(target) || exactMap.get(target) || target;
      return interpolate(toolTemplates['tool.faqDetailsQ'], { name: resolved });
    }
    if (/^Save (.+)$/.test(text) && bm.saveNamed) {
      const target = RegExp.$1;
      const resolved = enNameToTr.get(target) || exactMap.get(target) || target;
      return interpolate(bm.saveNamed, { name: resolved });
    }

    // Blog patterns
    if (/^1\. Understanding (.+): Problem & Solution$/.test(text) && blogTemplates['blog.sec1AltTitleTpl']) {
      return interpolate(blogTemplates['blog.sec1AltTitleTpl'], { name: trName || RegExp.$1 });
    }
    if (/^1\. How (.+) Works in Modern Browsers$/.test(text) && blogTemplates['blog.sec1TitleTpl']) {
      return interpolate(blogTemplates['blog.sec1TitleTpl'], { name: trName || RegExp.$1 });
    }
    if (/^2\. Step-by-Step Instructions: How to Use (.+)$/.test(text) && blogTemplates['blog.sec2AltTitleTpl']) {
      return interpolate(blogTemplates['blog.sec2AltTitleTpl'], { name: trName || RegExp.$1 });
    }
    if (/^Using (.+) is straightforward/.test(text) && blogTemplates['blog.sec2AltIntroTpl']) {
      return interpolate(blogTemplates['blog.sec2AltIntroTpl'], { name: trName || RegExp.$1 });
    }
    if (/^Ready to use (.+)\?$/.test(text) && blogTemplates['blog.readyToUseTpl']) {
      return interpolate(blogTemplates['blog.readyToUseTpl'], { name: trName || RegExp.$1 });
    }
    if (/^Ready to try (.+)\?$/.test(text) && blogTemplates['blog.bottomCtaTitleTpl']) {
      return interpolate(blogTemplates['blog.bottomCtaTitleTpl'], { name: trName || RegExp.$1 });
    }
    if (/^Is (.+) really free\?$/.test(text) && blogTemplates['blog.faqFreeQ']) {
      return interpolate(blogTemplates['blog.faqFreeQ'], { name: trName || RegExp.$1 });
    }
    if (/^Is (.+) 100% free and private\?$/.test(text) && blogTemplates['blog.faq100FreeQ']) {
      return interpolate(blogTemplates['blog.faq100FreeQ'], { name: trName || RegExp.$1 });
    }
    if (/^How does (.+) protect my privacy\?$/.test(text) && blogTemplates['blog.faqPrivacyQ']) {
      return interpolate(blogTemplates['blog.faqPrivacyQ'], { name: trName || RegExp.$1 });
    }
    if (/^Is (.+) safe to use with confidential data\?$/.test(text) && blogTemplates['blog.faqSafeQ']) {
      return interpolate(blogTemplates['blog.faqSafeQ'], { name: trName || RegExp.$1 });
    }
    if (/^Can I use (.+) on mobile devices\?$/.test(text) && blogTemplates['blog.faqMobileQ']) {
      return interpolate(blogTemplates['blog.faqMobileQ'], { name: trName || RegExp.$1 });
    }
    if (/^No\. .+ is completely free to use with no account required/.test(text) && blogTemplates['blog.faqNoAccountA']) {
      return interpolate(blogTemplates['blog.faqNoAccountA'], { name: trName });
    }
    if (/^Launch .+ directly in your browser with zero file uploads/.test(text) && blogTemplates['blog.bottomCtaAltDescTpl']) {
      return interpolate(blogTemplates['blog.bottomCtaAltDescTpl'], { name: trName });
    }

    return null;
  }

  function translateText(raw, toolCtx) {
    if (!raw || typeof raw !== 'string') return raw;
    const normalized = raw.replace(/\s+/g, ' ').trim();
    if (!normalized || !/[a-zA-Z]{2,}/.test(normalized)) return raw;

    const decoded = decodeBasicEntities(normalized);
    let hit = exactMap.get(normalized) || exactMap.get(decoded);
    if (!hit) {
      hit = translateTemplatePatterns(decoded, toolCtx) || translateTemplatePatterns(normalized, toolCtx);
    }
    if (!hit) return raw;

    // Preserve leading/trailing whitespace
    const lead = raw.match(/^\s*/)[0];
    const trail = raw.match(/\s*$/)[0];
    return lead + escapeHtml(decodeBasicEntities(hit)) + trail;
  }

  function translatePlainString(raw, toolCtx) {
    if (!raw || typeof raw !== 'string') return raw;
    const normalized = raw.replace(/\s+/g, ' ').trim();
    if (!normalized) return raw;
    const decoded = decodeBasicEntities(normalized);
    let hit = exactMap.get(normalized) || exactMap.get(decoded);
    if (!hit) {
      hit = translateTemplatePatterns(decoded, toolCtx) || translateTemplatePatterns(normalized, toolCtx);
    }
    return hit ? decodeBasicEntities(hit) : decoded;
  }

  return { translateText, translatePlainString, exactMap };
}

/**
 * Rewrites internal URLs in HTML strings to preserve the target locale prefix,
 * and normalizes relative ../assets/ or assets/ to /assets/.
 */
function rewriteHrefForLocale(href, localePrefix, pageBase = '/') {
  if (!href) return href;
  if (/^(https?:|mailto:|tel:|javascript:|#|data:|blob:)/i.test(href)) return href;
  if (href.includes('assets/')) {
    return '/' + href.replace(/^(\.\.\/)+/, '').replace(/^\.\//, '');
  }
  if (href.includes('sitemap.xml') || href.includes('ads.txt') || href.includes('robots.txt') || href.includes('site.webmanifest') || href.includes('favicon.ico')) {
    return '/' + href.replace(/^(\.\.\/)+/, '').replace(/^\.\//, '');
  }

  // Internal route
  let clean = href.replace(/^(\.\.\/)+/, '/').replace(/^\.\//, '/');
  if (!clean.startsWith('/')) {
    // Relative href (e.g. "contact", "index.html", "pdf-to-jpg.html") resolves against
    // the source page's own directory: /tools/, /blog/, or the site root.
    const base = !pageBase || pageBase === '/' ? '/' : (pageBase.endsWith('/') ? pageBase : `${pageBase}/`);
    clean = base + clean;
  }

  // Separate hash & query
  let hash = '';
  const hIdx = clean.indexOf('#');
  if (hIdx !== -1) { hash = clean.slice(hIdx); clean = clean.slice(0, hIdx); }
  let query = '';
  const qIdx = clean.indexOf('?');
  if (qIdx !== -1) { query = clean.slice(qIdx); clean = clean.slice(0, qIdx); }

  if (clean === '/index.html' || clean === '/index') clean = '/';
  if (clean.endsWith('.html')) clean = clean.slice(0, -5);
  if (clean.endsWith('/index')) clean = clean.slice(0, -6) || '/';

  const p = localePrefix ? `/${localePrefix}` : '';
  if (clean === '/') return (p ? `${p}/` : '/') + query + hash;
  return `${p}${clean}${query}${hash}`;
}

/**
 * Tokenizes an HTML fragment and translates text nodes, safe attributes, and internal hrefs.
 * Skips <script>, <style>, <code>, <pre>, <textarea>, <svg>.
 */
function translateHtmlFragment(html, translator, localePrefix, toolCtx, pageBase = '/') {
  const out = [];
  let i = 0;
  let skipTextDepth = 0;
  let inSvg = 0;

  while (i < html.length) {
    if (html[i] === '<') {
      if (html.startsWith('<!--', i)) {
        const end = html.indexOf('-->', i + 4);
        const endIdx = end === -1 ? html.length : end + 3;
        out.push(html.slice(i, endIdx));
        i = endIdx;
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

      let tag = html.slice(i, j);
      const tagNameMatch = tag.match(/^<\/?\s*([a-zA-Z0-9-]+)/);
      const tagName = tagNameMatch ? tagNameMatch[1].toLowerCase() : '';
      const isClose = tag.startsWith('</');
      const isSelfClose = /\/>$/.test(tag);

      if (!isClose && (tagName === 'script' || tagName === 'style')) {
        const closeRe = new RegExp(`</${tagName}\\s*>`, 'i');
        const rest = html.slice(j);
        const cm = closeRe.exec(rest);
        const endIdx = cm ? j + cm.index + cm[0].length : html.length;
        // Rewrite src="../assets/..." inside <script src="...">
        let fullBlock = html.slice(i, endIdx);
        if (tagName === 'script') {
          fullBlock = fullBlock.replace(/\bsrc="(\.\.\/)?assets\//g, 'src="/assets/');
        }
        out.push(fullBlock);
        i = endIdx;
        continue;
      }

      if (tagName === 'svg') {
        if (!isClose && !isSelfClose) inSvg++;
        else if (isClose && inSvg > 0) inSvg--;
      }
      if (tagName === 'code' || tagName === 'pre' || tagName === 'textarea') {
        if (!isClose && !isSelfClose) skipTextDepth++;
        else if (isClose && skipTextDepth > 0) skipTextDepth--;
      }

      if (!isClose && inSvg === 0) {
        // Translate placeholder, title, aria-label, alt attributes
        tag = tag.replace(/\b(placeholder|title|aria-label|alt)=("([^"]*)"|'([^']*)')/gi, (m, attr, qVal, dVal, sVal) => {
          const val = dVal !== undefined ? dVal : sVal;
          const trVal = translator.translatePlainString(val, toolCtx);
          return `${attr}="${escapeAttr(trVal)}"`;
        });
        // Rewrite href / src
        tag = tag.replace(/\bhref=("([^"]*)"|'([^']*)')/gi, (m, qVal, dVal, sVal) => {
          const val = dVal !== undefined ? dVal : sVal;
          return `href="${escapeAttr(rewriteHrefForLocale(val, localePrefix, pageBase))}"`;
        });
        tag = tag.replace(/\bsrc=("([^"]*)"|'([^']*)')/gi, (m, qVal, dVal, sVal) => {
          const val = dVal !== undefined ? dVal : sVal;
          if (val.includes('assets/')) {
            return `src="/${val.replace(/^(\.\.\/)+/, '').replace(/^\.\//, '')}"`;
          }
          return m;
        });
      }

      out.push(tag);
      i = j;
    } else {
      const next = html.indexOf('<', i);
      const text = next === -1 ? html.slice(i) : html.slice(i, next);
      if (skipTextDepth > 0 || inSvg > 0) {
        out.push(text);
      } else {
        out.push(translator.translateText(text, toolCtx));
      }
      i = next === -1 ? html.length : next;
    }
  }
  return out.join('');
}

module.exports = {
  escapeHtml,
  escapeAttr,
  decodeBasicEntities,
  interpolate,
  createTranslator,
  rewriteHrefForLocale,
  translateHtmlFragment
};
