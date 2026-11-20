const fs = require('fs');
const path = require('path');

function checkDir(dir) {
  const files = fs.readdirSync(dir);
  const matched = [];
  for (const f of files) {
    const full = path.join(dir, f);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      if (f !== 'node_modules' && f !== '.git' && f !== 'scratch') {
        matched.push(...checkDir(full));
      }
    } else if (f.endsWith('.html')) {
      const content = fs.readFileSync(full, 'utf8');
      // Look for home button next to logo in header
      // It matches: <a href="[./]*index.html" class="[^"]*hidden sm:flex items-center gap-1.5 px-3 py-1.5[^"]*"[^>]*>[\s\S]*?Home[\s\S]*?<\/a>
      const match = content.match(/<div class="flex items-center gap-3">[\s\S]*?<a href="[^"]*index\.html"[^>]*>[\s\S]*?MultiTools Hub<\/span>\s*<\/a>\s*(<a href="[^"]*index\.html"[^>]*>[\s\S]*?<i data-lucide="home"[^>]*><\/i>[\s\S]*?<span>Home<\/span>\s*<\/a>)/i);
      if (match) {
        matched.push({ file: full, snippet: match[1] });
      }
    }
  }
  return matched;
}

const list = checkDir('.');
console.log(`Found ${list.length} files with duplicate Home button next to logo:`);
list.forEach(m => console.log(m.file));
