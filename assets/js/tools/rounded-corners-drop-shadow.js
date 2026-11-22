
      document.addEventListener('DOMContentLoaded', () => {
        const dropzone = document.getElementById('rnd-dropzone');
        const fileInput = document.getElementById('rnd-file-input');
        const canvas = document.getElementById('rnd-canvas');
        const ctx = canvas.getContext('2d');
        const inR = document.getElementById('rnd-radius');
        const inB = document.getElementById('rnd-blur');
        const inP = document.getElementById('rnd-pad');
        const lblR = document.getElementById('rnd-lbl-rad');
        const lblB = document.getElementById('rnd-lbl-blur');
        const lblP = document.getElementById('rnd-lbl-pad');

        let originalImg = null;

        function update() {
          lblR.textContent = inR.value + 'px';
          lblB.textContent = inB.value + 'px';
          lblP.textContent = inP.value + 'px';
          render();
        }

        [inR, inB, inP].forEach(el => el.addEventListener('input', update));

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
          const pad = parseInt(inP.value, 10);
          const rad = parseInt(inR.value, 10);
          const blur = parseInt(inB.value, 10);

          canvas.width = originalImg.naturalWidth + pad * 2;
          canvas.height = originalImg.naturalHeight + pad * 2;

          ctx.clearRect(0, 0, canvas.width, canvas.height);

          // Draw drop shadow
          if (blur > 0) {
            ctx.save();
            ctx.shadowColor = 'rgba(0, 0, 0, 0.35)';
            ctx.shadowBlur = blur;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = blur / 3;

            ctx.fillStyle = '#000000';
            roundRect(ctx, pad, pad, originalImg.naturalWidth, originalImg.naturalHeight, rad);
            ctx.fill();
            ctx.restore();
          }

          // Draw clipped image
          ctx.save();
          roundRect(ctx, pad, pad, originalImg.naturalWidth, originalImg.naturalHeight, rad);
          ctx.clip();
          ctx.drawImage(originalImg, pad, pad);
          ctx.restore();
        }

        function roundRect(ctx, x, y, width, height, radius) {
          ctx.beginPath();
          ctx.moveTo(x + radius, y);
          ctx.lineTo(x + width - radius, y);
          ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
          ctx.lineTo(x + width, y + height - radius);
          ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
          ctx.lineTo(x + radius, y + height);
          ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
          ctx.lineTo(x, y + radius);
          ctx.quadraticCurveTo(x, y, x + radius, y);
          ctx.closePath();
        }

        document.getElementById('btn-rnd-download').addEventListener('click', () => {
          if (!originalImg) return;
          const a = document.createElement('a');
          a.href = canvas.toDataURL('image/png');
          a.download = 'rounded_shadow_image.png';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        });
      });
    