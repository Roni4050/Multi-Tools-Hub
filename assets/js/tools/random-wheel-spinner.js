
      document.addEventListener('DOMContentLoaded', () => {
        const itemsIn = document.getElementById('whl-items');
        const btnSpin = document.getElementById('btn-whl-spin');
        const winnerEl = document.getElementById('whl-winner');
        const canvas = document.getElementById('whl-canvas');
        const ctx = canvas.getContext('2d');

        let angle = 0;
        let isSpinning = false;
        const colors = ['#6366f1', '#ec4899', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#14b8a6', '#f43f5e'];

        function drawWheel() {
          const items = itemsIn.value.split('\n').map(s => s.trim()).filter(Boolean);
          if (items.length === 0) return;

          const arc = (2 * Math.PI) / items.length;
          ctx.clearRect(0, 0, 280, 280);

          items.forEach((item, i) => {
            const start = angle + (i * arc);
            ctx.beginPath();
            ctx.fillStyle = colors[i % colors.length];
            ctx.moveTo(140, 140);
            ctx.arc(140, 140, 130, start, start + arc);
            ctx.lineTo(140, 140);
            ctx.fill();

            ctx.save();
            ctx.translate(140, 140);
            ctx.rotate(start + arc / 2);
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 12px sans-serif';
            ctx.textAlign = 'right';
            ctx.fillText(item.length > 14 ? item.slice(0, 12) + '...' : item, 115, 4);
            ctx.restore();
          });
        }

        btnSpin.addEventListener('click', () => {
          if (isSpinning) return;
          const items = itemsIn.value.split('\n').map(s => s.trim()).filter(Boolean);
          if (items.length < 2) return;

          isSpinning = true;
          winnerEl.textContent = (window.MTH_T?window.MTH_T("Spinning..."):'Spinning...');

          const spinDuration = 3000;
          const spinRotations = 5 + Math.random() * 5;
          const totalAngle = spinRotations * 2 * Math.PI;
          const start = performance.now();
          const initialAngle = angle;

          function animate(time) {
            const elapsed = time - start;
            const progress = Math.min(1, elapsed / spinDuration);
            // Ease out cubic
            const ease = 1 - Math.pow(1 - progress, 3);
            angle = initialAngle + (totalAngle * ease);
            drawWheel();

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              isSpinning = false;
              const arc = (2 * Math.PI) / items.length;
              const normalized = (2 * Math.PI - (angle % (2 * Math.PI))) % (2 * Math.PI);
              const idx = Math.floor(normalized / arc);
              const winner = items[idx % items.length];
              winnerEl.textContent = (window.MTH_T?window.MTH_T("🎉 Winner:")+" ":'🎉 Winner: ') + winner + '!';
              if (window.showToast) window.showToast('Selected: ' + winner, 'success');
            }
          }
          requestAnimationFrame(animate);
        });

        itemsIn.addEventListener('input', drawWheel);
        drawWheel();
      });
    