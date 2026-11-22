
      document.addEventListener('DOMContentLoaded', () => {
        const canvas = document.getElementById('pod-canvas');
        const ctx = canvas.getContext('2d');
        const topIn = document.getElementById('pod-top');
        const centerIn = document.getElementById('pod-center');
        const bottomIn = document.getElementById('pod-bottom');

        canvas.width = 800;
        canvas.height = 800;

        function render() {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          const cx = canvas.width / 2;
          const cy = canvas.height / 2;

          // Outer Double Ring
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 10;
          ctx.beginPath();
          ctx.arc(cx, cy, 340, 0, Math.PI * 2);
          ctx.stroke();

          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(cx, cy, 320, 0, Math.PI * 2);
          ctx.stroke();

          // Center Text
          ctx.font = '900 64px sans-serif';
          ctx.fillStyle = '#f8fafc';
          ctx.textAlign = 'center';
          ctx.fillText(centerIn.value.toUpperCase(), cx, cy + 22);

          // Stars
          ctx.fillStyle = '#f59e0b';
          ctx.font = '36px sans-serif';
          ctx.fillText('★ ★ ★', cx, cy + 80);

          // Top Curve Text
          drawCurvedText(ctx, topIn.value.toUpperCase(), cx, cy, 270, Math.PI * 1.5, true);
          // Bottom Curve Text
          drawCurvedText(ctx, bottomIn.value.toUpperCase(), cx, cy, 270, Math.PI * 0.5, false);
        }

        function drawCurvedText(ctx, text, x, y, radius, angle, top) {
          ctx.save();
          ctx.font = 'bold 36px sans-serif';
          ctx.fillStyle = '#f8fafc';
          ctx.textAlign = 'center';

          const len = text.length;
          const step = (Math.PI * 0.6) / Math.max(1, len);
          let start = top ? angle - (step * (len - 1)) / 2 : angle + (step * (len - 1)) / 2;

          for (let i = 0; i < len; i++) {
            const ch = text[i];
            const a = top ? start + i * step : start - i * step;
            ctx.save();
            ctx.translate(x + radius * Math.cos(a), y + radius * Math.sin(a));
            ctx.rotate(top ? a + Math.PI / 2 : a - Math.PI / 2);
            ctx.fillText(ch, 0, 0);
            ctx.restore();
          }
          ctx.restore();
        }

        [topIn, centerIn, bottomIn].forEach(el => el.addEventListener('input', render));
        render();

        document.getElementById('btn-pod-download').addEventListener('click', () => {
          const a = document.createElement('a');
          a.href = canvas.toDataURL('image/png');
          a.download = 'vintage_badge_pod.png';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        });
      });
    