
      document.addEventListener('DOMContentLoaded', () => {
        const inPx = document.getElementById('u-px');
        const inBase = document.getElementById('u-base');
        const inVw = document.getElementById('u-vw');
        const outRem = document.getElementById('res-rem');
        const outEm = document.getElementById('res-em');
        const outVw = document.getElementById('res-vw');

        function update() {
          const px = parseFloat(inPx.value) || 0;
          const base = parseFloat(inBase.value) || 16;
          const vwWidth = parseFloat(inVw.value) || 1920;

          const rem = (px / base).toFixed(4).replace(/\.?0+$/, '');
          const vw = ((px / vwWidth) * 100).toFixed(4).replace(/\.?0+$/, '');

          outRem.textContent = rem + ' rem';
          outEm.textContent = rem + ' em';
          outVw.textContent = vw + ' vw';
        }

        [inPx, inBase, inVw].forEach(el => el.addEventListener('input', update));
        update();
      });
    