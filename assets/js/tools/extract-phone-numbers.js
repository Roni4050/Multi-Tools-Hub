
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('ph-in');
        const output = document.getElementById('ph-out');
        const countEl = document.getElementById('ph-count');
        const btnRun = document.getElementById('btn-ph-run');
        const btnCopy = document.getElementById('btn-ph-copy');
        const btnSample = document.getElementById('btn-ph-sample');

        function extract() {
          const text = input.value;
          // Match standard US and international phone notations
          const phoneRegex = /(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g;
          const matches = text.match(phoneRegex) || [];
          const unique = Array.from(new Set(matches.map(p => p.trim())));

          countEl.textContent = unique.length + ' Number' + (unique.length === 1 ? '' : 's');
          output.value = unique.join('\n');
        }

        btnRun.addEventListener('click', () => {
          extract();
          if (window.showToast) window.showToast('Phone numbers extracted!', 'success');
        });
        btnCopy.addEventListener('click', () => {
          if (!output.value) return;
          navigator.clipboard.writeText(output.value).then(() => {
            if (window.showToast) window.showToast('Copied to clipboard!', 'success');
          });
        });
        btnSample.addEventListener('click', () => {
          input.value = 'Call our main line at +1 (555) 234-5678, mobile at 555-876-5432, or toll-free support at 1-800-555-0199.';
          extract();
        });
      });
    