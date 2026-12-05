
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('min-in');
        const output = document.getElementById('min-out');
        const stats = document.getElementById('min-stats');
        const btnMin = document.getElementById('btn-min');
        const btnCopy = document.getElementById('btn-min-copy');
        const btnSample = document.getElementById('btn-min-sample');

        function minify() {
          const raw = input.value.trim();
          if (!raw) return;
          try {
            const parsed = JSON.parse(raw);
            const minified = JSON.stringify(parsed);
            output.value = minified;
            const orig = new Blob([raw]).size;
            const min = new Blob([minified]).size;
            const saved = Math.max(0, orig - min);
            const pct = orig > 0 ? ((saved / orig) * 100).toFixed(1) : 0;
            stats.className = 'text-xs font-medium px-3 py-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800';
            stats.textContent = (window.MTH_T?window.MTH_T("Saved")+" ":'Saved ') + saved + ' bytes (' + pct + '% reduction) | New size: ' + min + ' B';
            if (window.showToast) window.showToast('JSON minified successfully!', 'success');
          } catch (e) {
            stats.className = 'text-xs font-medium px-3 py-2 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800';
            stats.textContent = (window.MTH_T?window.MTH_T("JSON Error:")+" ":'JSON Error: ') + e.message;
          }
        }

        btnMin.addEventListener('click', minify);
        btnCopy.addEventListener('click', () => {
          if (!output.value) return;
          navigator.clipboard.writeText(output.value).then(() => {
            if (window.showToast) window.showToast('Minified JSON copied!', 'success');
          });
        });
        btnSample.addEventListener('click', () => {
          input.value = '{\n  "api": "MultiTools",\n  "response": {\n    "code": 200,\n    "records": [1, 2, 3]\n  }\n}';
          minify();
        });
      });
    