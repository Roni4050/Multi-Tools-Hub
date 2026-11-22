
      document.addEventListener('DOMContentLoaded', () => {
        const dropzone = document.getElementById('asc-dropzone');
        const fileInput = document.getElementById('asc-file-input');
        const output = document.getElementById('asc-output');
        const paletteSelect = document.getElementById('asc-palette');
        const colsInput = document.getElementById('asc-cols');
        const colsLbl = document.getElementById('asc-cols-lbl');
        const invertCheck = document.getElementById('asc-invert');

        let originalImg = null;

        colsInput.addEventListener('input', (e) => {
          colsLbl.textContent = e.target.value;
          generate();
        });
        paletteSelect.addEventListener('change', generate);
        invertCheck.addEventListener('change', generate);

        window.setupDropZone(dropzone, fileInput, (files) => {
          const file = files[0];
          if (!file || !file.type.startsWith('image/')) return;
          const reader = new FileReader();
          reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
              originalImg = img;
              generate();
            };
            img.src = e.target.result;
          };
          reader.readAsDataURL(file);
        });

        function generate() {
          if (!originalImg) return;
          const targetW = parseInt(colsInput.value, 10);
          // Character aspect ratio compensation (~0.5 height/width)
          const targetH = Math.round((targetW * originalImg.naturalHeight / originalImg.naturalWidth) * 0.48);

          const canvas = document.createElement('canvas');
          canvas.width = targetW;
          canvas.height = targetH;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(originalImg, 0, 0, targetW, targetH);

          const imgData = ctx.getImageData(0, 0, targetW, targetH);
          const d = imgData.data;

          const pMode = paletteSelect.value;
          let chars = '@%#*+=-:. ';
          if (pMode === 'dense') chars = "$@B%8&WM#*oahkbdpqwmZO0QLCJUYXzcvunxrjft/\\|()1{}[]?-_+~<>i!lI;:,\"^'. ";
          if (pMode === 'binary') chars = '10 ';
          if (pMode === 'blocks') chars = '█▓▒░ ';

          if (invertCheck.checked) {
            chars = chars.split('').reverse().join('');
          }

          let result = '';
          for (let y = 0; y < targetH; y++) {
            let row = '';
            for (let x = 0; x < targetW; x++) {
              const idx = (y * targetW + x) * 4;
              const brightness = 0.299 * d[idx] + 0.587 * d[idx + 1] + 0.114 * d[idx + 2];
              const charIdx = Math.floor((brightness / 255) * (chars.length - 1));
              row += chars[charIdx];
            }
            result += row + '\n';
          }
          output.textContent = result;
        }

        document.getElementById('btn-copy-ascii').addEventListener('click', () => {
          window.copyToClipboard(output.textContent, 'ASCII art copied to clipboard!');
        });
      });
    