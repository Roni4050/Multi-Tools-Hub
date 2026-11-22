
      document.addEventListener('DOMContentLoaded', () => {
        const canvas = document.getElementById('gv-canvas');
        const ctx = canvas.getContext('2d');
        const bizIn = document.getElementById('gv-biz');
        const valIn = document.getElementById('gv-val');
        const codeIn = document.getElementById('gv-code');
        const expIn = document.getElementById('gv-exp');

        canvas.width = 1200;
        canvas.height = 600;

        function render() {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          // Golden Border
          ctx.strokeStyle = '#d97706';
          ctx.lineWidth = 14;
          ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

          ctx.lineWidth = 2;
          ctx.strokeRect(34, 34, canvas.width - 68, canvas.height - 68);

          // Store Name
          ctx.font = 'bold 36px Georgia, serif';
          ctx.fillStyle = '#1e1b4b';
          ctx.textAlign = 'center';
          ctx.fillText(bizIn.value, canvas.width / 2, 120);

          // Value
          ctx.font = '900 48px sans-serif';
          ctx.fillStyle = '#4f46e5';
          ctx.fillText(valIn.value, canvas.width / 2, 230);

          // Recipient Lines
          ctx.font = '18px sans-serif';
          ctx.fillStyle = '#64748b';
          ctx.fillText('Presented to: ________________________  From: ________________________', canvas.width / 2, 340);

          // Footer
          ctx.font = 'bold 18px monospace';
          ctx.fillStyle = '#334155';
          ctx.fillText('CODE: ' + codeIn.value + '  |  ' + expIn.value, canvas.width / 2, 480);
        }

        [bizIn, valIn, codeIn, expIn].forEach(el => el.addEventListener('input', render));
        render();

        document.getElementById('btn-gv-download').addEventListener('click', () => {
          const a = document.createElement('a');
          a.href = canvas.toDataURL('image/png');
          a.download = 'gift_certificate.png';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        });
      });
    