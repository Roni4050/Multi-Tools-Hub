
      document.addEventListener('DOMContentLoaded', () => {
        const dropzone = document.getElementById('redact-dropzone');
        const fileInput = document.getElementById('redact-file-input');
        const canvas = document.getElementById('redact-canvas');
        const ctx = canvas.getContext('2d');
        const emptyState = document.getElementById('redact-empty');
        const modeSelect = document.getElementById('redact-mode');
        const blockSlider = document.getElementById('redact-block');
        const blockLbl = document.getElementById('redact-lbl');

        let originalImg = null;
        let isDrawing = false;
        let startX, startY;

        blockSlider.addEventListener('input', (e) => {
          blockLbl.textContent = e.target.value + 'px';
        });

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
              emptyState.classList.add('hidden');
              ctx.drawImage(originalImg, 0, 0);
              window.showToast('Click and drag over areas to blur/pixelate', 'info');
            };
            img.src = e.target.result;
          };
          reader.readAsDataURL(file);
        });

        canvas.addEventListener('mousedown', (e) => {
          if (!originalImg) return;
          const rect = canvas.getBoundingClientRect();
          const scaleX = canvas.width / rect.width;
          const scaleY = canvas.height / rect.height;
          startX = (e.clientX - rect.left) * scaleX;
          startY = (e.clientY - rect.top) * scaleY;
          isDrawing = true;
        });

        canvas.addEventListener('mouseup', (e) => {
          if (!isDrawing) return;
          isDrawing = false;
          const rect = canvas.getBoundingClientRect();
          const scaleX = canvas.width / rect.width;
          const scaleY = canvas.height / rect.height;
          const endX = (e.clientX - rect.left) * scaleX;
          const endY = (e.clientY - rect.top) * scaleY;

          const x = Math.min(startX, endX);
          const y = Math.min(startY, endY);
          const w = Math.abs(endX - startX);
          const h = Math.abs(endY - startY);

          if (w < 5 || h < 5) return;
          applyRedaction(x, y, w, h);
        });

        function applyRedaction(x, y, w, h) {
          const mode = modeSelect.value;
          const blockSize = parseInt(blockSlider.value, 10);

          if (mode === 'blackout') {
            ctx.fillStyle = '#000000';
            ctx.fillRect(x, y, w, h);
          } else if (mode === 'pixelate') {
            const imgData = ctx.getImageData(x, y, w, h);
            const d = imgData.data;
            for (let py = 0; py < h; py += blockSize) {
              for (let px = 0; px < w; px += blockSize) {
                const pIdx = (py * w + px) * 4;
                const r = d[pIdx];
                const g = d[pIdx + 1];
                const b = d[pIdx + 2];

                for (let dy = 0; dy < blockSize && py + dy < h; dy++) {
                  for (let dx = 0; dx < blockSize && px + dx < w; dx++) {
                    const idx = ((py + dy) * w + (px + dx)) * 4;
                    d[idx] = r;
                    d[idx + 1] = g;
                    d[idx + 2] = b;
                  }
                }
              }
            }
            ctx.putImageData(imgData, x, y);
          } else {
            // Blur approximation
            ctx.save();
            ctx.beginPath();
            ctx.rect(x, y, w, h);
            ctx.clip();
            ctx.filter = `blur(${blockSize / 2}px)`;
            ctx.drawImage(canvas, 0, 0);
            ctx.restore();
          }
          window.showToast('Area redacted', 'success');
        }

        document.getElementById('btn-redact-reset').addEventListener('click', () => {
          if (!originalImg) return;
          ctx.drawImage(originalImg, 0, 0);
        });

        document.getElementById('btn-redact-download').addEventListener('click', () => {
          if (!originalImg) return;
          const a = document.createElement('a');
          a.href = canvas.toDataURL('image/png');
          a.download = 'redacted_photo.png';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        });
      });
    