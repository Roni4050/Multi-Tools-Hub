
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('rot-in');
        const shiftIn = document.getElementById('rot-shift');
        const valEl = document.getElementById('rot-val');
        const output = document.getElementById('rot-out');
        const btnCopy = document.getElementById('btn-rot-copy');

        function applyRot() {
          const shift = parseInt(shiftIn.value);
          valEl.textContent = (window.MTH_T?window.MTH_T("ROT"):'ROT') + shift;
          const text = input.value;

          const res = text.replace(/[a-zA-Z]/g, c => {
            const code = c.charCodeAt(0);
            const base = code >= 97 ? 97 : 65;
            return String.fromCharCode(((code - base + shift) % 26) + base);
          });

          output.value = res;
        }

        input.addEventListener('input', applyRot);
        shiftIn.addEventListener('input', applyRot);
        btnCopy.addEventListener('click', () => {
          if (!output.value) return;
          navigator.clipboard.writeText(output.value).then(() => {
            if (window.showToast) window.showToast('Cipher copied!', 'success');
          });
        });

        applyRot();
      });
    