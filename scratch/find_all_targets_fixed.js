const fs = require('fs');
const path = require('path');

function getAllHtml(dir) {
  const files = fs.readdirSync(dir);
  const res = [];
  for (const f of files) {
    const full = path.join(dir, f);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      if (f !== 'node_modules' && f !== '.git' && f !== 'scratch') {
        res.push(...getAllHtml(full));
      }
    } else if (f.endsWith('.html')) {
      res.push(full);
    }
  }
  return res;
}

const allFiles = getAllHtml('.');
const targetFiles = [];

allFiles.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  // New regex instance per file without stateful lastIndex bug
  const regex = /<a\s+href="[^"]*index\.html"[^>]*class="[^"]*hidden sm:flex items-center gap-1\.5 px-3 py-1\.5 rounded-lg bg-slate-100 dark:bg-slate-800[^"]*"[^>]*>[\s\S]*?<i\s+data-lucide="home"[^>]*><\/i>[\s\S]*?<span>Home<\/span>\s*<\/a>/i;
  // Also check if href="/"
  const regexSlash = /<a\s+href="\/"[^>]*class="[^"]*hidden sm:flex items-center gap-1\.5 px-3 py-1\.5 rounded-lg bg-slate-100 dark:bg-slate-800[^"]*"[^>]*>[\s\S]*?<i\s+data-lucide="home"[^>]*><\/i>[\s\S]*?<span>Home<\/span>\s*<\/a>/i;
  
  if (regex.test(content) || regexSlash.test(content)) {
    targetFiles.push(file);
  }
});

console.log(`Matched ${targetFiles.length} files:`);
targetFiles.forEach(f => console.log(`- ${f}`));
