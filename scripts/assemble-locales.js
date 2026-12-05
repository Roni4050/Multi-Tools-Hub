/**
 * MultiTools Hub — Locale Assembler & Runtime Compiler
 * Combines translated batches under scratch/tr_batches/{lang}/ into:
 *   - /locales/{lang}/common.json
 *   - /locales/{lang}/home.json
 *   - /locales/{lang}/categories.json
 *   - /locales/{lang}/pages.json
 *   - /locales/{lang}/catalog.json
 *   - /locales/{lang}/blog-templates.json
 *   - /locales/{lang}/tool-templates.json
 *   - /locales/{lang}/tools-js.json
 *   - /locales/{lang}/tools-ui.json
 * And compiles ONE lightweight runtime bundle per language:
 *   - /assets/js/i18n/{lang}.js
 */

const fs = require('fs');
const path = require('path');
const { LOCALES, DEFAULT_LOCALE } = require('../config/i18n-config');

const ROOT = path.resolve(__dirname, '..');
const LOCALES_DIR = path.join(ROOT, 'locales');
const EN_DIR = path.join(LOCALES_DIR, DEFAULT_LOCALE);
const TR_DIR = path.join(ROOT, 'scratch', 'tr_batches');
const BATCH_EN_DIR = path.join(ROOT, 'scratch', 'en_batches');
const RUNTIME_OUT_DIR = path.join(ROOT, 'assets', 'js', 'i18n');

fs.mkdirSync(RUNTIME_OUT_DIR, { recursive: true });

function readJson(p, fallback = {}) {
  if (!fs.existsSync(p)) return fallback;
  return JSON.parse(fs.readFileSync(p, 'utf8'));
}

function unflattenByTemplate(templateObj, flatMap, prefix = '') {
  if (Array.isArray(templateObj)) return templateObj;
  if (templateObj && typeof templateObj === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(templateObj)) {
      const fullKey = prefix ? `${prefix}.${k}` : k;
      out[k] = unflattenByTemplate(v, flatMap, fullKey);
    }
    return out;
  }
  return Object.prototype.hasOwnProperty.call(flatMap, prefix) ? flatMap[prefix] : templateObj;
}

function flattenToKeys(obj, prefix = '', out = {}) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      flattenToKeys(v, key, out);
    } else {
      out[key] = v;
    }
  }
  return out;
}

const enCommon = readJson(path.join(EN_DIR, 'common.json'));
const enHome = readJson(path.join(EN_DIR, 'home.json'));
const enCategories = readJson(path.join(EN_DIR, 'categories.json'));
const enPages = readJson(path.join(EN_DIR, 'pages.json'));
const enCatalog = readJson(path.join(EN_DIR, 'catalog.json'));
const enBlogTemplates = readJson(path.join(EN_DIR, 'blog-templates.json'));
const enToolTemplates = readJson(path.join(EN_DIR, 'tool-templates.json'));
const enToolsJs = readJson(path.join(EN_DIR, 'tools-js.json'));
const enToolsUi = readJson(path.join(EN_DIR, 'tools-ui.json'));

const pagesKeymap = readJson(path.join(BATCH_EN_DIR, 'pages_keymap.json'), []);
const toolsJsKeymap = readJson(path.join(BATCH_EN_DIR, 'tools_js_keymap.json'), []);
const toolsUiKeymap = readJson(path.join(BATCH_EN_DIR, 'tools_ui_keymap.json'), []);

const stats = [];

