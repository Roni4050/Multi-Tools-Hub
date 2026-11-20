const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');

const gridStart = content.indexOf('<div id="tools-grid"');
const gridEnd = content.indexOf('<!-- No Results State -->', gridStart);
const gridHtml = content.substring(gridStart, gridEnd);

// Split by 'class="tool-card'
const rawCards = gridHtml.split('<div class="tool-card').slice(1);
console.log("Raw tool card blocks:", rawCards.length);

const parsed = rawCards.map((block, idx) => {
  const catMatch = block.match(/data-category="([^"]+)"/);
  const keyMatch = block.match(/data-keywords="([^"]+)"/);
  const iconMatch = block.match(/data-lucide="([^"]+)"/);
  const h2Match = block.match(/<h2[^>]*>([\s\S]*?)<\/h2>/);
  const pMatch = block.match(/<p[^>]*>([\s\S]*?)<\/p>/);
  const specMatch = block.match(/<span class="text-xs font-medium text-slate-400">([\s\S]*?)<\/span>/);
  const hrefMatch = block.match(/href="([^"]+)"/);

  return {
    index: idx + 1,
    category: catMatch ? catMatch[1] : 'unknown',
    keywords: keyMatch ? keyMatch[1] : '',
    icon: iconMatch ? iconMatch[1] : '',
    title: h2Match ? h2Match[1].trim() : '',
    description: pMatch ? pMatch[1].trim() : '',
    spec: specMatch ? specMatch[1].trim() : '',
    href: hrefMatch ? hrefMatch[1] : ''
  };
});

parsed.forEach(c => {
  console.log(`${c.index}. [${c.category}] "${c.title}" -> ${c.href} (${c.icon}) | spec: "${c.spec}"`);
});
