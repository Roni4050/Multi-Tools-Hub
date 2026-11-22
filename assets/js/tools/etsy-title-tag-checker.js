
      document.addEventListener('DOMContentLoaded', () => {
        const titleIn = document.getElementById('etsy-title-in');
        const tagsIn = document.getElementById('etsy-tags-in');
        const titleCnt = document.getElementById('etsy-title-cnt');
        const tagsCnt = document.getElementById('etsy-tags-cnt');
        const feedback = document.getElementById('etsy-tag-feedback');

        titleIn.addEventListener('input', () => {
          const len = titleIn.value.length;
          titleCnt.textContent = `${len} / 140 Chars`;
          titleCnt.className = len > 140 ? 'text-xs font-mono font-bold text-rose-600' : 'text-xs font-mono font-bold text-slate-500';
        });

        tagsIn.addEventListener('input', updateTags);

        function updateTags() {
          const tags = tagsIn.value.split(',').map(s => s.trim()).filter(Boolean);
          tagsCnt.textContent = `${tags.length} / 13 Tags`;
          tagsCnt.className = tags.length > 13 ? 'text-xs font-mono font-bold text-rose-600' : 'text-xs font-mono font-bold text-slate-500';

          feedback.innerHTML = '';
          const seen = new Set();

          tags.forEach(tag => {
            const isTooLong = tag.length > 20;
            const isDup = seen.has(tag.toLowerCase());
            seen.add(tag.toLowerCase());

            const badge = document.createElement('span');
            badge.className = `inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium mr-2 mb-2 ${
              isTooLong || isDup ? 'bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-950/40' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
            }`;
            badge.textContent = tag + ' (' + tag.length + 'c)' + (isTooLong ? ' ✕ >20' : '') + (isDup ? ' [DUP]' : '');
            feedback.appendChild(badge);
          });
        }
      });
    