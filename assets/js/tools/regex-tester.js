
      document.addEventListener('DOMContentLoaded', () => {
        const patIn = document.getElementById('reg-pat');
        const flagsIn = document.getElementById('reg-flags');
        const textIn = document.getElementById('reg-text');
        const countBadge = document.getElementById('reg-count-badge');
        const matchesDiv = document.getElementById('reg-matches');
        const btnRun = document.getElementById('btn-reg-run');

        function test() {
          const pat = patIn.value;
          const flags = flagsIn.value;
          const str = textIn.value;
          if (!pat) {
            matchesDiv.textContent = (window.MTH_T?window.MTH_T("Enter regex pattern."):'Enter regex pattern.');
            countBadge.textContent = (window.MTH_T?window.MTH_T("0 Matches"):'0 Matches');
            return;
          }

          try {
            const re = new RegExp(pat, flags);
            const matches = [];
            if (flags.includes('g')) {
              let m;
              while ((m = re.exec(str)) !== null) {
                matches.push(m);
                if (m.index === re.lastIndex) re.lastIndex++;
              }
            } else {
              const m = re.exec(str);
              if (m) matches.push(m);
            }

            countBadge.textContent = matches.length + ' Match' + (matches.length === 1 ? '' : 'es');
            if (matches.length === 0) {
              matchesDiv.innerHTML = '<span class="text-slate-400">No matches found in target text.</span>';
            } else {
              matchesDiv.innerHTML = matches.map((m, idx) => {
                let html = '<div class="p-2 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">' +
                  '<div class="text-indigo-600 dark:text-indigo-400 font-bold">Match ' + (idx + 1) + ': <code class="text-slate-900 dark:text-white">' + m[0] + '</code> (index: ' + m.index + ')</div>';
                if (m.length > 1) {
                  html += '<div class="mt-1 pl-3 text-slate-500 space-y-0.5">';
                  for (let i = 1; i < m.length; i++) {
                    html += '<div>Group ' + i + ': <code class="text-slate-700 dark:text-slate-300">' + (m[i] !== undefined ? m[i] : '') + '</code></div>';
                  }
                  html += '</div>';
                }
                html += '</div>';
                return html;
              }).join('');
            }
          } catch (e) {
            matchesDiv.innerHTML = '<span class="text-rose-600">Regex compilation error: ' + e.message + '</span>';
            countBadge.textContent = (window.MTH_T?window.MTH_T("Error"):'Error');
          }
        }

        [patIn, flagsIn, textIn].forEach(el => el.addEventListener('input', test));
        btnRun.addEventListener('click', test);
        test();
      });
    