
      document.addEventListener('DOMContentLoaded', () => {
        let startTime = 0;
        let elapsed = 0;
        let timer = null;
        let isRunning = false;
        let laps = [];

        const display = document.getElementById('sw-display');
        const btnToggle = document.getElementById('btn-sw-toggle');
        const btnLap = document.getElementById('btn-sw-lap');
        const btnReset = document.getElementById('btn-sw-reset');
        const lapsDiv = document.getElementById('sw-laps');

        function format(ms) {
          const m = Math.floor(ms / 60000);
          const s = Math.floor((ms % 60000) / 1000);
          const cs = Math.floor((ms % 1000) / 10);
          return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s + '.' + (cs < 10 ? '0' : '') + cs;
        }

        function update() {
          const current = Date.now() - startTime + elapsed;
          display.textContent = format(current);
        }

        btnToggle.addEventListener('click', () => {
          if (isRunning) {
            clearInterval(timer);
            elapsed += Date.now() - startTime;
            isRunning = false;
            btnToggle.textContent = (window.MTH_T?window.MTH_T("Resume"):'Resume');
          } else {
            startTime = Date.now();
            timer = setInterval(update, 10);
            isRunning = true;
            btnToggle.textContent = (window.MTH_T?window.MTH_T("Pause"):'Pause');
          }
        });

        btnLap.addEventListener('click', () => {
          if (!isRunning) return;
          const current = Date.now() - startTime + elapsed;
          laps.unshift(format(current));
          lapsDiv.innerHTML = laps.map((l, i) => {
            return '<div class="p-2 rounded-lg bg-slate-50 dark:bg-slate-800 flex justify-between"><span>Lap ' + (laps.length - i) + '</span><strong>' + l + '</strong></div>';
          }).join('');
        });

        btnReset.addEventListener('click', () => {
          clearInterval(timer);
          isRunning = false;
          elapsed = 0;
          laps = [];
          display.textContent = '00:00.00';
          btnToggle.textContent = (window.MTH_T?window.MTH_T("Start"):'Start');
          lapsDiv.innerHTML = '';
        });
      });
    