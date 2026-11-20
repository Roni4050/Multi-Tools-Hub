const fs = require('fs');
const path = require('path');

function checkDir(dir) {
  const files = fs.readdirSync(dir);
  const matched = [];
  for (const f of files) {
    const full = path.join(dir, f);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      matched.push(...checkDir(full));
    } else if (f.endsWith('.html')) {
      const content = fs.readFileSync(full, 'utf8');
      if (content.includes('title="Back to All Tools"') || content.includes('title="Back to Home"')) {
        matched.push(full);
      }
    }
  }
  return matched;
}

const list = checkDir('.');
console.log(`Found ${list.length} files with 'Back to All Tools' or 'Back to Home':`);
list.forEach(f => console.log(f));
