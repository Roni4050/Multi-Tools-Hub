
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('b64-in');
        const previewCard = document.getElementById('b64-preview-card');
        const previewImg = document.getElementById('b64-img');
        const metaEl = document.getElementById('b64-meta');
        const sizeEl = document.getElementById('b64-size');
        const dlBtn = document.getElementById('btn-download-b64');

        let currentDataUrl = '';
        let detectedExt = 'png';

        document.getElementById('btn-decode-b64').addEventListener('click', decode);

        function decode() {
          let str = input.value.trim();
          if (!str) {
            window.showToast('Please paste a Base64 string', 'error');
            return;
          }

          if (!str.startsWith('data:image/')) {
            // Raw base64, detect magic bytes or default to PNG
            if (str.startsWith('/9j/')) str = 'data:image/jpeg;base64,' + str;
            else if (str.startsWith('R0lGOD')) str = 'data:image/gif;base64,' + str;
            else if (str.startsWith('UklGR')) str = 'data:image/webp;base64,' + str;
            else str = 'data:image/png;base64,' + str;
          }

          currentDataUrl = str;
          const match = str.match(/data:image\/([a-zA-Z0-9+]+);base64,/);
          detectedExt = match ? match[1].replace('svg+xml', 'svg') : 'png';

          previewImg.onload = () => {
            metaEl.textContent = `${detectedExt.toUpperCase()} • ${previewImg.naturalWidth} x ${previewImg.naturalHeight} px`;
            sizeEl.textContent = window.formatBytes(Math.round((str.length * 3) / 4));
            previewCard.classList.remove('hidden');
            dlBtn.classList.remove('hidden');
            window.showToast('Decoded ' + detectedExt.toUpperCase() + ' image successfully!', 'success');
          };
          previewImg.onerror = () => {
            window.showToast('Invalid Base64 image data', 'error');
          };
          previewImg.src = str;
        }

        dlBtn.addEventListener('click', () => {
          if (!currentDataUrl) return;
          const a = document.createElement('a');
          a.href = currentDataUrl;
          a.download = 'decoded_image.' + detectedExt;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        });
      });
    