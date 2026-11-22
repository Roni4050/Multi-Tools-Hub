
      const srcInput = document.getElementById('md-source-input');
      const mdOutput = document.getElementById('md-output-text');
      const preview = document.getElementById('md-rendered-preview');
      const sampleBtn = document.getElementById('btn-md-sample');
      const addRowBtn = document.getElementById('btn-md-add-row');
      const addColBtn = document.getElementById('btn-md-add-col');
      const copyBtn = document.getElementById('btn-copy-md-table');

      function buildMarkdown() {
        const text = srcInput.value.trim();
        if (!text) {
          mdOutput.value = '';
          preview.innerHTML = '<span class="text-slate-400 italic">No table data...</span>';
          return;
        }

        const lines = text.split(/\r?\n/).filter(l => l.trim().length > 0);
        const delimiter = text.includes('\t') ? '\t' : ',';
        const rows = lines.map(line => line.split(delimiter).map(c => c.trim().replace(/^"|"$/g, '')));
        if (!rows.length) return;

        const colCount = Math.max(...rows.map(r => r.length));
        const colWidths = new Array(colCount).fill(3);

        rows.forEach(r => {
          for (let i = 0; i < colCount; i++) {
            const len = (r[i] || '').length;
            if (len > colWidths[i]) colWidths[i] = len;
          }
        });

        // Build header
        const headers = rows[0];
        let md = '| ' + headers.map((h, i) => (h || '').padEnd(colWidths[i])).join(' | ') + ' |\n';
        md += '| ' + colWidths.map(w => '-'.repeat(w)).join(' | ') + ' |\n';

        // Build body
        for (let i = 1; i < rows.length; i++) {
          const row = rows[i];
          const cells = [];
          for (let j = 0; j < colCount; j++) {
            cells.push((row[j] || '').padEnd(colWidths[j]));
          }
          md += '| ' + cells.join(' | ') + ' |\n';
        }

        mdOutput.value = md;

        // Render HTML preview
        let html = '<table class="w-full text-left border-collapse text-xs"><thead><tr class="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">';
        headers.forEach(h => html += `<th class="p-2 font-bold">${h}</th>`);
        html += '</tr></thead><tbody>';
        for (let i = 1; i < rows.length; i++) {
          html += '<tr class="border-b border-slate-100 dark:border-slate-800">';
          for (let j = 0; j < colCount; j++) {
            html += `<td class="p-2 font-mono">${rows[i][j] || ''}</td>`;
          }
          html += '</tr>';
        }
        html += '</tbody></table>';
        preview.innerHTML = html;
      }

      srcInput.addEventListener('input', buildMarkdown);

      sampleBtn.addEventListener('click', () => {
        srcInput.value = 'Framework,Language,GitHub Stars,License\nReact,TypeScript,220k,MIT\nVue,TypeScript,207k,MIT\nSvelte,JavaScript,77k,MIT\nAngular,TypeScript,94k,Apache 2.0';
        buildMarkdown();
      });

      addRowBtn.addEventListener('click', () => {
        srcInput.value += '\nNew Item,TypeScript,50k,MIT';
        buildMarkdown();
      });

      addColBtn.addEventListener('click', () => {
        const lines = srcInput.value.split('\n');
        srcInput.value = lines.map((l, idx) => l + (idx === 0 ? ',Extra' : ',Value')).join('\n');
        buildMarkdown();
      });

      copyBtn.addEventListener('click', () => {
        if (!mdOutput.value) return;
        navigator.clipboard.writeText(mdOutput.value);
        window.showToast?.('Markdown table copied!', 'success');
      });

      sampleBtn.click();
    