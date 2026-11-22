
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('ps-in');
        const preIn = document.getElementById('ps-pre');
        const sufIn = document.getElementById('ps-suf');
        const output = document.getElementById('ps-out');
        const btnRun = document.getElementById('btn-ps-run');
        const btnCopy = document.getElementById('btn-ps-copy');

        function apply() {
          const lines = input.value.split(/\r?\n/);
          const pre = preIn.value;
          const suf = sufIn.value;
          output.value = lines.map(l => l.length > 0 ? (pre + l + suf) : l).join('\n');
        }

        btnRun.addEventListener('click', () => {
          apply();
          if (window.showToast) window.showToast('Formatted lines!', 'success');
        });
        btnCopy.addEventListener('click', () => {
          if (!output.value) return;
          navigator.clipboard.writeText(output.value).then(() => {
            if (window.showToast) window.showToast('Copied to clipboard!', 'success');
          });
        });

        apply();
      });
    