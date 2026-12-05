
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('json-input');
        const output = document.getElementById('json-output');
        const statusBar = document.getElementById('status-bar');
        const indentSel = document.getElementById('indent-select');
        const btnFormat = document.getElementById('btn-format');
        const btnCopy = document.getElementById('btn-copy');
        const btnClear = document.getElementById('btn-clear');
        const btnSample = document.getElementById('btn-sample');

        function doFormat() {
          const val = input.value.trim();
          if (!val) {
            output.value = '';
            statusBar.className = 'text-xs font-medium px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400';
            statusBar.textContent = (window.MTH_T?window.MTH_T("Please enter JSON string to format."):'Please enter JSON string to format.');
            return;
          }
          let indent = 2;
          if (indentSel.value === '4') indent = 4;
          if (indentSel.value === 'tab') indent = '\t';

          try {
            const parsed = JSON.parse(val);
            const res = JSON.stringify(parsed, null, indent);
            output.value = res;
            statusBar.className = 'text-xs font-medium px-3 py-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800';
            statusBar.textContent = (window.MTH_T?window.MTH_T("Valid JSON! Byte size:")+" ":'Valid JSON! Byte size: ') + new Blob([res]).size + ' bytes';
            if (window.showToast) window.showToast('JSON is valid and formatted!', 'success');
          } catch (e) {
            output.value = '';
            statusBar.className = 'text-xs font-medium px-3 py-2 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800';
            statusBar.textContent = (window.MTH_T?window.MTH_T("Syntax Error:")+" ":'Syntax Error: ') + e.message;
            if (window.showToast) window.showToast('Invalid JSON syntax: ' + e.message, 'error');
          }
        }

        btnFormat.addEventListener('click', doFormat);
        btnSample.addEventListener('click', () => {
          input.value = JSON.stringify({
            app: "MultiTools Hub",
            version: "2.0.0",
            totalTools: 300,
            features: ["Zero upload privacy", "Responsive UI", "SEO optimized"],
            author: { name: "MultiTools Hub Team", active: true }
          });
          doFormat();
        });
        btnClear.addEventListener('click', () => {
          input.value = '';
          output.value = '';
          statusBar.textContent = (window.MTH_T?window.MTH_T("Ready to format JSON"):'Ready to format JSON');
        });
        btnCopy.addEventListener('click', () => {
          if (!output.value) return;
          navigator.clipboard.writeText(output.value).then(() => {
            if (window.showToast) window.showToast('JSON copied to clipboard!', 'success');
          });
        });
      });
    