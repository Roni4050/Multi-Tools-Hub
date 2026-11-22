
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('dup-in');
        const caseCheck = document.getElementById('dup-case');
        const trimCheck = document.getElementById('dup-trim');
        const output = document.getElementById('dup-out');
        const statsEl = document.getElementById('dup-stats');
        const btnRun = document.getElementById('btn-dup-run');
        const btnCopy = document.getElementById('btn-dup-copy');

        function dedupe() {
          let lines = input.value.split(/\r?\n/);
          if (trimCheck.checked) lines = lines.map(l => l.trim());
          const origCount = lines.length;

          const seen = new Set();
          const unique = [];

          lines.forEach(l => {
            const key = caseCheck.checked ? l : l.toLowerCase();
            if (!seen.has(key) && l.length > 0) {
              seen.add(key);
              unique.push(l);
            }
          });

          const removed = Math.max(0, origCount - unique.length);
          statsEl.textContent = removed + ' Duplicate' + (removed === 1 ? '' : 's') + ' Removed (' + unique.length + ' Unique)';
          output.value = unique.join('\n');
        }

        btnRun.addEventListener('click', () => {
          dedupe();
          if (window.showToast) window.showToast('Duplicates removed!', 'success');
        });
        btnCopy.addEventListener('click', () => {
          if (!output.value) return;
          navigator.clipboard.writeText(output.value).then(() => {
            if (window.showToast) window.showToast('Copied to clipboard!', 'success');
          });
        });

        dedupe();
      });
    