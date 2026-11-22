
      document.addEventListener('DOMContentLoaded', () => {
        const speedIn = document.getElementById('dt-speed');
        const unitSel = document.getElementById('dt-speed-unit');
        const mbsOut = document.getElementById('dt-mbs');
        const t1gb = document.getElementById('dt-time-1gb');
        const t10gb = document.getElementById('dt-time-10gb');
        const t50gb = document.getElementById('dt-time-50gb');

        function formatTime(seconds) {
          if (seconds < 60) return Math.round(seconds) + 's';
          const mins = Math.floor(seconds / 60);
          const secs = Math.round(seconds % 60);
          if (mins < 60) return mins + 'm ' + secs + 's';
          const hrs = Math.floor(mins / 60);
          const remMins = mins % 60;
          return hrs + 'h ' + remMins + 'm';
        }

        function calculate() {
          const spd = parseFloat(speedIn.value) || 0;
          const u = unitSel.value;

          let mbps = spd;
          if (u === 'gbps') mbps = spd * 1000;
          if (u === 'kbps') mbps = spd / 1000;

          // 8 bits = 1 Byte
          const mbs = mbps / 8;
          mbsOut.textContent = mbs.toFixed(2) + ' MB/s';

          if (mbs > 0) {
            t1gb.textContent = formatTime(1024 / mbs);
            t10gb.textContent = formatTime((10 * 1024) / mbs);
            t50gb.textContent = formatTime((50 * 1024) / mbs);
          } else {
            t1gb.textContent = '--';
            t10gb.textContent = '--';
            t50gb.textContent = '--';
          }
        }

        speedIn.addEventListener('input', calculate);
        unitSel.addEventListener('change', calculate);
        calculate();
      });
    