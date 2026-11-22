
      document.addEventListener('DOMContentLoaded', () => {
        const dropzone = document.getElementById('tune-dropzone');
        const fileInput = document.getElementById('tune-file-input');
        const canvas = document.getElementById('tune-canvas');
        const ctx = canvas.getContext('2d');
        const rB = document.getElementById('rng-bright');
        const rC = document.getElementById('rng-contrast');
        const rS = document.getElementById('rng-saturate');
        const rH = document.getElementById('rng-hue');
        const lB = document.getElementById('lbl-bright');
        const lC = document.getElementById('lbl-contrast');
        const lS = document.getElementById('lbl-saturate');
        const lH = document.getElementById('lbl-hue');

        let originalImg = null;

        function update() {
          lB.textContent = rB.value + '%';
          lC.textContent = rC.value + '%';
          lS.textContent = rS.value + '%';
          lH.textContent = rH.value + '°';
          render();
        }

        [rB, rC, rS, rH].forEach(input => input.addEventListener('input', update));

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
          ctx.filter = `brightness(${rB.value}%) contrast(${rC.value}%) saturate(${rS.value}%) hue-rotate(${rH.value}deg)`;
          ctx.drawImage(originalImg, 0, 0);
        }

        document.getElementById('btn-tune-reset').addEventListener('click', () => {
          rB.value = 100; rC.value = 100; rS.value = 100; rH.value = 0;
          update();
        });

        document.getElementById('btn-tune-download').addEventListener('click', () => {
          if (!originalImg) return;
          const a = document.createElement('a');
          a.href = canvas.toDataURL('image/png');
          a.download = 'tuned_photo.png';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        });
      });
    