
      document.addEventListener('DOMContentLoaded', () => {
        const dropzone = document.getElementById('grid-dropzone');
        const fileInput = document.getElementById('grid-file-input');
        const modeSelect = document.getElementById('grid-mode');
        const previewWrap = document.getElementById('grid-tiles-preview');
        const tilesContainer = document.getElementById('tiles-container');

        let originalImg = null;
        let generatedTiles = [];

        modeSelect.addEventListener('change', generateTiles);

        window.setupDropZone(dropzone, fileInput, (files) => {
          const file = files[0];
          if (!file || !file.type.startsWith('image/')) return;
          const reader = new FileReader();
          reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
              originalImg = img;
              generateTiles();
            };
            img.src = e.target.result;
          };
          reader.readAsDataURL(file);
        });

        function generateTiles() {
          if (!originalImg) return;
          tilesContainer.innerHTML = '';
          generatedTiles = [];

          const mode = modeSelect.value;
          let cols = 3;
          let rows = 3;
          if (mode === '3x1') rows = 1;
          if (mode === '3x2') rows = 2;
          if (mode === '3x4') rows = 4;

          const tileW = Math.floor(originalImg.naturalWidth / cols);
          const tileH = Math.floor(originalImg.naturalHeight / rows);
          let tileIndex = 1;

          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              const canvas = document.createElement('canvas');
              canvas.width = tileW;
              canvas.height = tileH;
              const ctx = canvas.getContext('2d');
              ctx.drawImage(originalImg, c * tileW, r * tileH, tileW, tileH, 0, 0, tileW, tileH);

              const dataUrl = canvas.toDataURL('image/png');
              generatedTiles.push({
                index: tileIndex,
                name: 'tile_' + tileIndex + '.png',
                dataUrl: dataUrl
              });

              const tileEl = document.createElement('div');
              tileEl.className = 'relative p-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded';
              tileEl.innerHTML = `
                <img src="${dataUrl}" class="w-full h-auto object-cover rounded">
                <span class="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-indigo-600 text-white font-bold text-[10px] shadow">${tileIndex}</span>
              `;
              tilesContainer.appendChild(tileEl);
              tileIndex++;
            }
          }
          previewWrap.classList.remove('hidden');
          window.showToast('Sliced photo into ' + generatedTiles.length + ' Instagram tiles!', 'success');
        }

        document.getElementById('btn-grid-download-zip').addEventListener('click', async () => {
          if (generatedTiles.length === 0) {
            window.showToast('Please upload an image first', 'error');
            return;
          }
          try {
            const zip = new JSZip();
            generatedTiles.forEach(tile => {
              const base64Data = tile.dataUrl.replace(/^data:image\/png;base64,/, '');
              zip.file(tile.name, base64Data, { base64: true });
            });
            const zipBlob = await zip.generateAsync({ type: 'blob' });
            const url = URL.createObjectURL(zipBlob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'instagram_grid_tiles.zip';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            window.showToast('Downloaded Instagram tiles ZIP!', 'success');
          } catch (e) {
            window.showToast('Error creating ZIP: ' + e.message, 'error');
          }
        });
      });
    