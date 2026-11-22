
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('sort-in');
        const modeSel = document.getElementById('sort-mode');
        const output = document.getElementById('sort-out');
        const btnRun = document.getElementById('btn-sort-run');
        const btnCopy = document.getElementById('btn-sort-copy');

        function sortLines() {
          const lines = input.value.split(/\r?\n/).filter(l => l.length > 0);
          const mode = modeSel.value;

          if (mode === 'az') {
            lines.sort((a, b) => a.localeCompare(b));
          } else if (mode === 'za') {
            lines.sort((a, b) => b.localeCompare(a));
          } else if (mode === 'natural') {
            lines.sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));
          } else if (mode === 'len-asc') {
            lines.sort((a, b) => a.length - b.length);
          } else if (mode === 'len-desc') {
            lines.sort((a, b) => b.length - a.length);
          }

          output.value = lines.join('\n');
        }

        modeSel.addEventListener('change', sortLines);
        btnRun.addEventListener('click', () => {
          sortLines();
          if (window.showToast) window.showToast('Lines sorted!', 'success');
        });
        btnCopy.addEventListener('click', () => {
          if (!output.value) return;
          navigator.clipboard.writeText(output.value).then(() => {
            if (window.showToast) window.showToast('Copied to clipboard!', 'success');
          });
        });

        sortLines();
      });
    