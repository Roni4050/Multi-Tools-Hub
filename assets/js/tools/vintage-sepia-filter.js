
      document.addEventListener('DOMContentLoaded', () => {
        const dropzone = document.getElementById('sep-dropzone');
        const fileInput = document.getElementById('sep-file-input');
        const canvas = document.getElementById('sep-canvas');
        const ctx = canvas.getContext('2d');
        const presetSelect = document.getElementById('sep-preset');
        const intensityInput = document.getElementById('sep-intensity');
        const intensityLbl = document.getElementById('sep-lbl');
        const vignetteCheck = document.getElementById('sep-vignette');

        let originalImg = null;

        intensityInput.addEventListener('input', (e) => {
          intensityLbl.textContent = e.target.value + '%';
          render();
        });
        presetSelect.addEventListener('change', render);
        vignetteCheck.addEventListener('change', render);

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
          const val = parseInt(intensityInput.value, 10);
          const preset = presetSelect.value;
          ctx.clearRect(0, 0, canvas.width, canvas.height);

          let filterStr = '';
          if (preset === 'sepia') {
            filterStr = `sepia(${val}%) contrast(105%) brightness(95%)`;
          } else if (preset === 'retro70') {
            filterStr = `sepia(${val * 0.6}%) saturate(${100 + val * 0.4}%) hue-rotate(-15deg)`;
          } else if (preset === 'polaroid') {
            filterStr = `contrast(115%) brightness(105%) saturate(85%) sepia(${val * 0.3}%)`;
          } else {
            filterStr = `grayscale(${val * 0.8}%) contrast(130%) brightness(90%)`;
          }

          ctx.filter = filterStr;
          ctx.drawImage(originalImg, 0, 0);
          ctx.filter = 'none';

          if (vignetteCheck.checked) {
            const grad = ctx.createRadialGradient(
              canvas.width / 2, canvas.height / 2, canvas.width * 0.3,
              canvas.width / 2, canvas.height / 2, canvas.width * 0.7
            );
            grad.addColorStop(0, 'rgba(0,0,0,0)');
            grad.addColorStop(1, 'rgba(0,0,0,0.5)');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
          }
        }

        document.getElementById('btn-sep-download').addEventListener('click', () => {
          if (!originalImg) return;
          const a = document.createElement('a');
          a.href = canvas.toDataURL('image/png');
          a.download = 'vintage_photo.png';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        });
      });
    