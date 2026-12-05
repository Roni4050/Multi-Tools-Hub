
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('c-in');
        const output = document.getElementById('c-out');
        const status = document.getElementById('c-status');
        const btnB = document.getElementById('btn-c-beautify');
        const btnM = document.getElementById('btn-c-minify');
        const btnCopy = document.getElementById('btn-c-copy');
        const btnSample = document.getElementById('btn-c-sample');

        function beautify(css) {
          return css
            .replace(/\s*{\s*/g, ' {\n  ')
            .replace(/;\s*/g, ';\n  ')
            .replace(/\s*}\s*/g, '\n}\n\n')
            .replace(/  }/g, '}')
            .trim();
        }

        function minify(css) {
          return css
            .replace(/\/\*[\s\S]*?\*\//g, '')
            .replace(/\s+/g, ' ')
            .replace(/\s*([:;{}])\s*/g, '$1')
            .replace(/;}/g, '}')
            .trim();
        }

        btnB.addEventListener('click', () => {
          const val = input.value.trim();
          if (!val) return;
          output.value = beautify(val);
          status.className = 'text-xs font-medium px-3 py-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800';
          status.textContent = (window.MTH_T?window.MTH_T("CSS beautified with clean rulesets."):'CSS beautified with clean rulesets.');
        });

        btnM.addEventListener('click', () => {
          const val = input.value.trim();
          if (!val) return;
          const res = minify(val);
          output.value = res;
          const saved = val.length - res.length;
          status.className = 'text-xs font-medium px-3 py-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800';
          status.textContent = (window.MTH_T?window.MTH_T("Minified! Saved")+" ":'Minified! Saved ') + Math.max(0, saved) + ' characters (' + ((Math.max(0, saved)/val.length)*100).toFixed(1) + '% reduction).';
        });

        btnCopy.addEventListener('click', () => {
          if (!output.value) return;
          navigator.clipboard.writeText(output.value).then(() => {
            if (window.showToast) window.showToast('Copied to clipboard!', 'success');
          });
        });

        btnSample.addEventListener('click', () => {
          input.value = '/* Navigation Styles */ nav.navbar{display:flex;justify-content:space-between;padding:12px 24px;background-color:#1e293b;} nav.navbar a{color:#f8fafc;text-decoration:none;font-weight:600;} nav.navbar a:hover{color:#38bdf8;}';
          btnB.click();
        });
      });
    