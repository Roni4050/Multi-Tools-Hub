/**
 * Prepares clean, deduplicated English translation batches under scratch/en_batches/
 * and factors out repetitive templates and non-translatable technical tokens.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const LOCALES_EN = path.join(ROOT, 'locales', 'en');
const BATCH_DIR = path.join(ROOT, 'scratch', 'en_batches');
fs.mkdirSync(BATCH_DIR, { recursive: true });

// Helper: flatten nested object to dot-keys
function flattenObj(obj, prefix = '', out = {}) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      flattenObj(v, key, out);
    } else {
      out[key] = v;
    }
  }
  return out;
}

// 1. Core bundle: common + home + categories + pages
const common = JSON.parse(fs.readFileSync(path.join(LOCALES_EN, 'common.json'), 'utf8'));
const home = JSON.parse(fs.readFileSync(path.join(LOCALES_EN, 'home.json'), 'utf8'));
const categories = JSON.parse(fs.readFileSync(path.join(LOCALES_EN, 'categories.json'), 'utf8'));
const pages = JSON.parse(fs.readFileSync(path.join(LOCALES_EN, 'pages.json'), 'utf8'));

// Blog templates + guide-pdf-to-svg unique strings
const blogTemplates = {
  'blog.metaTitleTpl': 'How to Use {name}: Complete Guide & Tutorial | MultiTools Hub',
  'blog.metaTitleGuideTpl': 'Guide to {name} | MultiTools Hub',
  'blog.metaDescTpl': 'Master our free online {name} with this comprehensive technical tutorial. Learn step-by-step instructions, best practices, and pro tips.',
  'blog.metaDescAltTpl': 'Learn how to get the most out of our free online {name}. This in-depth tutorial covers practical workflows, step-by-step instructions, and key considerations without installing software or uploading sensitive data.',
  'blog.badge': 'Technical Guide & Tutorial',
  'blog.badgeComprehensive': 'Comprehensive Technical Guide & Tutorial',
  'blog.interactiveSolution': 'Interactive Solution',
  'blog.tryNow': 'Try the Free Online Tool Right Now',
  'blog.zeroUploadsBanner': '100% Client-side processing. Zero file uploads, completely private and instant.',
  'blog.tocTitle': 'Table of Contents',
  'blog.tocFaq': 'Frequently Asked Questions',
  'blog.readyToUseTpl': 'Ready to use {name}?',
  'blog.readySub': 'Free, instant, client-side execution with zero wait time.',
  'blog.launchNowTpl': 'Launch {name} Now',
  'blog.launchFreeTpl': 'Launch Free {name}',
  'blog.sec1TitleTpl': '1. How {name} Works in Modern Browsers',
  'blog.sec1AltTitleTpl': '1. Understanding {name}: Problem & Solution',
  'blog.sec1P1': 'Unlike legacy web converters that require sending confidential files over unencrypted HTTP connections to remote cloud clusters, MultiTools Hub leverages high-efficiency modern browser APIs (including WebAssembly, Canvas API, and JavaScript Web Workers) to process everything directly inside your browser memory.',
  'blog.sec1P2': 'This guarantees three key advantages:',
  'blog.sec1Li1': 'Zero Cloud Latency: File processing begins instantly because files never have to upload to an external server.',
  'blog.sec1Li2': 'Absolute Privacy & Compliance: Because files never touch a server, sensitive personal, medical, legal, and financial documents remain 100% compliant with GDPR, HIPAA, and CCPA standards.',
  'blog.sec1Li3': 'Unlimited Free Usage: There are no bandwidth fees, subscription paywalls, or hourly rate limits.',
  'blog.sec1AltP1': 'Modern digital workflows demand speed, precision, and above all, confidentiality. Whether you are dealing with sensitive client documents, proprietary software code, personal financial calculations, or business data, sending your information to third-party cloud servers introduces unnecessary security vulnerabilities, latency, and subscription walls.',
  'blog.sec1AltP2Tpl': '{name} was engineered to solve this exact problem. By executing 100% locally inside your web browser via standard Web APIs, Web Crypto, and Canvas rendering engines, it processes inputs instantaneously with zero bytes ever leaving your machine.',
  'blog.whyClientSide': 'Why Client-Side Matters',
  'blog.whyClientSideDesc': 'Traditional online utilities upload your files and data to external cloud servers where they may be stored, cached, or mined. MultiTools Hub isolates all processing within your browser sandbox, guaranteeing complete confidentiality and offline operational capability.',
  'blog.sec2Title': '2. Step-by-Step Practical Workflow',
  'blog.sec2AltTitleTpl': '2. Step-by-Step Instructions: How to Use {name}',
  'blog.sec2AltIntroTpl': 'Using {name} is straightforward and designed for high efficiency on both desktop and mobile devices. Follow these steps to achieve accurate, professional results every time:',
  'blog.sec2S1': 'Open the Tool: Navigate directly to the {name} page.',
  'blog.sec2S2': 'Select or Drag & Drop: Drag your file directly into the designated drop zone, or click to choose from your device file picker.',
  'blog.sec2S3': 'Configure Options (If Applicable): Adjust quality, resolution, format preferences, or security options to match your requirements.',
  'blog.sec2S4': 'Execute & Download: Click the processing button. Once complete, your output file will immediately download to your device with original fidelity preserved.',
  'blog.sec2AltS1': 'Provide Input: Enter your source data, upload your local file, or adjust the input sliders. The utility accepts standard formats with automatic input validation and clear inline error hints.',
  'blog.sec2AltS2': 'Configure Parameters: Adjust precision options, calculation modes, or layout preferences according to your project requirements. Changes are recalculated in real time.',
  'blog.sec2AltS3': 'Inspect Live Preview: Verify the processed output directly in the interactive preview area. Ensure that rounding, syntax, or formatting matches your exact expectations.',
  'blog.sec2AltS4': 'Copy, Export or Download: Use the one-click action buttons to copy the formatted output to your clipboard or download the finalized file directly to your device with zero watermarks.',
  'blog.sec3Title': '3. Security, Privacy & Data Protection Guarantee',
  'blog.sec3Desc': 'Data breaches and unauthorized cloud storage of personal documents have become a major concern across online utility platforms. MultiTools Hub is built on the principle of client-side computing: your data belongs entirely to you. You can even disconnect your internet after loading the page, and the tool will continue functioning seamlessly.',
  'blog.sec3AltTitle': '3. Technical Principles, Formulas & Best Practices',
  'blog.sec3AltIntroTpl': 'Accuracy is paramount when working with digital utilities. Here are the core technical principles, mathematical formulas, and best practices governing {name}:',
  'blog.sec3AltLi1': 'Standardized Precision: All mathematical and algorithmic operations adhere to strict international standards (such as IEEE 754 floating-point accuracy, RFC specifications, or relevant regulatory guidelines).',
  'blog.sec3AltLi2': 'Defensive Input Sanitization: The utility gracefully handles edge cases such as empty values, unusual character encodings, boundary extremes, and division by zero without crashing.',
  'blog.sec3AltLi3': 'Cross-Device Consistency: Calculations and transformations yield byte-for-byte identical outcomes regardless of whether you run them on Windows, macOS, Linux, iOS, or Android.',
  'blog.sec3AltLi4': 'Zero-Install Portability: No plugins, browser extensions, or command-line runtimes are required. The application runs immediately in any evergreen browser.',
  'blog.sec4Title': '4. Frequently Asked Questions (FAQ)',
  'blog.sec4AltTitle': '4. Real-World Use Cases & Applications',
  'blog.sec4AltIntroTpl': 'Professionals and everyday users rely on {name} across a wide variety of scenarios:',
  'blog.useCase1Title': 'Freelancers & Small Businesses',
  'blog.useCase1Desc': 'Quickly produce reliable estimates, format assets, and streamline administrative deliverables without expensive recurring software subscriptions.',
  'blog.useCase2Title': 'Engineers & Content Creators',
  'blog.useCase2Desc': 'Verify syntax, convert formats on the fly, and format code or media assets rapidly during tight production deadlines.',
  'blog.faqFreeQ': 'Is {name} really free?',
  'blog.faqFreeA': 'Yes, 100% free with no registration, no watermarks, and no hidden subscriptions.',
  'blog.faq100FreeQ': 'Is {name} 100% free and private?',
  'blog.faq100FreeA': 'Yes, completely free with zero limits. All conversions and processing occur entirely inside your browser memory using WebAssembly and pure client-side JavaScript. No data ever reaches an external server.',
  'blog.faqInstallQ': 'Do I need to install any software or extensions?',
  'blog.faqInstallA': 'No installation is required. The tool runs directly in Google Chrome, Apple Safari, Mozilla Firefox, Microsoft Edge, and modern mobile browsers.',
  'blog.faqPrivacyQ': 'How does {name} protect my privacy?',
  'blog.faqPrivacyA': 'MultiTools Hub enforces a strict Zero-Cloud policy. All calculations, byte manipulations, and exports happen locally on your device hardware without network transmission.',
  'blog.faqLargeQ': 'Can I process large files?',
  'blog.faqLargeA': 'Yes! Because memory allocation is governed by your computer hardware rather than a shared cloud server, processing large files is fast and smooth.',
  'blog.bottomCtaTitleTpl': 'Ready to try {name}?',
  'blog.bottomCtaAltTitle': 'Ready to Put This Guide into Practice?',
  'blog.bottomCtaDesc': 'Experience lightning-fast client-side processing directly in your browser.',
  'blog.bottomCtaAltDescTpl': 'Launch {name} directly in your browser with zero file uploads, zero registration, and instant results.',
  'blog.relatedTitle': 'Related Technical Guides',
  'blog.viewAllGuides': 'View All 363 Guides',
  'blog.completeGuideToTpl': 'Complete Guide to {name}',
  'blog.pdfToSvgTitle': 'How to Use PDF to SVG Converter: Complete Guide & Tutorial',
  'blog.pdfToSvgSub': 'Convert complex PDF documents, blueprints, diagrams, and print layouts into scalable, lightweight SVG vector graphics. Discover step-by-step practical workflows, security benefits, performance considerations, and professional best practices.',
  'blog.pdfToSvgP1': 'Unlike legacy web services that require uploading sensitive PDF documents to third-party cloud servers, MultiTools Hub leverages modern browser standards (including WebAssembly, the HTML5 Canvas API, and Web Workers) to deconstruct PDF objects directly inside your device memory.',
  'blog.pdfToSvgP2': 'During conversion, the vector operators within the PDF stream—including line strokes, bezier curves, fill paths, and text glyphs—are re-encoded into standardized W3C Scalable Vector Graphics (SVG) XML.',
  'blog.pdfToSvgLi1': 'Zero Cloud Latency: Processing happens instantly without file upload or queue waiting times.',
  'blog.pdfToSvgLi2': 'Complete Data Sovereignty: Your confidential contracts, schematics, and invoices never leave your computer, ensuring compliance with GDPR, HIPAA, and CCPA standards.',
  'blog.pdfToSvgLi3': 'Infinite Scalability: SVG files can be scaled to any dimension or zoom level without pixelation or loss of sharpness.',
  'blog.pdfToSvgS3': 'Preview & Select Pages: Choose individual pages or convert all pages in the PDF file simultaneously.',
  'blog.pdfToSvgS4': 'Convert & Download: Click the Convert button to instantly download your high-fidelity SVG vector graphic.',
  'blog.pdfToSvgFaq2Q': 'Can I edit the output SVG in Figma, Illustrator, or Inkscape?',
  'blog.pdfToSvgFaq2A': 'Yes! The output SVG is standard vector code containing editable paths and text elements compatible with all modern design applications.'
};

const toolTemplates = {
  'tool.titleSuffix': '{name} - Free Online Tool | MultiTools Hub',
  'tool.welcomeTpl': 'Welcome to the free online {name}. Built for speed and privacy, all processing runs 100% locally in your browser—no files or sensitive parameters are ever uploaded to a server. Easily handle {name} tasks with instant, reliable output.',
  'tool.metaEnjoyTpl': 'Free online {name}. Fast, secure browser processing with zero server uploads and instant downloads.',
  'tool.uploadDragTitleTpl': 'Upload or Drag & Drop {name} Files',
  'tool.supportedInputsTpl': 'Supported inputs: {inputs} • Output: {output} • Multiple files supported',
  'tool.processConvertBtnTpl': 'Process & Convert with {name}',
  'tool.howWorksTpl': 'How {name} Works',
  'tool.faqKeepPrivateQ': 'How does {name} conversion keep my files private?',
  'tool.faqKeepPrivateA': 'All decoding and encoding run 100% locally inside your web browser using JavaScript and WebAssembly. Your files are never uploaded to external servers or stored in the cloud.',
  'tool.faqBatchQ': 'Can I batch convert multiple {fmt} files?',
  'tool.faqBatchA': 'Yes. You can queue multiple {fmt} files at once, download each converted file individually, or click "Download All as ZIP" for batch export.',
  'tool.faqDetailsQ': 'What are the format details and limitations for {name}?',
  'tool.viewAll300': 'View All 300 Tools',
  'tool.relatedUtilities': 'Related Utilities'
};

fs.writeFileSync(path.join(LOCALES_EN, 'blog-templates.json'), JSON.stringify(blogTemplates, null, 2), 'utf8');
fs.writeFileSync(path.join(LOCALES_EN, 'tool-templates.json'), JSON.stringify(toolTemplates, null, 2), 'utf8');

// Build core batches
const coreFlat = {
  ...flattenObj(common, 'common'),
  ...flattenObj(home, 'home'),
  ...flattenObj(categories, 'categories'),
  ...blogTemplates,
  ...toolTemplates
};

// Write core_01.json (coreFlat), pages_01.json (pages), tools_js_01.json (tools-js)
fs.writeFileSync(path.join(BATCH_DIR, 'core_01.json'), JSON.stringify(coreFlat, null, 2), 'utf8');

const pagesKeys = Object.keys(pages);
const pagesBatch = {};
pagesKeys.forEach((k, i) => { pagesBatch[`p_${i}`] = k; });
fs.writeFileSync(path.join(BATCH_DIR, 'pages_01.json'), JSON.stringify(pagesBatch, null, 2), 'utf8');
fs.writeFileSync(path.join(BATCH_DIR, 'pages_keymap.json'), JSON.stringify(pagesKeys, null, 2), 'utf8');

const toolsJs = JSON.parse(fs.readFileSync(path.join(LOCALES_EN, 'tools-js.json'), 'utf8'));
const extraEngineStrings = [
  'Convert to {fmt}',
  'Generating...',
  'Could not generate sample file. Please upload a file manually.',
  'Processing...',
  'Ready',
  'Failed',
  'Queued',
  '1 file ready',
  '{count} files ready',
  'Remove file',
  'Processing {count} files...',
  'Processing document...',
  'Running locally in your browser...',
  'Download All as ZIP ({count})',
  'Loading client engines...',
  'Converting {current} of {total}: {name}...',
  'Conversion failed.',
  'Completed!',
  'Error during conversion: {message}',
  'Batch Conversion Complete',
  'Packaging ZIP ({count})...',
  'Downloaded all {count} files as ZIP!',
  'Failed to package ZIP archive: {message}',
  'Download',
  '{size} • Ready to download',
  'Failed to render graphic format to PDF canvas.',
  'Your browser does not natively support client-side AVIF encoding. Please use PDF to WebP or PDF to PNG, or try Chrome/Firefox.',
  'Converting...',
  'Done',
  'Waiting',
  'Queued for conversion...',
  'Conversion failed',
  'Converting 0 / {total} to {fmt}...',
  'Converting 1 of {total}: {name}...',
  '{done} / {total} converted to {fmt}...',
  'Conversion complete!',
  '{done} of {total} converted to {fmt}',
  'Image converted & downloaded!',
  'Preparing ZIP...',
  'Downloaded all converted files as ZIP!',
  'Failed to create ZIP: {message}',
  'Your browser does not natively support client-side AVIF encoding. Please convert to WebP or PNG, or use Chrome/Firefox.',
  'Failed to decode image file. Format may be unsupported or corrupted.',
  'Remove {name}',
  'Formatted message copied! Paste it into GitHub, X, or Threads.',
  'Document Loaded (No standard form detected)',
  '0 items queued',
  'Initializing PDF document...',
  'Finalizing PDF...',
  'Parsing PDF structure...',
  'Packaging pages into ZIP archive...',
  'Extracting text streams...',
  '0 files • 0 pages',
  'Initializing merged document...',
  'Finalizing and generating PDF...',
  'Merge complete!',
  'Saving PDF...',
  'Extracted successfully!',
  'Compressing into ZIP archive...',
  'ZIP download started!'
];
for (const s of extraEngineStrings) {
  toolsJs[s] = s;
}
fs.writeFileSync(path.join(LOCALES_EN, 'tools-js.json'), JSON.stringify(toolsJs, null, 2), 'utf8');
const toolsJsKeys = Object.keys(toolsJs);
// Chunk tools-js into chunks of 200
for (let i = 0; i < toolsJsKeys.length; i += 200) {
  const chunk = {};
  toolsJsKeys.slice(i, i + 200).forEach((k, idx) => { chunk[`j_${i + idx}`] = k; });
  const num = String(Math.floor(i / 200) + 1).padStart(2, '0');
  fs.writeFileSync(path.join(BATCH_DIR, `tools_js_${num}.json`), JSON.stringify(chunk, null, 2), 'utf8');
}
fs.writeFileSync(path.join(BATCH_DIR, 'tools_js_keymap.json'), JSON.stringify(toolsJsKeys, null, 2), 'utf8');

// Catalog batches (363 tools -> 3 chunks of ~121 tools each)
const catalog = JSON.parse(fs.readFileSync(path.join(LOCALES_EN, 'catalog.json'), 'utf8'));
const slugs = Object.keys(catalog);
for (let i = 0; i < slugs.length; i += 125) {
  const chunk = {};
  slugs.slice(i, i + 125).forEach(slug => {
    chunk[slug] = catalog[slug];
  });
  const num = String(Math.floor(i / 125) + 1).padStart(2, '0');
  fs.writeFileSync(path.join(BATCH_DIR, `catalog_${num}.json`), JSON.stringify(chunk, null, 2), 'utf8');
}

// Deduplicate tools-ui strings excluding templates & non-translatable pure tokens
const toolsUi = JSON.parse(fs.readFileSync(path.join(LOCALES_EN, 'tools-ui.json'), 'utf8'));
const commonSet = new Set(Object.values(coreFlat));
const catalogSet = new Set();
slugs.forEach(s => {
  catalogSet.add(catalog[s].name);
  catalogSet.add(catalog[s].title);
  catalogSet.add(catalog[s].description);
});

const nonTranslatablePattern = /^(?:[A-Z0-9._:/+\-*&%$#@!?()\[\]{}|\\~`^=<>,;\s]{1,14}|https?:\/\/\S+|rgba?\([^)]+\)|#[0-9a-fA-F]{3,8}|\.[a-z0-9]+(?:\s*,\s*\.[a-z0-9]+)*|[0-9]+(?:\.[0-9]+)?\s*(?:px|em|rem|%|ms|s|MB|KB|GB|DPI|MP|Hz|kHz|MHz|GHz|fps|deg|rad|mm|cm|m|km|in|ft|yd|mi|kg|g|mg|lb|lbs|oz|ml|L|gal|°C|°F|K)?)$/i;

const uniqueToolsUi = [];
const skippedUi = [];
for (const k of Object.keys(toolsUi)) {
  if (commonSet.has(k) || catalogSet.has(k)) continue;
  if (
    /^Welcome to the free online /.test(k) ||
    /^Complete Guide to /.test(k) ||
    /^Launch /.test(k) ||
    /^How .+ Works$/.test(k) ||
    /^How does .+ conversion keep my files private\?$/.test(k) ||
    /^Can I batch convert multiple .+/.test(k) ||
    /^What are the format details and limitations for .+/.test(k) ||
    /^Upload or Drag & Drop .+/.test(k) ||
    /^Process & Convert with .+/.test(k) ||
    /^Supported inputs: /.test(k) ||
    /\| MultiTools Hub$/.test(k) ||
    /^Free online .+ Enjoy fast, secure browser processing/.test(k) ||
    /^Use our free .+ Fast client-side processing/.test(k)
  ) continue;
  if (nonTranslatablePattern.test(k) && !/[a-z]{3,}/.test(k)) {
    skippedUi.push(k);
    continue;
  }
  uniqueToolsUi.push(k);
}

// Chunk uniqueToolsUi into batches of 250 strings
const CHUNK_SIZE = 250;
for (let i = 0; i < uniqueToolsUi.length; i += CHUNK_SIZE) {
  const chunk = {};
  uniqueToolsUi.slice(i, i + CHUNK_SIZE).forEach((s, idx) => {
    chunk[`u_${i + idx}`] = s;
  });
  const num = String(Math.floor(i / CHUNK_SIZE) + 1).padStart(2, '0');
  fs.writeFileSync(path.join(BATCH_DIR, `tools_ui_${num}.json`), JSON.stringify(chunk, null, 2), 'utf8');
}
fs.writeFileSync(path.join(BATCH_DIR, 'tools_ui_keymap.json'), JSON.stringify(uniqueToolsUi, null, 2), 'utf8');

console.log({
  coreKeys: Object.keys(coreFlat).length,
  pagesKeys: pagesKeys.length,
  toolsJsKeys: toolsJsKeys.length,
  catalogSlugs: slugs.length,
  uniqueToolsUiCount: uniqueToolsUi.length,
  toolsUiBatches: Math.ceil(uniqueToolsUi.length / CHUNK_SIZE),
  skippedTechnicalTokens: skippedUi.length
});
