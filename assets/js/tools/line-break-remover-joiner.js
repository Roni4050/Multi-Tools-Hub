
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('lbr-in');
        const delimSel = document.getElementById('lbr-delim');
        const output = document.getElementById('lbr-out');
        const btnRun = document.getElementById('btn-lbr-run');
        const btnCopy = document.getElementById('btn-lbr-copy');

        function joinLines() {
          const raw = input.value;
          const delim = delimSel.value;
          const sep = delim === 'comma' ? ', ' : (delim === 'empty' ? '' : ' ');

          // Preserves double line breaks (paragraphs) while collapsing single line breaks
          const paras = raw.split(/\r?\n\r?\n/);
          const joined = paras.map(p => {
            return p.split(/\r?\n/).map(l => l.trim()).filter(Boolean).join(sep);
          });

          output.value = joined.join('\n\n');
        }

        btnRun.addEventListener('click', () => {
          joinLines();
          if (window.showToast) window.showToast('Lines joined successfully!', 'success');
        });
        btnCopy.addEventListener('click', () => {
          if (!output.value) return;
          navigator.clipboard.writeText(output.value).then(() => {
            if (window.showToast) window.showToast('Copied to clipboard!', 'success');
          });
        });

        joinLines();
      });
    