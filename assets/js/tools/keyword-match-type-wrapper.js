
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('kw-in');
        const cBroad = document.getElementById('kw-broad');
        const cPhrase = document.getElementById('kw-phrase');
        const cExact = document.getElementById('kw-exact');
        const out = document.getElementById('kw-out');
        const btnWrap = document.getElementById('btn-kw-wrap');
        const btnCopy = document.getElementById('btn-kw-copy');

        function wrap() {
          const lines = input.value.split('\n').map(l => l.trim()).filter(Boolean);
          const results = [];
          lines.forEach(kw => {
            if (cBroad.checked) results.push(kw);
            if (cPhrase.checked) results.push('"' + kw + '"');
            if (cExact.checked) results.push('[' + kw + ']');
          });
          out.value = results.join('\n');
        }

        btnWrap.addEventListener('click', wrap);
        btnCopy.addEventListener('click', () => {
          if (!out.value) return;
          navigator.clipboard.writeText(out.value).then(() => {
            if (window.showToast) window.showToast('Keywords copied!', 'success');
          });
        });

        wrap();
      });
    