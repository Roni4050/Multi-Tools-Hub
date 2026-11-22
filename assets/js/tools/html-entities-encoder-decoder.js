
      document.addEventListener('DOMContentLoaded', () => {
        const raw = document.getElementById('ent-raw');
        const esc = document.getElementById('ent-esc');
        const btnEsc = document.getElementById('btn-ent-esc');
        const btnUnesc = document.getElementById('btn-ent-unesc');
        const btnCopy = document.getElementById('btn-ent-copy');
        const btnSample = document.getElementById('btn-ent-sample');

        function escapeHtml(str) {
          return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
        }

        function unescapeHtml(str) {
          const doc = new DOMParser().parseFromString(str, 'text/html');
          return doc.documentElement.textContent;
        }

        btnEsc.addEventListener('click', () => {
          if (!raw.value) return;
          esc.value = escapeHtml(raw.value);
          if (window.showToast) window.showToast('HTML escaped successfully!', 'success');
        });

        btnUnesc.addEventListener('click', () => {
          if (!esc.value) return;
          raw.value = unescapeHtml(esc.value);
          if (window.showToast) window.showToast('HTML entities unescaped!', 'success');
        });

        btnCopy.addEventListener('click', () => {
          const val = esc.value || raw.value;
          if (!val) return;
          navigator.clipboard.writeText(val).then(() => {
            if (window.showToast) window.showToast('Copied to clipboard!', 'success');
          });
        });

        btnSample.addEventListener('click', () => {
          raw.value = '<script>alert("XSS payload & attack");<\/script>';
          btnEsc.click();
        });
      });
    