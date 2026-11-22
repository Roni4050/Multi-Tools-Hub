
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('rem-in');
        const output = document.getElementById('rem-out');
        const btnRun = document.getElementById('btn-rem-run');
        const btnCopy = document.getElementById('btn-rem-copy');

        function clean() {
          const lines = input.value.split(/\r?\n/).filter(l => l.trim().length > 0);
          output.value = lines.join('\n');
        }

        btnRun.addEventListener('click', () => {
          clean();
          if (window.showToast) window.showToast('Blank lines removed!', 'success');
        });
        btnCopy.addEventListener('click', () => {
          if (!output.value) return;
          navigator.clipboard.writeText(output.value).then(() => {
            if (window.showToast) window.showToast('Copied to clipboard!', 'success');
          });
        });

        clean();
      });
    