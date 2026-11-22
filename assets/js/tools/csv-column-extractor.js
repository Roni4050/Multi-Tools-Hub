
      const fileInput = document.getElementById('csv-file-input');
      const uploadBtn = document.getElementById('btn-upload-csv');
      const sampleBtn = document.getElementById('btn-sample-csv');
      const rawInput = document.getElementById('csv-raw-input');
      const colContainer = document.getElementById('col-checkboxes');
      const selectAllBtn = document.getElementById('btn-select-all-cols');
      const deselectAllBtn = document.getElementById('btn-deselect-all-cols');
      const extractBtn = document.getElementById('btn-extract-csv');
      const downloadCsvBtn = document.getElementById('btn-download-csv');
      const downloadJsonBtn = document.getElementById('btn-download-json');
      const table = document.getElementById('csv-preview-table');
      const statSummary = document.getElementById('csv-stat-summary');
      const limitSelect = document.getElementById('csv-preview-limit');

      let parsedData = [];
      let headers = [];

      function parseCsvLine(text) {
        const rows = [];
        const lines = text.split(/\r?\n/).filter(l => l.trim().length > 0);
        for (const line of lines) {
          const cells = [];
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
              cells.push(cur);
              cur = '';
            } else {
              cur += c;
            }
          }
          cells.push(cur);
          if (cells.length > 0) rows.push(cells);
        }
        return rows;
      }

      function updateColumnsList() {
        const text = rawInput.value.trim();
        if (!text) {
          colContainer.innerHTML = '<span class="text-slate-400 italic">Load or paste CSV to detect columns</span>';
          headers = [];
          return;
        }
        const rows = parseCsvLine(text);
        if (rows.length === 0) return;
        headers = rows[0];
        parsedData = rows.slice(1);
        colContainer.innerHTML = '';
        headers.forEach((h, idx) => {
          const label = document.createElement('label');
          label.className = 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 cursor-pointer font-semibold select-none';
          label.innerHTML = `<input type="checkbox" value="${idx}" checked class="rounded text-indigo-600 focus:ring-indigo-500"> <span>${h || 'Col ' + (idx+1)}</span>`;
          colContainer.appendChild(label);
        });
      }

      uploadBtn.addEventListener('click', () => fileInput.click());
      fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (evt) => {
          rawInput.value = evt.target.result;
          updateColumnsList();
          doExtract();
        };
        reader.readAsText(file);
      });

      sampleBtn.addEventListener('click', () => {
        rawInput.value = 'id,name,email,department,role,salary,experience_years,status\n1,Alice Morgan,alice@company.com,Engineering,Lead Architect,145000,10,Active\n2,Brandon Lee,brandon@company.com,Design,Senior UI Designer,98000,6,Active\n3,Chloe Davis,chloe@company.com,Operations,Project Manager,112000,8,Active\n4,David Kim,david@company.com,Marketing,Growth Specialist,89000,4,Active\n5,Elena Gomez,elena@company.com,Engineering,Frontend Engineer,105000,5,Active';
        updateColumnsList();
        doExtract();
      });

      rawInput.addEventListener('input', () => {
        updateColumnsList();
      });

      selectAllBtn.addEventListener('click', () => {
        colContainer.querySelectorAll('input[type="checkbox"]').forEach(c => c.checked = true);
      });
      deselectAllBtn.addEventListener('click', () => {
        colContainer.querySelectorAll('input[type="checkbox"]').forEach(c => c.checked = false);
      });

      function getSelectedIndices() {
        const checked = [];
        colContainer.querySelectorAll('input[type="checkbox"]:checked').forEach(c => {
          checked.push(parseInt(c.value, 10));
        });
        return checked;
      }

      function doExtract() {
        if (!headers.length) updateColumnsList();
        const selectedIndices = getSelectedIndices();
        if (selectedIndices.length === 0) {
          window.showToast?.('Please select at least one column to extract.', 'warning');
          return;
        }

        const filteredHeaders = selectedIndices.map(i => headers[i]);
        const limit = limitSelect.value === 'all' ? parsedData.length : parseInt(limitSelect.value, 10);
        const rowsToShow = parsedData.slice(0, limit);

        let theadHtml = '<tr>' + filteredHeaders.map(h => `<th class="p-3 border-b border-slate-200 dark:border-slate-800">${h}</th>`).join('') + '</tr>';
        let tbodyHtml = '';

        rowsToShow.forEach(row => {
          tbodyHtml += '<tr class="hover:bg-slate-50 dark:hover:bg-slate-800/50">' + selectedIndices.map(i => `<td class="p-3 border-b border-slate-100 dark:border-slate-800">${row[i] !== undefined ? row[i] : ''}</td>`).join('') + '</tr>';
        });

        table.querySelector('thead').innerHTML = theadHtml;
        table.querySelector('tbody').innerHTML = tbodyHtml;
        statSummary.textContent = `Extracted ${filteredHeaders.length} columns from ${parsedData.length} total rows`;
      }

      extractBtn.addEventListener('click', doExtract);

      downloadCsvBtn.addEventListener('click', () => {
        const selectedIndices = getSelectedIndices();
        if (!selectedIndices.length) return;
        const filteredHeaders = selectedIndices.map(i => `"${(headers[i] || '').replace(/"/g, '""')}"`);
        const rows = [filteredHeaders.join(',')];
        parsedData.forEach(r => {
          const rowVals = selectedIndices.map(i => `"${(r[i] || '').replace(/"/g, '""')}"`);
          rows.push(rowVals.join(','));
        });
        const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'extracted_columns.csv';
        a.click();
        URL.revokeObjectURL(url);
      });

      downloadJsonBtn.addEventListener('click', () => {
        const selectedIndices = getSelectedIndices();
        if (!selectedIndices.length) return;
        const filteredHeaders = selectedIndices.map(i => headers[i]);
        const list = parsedData.map(r => {
          const obj = {};
          selectedIndices.forEach((idx, i) => {
            obj[filteredHeaders[i]] = r[idx] !== undefined ? r[idx] : '';
          });
          return obj;
        });
        const blob = new Blob([JSON.stringify(list, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'extracted_data.json';
        a.click();
        URL.revokeObjectURL(url);
      });

      updateColumnsList();
    