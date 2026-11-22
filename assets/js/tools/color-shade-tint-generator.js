
      document.addEventListener('DOMContentLoaded', () => {
        const picker = document.getElementById('cst-picker');
        const hexIn = document.getElementById('cst-hex');
        const tintsDiv = document.getElementById('cst-tints');
        const shadesDiv = document.getElementById('cst-shades');

        function hexToRgb(hex) {
          hex = hex.replace('#', '');
          if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
          const num = parseInt(hex, 16);
          return [ (num >> 16) & 255, (num >> 8) & 255, num & 255 ];
        }

        function rgbToHex(r, g, b) {
          return '#' + [r, g, b].map(x => Math.round(x).toString(16).padStart(2, '0')).join('');
        }

        function generate() {
          const hex = hexIn.value;
          const [r, g, b] = hexToRgb(hex);

          const tints = [];
          for (let i = 1; i <= 10; i++) {
            const factor = i / 10;
            const tr = r + (255 - r) * factor;
            const tg = g + (255 - g) * factor;
            const tb = b + (255 - b) * factor;
            tints.unshift(rgbToHex(tr, tg, tb));
          }

          const shades = [];
          for (let i = 1; i <= 10; i++) {
            const factor = 1 - (i / 10);
            shades.push(rgbToHex(r * factor, g * factor, b * factor));
          }

          function renderSwatches(list, el) {
            el.innerHTML = list.map(c => {
              return '<div class="p-2 rounded-xl text-center cursor-pointer hover:scale-105 transition-all text-[10px] font-mono font-bold shadow-sm" style="background-color:' + c + '; color:' + (c.includes('f') || c.includes('e') ? '#000' : '#fff') + '" onclick="navigator.clipboard.writeText(\'' + c + '\'); window.showToast(\'Copied ' + c + '\', \'success\');">' +
                c.toUpperCase() + '</div>';
            }).join('');
          }

          renderSwatches(tints, tintsDiv);
          renderSwatches(shades, shadesDiv);
        }

        picker.addEventListener('input', () => {
          hexIn.value = picker.value;
          generate();
        });
        hexIn.addEventListener('input', () => {
          picker.value = hexIn.value;
          generate();
        });

        generate();
      });
    