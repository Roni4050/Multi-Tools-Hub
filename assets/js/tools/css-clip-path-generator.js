
      const pointsInput = document.getElementById('cp-points-input');
      const previewBox = document.getElementById('cp-preview-box');
      const codeOutput = document.getElementById('cp-code-output');
      const copyBtn = document.getElementById('btn-copy-cp-css');
      const presetBtns = document.querySelectorAll('.cp-preset');

      const shapes = {
        triangle: 'polygon(50% 0%, 0% 100%, 100% 100%)',
        chevron: 'polygon(75% 0%, 100% 50%, 75% 100%, 0% 100%, 25% 50%, 0% 0%)',
        star: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
        hexagon: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)',
        rhombus: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
        circle: 'circle(50% at 50% 50%)'
      };

      function applyShape(cssValue) {
        pointsInput.value = cssValue;
        previewBox.style.clipPath = cssValue;
        codeOutput.textContent = `clip-path: ${cssValue};\n-webkit-clip-path: ${cssValue};`;
      }

      presetBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          presetBtns.forEach(b => {
            b.className = 'cp-preset px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200';
          });
          btn.className = 'cp-preset px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 text-white';
          applyShape(shapes[btn.dataset.shape]);
        });
      });

      pointsInput.addEventListener('input', () => {
        let val = pointsInput.value.trim();
        if (!val.startsWith('polygon(') && !val.startsWith('circle(') && !val.startsWith('ellipse(')) {
          val = `polygon(${val})`;
        }
        previewBox.style.clipPath = val;
        codeOutput.textContent = `clip-path: ${val};\n-webkit-clip-path: ${val};`;
      });

      copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(codeOutput.textContent);
        window.showToast?.('Clip-path code copied!', 'success');
      });

      applyShape(shapes.triangle);
    