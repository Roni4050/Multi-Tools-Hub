
      document.addEventListener('DOMContentLoaded', () => {
        const dropzone = document.getElementById('bw-dropzone');
        const fileInput = document.getElementById('bw-file-input');
        const canvas = document.getElementById('bw-canvas');
        const ctx = canvas.getContext('2d');
        const modeSelect = document.getElementById('bw-mode');
        const threshInput = document.getElementById('bw-threshold');
        const threshLbl = document.getElementById('bw-val-lbl');

        let originalImg = null;

        threshInput.addEventListener('input', (e) => {
          threshLbl.textContent = e.target.value;
          render();
        });

        modeSelect.addEventListener('change', render);

        window.setupDropZone(dropzone, fileInput, (files) => {
          const file = files[0];
          if (!file || !file.type.startsWith('image/')) return;
          const reader = new FileReader();
          reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
              originalImg = img;
              canvas.width = img.naturalWidth;
              canvas.height = img.naturalHeight;
              render();
            };
            img.src = e.target.result;
          };
          reader.readAsDataURL(file);
        });

        function render() {
          if (!originalImg) return;
          ctx.drawImage(originalImg, 0, 0);
          const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const d = imgData.data;
          const mode = modeSelect.value;
          const thresh = parseInt(threshInput.value, 10);

          for (let i = 0; i < d.length; i += 4) {
            let gray = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
            if (mode === 'threshold') {
              gray = gray >= thresh ? 255 : 0;
            } else if (mode === 'high-contrast') {
              gray = (gray - 128) * 1.5 + 128;
              gray = Math.max(0, Math.min(255, gray));
            } else if (mode === 'silver') {
              gray = Math.min(255, gray * 1.1 + 10);
            }
            d[i] = gray;
            d[i + 1] = gray;
            d[i + 2] = gray;
          }
          ctx.putImageData(imgData, 0, 0);
        }

        document.getElementById('btn-bw-download').addEventListener('click', () => {
          if (!originalImg) return;
          const a = document.createElement('a');
          a.href = canvas.toDataURL('image/png');
          a.download = 'monochrome_image.png';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        });
      });
    