
      document.addEventListener('DOMContentLoaded', () => {
        const typeIn = document.getElementById('tw-type');
        const handleIn = document.getElementById('tw-handle');
        const titleIn = document.getElementById('tw-title');
        const descIn = document.getElementById('tw-desc');
        const imgIn = document.getElementById('tw-img');
        const out = document.getElementById('tw-out');
        const btnCopy = document.getElementById('btn-tw-copy');

        function generate() {
          const tags = [
            '<meta name="twitter:card" content="' + typeIn.value + '">',
            '<meta name="twitter:site" content="' + handleIn.value.trim() + '">',
            '<meta name="twitter:title" content="' + titleIn.value.replace(/"/g, '&quot;') + '">',
            '<meta name="twitter:description" content="' + descIn.value.replace(/"/g, '&quot;') + '">',
            '<meta name="twitter:image" content="' + imgIn.value.trim() + '">'
          ];
          out.value = tags.join('\n');
        }

        [typeIn, handleIn, titleIn, descIn, imgIn].forEach(el => el.addEventListener('input', generate));
        btnCopy.addEventListener('click', () => {
          navigator.clipboard.writeText(out.value).then(() => {
            if (window.showToast) window.showToast('Twitter tags copied!', 'success');
          });
        });

        generate();
      });
    