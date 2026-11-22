
      document.addEventListener('DOMContentLoaded', () => {
        const canvas = document.getElementById('tkt-canvas');
        const ctx = canvas.getContext('2d');
        const eventIn = document.getElementById('tkt-event');
        const venueIn = document.getElementById('tkt-venue');
        const seatIn = document.getElementById('tkt-seat');
        const priceIn = document.getElementById('tkt-price');

        canvas.width = 1200;
        canvas.height = 420;

        function render() {
          ctx.fillStyle = '#1e1b4b';
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          // Left main section
          ctx.fillStyle = '#ffffff';
          ctx.font = '900 36px sans-serif';
          ctx.textAlign = 'left';
          ctx.fillText(eventIn.value, 60, 110);

          ctx.font = '20px sans-serif';
          ctx.fillStyle = '#cbd5e1';
          ctx.fillText(venueIn.value, 60, 180);

          ctx.font = 'bold 24px monospace';
          ctx.fillStyle = '#f59e0b';
          ctx.fillText(seatIn.value + '  |  ' + priceIn.value, 60, 260);

          // Perforated line
          ctx.strokeStyle = '#64748b';
          ctx.lineWidth = 3;
          ctx.setLineDash([10, 10]);
          ctx.beginPath();
          ctx.moveTo(900, 0);
          ctx.lineTo(900, canvas.height);
          ctx.stroke();
          ctx.setLineDash([]);

          // Right stub
          ctx.font = 'bold 22px sans-serif';
          ctx.fillStyle = '#f8fafc';
          ctx.textAlign = 'center';
          ctx.fillText('ADMIT ONE', 1050, 90);

          ctx.font = '16px sans-serif';
          ctx.fillStyle = '#94a3b8';
          ctx.fillText(seatIn.value, 1050, 160);
          ctx.fillText(priceIn.value, 1050, 210);

          // Barcode imitation
          for (let b = 950; b < 1150; b += 12) {
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(b, 280, (b % 5 === 0 ? 5 : 2), 60);
          }
        }

        [eventIn, venueIn, seatIn, priceIn].forEach(el => el.addEventListener('input', render));
        render();

        document.getElementById('btn-tkt-download').addEventListener('click', () => {
          const a = document.createElement('a');
          a.href = canvas.toDataURL('image/png');
          a.download = 'event_ticket.png';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        });
      });
    