
      document.addEventListener('DOMContentLoaded', () => {
        const canvas = document.getElementById('tw-canvas');
        const ctx = canvas.getContext('2d');
        const camSelect = document.getElementById('tw-cam-pos');
        const chatCheck = document.getElementById('tw-chat-toggle');
        const alertCheck = document.getElementById('tw-alert-toggle');

        canvas.width = 1920;
        canvas.height = 1080;

        function render() {
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          // Grid Lines
          ctx.strokeStyle = '#1e293b';
          ctx.lineWidth = 1;
          for (let x = 0; x < canvas.width; x += 120) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
          }
          for (let y = 0; y < canvas.height; y += 120) {
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
          }

          // Center Safe Action Zone
          ctx.strokeStyle = 'rgba(99, 102, 241, 0.4)';
          ctx.lineWidth = 2;
          ctx.strokeRect(96, 54, 1728, 972);

          // Top Alert Box
          if (alertCheck.checked) {
            ctx.fillStyle = 'rgba(236, 72, 153, 0.2)';
            ctx.fillRect(710, 40, 500, 120);
            ctx.strokeStyle = '#ec4899';
            ctx.strokeRect(710, 40, 500, 120);
            ctx.font = 'bold 24px sans-serif';
            ctx.fillStyle = '#f472b6';
            ctx.textAlign = 'center';
            ctx.fillText('STREAM ALERT / FOLLOWER POPUP', 960, 110);
          }

          // Webcam Box
          const cam = camSelect.value;
          if (cam !== 'none') {
            let cx = 1440, cy = 680;
            if (cam === 'top-right') { cx = 1440; cy = 40; }
            if (cam === 'top-left') { cx = 40; cy = 40; }

            ctx.fillStyle = 'rgba(56, 189, 248, 0.2)';
            ctx.fillRect(cx, cy, 440, 360);
            ctx.strokeStyle = '#38bdf8';
            ctx.strokeRect(cx, cy, 440, 360);
            ctx.font = 'bold 24px sans-serif';
            ctx.fillStyle = '#38bdf8';
            ctx.textAlign = 'center';
            ctx.fillText('WEBCAM OVERLAY (16:9)', cx + 220, cy + 190);
          }

          // Chat Overlay
          if (chatCheck.checked) {
            ctx.fillStyle = 'rgba(34, 197, 94, 0.2)';
            ctx.fillRect(40, 580, 360, 460);
            ctx.strokeStyle = '#22c55e';
            ctx.strokeRect(40, 580, 360, 460);
            ctx.font = 'bold 24px sans-serif';
            ctx.fillStyle = '#4ade80';
            ctx.textAlign = 'center';
            ctx.fillText('STREAM CHAT BOX', 220, 820);
          }
        }

        [camSelect, chatCheck, alertCheck].forEach(el => el.addEventListener('change', render));
        render();

        document.getElementById('btn-tw-download').addEventListener('click', () => {
          const a = document.createElement('a');
          a.href = canvas.toDataURL('image/png');
          a.download = 'stream_safezone_guide_1080p.png';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        });
      });
    