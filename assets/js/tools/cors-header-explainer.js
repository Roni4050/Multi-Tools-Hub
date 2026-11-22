
      const origIn = document.getElementById('cors-origin');
      const methIn = document.getElementById('cors-methods');
      const outBlock = document.getElementById('cors-output-block');
      const copyBtn = document.getElementById('btn-copy-cors');

      function update() {
        const orig = origIn.value.trim() || '*';
        const meth = methIn.value.trim() || 'GET, POST, OPTIONS';

        const lines = [
          `Access-Control-Allow-Origin: ${orig}`,
          `Access-Control-Allow-Methods: ${meth}`,
          `Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With`,
          `Access-Control-Max-Age: 86400`
        ];

        outBlock.textContent = lines.join('\n');
      }

      [origIn, methIn].forEach(el => el.addEventListener('input', update));

      copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(outBlock.textContent);
        window.showToast?.('CORS headers copied!', 'success');
      });

      update();
    