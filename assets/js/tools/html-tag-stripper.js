
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('strp-in');
        const output = document.getElementById('strp-out');
        const btnRun = document.getElementById('btn-strp-run');
        const btnCopy = document.getElementById('btn-strp-copy');

        function strip() {
          const raw = input.value;
          const doc = new DOMParser().parseFromString(raw, 'text/html');
          output.value = (doc.body.textContent || '').trim();
        }

        btnRun.addEventListener('click', () => {
          strip();
          if (window.showToast) window.showToast('HTML tags stripped!', 'success');
        });
        btnCopy.addEventListener('click', () => {
          if (!output.value) return;
          navigator.clipboard.writeText(output.value).then(() => {
            if (window.showToast) window.showToast('Copied to clipboard!', 'success');
          });
        });

        strip();
      });
    