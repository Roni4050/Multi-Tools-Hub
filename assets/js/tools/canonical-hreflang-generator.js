
      document.addEventListener('DOMContentLoaded', () => {
        const urlIn = document.getElementById('c-url');
        const langsIn = document.getElementById('c-langs');
        const out = document.getElementById('canon-out');
        const btnGen = document.getElementById('btn-canon-gen');
        const btnCopy = document.getElementById('btn-canon-copy');

        function generate() {
          const tags = [];
          if (urlIn.value.trim()) {
            tags.push('<link rel="canonical" href="' + urlIn.value.trim() + '">');
          }
          const lines = langsIn.value.split('\n').map(l => l.trim()).filter(Boolean);
          lines.forEach(l => {
            const parts = l.split('=');
            if (parts.length === 2) {
              tags.push('<link rel="alternate" hreflang="' + parts[0].trim() + '" href="' + parts[1].trim() + '">');
            }
          });
          out.value = tags.join('\n');
        }

        btnGen.addEventListener('click', generate);
        btnCopy.addEventListener('click', () => {
          navigator.clipboard.writeText(out.value).then(() => {
            if (window.showToast) window.showToast('Tags copied!', 'success');
          });
        });

        generate();
      });
    