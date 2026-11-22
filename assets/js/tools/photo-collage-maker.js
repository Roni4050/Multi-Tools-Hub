
      document.addEventListener('DOMContentLoaded', () => {
        const dropzone = document.getElementById('col-dropzone');
        const fileInput = document.getElementById('col-file-input');
        const canvas = document.getElementById('col-canvas');
        const ctx = canvas.getContext('2d');
        const layoutSelect = document.getElementById('col-layout');
        const gapInput = document.getElementById('col-gap');
        const gapLbl = document.getElementById('col-gap-lbl');
        const countLbl = document.getElementById('col-count-lbl');

        let loadedImages = [];

        gapInput.addEventListener('input', (e) => {
          gapLbl.textContent = e.target.value + 'px';
          render();
        });
        layoutSelect.addEventListener('change', render);

        window.setupDropZone(dropzone, fileInput, (files) => {
          loadedImages = [];
          const promises = Array.from(files).slice(0, 4).map(file => {
            return new Promise((res) => {
              const reader = new FileReader();
              reader.onload = (e) => {
                const img = new Image();
                img.onload = () => res(img);
                img.src = e.target.result;
              };
              reader.readAsDataURL(file);
            });
          });

          Promise.all(promises).then(imgs => {
            loadedImages = imgs;
            countLbl.textContent = imgs.length + ' images loaded';
            render();
            window.showToast('Loaded ' + imgs.length + ' photos for collage!', 'success');
          });
        });

        function render() {
          if (loadedImages.length === 0) return;
          const layout = layoutSelect.value;
          const gap = parseInt(gapInput.value, 10);
          const size = 1200;
          canvas.width = size;
          canvas.height = size;

          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          if (layout === '2-side') {
            const w = (size - gap * 3) / 2;
            const h = size - gap * 2;
            drawImageCover(loadedImages[0], gap, gap, w, h);
            if (loadedImages[1]) drawImageCover(loadedImages[1], gap * 2 + w, gap, w, h);
          } else if (layout === '2-stack') {
            const w = size - gap * 2;
            const h = (size - gap * 3) / 2;
            drawImageCover(loadedImages[0], gap, gap, w, h);
            if (loadedImages[1]) drawImageCover(loadedImages[1], gap, gap * 2 + h, w, h);
          } else if (layout === '4-grid') {
            const w = (size - gap * 3) / 2;
            const h = (size - gap * 3) / 2;
            if (loadedImages[0]) drawImageCover(loadedImages[0], gap, gap, w, h);
            if (loadedImages[1]) drawImageCover(loadedImages[1], gap * 2 + w, gap, w, h);
            if (loadedImages[2]) drawImageCover(loadedImages[2], gap, gap * 2 + h, w, h);
            if (loadedImages[3]) drawImageCover(loadedImages[3], gap * 2 + w, gap * 2 + h, w, h);
          } else {
            // 3-hero
            const w1 = (size - gap * 3) * 0.6;
            const w2 = (size - gap * 3) * 0.4;
            const hFull = size - gap * 2;
            const hHalf = (size - gap * 3) / 2;
            if (loadedImages[0]) drawImageCover(loadedImages[0], gap, gap, w1, hFull);
            if (loadedImages[1]) drawImageCover(loadedImages[1], gap * 2 + w1, gap, w2, hHalf);
            if (loadedImages[2]) drawImageCover(loadedImages[2], gap * 2 + w1, gap * 2 + hHalf, w2, hHalf);
          }
        }

        function drawImageCover(img, x, y, w, h) {
          if (!img) return;
          const imgRatio = img.naturalWidth / img.naturalHeight;
          const targetRatio = w / h;
          let sw, sh, sx, sy;

          if (imgRatio > targetRatio) {
            sh = img.naturalHeight;
            sw = sh * targetRatio;
            sx = (img.naturalWidth - sw) / 2;
            sy = 0;
          } else {
            sw = img.naturalWidth;
            sh = sw / targetRatio;
            sx = 0;
            sy = (img.naturalHeight - sh) / 2;
          }
          ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
        }

        document.getElementById('btn-col-download').addEventListener('click', () => {
          if (loadedImages.length === 0) return;
          const a = document.createElement('a');
          a.href = canvas.toDataURL('image/png');
          a.download = 'photo_collage.png';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        });
      });
    