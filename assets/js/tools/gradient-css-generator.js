
      document.addEventListener('DOMContentLoaded', () => {
        const typeSelect = document.getElementById('grad-type');
        const angleInput = document.getElementById('grad-angle');
        const angleLbl = document.getElementById('grad-angle-lbl');
        const c1 = document.getElementById('grad-c1');
        const c2 = document.getElementById('grad-c2');
        const c3 = document.getElementById('grad-c3');
        const previewBox = document.getElementById('grad-preview-box');
        const outCss = document.getElementById('out-grad-css');

        function update() {
          const type = typeSelect.value;
          const angle = angleInput.value;
          angleLbl.textContent = angle + '°';

          let cssStr = '';
          if (type === 'linear') {
            cssStr = `linear-gradient(${angle}deg, ${c1.value}, ${c2.value}, ${c3.value})`;
          } else {
            cssStr = `radial-gradient(circle, ${c1.value}, ${c2.value}, ${c3.value})`;
          }

          previewBox.style.background = cssStr;
          outCss.value = 'background: ' + cssStr + ';';
        }

        [typeSelect, angleInput, c1, c2, c3].forEach(el => el.addEventListener('input', update));
        update();

        document.getElementById('btn-copy-grad-css').addEventListener('click', () => {
          window.copyToClipboard(outCss.value, 'CSS code copied to clipboard!');
        });

        document.getElementById('btn-download-grad-png').addEventListener('click', () => {
          const canvas = document.createElement('canvas');
          canvas.width = 1920;
          canvas.height = 1080;
          const ctx = canvas.getContext('2d');

          const type = typeSelect.value;
          const angle = parseInt(angleInput.value, 10);

          let grad;
          if (type === 'linear') {
            const rad = (angle * Math.PI) / 180;
            const x1 = canvas.width / 2 - (Math.cos(rad) * canvas.width) / 2;
            const y1 = canvas.height / 2 - (Math.sin(rad) * canvas.height) / 2;
            const x2 = canvas.width / 2 + (Math.cos(rad) * canvas.width) / 2;
            const y2 = canvas.height / 2 + (Math.sin(rad) * canvas.height) / 2;
            grad = ctx.createLinearGradient(x1, y1, x2, y2);
          } else {
            grad = ctx.createRadialGradient(canvas.width / 2, canvas.height / 2, 50, canvas.width / 2, canvas.height / 2, canvas.width / 1.5);
          }

          grad.addColorStop(0, c1.value);
          grad.addColorStop(0.5, c2.value);
          grad.addColorStop(1, c3.value);

          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          const a = document.createElement('a');
          a.href = canvas.toDataURL('image/png');
          a.download = 'gradient_1080p.png';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          window.showToast('Downloaded 1080p wallpaper PNG!', 'success');
        });
      });
    