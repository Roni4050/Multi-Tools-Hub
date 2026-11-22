
      document.addEventListener('DOMContentLoaded', () => {
        const dropzone = document.getElementById('frm-dropzone');
        const fileInput = document.getElementById('frm-file-input');
        const canvas = document.getElementById('frm-canvas');
        const ctx = canvas.getContext('2d');
        const styleSelect = document.getElementById('frm-style');
        const widthInput = document.getElementById('frm-width');
        const colorInput = document.getElementById('frm-color');
        const captionWrap = document.getElementById('frm-caption-wrap');
        const captionInput = document.getElementById('frm-caption');

        let originalImg = null;

        styleSelect.addEventListener('change', () => {
          captionWrap.classList.toggle('hidden', styleSelect.value !== 'polaroid');
          render();
        });
        widthInput.addEventListener('input', render);
        colorInput.addEventListener('input', render);
        captionInput.addEventListener('input', render);

        window.setupDropZone(dropzone, fileInput, (files) => {
          const file = files[0];
          if (!file || !file.type.startsWith('image/')) return;
          const reader = new FileReader();
          reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
              originalImg = img;
              render();
            };
            img.src = e.target.result;
          };
          reader.readAsDataURL(file);
        });

        function render() {
          if (!originalImg) return;
          const style = styleSelect.value;
          const bw = parseInt(widthInput.value, 10);
          const color = colorInput.value;

          if (style === 'polaroid') {
            const bottomPad = bw * 2.5;
            canvas.width = originalImg.naturalWidth + bw * 2;
            canvas.height = originalImg.naturalHeight + bw + bottomPad;

            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(originalImg, bw, bw);

            const caption = captionInput.value.trim();
            if (caption) {
              ctx.font = `italic ${bw * 0.7}px cursive, sans-serif`;
              ctx.fillStyle = '#333333';
              ctx.textAlign = 'center';
              ctx.fillText(caption, canvas.width / 2, originalImg.naturalHeight + bw + bottomPad * 0.65);
            }
          } else if (style === 'gallery') {
            canvas.width = originalImg.naturalWidth + bw * 2;
            canvas.height = originalImg.naturalHeight + bw * 2;

            ctx.fillStyle = color;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(originalImg, bw, bw);

            ctx.strokeStyle = '#111827';
            ctx.lineWidth = 4;
            ctx.strokeRect(bw / 2, bw / 2, canvas.width - bw, canvas.height - bw);
          } else {
            canvas.width = originalImg.naturalWidth + bw * 2;
            canvas.height = originalImg.naturalHeight + bw * 2;

            ctx.fillStyle = color;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(originalImg, bw, bw);
          }
        }

        document.getElementById('btn-frm-download').addEventListener('click', () => {
          if (!originalImg) return;
          const a = document.createElement('a');
          a.href = canvas.toDataURL('image/png');
          a.download = 'framed_photo.png';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        });
      });
    