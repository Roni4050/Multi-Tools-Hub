
      const xIn = document.getElementById('shadow-x');
      const yIn = document.getElementById('shadow-y');
      const blurIn = document.getElementById('shadow-blur');
      const spreadIn = document.getElementById('shadow-spread');
      const opacityIn = document.getElementById('shadow-opacity');
      const colorIn = document.getElementById('shadow-color');
      const colorText = document.getElementById('shadow-color-text');
      const insetIn = document.getElementById('shadow-inset');

      const valX = document.getElementById('val-x');
      const valY = document.getElementById('val-y');
      const valBlur = document.getElementById('val-blur');
      const valSpread = document.getElementById('val-spread');
      const valOpacity = document.getElementById('val-opacity');

      const previewBox = document.getElementById('shadow-preview-box');
      const codeBlock = document.getElementById('shadow-code');
      const copyBtn = document.getElementById('btn-copy-shadow-css');

      function hexToRgba(hex, alpha) {
        let c = hex.replace('#', '');
        if (c.length === 3) c = c.split('').map(x => x + x).join('');
        const num = parseInt(c, 16);
        const r = (num >> 16) & 255;
        const g = (num >> 8) & 255;
        const b = num & 255;
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
      }

      function update() {
        const x = xIn.value;
        const y = yIn.value;
        const blur = blurIn.value;
        const spread = spreadIn.value;
        const opacity = (opacityIn.value / 100).toFixed(2);
        const inset = insetIn.checked ? 'inset ' : '';
        const color = colorIn.value;

        valX.textContent = x + 'px';
        valY.textContent = y + 'px';
        valBlur.textContent = blur + 'px';
        valSpread.textContent = spread + 'px';
        valOpacity.textContent = opacityIn.value + '%';
        colorText.value = color;

        const rgba = hexToRgba(color, opacity);
        const shadowStr = `${inset}${x}px ${y}px ${blur}px ${spread}px ${rgba}`;

        previewBox.style.boxShadow = shadowStr;
        codeBlock.textContent = `box-shadow: ${shadowStr};\n-webkit-box-shadow: ${shadowStr};\n-moz-box-shadow: ${shadowStr};`;
      }

      [xIn, yIn, blurIn, spreadIn, opacityIn, insetIn].forEach(el => el.addEventListener('input', update));
      colorIn.addEventListener('input', () => { colorText.value = colorIn.value; update(); });
      colorText.addEventListener('input', () => {
        if (/^#[0-9A-Fa-f]{6}$/.test(colorText.value)) {
          colorIn.value = colorText.value;
          update();
        }
      });

      document.querySelectorAll('.preset-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const p = btn.dataset.preset;
          if (p === 'subtle') {
            xIn.value = 0; yIn.value = 2; blurIn.value = 8; spreadIn.value = 0; opacityIn.value = 8; insetIn.checked = false;
          } else if (p === 'floating') {
            xIn.value = 0; yIn.value = 20; blurIn.value = 35; spreadIn.value = -10; opacityIn.value = 25; insetIn.checked = false;
          } else if (p === 'glow') {
            xIn.value = 0; yIn.value = 0; blurIn.value = 30; spreadIn.value = 5; opacityIn.value = 50; colorIn.value = '#6366f1'; insetIn.checked = false;
          } else if (p === 'inset') {
            xIn.value = 4; yIn.value = 4; blurIn.value = 10; spreadIn.value = 0; opacityIn.value = 20; insetIn.checked = true;
          }
          update();
        });
      });

      copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(codeBlock.textContent);
        window.showToast?.('CSS shadow code copied to clipboard!', 'success');
      });

      update();
    