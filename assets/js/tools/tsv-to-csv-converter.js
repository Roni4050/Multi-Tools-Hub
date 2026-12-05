
      const tsvInput = document.getElementById('tsv-input');
      const tsvOutput = document.getElementById('tsv-output');
      const modeTsv2Csv = document.getElementById('mode-tsv2csv');
      const modeCsv2Tsv = document.getElementById('mode-csv2tsv');
      const inputLabel = document.getElementById('input-label');
      const outputLabel = document.getElementById('output-label');
      const inputStats = document.getElementById('input-stats');
      const sampleBtn = document.getElementById('btn-sample-tsv');
      const clearBtn = document.getElementById('btn-clear-tsv');
      const copyBtn = document.getElementById('btn-copy-result');
      const downloadBtn = document.getElementById('btn-download-result');

      let currentMode = 'tsv2csv';

      function setMode(mode) {
        currentMode = mode;
        if (mode === 'tsv2csv') {
          modeTsv2Csv.className = 'px-3 py-1.5 rounded-lg text-xs font-bold bg-white dark:bg-slate-700 shadow-sm text-indigo-600 dark:text-indigo-400';
          modeCsv2Tsv.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900';
          inputLabel.textContent = (window.MTH_T?window.MTH_T("Source (Tab-Separated)"):'Source (Tab-Separated)');
          outputLabel.textContent = (window.MTH_T?window.MTH_T("Result (Comma-Separated)"):'Result (Comma-Separated)');
        } else {
          modeCsv2Tsv.className = 'px-3 py-1.5 rounded-lg text-xs font-bold bg-white dark:bg-slate-700 shadow-sm text-indigo-600 dark:text-indigo-400';
          modeTsv2Csv.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900';
          inputLabel.textContent = (window.MTH_T?window.MTH_T("Source (Comma-Separated)"):'Source (Comma-Separated)');
          outputLabel.textContent = (window.MTH_T?window.MTH_T("Result (Tab-Separated)"):'Result (Tab-Separated)');
        }
        convert();
      }

      modeTsv2Csv.addEventListener('click', () => setMode('tsv2csv'));
      modeCsv2Tsv.addEventListener('click', () => setMode('csv2tsv'));

      function convert() {
        const text = tsvInput.value;
        inputStats.textContent = `${text.length} chars, ${text.split('\n').filter(l => l.trim()).length} lines`;
        if (!text.trim()) {
          tsvOutput.value = '';
          return;
        }

        const lines = text.split(/\r?\n/);
        const resultLines = [];

        if (currentMode === 'tsv2csv') {
          for (const line of lines) {
            if (!line.trim() && lines.length > 1) {
              resultLines.push('');
              continue;
            }
            const cols = line.split('\t');
            const escapedCols = cols.map(c => {
              if (c.includes(',') || c.includes('"') || c.includes('\n')) {
                return '"' + c.replace(/"/g, '""') + '"';
              }
              return c;
            });
            resultLines.push(escapedCols.join(','));
          }
        } else {
          for (const line of lines) {
            if (!line.trim() && lines.length > 1) {
              resultLines.push('');
              continue;
            }
            // Parse CSV cells with quotes
            const cols = [];
            let cur = '';
            let inQuotes = false;
            for (let i = 0; i < line.length; i++) {
              const c = line[i];
              if (c === '"') {
                if (inQuotes && line[i + 1] === '"') {
                  cur += '"';
                  i++;
                } else {
                  inQuotes = !inQuotes;
                }
              } else if (c === ',' && !inQuotes) {
                cols.push(cur.replace(/\t/g, ' '));
                cur = '';
              } else {
                cur += c;
              }
            }
            cols.push(cur.replace(/\t/g, ' '));
            resultLines.push(cols.join('\t'));
          }
        }

        tsvOutput.value = resultLines.join('\n');
      }

      tsvInput.addEventListener('input', convert);

      sampleBtn.addEventListener('click', () => {
        if (currentMode === 'tsv2csv') {
          tsvInput.value = 'Item\tCategory\tPrice\tStock\nLaptop Pro\tElectronics\t1,299.00\t45\nErgo Chair\tFurniture\t349.50\t12\nUSB-C Cable\tAccessories\t19.99\t180';
        } else {
          tsvInput.value = 'Item,Category,Price,Stock\n"Laptop Pro",Electronics,1299.00,45\n"Ergo Chair",Furniture,349.50,12\n"USB-C Cable",Accessories,19.99,180';
        }
        convert();
      });

      clearBtn.addEventListener('click', () => {
        tsvInput.value = '';
        tsvOutput.value = '';
        inputStats.textContent = (window.MTH_T?window.MTH_T("0 chars"):'0 chars');
      });

      copyBtn.addEventListener('click', () => {
        if (!tsvOutput.value) return;
        navigator.clipboard.writeText(tsvOutput.value);
        window.showToast?.('Copied converted output to clipboard!', 'success');
      });

      downloadBtn.addEventListener('click', () => {
        if (!tsvOutput.value) return;
        const ext = currentMode === 'tsv2csv' ? 'csv' : 'tsv';
        const mime = currentMode === 'tsv2csv' ? 'text/csv' : 'text/tab-separated-values';
        const blob = new Blob([tsvOutput.value], { type: mime });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `converted_data.${ext}`;
        a.click();
        URL.revokeObjectURL(url);
      });
    