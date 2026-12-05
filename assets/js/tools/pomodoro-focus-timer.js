
      document.addEventListener('DOMContentLoaded', () => {
        let totalSecs = 1500;
        let remaining = 1500;
        let timer = null;
        let isRunning = false;

        const display = document.getElementById('pomo-display');
        const statusEl = document.getElementById('pomo-status');
        const btnToggle = document.getElementById('btn-pomo-toggle');
        const btnReset = document.getElementById('btn-pomo-reset');

        function updateDisplay() {
          const m = Math.floor(remaining / 60);
          const s = remaining % 60;
          display.textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
        }

        function playChime() {
          const ctx = new (window.AudioContext || window.webkitAudioContext)();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.frequency.setValueAtTime(800, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.5);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.5);
        }

        function tick() {
          if (remaining > 0) {
            remaining--;
            updateDisplay();
          } else {
            clearInterval(timer);
            isRunning = false;
            btnToggle.textContent = (window.MTH_T?window.MTH_T("Start"):'Start');
            playChime();
            if (window.showToast) window.showToast('Pomodoro session completed!', 'success');
          }
        }

        btnToggle.addEventListener('click', () => {
          if (isRunning) {
            clearInterval(timer);
            isRunning = false;
            btnToggle.textContent = (window.MTH_T?window.MTH_T("Resume"):'Resume');
          } else {
            timer = setInterval(tick, 1000);
            isRunning = true;
            btnToggle.textContent = (window.MTH_T?window.MTH_T("Pause"):'Pause');
          }
        });

        btnReset.addEventListener('click', () => {
          clearInterval(timer);
          isRunning = false;
          remaining = totalSecs;
          btnToggle.textContent = (window.MTH_T?window.MTH_T("Start"):'Start');
          updateDisplay();
        });

        document.querySelectorAll('.btn-pomo-mode').forEach(btn => {
          btn.addEventListener('click', () => {
            clearInterval(timer);
            isRunning = false;
            btnToggle.textContent = (window.MTH_T?window.MTH_T("Start"):'Start');
            totalSecs = parseInt(btn.getAttribute('data-time'));
            remaining = totalSecs;
            statusEl.textContent = btn.getAttribute('data-label');
            updateDisplay();

            document.querySelectorAll('.btn-pomo-mode').forEach(b => {
              b.className = 'btn-pomo-mode px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-800';
            });
            btn.className = 'btn-pomo-mode px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold';
          });
        });

        updateDisplay();
      });
    