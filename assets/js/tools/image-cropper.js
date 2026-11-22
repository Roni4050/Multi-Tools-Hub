
      document.addEventListener('DOMContentLoaded', () => {
        const dropzone = document.getElementById('crop-dropzone');
        const fileInput = document.getElementById('crop-file-input');
        const canvas = document.getElementById('crop-canvas');
        const ctx = canvas.getContext('2d');
        const emptyState = document.getElementById('crop-empty-state');
        const ratioSelect = document.getElementById('crop-ratio');
        const formatSelect = document.getElementById('crop-format');

        let loadedImg = null;
        let cropX = 50, cropY = 50, cropW = 200, cropH = 200;
        let isDragging = false;
        let startX, startY;

        window.setupDropZone(dropzone, fileInput, (files) => {
          const file = files[0];
          if (!file || !file.type.startsWith('image/')) {
            window.showToast('Please upload an image file', 'error');
            return;
          }
          const reader = new FileReader();
          reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
              loadedImg = img;
              canvas.width = img.naturalWidth;
              canvas.height = img.naturalHeight;
              emptyState.classList.add('hidden');
              resetCropBox();
              render();
              window.showToast('Image loaded: ' + img.naturalWidth + 'x' + img.naturalHeight + 'px', 'success');
            };
            img.src = e.target.result;
          };
          reader.readAsDataURL(file);
        });

        function resetCropBox() {
          if (!loadedImg) return;
          const ratio = ratioSelect.value;
          let w = Math.min(canvas.width * 0.8, 400);
          let h = w;

          if (ratio === '16:9') h = (w * 9) / 16;
          else if (ratio === '9:16') { h = Math.min(canvas.height * 0.8, 500); w = (h * 9) / 16; }
          else if (ratio === '4:5') h = (w * 5) / 4;
          else if (ratio === '3:2') h = (w * 2) / 3;

          cropW = Math.min(w, canvas.width);
          cropH = Math.min(h, canvas.height);
          cropX = (canvas.width - cropW) / 2;
          cropY = (canvas.height - cropH) / 2;
        }

        ratioSelect.addEventListener('change', () => {
          resetCropBox();
          render();
        });

        function render() {
          if (!loadedImg) return;
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(loadedImg, 0, 0);

          // Dark overlay
          ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          // Clear crop region
          ctx.clearRect(cropX, cropY, cropW, cropH);
          ctx.drawImage(loadedImg, cropX, cropY, cropW, cropH, cropX, cropY, cropW, cropH);

          // Border & rule of thirds
          ctx.strokeStyle = '#6366f1';
          ctx.lineWidth = 3;
          ctx.strokeRect(cropX, cropY, cropW, cropH);

          ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(cropX + cropW / 3, cropY); ctx.lineTo(cropX + cropW / 3, cropY + cropH);
          ctx.moveTo(cropX + (2 * cropW) / 3, cropY); ctx.lineTo(cropX + (2 * cropW) / 3, cropY + cropH);
          ctx.moveTo(cropX, cropY + cropH / 3); ctx.lineTo(cropX + cropW, cropY + cropH / 3);
          ctx.moveTo(cropX, cropY + (2 * cropH) / 3); ctx.lineTo(cropX + cropW, cropY + (2 * cropH) / 3);
          ctx.stroke();
        }

        canvas.addEventListener('mousedown', (e) => {
          const rect = canvas.getBoundingClientRect();
          const scaleX = canvas.width / rect.width;
          const scaleY = canvas.height / rect.height;
          const mouseX = (e.clientX - rect.left) * scaleX;
          const mouseY = (e.clientY - rect.top) * scaleY;

          if (mouseX >= cropX && mouseX <= cropX + cropW && mouseY >= cropY && mouseY <= cropY + cropH) {
            isDragging = true;
            startX = mouseX - cropX;
            startY = mouseY - cropY;
          }
        });

        window.addEventListener('mousemove', (e) => {
          if (!isDragging) return;
          const rect = canvas.getBoundingClientRect();
          const scaleX = canvas.width / rect.width;
          const scaleY = canvas.height / rect.height;
          const mouseX = (e.clientX - rect.left) * scaleX;
          const mouseY = (e.clientY - rect.top) * scaleY;

          cropX = Math.max(0, Math.min(canvas.width - cropW, mouseX - startX));
          cropY = Math.max(0, Math.min(canvas.height - cropH, mouseY - startY));
          render();
        });

        window.addEventListener('mouseup', () => { isDragging = false; });

        document.getElementById('btn-crop-download').addEventListener('click', () => {
          if (!loadedImg) {
            window.showToast('Please upload an image first', 'error');
            return;
          }
          const outCanvas = document.createElement('canvas');
          outCanvas.width = cropW;
          outCanvas.height = cropH;
          const outCtx = outCanvas.getContext('2d');
          outCtx.drawImage(loadedImg, cropX, cropY, cropW, cropH, 0, 0, cropW, cropH);

          const mime = formatSelect.value;
          const ext = mime === 'image/jpeg' ? 'jpg' : mime === 'image/webp' ? 'webp' : 'png';
          const url = outCanvas.toDataURL(mime, 0.92);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'cropped_image.' + ext;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          window.showToast('Cropped image saved successfully!', 'success');
        });
      });
    