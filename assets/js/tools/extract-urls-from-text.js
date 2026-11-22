
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('u-ext-in');
        const output = document.getElementById('u-ext-out');
        const countEl = document.getElementById('u-ext-count');
        const btnRun = document.getElementById('btn-u-ext');
        const btnCopy = document.getElementById('btn-u-copy');
        const btnSample = document.getElementById('btn-u-sample');

        function extract() {
          const text = input.value;
          const urlRegex = /(https?:\/\/[^\s"'<>]+)/gi;
          const matches = text.match(urlRegex) || [];
          const unique = Array.from(new Set(matches.map(u => u.replace(/[.,;)]+$/, ''))));

          countEl.textContent = unique.length + ' Link' + (unique.length === 1 ? '' : 's');
          output.value = unique.join('\n');
        }

        btnRun.addEventListener('click', () => {
          extract();
          if (window.showToast) window.showToast('URLs extracted!', 'success');
        });
        btnCopy.addEventListener('click', () => {
          if (!output.value) return;
          navigator.clipboard.writeText(output.value).then(() => {
            if (window.showToast) window.showToast('Copied to clipboard!', 'success');
          });
        });
        btnSample.addEventListener('click', () => {
          input.value = 'Visit our site at https://multitoolshub.dpdns.org or explore our documentation at https://github.com/developer/guide. Also see http://example.org/test?id=10.';
          extract();
        });
      });
    