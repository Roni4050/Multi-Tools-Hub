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
let modifiedCount = 0;

// Regular expression to match the duplicate Home pill button:
// Pattern matches:
// \s*<a\s+href="[^"]*(?:\/|\/index\.html|\.\.\/index\.html)"[^>]*class="[^"]*hidden sm:flex items-center gap-1\.5 px-3 py-1\.5 rounded-lg bg-slate-100 dark:bg-slate-800[^"]*"[^>]*>\s*<i\s+data-lucide="home"[^>]*><\/i>\s*<span>Home<\/span>\s*<\/a>
const regexPattern = /\r?\n\s*<a\s+href="[^"]*(?:\/|\/index\.html|\.\.\/index\.html)"[^>]*class="[^"]*hidden sm:flex items-center gap-1\.5 px-3 py-1\.5 rounded-lg bg-slate-100 dark:bg-slate-800[^"]*"[^>]*>\s*<i\s+data-lucide="home"[^>]*><\/i>\s*<span>Home<\/span>\s*<\/a>/i;

allFiles.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  if (regexPattern.test(content)) {
    content = content.replace(regexPattern, '');
    fs.writeFileSync(file, content, 'utf8');
    modifiedCount++;
  }
});

console.log(`Successfully removed duplicate Home button from ${modifiedCount} files!`);
