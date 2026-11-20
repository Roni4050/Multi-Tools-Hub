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
const matches = [];

allFiles.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  // Match the extra pill home button:
  // <a href="[^"]*index\.html"[^>]*class="[^"]*px-3 py-1\.5 rounded-lg bg-slate-100 dark:bg-slate-800[^"]*"[^>]*>[\s\S]*?Home[\s\S]*?<\/a>
  const regex = /<a\s+href="[^"]*index\.html"[^>]*class="[^"]*px-3\s+py-1\.5\s+rounded-lg\s+bg-slate-100\s+dark:bg-slate-800[^"]*"[^>]*>[\s\S]*?<i\s+data-lucide="home"[^>]*><\/i>[\s\S]*?<span>Home<\/span>\s*<\/a>/gi;
  const match = content.match(regex);
  if (match) {
    matches.push({ file, count: match.length, snippet: match[0] });
  }
});

console.log(`Found ${matches.length} files with the extra pill Home button:`);
matches.forEach(m => console.log(`- ${m.file} (count: ${m.count})`));
