
      const wIn = document.getElementById('ar-w');
      const hIn = document.getElementById('ar-h');
      const decEl = document.getElementById('ar-decimal');
      const cssEl = document.getElementById('ar-css-prop');
      const preview = document.getElementById('ar-preview-container');
      const previewLbl = document.getElementById('ar-preview-label');
      const presetBtns = document.querySelectorAll('.btn-ar-preset');

      let ratioW = 16;
      let ratioH = 9;

      function updateFromW() {
        const w = parseFloat(wIn.value) || 0;
        const h = Math.round((w * ratioH) / ratioW);
        hIn.value = h;
        render();
      }

      function updateFromH() {
        const h = parseFloat(hIn.value) || 0;
        const w = Math.round((h * ratioW) / ratioH);
        wIn.value = w;
        render();
      }

      function render() {
        const w = parseFloat(wIn.value) || 0;
        const h = parseFloat(hIn.value) || 0;
        const dec = (ratioW / ratioH).toFixed(4);
        decEl.textContent = dec;
        cssEl.textContent = `aspect-ratio: ${ratioW} / ${ratioH};`;
        preview.style.aspectRatio = `${ratioW} / ${ratioH}`;
        previewLbl.textContent = `${ratioW}:${ratioH} (${w} × ${h})`;
      }

      wIn.addEventListener('input', updateFromW);
      hIn.addEventListener('input', updateFromH);

      presetBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          presetBtns.forEach(b => {
            b.className = 'btn-ar-preset px-2.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200';
          });
          btn.className = 'btn-ar-preset px-2.5 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white';
          ratioW = parseInt(btn.dataset.w, 10);
          ratioH = parseInt(btn.dataset.h, 10);
          updateFromW();
        });
      });

      render();
    