for (const loc of LOCALES) {
  if (loc.code === DEFAULT_LOCALE) {
    // Compile lightweight English runtime bundle
    const enBundle = {
      code: 'en',
      keys: {
        ...flattenToKeys(enCommon, 'common'),
        ...flattenToKeys(enHome, 'home'),
        ...flattenToKeys(enCategories, 'categories')
      },
      phrases: {},
      catalog: {}
    };
    fs.writeFileSync(
      path.join(RUNTIME_OUT_DIR, 'en.js'),
      `window.MTH_LOCALE_DATA=${JSON.stringify(enBundle)};`,
      'utf8'
    );
    continue;
  }

  const trLangDir = path.join(TR_DIR, loc.code);
  const outLangDir = path.join(LOCALES_DIR, loc.code);
  fs.mkdirSync(outLangDir, { recursive: true });

  // 1. core_01.json -> common, home, categories, blog-templates, tool-templates
  const coreFlat = readJson(path.join(trLangDir, 'core_01.json'), {});
  const common = unflattenByTemplate(enCommon, coreFlat, 'common');
  const home = unflattenByTemplate(enHome, coreFlat, 'home');
  const categories = unflattenByTemplate(enCategories, coreFlat, 'categories');

  const blogTemplates = {};
  for (const [k, v] of Object.entries(enBlogTemplates)) {
    blogTemplates[k] = coreFlat[k] || v;
  }
  const toolTemplates = {};
  for (const [k, v] of Object.entries(enToolTemplates)) {
    toolTemplates[k] = coreFlat[k] || v;
  }

  // Merge blog_extra_01.json if present
  const blogExtra = readJson(path.join(trLangDir, 'blog_extra_01.json'), {});
  Object.assign(blogTemplates, blogExtra);

  // 2. pages_01.json -> pages.json
  const pagesBatch = readJson(path.join(trLangDir, 'pages_01.json'), {});
  const pages = {};
  pagesKeymap.forEach((enStr, idx) => {
    const val = pagesBatch[`p_${idx}`];
    if (val) pages[enStr] = val;
  });

  // 3. catalog_01..03.json -> catalog.json
  const catalog = {};
  for (const bName of ['catalog_01.json', 'catalog_02.json', 'catalog_03.json']) {
    const chunk = readJson(path.join(trLangDir, bName), {});
    for (const [slug, obj] of Object.entries(chunk)) {
      if (obj && typeof obj === 'object') {
        catalog[slug] = obj;
      }
    }
  }

  // 4. tools_js_01..03.json -> tools-js.json
  const toolsJsMerged = {};
  for (const bName of ['tools_js_01.json', 'tools_js_02.json', 'tools_js_03.json']) {
    Object.assign(toolsJsMerged, readJson(path.join(trLangDir, bName), {}));
  }
  const toolsJs = {};
  toolsJsKeymap.forEach((enStr, idx) => {
    const val = toolsJsMerged[`j_${idx}`];
    if (val) toolsJs[enStr] = val;
  });

  // 5. tools_ui_01..NN.json -> tools-ui.json
  const toolsUiMerged = {};
  if (fs.existsSync(trLangDir)) {
    for (const f of fs.readdirSync(trLangDir)) {
      if (/^tools_ui_\d+\.json$/.test(f)) {
        Object.assign(toolsUiMerged, readJson(path.join(trLangDir, f), {}));
      }
    }
  }
  const toolsUi = {};
  toolsUiKeymap.forEach((enStr, idx) => {
    const val = toolsUiMerged[`u_${idx}`];
    if (val) toolsUi[enStr] = val;
  });

  // Write structured /locales/{lang}/*.json
  fs.writeFileSync(path.join(outLangDir, 'common.json'), JSON.stringify(common, null, 2), 'utf8');
  fs.writeFileSync(path.join(outLangDir, 'home.json'), JSON.stringify(home, null, 2), 'utf8');
  fs.writeFileSync(path.join(outLangDir, 'categories.json'), JSON.stringify(categories, null, 2), 'utf8');
  fs.writeFileSync(path.join(outLangDir, 'pages.json'), JSON.stringify(pages, null, 2), 'utf8');
  fs.writeFileSync(path.join(outLangDir, 'catalog.json'), JSON.stringify(catalog, null, 2), 'utf8');
  fs.writeFileSync(path.join(outLangDir, 'blog-templates.json'), JSON.stringify(blogTemplates, null, 2), 'utf8');
  fs.writeFileSync(path.join(outLangDir, 'tool-templates.json'), JSON.stringify(toolTemplates, null, 2), 'utf8');
  fs.writeFileSync(path.join(outLangDir, 'tools-js.json'), JSON.stringify(toolsJs, null, 2), 'utf8');
  fs.writeFileSync(path.join(outLangDir, 'tools-ui.json'), JSON.stringify(toolsUi, null, 2), 'utf8');

  // Compile lightweight single-locale runtime JS bundle
  // Includes: common, home, categories keys + all dynamic JS phrases + catalog names/descriptions
  const runtimeCatalog = {};
  for (const slug of Object.keys(enCatalog)) {
    const trItem = catalog[slug] || enCatalog[slug];
    runtimeCatalog[slug] = {
      name: trItem.name || enCatalog[slug].name,
      title: trItem.title || enCatalog[slug].title,
      description: trItem.description || enCatalog[slug].description
    };
  }
  const runtimeBundle = {
    code: loc.code,
    keys: {
      ...flattenToKeys(common, 'common'),
      ...flattenToKeys(home, 'home'),
      ...flattenToKeys(categories, 'categories')
    },
    phrases: toolsJs,
    catalog: runtimeCatalog
  };
  fs.writeFileSync(
    path.join(RUNTIME_OUT_DIR, `${loc.code}.js`),
    `window.MTH_LOCALE_DATA=${JSON.stringify(runtimeBundle)};`,
    'utf8'
  );

  stats.push({
    lang: loc.code,
    coreKeys: Object.keys(coreFlat).length,
    pages: `${Object.keys(pages).length}/${pagesKeymap.length}`,
    catalog: `${Object.keys(catalog).length}/${Object.keys(enCatalog).length}`,
    toolsJs: `${Object.keys(toolsJs).length}/${toolsJsKeymap.length}`,
    toolsUi: `${Object.keys(toolsUi).length}/${toolsUiKeymap.length}`
  });
}

console.table(stats);
