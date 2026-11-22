
      document.addEventListener('DOMContentLoaded', () => {
        const textIn = document.getElementById('b64-text');
        const b64In = document.getElementById('b64-res');
        const btnEnc = document.getElementById('btn-b64-enc');
        const btnDec = document.getElementById('btn-b64-dec');
        const btnCopy = document.getElementById('btn-b64-copy');
        const btnSample = document.getElementById('btn-b64-sample');

        function utf8ToBase64(str) {
          const bytes = new TextEncoder().encode(str);
          const bin = Array.from(bytes, b => String.fromCharCode(b)).join('');
          return btoa(bin);
        }

        function base64ToUtf8(str) {
          const bin = atob(str.trim());
          const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
          return new TextDecoder().decode(bytes);
        }

        btnEnc.addEventListener('click', () => {
          const raw = textIn.value;
          if (!raw) return;
          try {
            b64In.value = utf8ToBase64(raw);
            if (window.showToast) window.showToast('Text encoded to Base64!', 'success');
          } catch (e) {
            if (window.showToast) window.showToast('Encoding error: ' + e.message, 'error');
          }
        });

        btnDec.addEventListener('click', () => {
          const raw = b64In.value;
          if (!raw) return;
          try {
            textIn.value = base64ToUtf8(raw);
            if (window.showToast) window.showToast('Base64 decoded successfully!', 'success');
          } catch (e) {
            if (window.showToast) window.showToast('Invalid Base64 string: ' + e.message, 'error');
          }
        });

        btnCopy.addEventListener('click', () => {
          const val = b64In.value || textIn.value;
          if (!val) return;
          navigator.clipboard.writeText(val).then(() => {
            if (window.showToast) window.showToast('Copied to clipboard!', 'success');
          });
        });

        btnSample.addEventListener('click', () => {
          textIn.value = 'Welcome to MultiTools Hub 2026 — 300 Functional Client-Side Tools! 🛠️✨';
          btnEnc.click();
        });
      });
    