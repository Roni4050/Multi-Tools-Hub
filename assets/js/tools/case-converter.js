
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('case-in');
        const output = document.getElementById('case-out');
        const btnCopy = document.getElementById('btn-case-copy');

        function convert(mode) {
          const str = input.value;
          if (!str) {
            output.value = '';
            return;
          }

          if (mode === 'upper') {
            output.value = str.toUpperCase();
          } else if (mode === 'lower') {
            output.value = str.toLowerCase();
          } else if (mode === 'title') {
            output.value = str.toLowerCase().replace(/(?:^|\s)\w/g, m => m.toUpperCase());
          } else if (mode === 'sentence') {
            output.value = str.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, m => m.toUpperCase());
          } else {
            const words = str.match(/[a-zA-Z0-9]+/g) || [];
            if (mode === 'camel') {
              output.value = words.map((w, i) => i === 0 ? w.toLowerCase() : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join('');
            } else if (mode === 'pascal') {
              output.value = words.map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join('');
            } else if (mode === 'snake') {
              output.value = words.map(w => w.toLowerCase()).join('_');
            } else if (mode === 'kebab') {
              output.value = words.map(w => w.toLowerCase()).join('-');
            }
          }
        }

        document.querySelectorAll('.btn-case').forEach(btn => {
          btn.addEventListener('click', () => convert(btn.getAttribute('data-mode')));
        });

        btnCopy.addEventListener('click', () => {
          if (!output.value) return;
          navigator.clipboard.writeText(output.value).then(() => {
            if (window.showToast) window.showToast('Converted text copied!', 'success');
          });
        });

        convert('title');
      });
    