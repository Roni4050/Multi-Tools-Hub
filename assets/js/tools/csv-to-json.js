
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('c2j-in');
        const output = document.getElementById('c2j-out');
        const status = document.getElementById('c2j-status');
        const numCheck = document.getElementById('c2j-num');
        const btnRun = document.getElementById('btn-c2j-run');
        const btnCopy = document.getElementById('btn-c2j-copy');
        const btnDl = document.getElementById('btn-c2j-dl');
        const btnSample = document.getElementById('btn-c2j-sample');

        function parseCsvLine(str) {
          const re = /(?:\s*"((?:[^"]|"")*)"\s*|([^,]*))(?:,|$)/g;
          const res = [];
          let match;
          while ((match = re.exec(str)) !== null) {
            if (match.index === str.length) break;
            res.push(match[1] !== undefined ? match[1].replace(/""/g, '"').trim() : (match[2] || '').trim());
          }
          return res;
        }

        function convert() {
          const raw = input.value.trim();
          if (!raw) return;
          try {
            const lines = raw.split(/\r?\n/).filter(l => l.trim().length > 0);
            if (lines.length < 2) throw new Error('Must contain at least 1 header line and 1 data row.');
            const headers = parseCsvLine(lines[0]);
            const results = [];
            for (let i = 1; i < lines.length; i++) {
              const vals = parseCsvLine(lines[i]);
              const obj = {};
              headers.forEach((h, idx) => {
                let v = vals[idx] !== undefined ? vals[idx] : '';
                if (numCheck.checked) {
                  if (v.toLowerCase() === 'true') v = true;
                  else if (v.toLowerCase() === 'false') v = false;
                  else if (v.toLowerCase() === 'null') v = null;
                  else if (!isNaN(Number(v)) && v !== '') v = Number(v);
                }
                obj[h] = v;
              });
              results.push(obj);
            }
            output.value = JSON.stringify(results, null, 2);
            status.className = 'text-xs font-medium px-3 py-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800';
            status.textContent = (window.MTH_T?window.MTH_T("Parsed")+" ":'Parsed ') + results.length + ' records successfully.';
            if (window.showToast) window.showToast('CSV converted to JSON!', 'success');
          } catch (e) {
            status.className = 'text-xs font-medium px-3 py-2 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800';
            status.textContent = (window.MTH_T?window.MTH_T("Parsing error:")+" ":'Parsing error: ') + e.message;
          }
        }

        btnRun.addEventListener('click', convert);
        btnCopy.addEventListener('click', () => {
          if (!output.value) return;
          navigator.clipboard.writeText(output.value).then(() => {
            if (window.showToast) window.showToast('JSON copied to clipboard!', 'success');
          });
        });
        btnDl.addEventListener('click', () => {
          if (!output.value) return;
          const blob = new Blob([output.value], { type: 'application/json' });
          const a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = 'converted.json';
          a.click();
        });
        btnSample.addEventListener('click', () => {
          input.value = 'sku,name,category,price,active\nSKU-10,"Mechanical Keyboard",Tech,119.99,true\nSKU-20,"USB-C Multiport Hub",Tech,49.50,true\nSKU-30,"Ergonomic Mousepad",Office,14.99,false';
          convert();
        });
      });
    