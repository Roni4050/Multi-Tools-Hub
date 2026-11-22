
      document.addEventListener('DOMContentLoaded', () => {
        const inW = document.getElementById('dpi-w');
        const inH = document.getElementById('dpi-h');
        const r300 = document.getElementById('res-300');
        const r300cm = document.getElementById('res-300-cm');
        const r150 = document.getElementById('res-150');
        const r150cm = document.getElementById('res-150-cm');
        const r72 = document.getElementById('res-72');
        const r72cm = document.getElementById('res-72-cm');

        function calc() {
          const w = parseFloat(inW.value) || 0;
          const h = parseFloat(inH.value) || 0;

          // 300 DPI
          const in300w = (w / 300).toFixed(2);
          const in300h = (h / 300).toFixed(2);
          r300.textContent = in300w + '" × ' + in300h + '"';
          r300cm.textContent = (in300w * 2.54).toFixed(1) + ' × ' + (in300h * 2.54).toFixed(1) + ' cm';

          // 150 DPI
          const in150w = (w / 150).toFixed(2);
          const in150h = (h / 150).toFixed(2);
          r150.textContent = in150w + '" × ' + in150h + '"';
          r150cm.textContent = (in150w * 2.54).toFixed(1) + ' × ' + (in150h * 2.54).toFixed(1) + ' cm';

          // 72 DPI
          const in72w = (w / 72).toFixed(2);
          const in72h = (h / 72).toFixed(2);
          r72.textContent = in72w + '" × ' + in72h + '"';
          r72cm.textContent = (in72w * 2.54).toFixed(1) + ' × ' + (in72h * 2.54).toFixed(1) + ' cm';
        }

        inW.addEventListener('input', calc);
        inH.addEventListener('input', calc);
        calc();
      });
    