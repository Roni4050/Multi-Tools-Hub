
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('em-in');
        const output = document.getElementById('em-out');
        const countEl = document.getElementById('em-count');
        const btnRun = document.getElementById('btn-em-run');
        const btnCopy = document.getElementById('btn-em-copy');
        const btnSample = document.getElementById('btn-em-sample');

        function extract() {
          const text = input.value;
          const emailRegex = /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/gi;
          const matches = text.match(emailRegex) || [];
          const unique = Array.from(new Set(matches.map(e => e.toLowerCase())));

          countEl.textContent = unique.length + ' Email' + (unique.length === 1 ? '' : 's');
          output.value = unique.join('\n');
        }

        btnRun.addEventListener('click', () => {
          extract();
          if (window.showToast) window.showToast('Emails extracted!', 'success');
        });
        btnCopy.addEventListener('click', () => {
          if (!output.value) return;
          navigator.clipboard.writeText(output.value).then(() => {
            if (window.showToast) window.showToast('Copied to clipboard!', 'success');
          });
        });
        btnSample.addEventListener('click', () => {
          input.value = 'Contact support@multitoolshub.com, sales@enterprise.co.uk, or billing@company.org. For urgent issues reach john.doe@multitoolshub.com.';
          extract();
        });
      });
    