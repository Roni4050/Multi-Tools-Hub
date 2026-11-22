
      document.addEventListener('DOMContentLoaded', () => {
        const leftIn = document.getElementById('diff-left');
        const rightIn = document.getElementById('diff-right');
        const resultDiv = document.getElementById('diff-result');
        const btnRun = document.getElementById('btn-diff-run');

        function compare() {
          const lLines = leftIn.value.split(/\r?\n/);
          const rLines = rightIn.value.split(/\r?\n/);
          const max = Math.max(lLines.length, rLines.length);

          const rows = [];
          for (let i = 0; i < max; i++) {
            const l = lLines[i] !== undefined ? lLines[i] : null;
            const r = rLines[i] !== undefined ? rLines[i] : null;

            if (l === r) {
              rows.push('<div class="p-1 rounded text-slate-600 dark:text-slate-400">  ' + escape(l) + '</div>');
            } else {
              if (l !== null) {
                rows.push('<div class="p-1 rounded bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300">- ' + escape(l) + '</div>');
              }
              if (r !== null) {
                rows.push('<div class="p-1 rounded bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300">+ ' + escape(r) + '</div>');
              }
            }
          }

          resultDiv.innerHTML = rows.join('');
        }

        function escape(s) {
          if (!s) return '';
          return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        }

        btnRun.addEventListener('click', compare);
        compare();
      });
    