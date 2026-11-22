
      document.addEventListener('DOMContentLoaded', () => {
        const dropzone = document.getElementById('meme-dropzone');
        const fileInput = document.getElementById('meme-file-input');
        const canvas = document.getElementById('meme-canvas');
        const ctx = canvas.getContext('2d');
        const topInput = document.getElementById('meme-top');
        const bottomInput = document.getElementById('meme-bottom');
        const sizeInput = document.getElementById('meme-size');
        const sizeLbl = document.getElementById('meme-size-lbl');

        let originalImg = null;

        sizeInput.addEventListener('input', (e) => {
          sizeLbl.textContent = e.target.value + 'px';
          render();
        });
        topInput.addEventListener('input', render);
        bottomInput.addEventListener('input', render);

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
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(originalImg, 0, 0);

          const fontSize = parseInt(sizeInput.value, 10);
          ctx.font = `900 ${fontSize}px Impact, sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillStyle = '#ffffff';
          ctx.strokeStyle = '#000000';
          ctx.lineWidth = Math.max(3, fontSize / 8);

          const topText = topInput.value.toUpperCase();
          const bottomText = bottomInput.value.toUpperCase();

          if (topText) {
            ctx.strokeText(topText, canvas.width / 2, fontSize + 20);
            ctx.fillText(topText, canvas.width / 2, fontSize + 20);
          }
          if (bottomText) {
            ctx.strokeText(bottomText, canvas.width / 2, canvas.height - 25);
            ctx.fillText(bottomText, canvas.width / 2, canvas.height - 25);
          }
        }

        document.getElementById('btn-meme-download').addEventListener('click', () => {
          if (!originalImg) return;
          const a = document.createElement('a');
          a.href = canvas.toDataURL('image/png');
          a.download = 'meme.png';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        });
      });
    