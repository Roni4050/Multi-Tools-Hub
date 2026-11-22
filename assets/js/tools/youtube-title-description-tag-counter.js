
      document.addEventListener('DOMContentLoaded', () => {
        const titleIn = document.getElementById('yt-title');
        const descIn = document.getElementById('yt-desc');
        const tagsIn = document.getElementById('yt-tags');
        const titleCount = document.getElementById('yt-title-count');
        const titleBar = document.getElementById('yt-title-bar');
        const descCount = document.getElementById('yt-desc-count');
        const snippetEl = document.getElementById('yt-snippet');
        const tagsCount = document.getElementById('yt-tags-count');
        const tagPills = document.getElementById('yt-tag-pills');

        function updateTitle() {
          const len = titleIn.value.length;
          titleCount.textContent = `${len} / 100`;
          const pct = Math.min(100, (len / 100) * 100);
          titleBar.style.width = pct + '%';
          if (len > 100) {
            titleBar.className = 'h-full bg-rose-600';
            titleCount.className = 'text-xs font-mono font-bold text-rose-600';
          } else if (len > 70) {
            titleBar.className = 'h-full bg-amber-500';
            titleCount.className = 'text-xs font-mono font-bold text-amber-600';
          } else {
            titleBar.className = 'h-full bg-indigo-600';
            titleCount.className = 'text-xs font-mono font-bold text-slate-500';
          }
        }

        function updateDesc() {
          const len = descIn.value.length;
          descCount.textContent = `${len.toLocaleString()} / 5,000`;
          snippetEl.textContent = descIn.value.substring(0, 150) || '[Start typing description...]';
          descCount.className = len > 5000 ? 'text-xs font-mono font-bold text-rose-600' : 'text-xs font-mono font-bold text-slate-500';
        }

        function updateTags() {
          const raw = tagsIn.value;
          tagsCount.textContent = `${raw.length} / 500`;
          tagsCount.className = raw.length > 500 ? 'text-xs font-mono font-bold text-rose-600' : 'text-xs font-mono font-bold text-slate-500';
          tagPills.innerHTML = '';
          raw.split(',').map(s => s.trim()).filter(Boolean).forEach(tag => {
            const pill = document.createElement('span');
            pill.className = 'px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 text-xs font-medium border border-indigo-100 dark:border-indigo-900/40';
            pill.textContent = tag;
            tagPills.appendChild(pill);
          });
        }

        titleIn.addEventListener('input', updateTitle);
        descIn.addEventListener('input', updateDesc);
        tagsIn.addEventListener('input', updateTags);
      });
    