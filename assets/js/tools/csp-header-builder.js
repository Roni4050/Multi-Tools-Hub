
      const defIn = document.getElementById('csp-default');
      const scIn = document.getElementById('csp-script');
      const stIn = document.getElementById('csp-style');
      const imgIn = document.getElementById('csp-img');
      const outCode = document.getElementById('csp-output-header');
      const copyBtn = document.getElementById('btn-copy-csp');

      function update() {
        const parts = [
          `default-src ${defIn.value.trim()}`,
          `script-src ${scIn.value.trim()}`,
          `style-src ${stIn.value.trim()}`,
          `img-src ${imgIn.value.trim()}`,
          `object-src 'none'`,
          `frame-ancestors 'none'`
        ];

        const headerVal = parts.join('; ') + ';';
        outCode.textContent = `Content-Security-Policy: ${headerVal}`;
      }

      [defIn, scIn, stIn, imgIn].forEach(el => el.addEventListener('input', update));

      copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(outCode.textContent);
        window.showToast?.('CSP header copied!', 'success');
      });

      update();
    