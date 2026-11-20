const fs = require('fs');
const path = require('path');

function getAllHtml(dir) {
  const files = fs.readdirSync(dir);
  const res = [];
  for (const f of files) {
    const full = path.join(dir, f);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      if (f !== 'node_modules' && f !== '.git' && f !== 'scratch' && f !== 'tools') {
        res.push(...getAllHtml(full));
      }
    } else if (f.endsWith('.html')) {
      res.push(full);
    }
  }
  return res;
}

const nonToolFiles = getAllHtml('.');
const matches = [];

nonToolFiles.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  // Count how many times home link appears in header
  const headerMatch = content.match(/<header[\s\S]*?<\/header>/);
  if (!headerMatch) return;
  const header = headerMatch[0];
  const homeLinks = [...header.matchAll(/<a\b[^>]*>[\s\S]*?Home[\s\S]*?<\/a>/gi)];
  if (homeLinks.length > 1) {
    matches.push({ file, count: homeLinks.length });
  }
});

console.log(`Non-tool files with multiple Home links in header: ${matches.length}`);
matches.forEach(m => console.log(`- ${m.file} (${m.count})`));
