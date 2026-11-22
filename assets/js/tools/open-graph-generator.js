
      document.addEventListener('DOMContentLoaded', () => {
        const titleIn = document.getElementById('og-title');
        const descIn = document.getElementById('og-desc');
        const urlIn = document.getElementById('og-url');
        const imgIn = document.getElementById('og-img');
        const out = document.getElementById('og-out');
        const btnCopy = document.getElementById('btn-og-copy');

        function generate() {
          const tags = [
            '<meta property="og:type" content="website">',
            '<meta property="og:title" content="' + titleIn.value.replace(/"/g, '&quot;') + '">',
            '<meta property="og:description" content="' + descIn.value.replace(/"/g, '&quot;') + '">',
            '<meta property="og:url" content="' + urlIn.value + '">',
            '<meta property="og:image" content="' + imgIn.value + '">'
          ];
          out.value = tags.join('\n');
        }

        [titleIn, descIn, urlIn, imgIn].forEach(el => el.addEventListener('input', generate));
        btnCopy.addEventListener('click', () => {
          navigator.clipboard.writeText(out.value).then(() => {
            if (window.showToast) window.showToast('Open Graph tags copied!', 'success');
          });
        });

        generate();
      });
    