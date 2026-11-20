const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');

const gridStart = content.indexOf('<div id="tools-grid"');
const gridEnd = content.indexOf('<!-- No Results State -->', gridStart);

if (gridStart === -1 || gridEnd === -1) {
  console.error("Could not find grid bounds!", { gridStart, gridEnd });
  process.exit(1);
}

const gridHtml = content.substring(gridStart, gridEnd);
// Match tool cards
const cardRegex = /<!--\s*Tool:\s*([\s\S]*?)\s*-->[\s\S]*?<div class="tool-card\s*([^"]*)"\s*data-category="([^"]*)"\s*data-keywords="([^"]*)"[\s\S]*?<i data-lucide="([^"]*)"[\s\S]*?<h2 class="[^"]*">([\s\S]*?)<\/h2>[\s\S]*?<p class="[^"]*">([\s\S]*?)<\/p>[\s\S]*?<span class="text-xs font-medium text-slate-400">([\s\S]*?)<\/span>[\s\S]*?<a href="([^"]*)"/g;

let match;
const cards = [];
while ((match = cardRegex.exec(gridHtml)) !== null) {
  cards.push({
    toolComment: match[1].trim(),
    extraClasses: match[2].trim(),
    category: match[3].trim(),
    keywords: match[4].trim(),
    icon: match[5].trim(),
    title: match[6].trim(),
    description: match[7].trim(),
    badgeOrSpec: match[8].trim(),
    href: match[9].trim()
  });
}

console.log("Total cards parsed:", cards.length);
cards.forEach((c, idx) => {
  console.log(`${idx + 1}. [${c.category}] ${c.title} -> ${c.href} (${c.icon})`);
});
