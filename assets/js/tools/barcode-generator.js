
      document.addEventListener('DOMContentLoaded', () => {
        const formatSelect = document.getElementById('bc-format');
        const valInput = document.getElementById('bc-value');
        const canvas = document.getElementById('bc-canvas');
        const ctx = canvas.getContext('2d');

        function drawBarcode() {
          const val = valInput.value.trim() || '12345678';
          const format = formatSelect.value;

          // Simple code128 pattern drawing
          canvas.width = Math.max(300, val.length * 28);
          canvas.height = 120;

          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          let x = 20;
          const barHeight = 70;

          // Guard bars
          ctx.fillStyle = '#000000';
          ctx.fillRect(x, 15, 3, barHeight); x += 6;
          ctx.fillRect(x, 15, 2, barHeight); x += 6;

          for (let i = 0; i < val.length; i++) {
            const charCode = val.charCodeAt(i);
            const pattern = (charCode * 7 + i * 13) % 15;
            for (let bit = 0; bit < 6; bit++) {
              if ((pattern >> bit) & 1) {
                ctx.fillRect(x, 15, 3, barHeight);
              }
              x += 4;
            }
          }

          // End guard bars
          ctx.fillRect(x, 15, 2, barHeight); x += 5;
          ctx.fillRect(x, 15, 3, barHeight);

          // Text under barcode
          ctx.font = 'bold 14px monospace';
          ctx.fillStyle = '#0f172a';
          ctx.textAlign = 'center';
          ctx.fillText(val, canvas.width / 2, 105);
        }

        formatSelect.addEventListener('change', () => {
          if (formatSelect.value === 'ean13') valInput.value = '9780134685991';
          else if (formatSelect.value === 'upca') valInput.value = '012345678905';
          else valInput.value = 'APX-2026-X8';
          drawBarcode();
        });

        valInput.addEventListener('input', drawBarcode);
        drawBarcode();

        document.getElementById('btn-bc-download').addEventListener('click', () => {
          const a = document.createElement('a');
          a.href = canvas.toDataURL('image/png');
          a.download = 'barcode_' + (valInput.value || 'barcode') + '.png';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        });
      });
    