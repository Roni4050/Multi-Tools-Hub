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

// The regex matches the extra pill Home button next to the logo
// Examples:
// <a href="../index.html" class="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/70 hover:text-indigo-600 dark:hover:text-indigo-400 text-slate-600 dark:text-slate-300 text-sm font-semibold transition-colors" title="Back to All Tools">
//   <i data-lucide="home" class="w-3.5 h-3.5"></i>
//   <span>Home</span>
// </a>
const regex = /\s*<a\s+href="[^"]*(?:\/|\/index\.html|\.\.\/index\.html)"\s+class="[^"]*hidden sm:flex items-center gap-1\.5 px-3 py-1\.5 rounded-lg bg-slate-100 dark:bg-slate-800[^"]*"[^>]*>\s*<i\s+data-lucide="home"[^>]*><\/i>\s*<span>Home<\/span>\s*<\/a>/gi;

allFiles.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  if (regex.test(content)) {
    targetFiles.push(file);
  }
});

console.log(`Matched ${targetFiles.length} files:`);
targetFiles.forEach(f => console.log(`- ${f}`));
