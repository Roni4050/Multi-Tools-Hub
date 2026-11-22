
      document.addEventListener('DOMContentLoaded', () => {
        const rawIn = document.getElementById('url-raw');
        const encIn = document.getElementById('url-enc');
        const btnEnc = document.getElementById('btn-url-enc');
        const btnDec = document.getElementById('btn-url-dec');
        const btnCopy = document.getElementById('btn-url-copy');
        const btnSample = document.getElementById('btn-url-sample');

        btnEnc.addEventListener('click', () => {
          if (!rawIn.value) return;
          encIn.value = encodeURIComponent(rawIn.value);
          if (window.showToast) window.showToast('URL encoded successfully!', 'success');
        });

        btnDec.addEventListener('click', () => {
          if (!encIn.value) return;
          try {
            rawIn.value = decodeURIComponent(encIn.value);
            if (window.showToast) window.showToast('URL decoded successfully!', 'success');
          } catch (e) {
            if (window.showToast) window.showToast('Malformed URL encoding: ' + e.message, 'error');
          }
        });

        btnCopy.addEventListener('click', () => {
          const val = encIn.value || rawIn.value;
          if (!val) return;
          navigator.clipboard.writeText(val).then(() => {
            if (window.showToast) window.showToast('Copied to clipboard!', 'success');
          });
        });

        btnSample.addEventListener('click', () => {
          rawIn.value = 'https://example.com/api?user=Jane Doe&tag=#trending&redirect=https://app.com/dashboard?view=grid';
          btnEnc.click();
        });
      });
    