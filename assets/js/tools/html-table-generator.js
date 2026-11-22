
      const rawIn = document.getElementById('htmltable-input');
      const optHeader = document.getElementById('opt-header');
      const optStriped = document.getElementById('opt-striped');
      const optBordered = document.getElementById('opt-bordered');
      const optTailwind = document.getElementById('opt-tailwind');
      const codeOut = document.getElementById('htmltable-code');
      const preview = document.getElementById('htmltable-preview');
      const sampleBtn = document.getElementById('btn-sample-htmltable');
      const copyBtn = document.getElementById('btn-copy-htmltable');

      function parseRows(text) {
        const delimiter = text.includes('\t') ? '\t' : ',';
        const lines = text.split(/\r?\n/).filter(l => l.trim().length > 0);
        return lines.map(line => line.split(delimiter).map(cell => cell.trim().replace(/^"|"$/g, '')));
      }

      function generate() {
        const text = rawIn.value.trim();
        if (!text) {
          codeOut.value = '';
          preview.innerHTML = '<span class="text-slate-400 italic">Table preview will appear here...</span>';
          return;
        }

        const rows = parseRows(text);
        if (!rows.length) return;

        const hasHead = optHeader.checked;
        const striped = optStriped.checked;
        const bordered = optBordered.checked;
        const tw = optTailwind.checked;

        let tableClass = tw 
          ? `min-w-full text-left text-sm ${bordered ? 'border border-gray-200 dark:border-gray-700' : ''}`
          : `custom-table ${striped ? 'striped ' : ''}${bordered ? 'bordered' : ''}`;

        let html = `<table class="${tableClass}">\n`;

        let startRow = 0;
        if (hasHead && rows.length > 0) {
          const thClass = tw ? 'px-4 py-2 font-semibold bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700' : '';
          html += '  <thead>\n    <tr>\n';
          rows[0].forEach(h => {
            html += `      <th${thClass ? ' class="' + thClass + '"' : ''}>${h}</th>\n`;
          });
          html += '    </tr>\n  </thead>\n';
          startRow = 1;
        }

        html += '  <tbody>\n';
        for (let i = startRow; i < rows.length; i++) {
          const row = rows[i];
          const trClass = tw ? (striped && i % 2 === 1 ? 'bg-gray-50/60 dark:bg-gray-800/40' : '') : '';
          const tdClass = tw ? `px-4 py-2 text-gray-700 dark:text-gray-300 ${bordered ? 'border-b border-gray-200 dark:border-gray-700' : ''}` : '';
          
          html += `    <tr${trClass ? ' class="' + trClass + '"' : ''}>\n`;
          row.forEach(cell => {
            html += `      <td${tdClass ? ' class="' + tdClass + '"' : ''}>${cell}</td>\n`;
          });
          html += '    </tr>\n';
        }
        html += '  </tbody>\n</table>';

        codeOut.value = html;
        preview.innerHTML = html;
      }

      [rawIn, optHeader, optStriped, optBordered, optTailwind].forEach(el => el.addEventListener('input', generate));

      sampleBtn.addEventListener('click', () => {
        rawIn.value = 'Quarter,Revenue,Expenses,Net Profit\nQ1 2026,$240,000,$150,000,$90,000\nQ2 2026,$290,000,$175,000,$115,000\nQ3 2026,$340,000,$190,000,$150,000\nQ4 2026,$410,000,$210,000,$200,000';
        generate();
      });

      copyBtn.addEventListener('click', () => {
        if (!codeOut.value) return;
        navigator.clipboard.writeText(codeOut.value);
        window.showToast?.('HTML table code copied!', 'success');
      });

      sampleBtn.click();
    