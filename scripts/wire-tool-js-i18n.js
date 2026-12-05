/**
 * Safely instruments literal UI .textContent assignments in dedicated tool JS files
 * with window.MTH_T fallback wrappers, preserving leading/trailing whitespace and
 * verifying JS syntax on every modified file.
 */

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const TOOLS_JS_DIR = path.join(ROOT, 'assets', 'js', 'tools');

const SKIP_FILES = new Set([
  'pdf-suite-engine.js',
  'image-conversion-engine.js'
]);

const SKIP_VALUES = /^(https?:|#[0-9a-f]|px|KB|MB|GB|ms|deg|rad|UTF-8|ISO|JSON|YAML|CSV|XML|HTML|CSS|SVG|PNG|JPG|PDF|URL|UUID|HEX|RGB|HSL|BMI|BMR|TDEE|APR|ROI|N\/A|0\.00 MP)$/i;

const files = fs.readdirSync(TOOLS_JS_DIR).filter(f => f.endsWith('.js') && !SKIP_FILES.has(f));

let modifiedCount = 0;
let wrappedCount = 0;

for (const f of files) {
  const fullPath = path.join(TOOLS_JS_DIR, f);
  let code = fs.readFileSync(fullPath, 'utf8');
  if (code.includes('MTH_T(')) continue;

  let changed = false;
  const updated = code.replace(/(\.textContent\s*=\s*)(['"])((?:\\.|(?!\2).)*)\2/g, (full, prefix, quote, inner) => {
    const trimmed = inner.replace(/\s+/g, ' ').trim();
    if (!trimmed || !/[a-zA-Z]{2,}/.test(trimmed) || SKIP_VALUES.test(trimmed)) {
      return full;
    }
    // Preserve leading/trailing single space if original had it (for concatenation like 'Result: ' + val)
    const leadSpace = /^\s/.test(inner) ? ' ' : '';
    const trailSpace = /\s$/.test(inner) ? ' ' : '';
    const safeArg = JSON.stringify(trimmed);
    const origLit = quote + inner + quote;
    const leadExpr = leadSpace ? `${JSON.stringify(leadSpace)}+` : '';
    const trailExpr = trailSpace ? `+${JSON.stringify(trailSpace)}` : '';
    changed = true;
    wrappedCount++;
    return `${prefix}(window.MTH_T?${leadExpr}window.MTH_T(${safeArg})${trailExpr}:${origLit})`;
  });

  if (changed) {
    fs.writeFileSync(fullPath, updated, 'utf8');
    execFileSync(process.execPath, ['--check', fullPath]);
    modifiedCount++;
  }
}

console.log(`Instrumented ${wrappedCount} .textContent UI strings across ${modifiedCount} tool JS files (all passed node --check).`);
