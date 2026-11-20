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
const results = [];

allFiles.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  // Check if header contains two home links
  const headerMatch = content.match(/<header[\s\S]*?<\/header>/);
  if (!headerMatch) return;
  const headerHtml = headerMatch[0];

  // Look for any link next to MultiTools Hub in header that goes to index.html and says Home
  const logoGroupMatch = headerHtml.match(/<div class="flex items-center gap-[^"]*">([\s\S]*?)<\/div>/);
  if (logoGroupMatch) {
    const logoGroup = logoGroupMatch[1];
    // Check if logoGroup contains more than 1 <a> tag
    const links = [...logoGroup.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/g)];
    if (links.length > 1) {
      results.push({
        file,
        linksCount: links.length,
        secondLink: links[1][0]
      });
    }
  }
});

console.log(`Total files with multiple links in logo group: ${results.length}`);
results.forEach(r => console.log(`${r.file} -> ${r.secondLink.replace(/\s+/g, ' ').substring(0, 80)}...`));
