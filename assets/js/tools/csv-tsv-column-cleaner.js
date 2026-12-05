
      const dirtyIn = document.getElementById('dirty-input');
      const cleanOut = document.getElementById('cleaned-output');
      const sampleBtn = document.getElementById('btn-clean-csv-sample');
      const cleanBtn = document.getElementById('btn-execute-clean');
      const copyBtn = document.getElementById('btn-copy-cleaned');
      const statRows = document.getElementById('stat-clean-rows');
      const statDups = document.getElementById('stat-clean-dups');

      function clean() {
        const text = dirtyIn.value;
        if (!text.trim()) {
          cleanOut.value = '';
          statRows.textContent = (window.MTH_T?window.MTH_T("0 rows"):'0 rows');
          statDups.textContent = (window.MTH_T?window.MTH_T("0 duplicates"):'0 duplicates');
          return;
        }

        const delimiter = text.includes('\t') ? '\t' : ',';
        const rawLines = text.split(/\r?\n/);
        const seen = new Set();
        const cleanedRows = [];
        let dupsCount = 0;

        rawLines.forEach((line) => {
          const trimmedLine = line.trim();
          if (!trimmedLine) return; // drop empty lines

          const cells = trimmedLine.split(delimiter).map(c => c.trim().replace(/^"|"$/g, ''));
          const key = cells.join('|');

          if (seen.has(key)) {
            dupsCount++;
          } else {
            seen.add(key);
            cleanedRows.push(cells.map(c => c.includes(',') ? `"${c}"` : c).join(delimiter));
          }
        });

        cleanOut.value = cleanedRows.join('\n');
        statRows.textContent = `Processed ${cleanedRows.length} unique rows`;
        statDups.textContent = `Dropped ${dupsCount} duplicate/empty rows`;
      }

      sampleBtn.addEventListener('click', () => {
        dirtyIn.value = 'id, name , email , status\n1 , Alice Morgan , alice@test.com , active\n\n2, Bob Smith, bob@test.com, pending\n1 , Alice Morgan , alice@test.com , active\n3, Charlie, charlie@test.com, active\n2, Bob Smith, bob@test.com, pending\n\n';
        clean();
      });

      cleanBtn.addEventListener('click', clean);
      dirtyIn.addEventListener('input', clean);

      copyBtn.addEventListener('click', () => {
        if (!cleanOut.value) return;
        navigator.clipboard.writeText(cleanOut.value);
        window.showToast?.('Cleaned CSV copied!', 'success');
      });

      sampleBtn.click();
    