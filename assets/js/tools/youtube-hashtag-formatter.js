
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('hash-input');
        const output = document.getElementById('hash-output');
        const caseSelect = document.getElementById('hash-case');
        const limitSelect = document.getElementById('hash-limit');

        function format() {
          const raw = input.value;
          const items = raw.split(/[,\n]+/).map(s => s.trim().replace(/^#+/, '')).filter(Boolean);
          const seen = new Set();
          const clean = [];

          items.forEach(item => {
            const words = item.split(/[\s-_]+/).filter(Boolean);
            if (words.length === 0) return;

            let tag = '';
            if (caseSelect.value === 'camelCase') {
              tag = words.map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join('');
            } else {
              tag = words.join('').toLowerCase();
            }

            const lowerKey = tag.toLowerCase();
            if (!seen.has(lowerKey)) {
              seen.add(lowerKey);
              clean.push('#' + tag);
            }
          });

          const limit = limitSelect.value === 'all' ? clean.length : parseInt(limitSelect.value, 10);
          output.value = clean.slice(0, limit).join(' ');
        }

        input.addEventListener('input', format);
        caseSelect.addEventListener('change', format);
        limitSelect.addEventListener('change', format);

        document.getElementById('btn-copy-hashtags').addEventListener('click', () => {
          window.copyToClipboard(output.value, 'Hashtags copied to clipboard!');
        });
      });
    