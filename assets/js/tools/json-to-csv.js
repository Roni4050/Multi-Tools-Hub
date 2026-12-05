
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('j2c-in');
        const output = document.getElementById('j2c-out');
        const status = document.getElementById('j2c-status');
        const btnRun = document.getElementById('btn-j2c-run');
        const btnCopy = document.getElementById('btn-j2c-copy');
        const btnDl = document.getElementById('btn-j2c-dl');
        const btnSample = document.getElementById('btn-j2c-sample');

        function escapeCell(v) {
          if (v === null || v === undefined) return '';
          let s = typeof v === 'object' ? JSON.stringify(v) : String(v);
          if (s.includes(',') || s.includes('\n') || s.includes('"')) {
            s = '"' + s.replace(/"/g, '""') + '"';
          }
          return s;
        }

        function convert() {
          const raw = input.value.trim();
          if (!raw) return;
          try {
            let data = JSON.parse(raw);
            if (!Array.isArray(data)) {
              if (typeof data === 'object' && data !== null) data = [data];
              else throw new Error('Input must be a JSON array of objects.');
            }
            if (data.length === 0) throw new Error('Array is empty.');
            const headers = Array.from(new Set(data.flatMap(d => Object.keys(d || {}))));
            const rows = [headers.map(escapeCell).join(',')];
            data.forEach(item => {
              rows.push(headers.map(h => escapeCell(item[h])).join(','));
            });
            const csv = rows.join('\n');
            output.value = csv;
            status.className = 'text-xs font-medium px-3 py-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800';
            status.textContent = (window.MTH_T?window.MTH_T("Converted")+" ":'Converted ') + data.length + ' rows with ' + headers.length + ' columns.';
            if (window.showToast) window.showToast('CSV generated successfully!', 'success');
          } catch (e) {
            status.className = 'text-xs font-medium px-3 py-2 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800';
            status.textContent = (window.MTH_T?window.MTH_T("Error:")+" ":'Error: ') + e.message;
          }
        }

        btnRun.addEventListener('click', convert);
        btnCopy.addEventListener('click', () => {
          if (!output.value) return;
          navigator.clipboard.writeText(output.value).then(() => {
            if (window.showToast) window.showToast('CSV copied to clipboard!', 'success');
          });
        });
        btnDl.addEventListener('click', () => {
          if (!output.value) return;
          const blob = new Blob([output.value], { type: 'text/csv;charset=utf-8;' });
          const a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = 'export.csv';
          a.click();
        });
        btnSample.addEventListener('click', () => {
          input.value = JSON.stringify([
            { id: 101, product: "Ergonomic Keyboard", category: "Hardware", price: 129.99, stock: 45 },
            { id: 102, product: "4K Monitor 27-inch", category: "Displays", price: 349.50, stock: 18 },
            { id: 103, product: "Noise-Canceling Headset", category: "Audio", price: 89.00, stock: 90 }
          ], null, 2);
          convert();
        });
      });
    