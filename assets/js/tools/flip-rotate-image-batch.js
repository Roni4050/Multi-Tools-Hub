
      document.addEventListener('DOMContentLoaded', () => {
        const dropzone = document.getElementById('rot-dropzone');
        const fileInput = document.getElementById('rot-file-input');
        const canvas = document.getElementById('rot-canvas');
        const ctx = canvas.getContext('2d');
        const emptyState = document.getElementById('rot-empty-state');

        let originalImg = null;
        let rotationAngle = 0;
        let flipH = false;
        let flipV = false;

        window.setupDropZone(dropzone, fileInput, (files) => {
          const file = files[0];
          if (!file || !file.type.startsWith('image/')) return;
          const reader = new FileReader();
          reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
              originalImg = img;
              rotationAngle = 0;
              flipH = false;
              flipV = false;
              emptyState.classList.add('hidden');
              render();
            };
            img.src = e.target.result;
          };
          reader.readAsDataURL(file);
        });

        function render() {
          if (!originalImg) return;
          const rad = (rotationAngle * Math.PI) / 180;
          const is90or270 = Math.abs(rotationAngle % 180) === 90;

          canvas.width = is90or270 ? originalImg.naturalHeight : originalImg.naturalWidth;
          canvas.height = is90or270 ? originalImg.naturalWidth : originalImg.naturalHeight;

          ctx.save();
          ctx.translate(canvas.width / 2, canvas.height / 2);
          ctx.rotate(rad);
          ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1);
          ctx.drawImage(originalImg, -originalImg.naturalWidth / 2, -originalImg.naturalHeight / 2);
          ctx.restore();
        }

        document.getElementById('btn-flip-h').addEventListener('click', () => { flipH = !flipH; render(); });
        document.getElementById('btn-flip-v').addEventListener('click', () => { flipV = !flipV; render(); });
        document.getElementById('btn-rot-90').addEventListener('click', () => { rotationAngle = (rotationAngle + 90) % 360; render(); });
        document.getElementById('btn-rot-ccw').addEventListener('click', () => { rotationAngle = (rotationAngle - 90 + 360) % 360; render(); });
        document.getElementById('btn-rot-reset').addEventListener('click', () => {
          rotationAngle = 0;
          flipH = false;
          flipV = false;
          render();
        });

        document.getElementById('btn-rot-download').addEventListener('click', () => {
          if (!originalImg) {
            window.showToast('Please upload an image first', 'error');
            return;
          }
          const a = document.createElement('a');
          a.href = canvas.toDataURL('image/png');
          a.download = 'transformed_image.png';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          window.showToast('Saved rotated image!', 'success');
        });
      });
    