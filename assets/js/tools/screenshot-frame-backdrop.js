
      document.addEventListener('DOMContentLoaded', () => {
        const dropzone = document.getElementById('mock-dropzone');
        const fileInput = document.getElementById('mock-file-input');
        const canvas = document.getElementById('mock-canvas');
        const ctx = canvas.getContext('2d');
        const gradSelect = document.getElementById('mock-gradient');
        const frameSelect = document.getElementById('mock-frame');
        const padInput = document.getElementById('mock-pad');

        let originalImg = null;

        gradSelect.addEventListener('change', render);
        frameSelect.addEventListener('change', render);
        padInput.addEventListener('input', render);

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
          const pad = parseInt(padInput.value, 10);
          const frameStyle = frameSelect.value;
          const headerH = frameStyle !== 'none' ? 36 : 0;

          const innerW = originalImg.naturalWidth;
          const innerH = originalImg.naturalHeight + headerH;

          canvas.width = innerW + pad * 2;
          canvas.height = innerH + pad * 2;

          // Background Gradient
          const gradMode = gradSelect.value;
          const bgGrad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
          if (gradMode === 'ocean') {
            bgGrad.addColorStop(0, '#0ea5e9');
            bgGrad.addColorStop(1, '#10b981');
          } else if (gradMode === 'neon') {
            bgGrad.addColorStop(0, '#f43f5e');
            bgGrad.addColorStop(1, '#f59e0b');
          } else if (gradMode === 'slate') {
            bgGrad.addColorStop(0, '#1e293b');
            bgGrad.addColorStop(1, '#0f172a');
          } else {
            bgGrad.addColorStop(0, '#4f46e5');
            bgGrad.addColorStop(1, '#9333ea');
          }
          ctx.fillStyle = bgGrad;
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          // Shadow for window
          ctx.save();
          ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
          ctx.shadowBlur = 40;
          ctx.shadowOffsetY = 20;
          ctx.fillStyle = '#000000';
          roundRect(ctx, pad, pad, innerW, innerH, 12);
          ctx.fill();
          ctx.restore();

          // Clip for window
          ctx.save();
          roundRect(ctx, pad, pad, innerW, innerH, 12);
          ctx.clip();

          // Header bar
          if (frameStyle !== 'none') {
            ctx.fillStyle = frameStyle === 'mac-dark' ? '#18181b' : '#f4f4f5';
            ctx.fillRect(pad, pad, innerW, headerH);

            // Mac dots
            drawCircle(ctx, pad + 18, pad + headerH / 2, 5, '#ef4444');
            drawCircle(ctx, pad + 34, pad + headerH / 2, 5, '#eab308');
            drawCircle(ctx, pad + 50, pad + headerH / 2, 5, '#22c55e');
          }

          // Screenshot
          ctx.drawImage(originalImg, pad, pad + headerH);
          ctx.restore();
        }

        function drawCircle(ctx, x, y, r, color) {
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fillStyle = color;
          ctx.fill();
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

        document.getElementById('btn-mock-download').addEventListener('click', () => {
          if (!originalImg) return;
          const a = document.createElement('a');
          a.href = canvas.toDataURL('image/png');
          a.download = 'screenshot_mockup.png';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        });
      });
    