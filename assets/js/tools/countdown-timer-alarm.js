
      document.addEventListener('DOMContentLoaded', () => {
        let timer = null;
        let remaining = 600;
        let isRunning = false;

        const minsIn = document.getElementById('cd-mins');
        const secsIn = document.getElementById('cd-secs');
        const display = document.getElementById('cd-display');
        const btnStart = document.getElementById('btn-cd-start');
        const btnReset = document.getElementById('btn-cd-reset');

        function updateDisplay() {
          const m = Math.floor(remaining / 60);
          const s = remaining % 60;
          display.textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
        }

        function playAlarm() {
          const ctx = new (window.AudioContext || window.webkitAudioContext)();
          for (let i = 0; i < 3; i++) {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.frequency.value = 880;
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(ctx.currentTime + (i * 0.25));
            osc.stop(ctx.currentTime + (i * 0.25) + 0.15);
          }
        }

        function tick() {
          if (remaining > 0) {
            remaining--;
            updateDisplay();
          } else {
            clearInterval(timer);
            isRunning = false;
            btnStart.textContent = (window.MTH_T?window.MTH_T("Start"):'Start');
            playAlarm();
            if (window.showToast) window.showToast('Time is up!', 'success');
          }
        }

        btnStart.addEventListener('click', () => {
          if (isRunning) {
            clearInterval(timer);
            isRunning = false;
            btnStart.textContent = (window.MTH_T?window.MTH_T("Resume"):'Resume');
          } else {
            if (remaining === 0) {
              const m = parseInt(minsIn.value) || 0;
              const s = parseInt(secsIn.value) || 0;
              remaining = (m * 60) + s;
            }
            timer = setInterval(tick, 1000);
            isRunning = true;
            btnStart.textContent = (window.MTH_T?window.MTH_T("Pause"):'Pause');
          }
        });

        btnReset.addEventListener('click', () => {
          clearInterval(timer);
          isRunning = false;
          const m = parseInt(minsIn.value) || 0;
          const s = parseInt(secsIn.value) || 0;
          remaining = (m * 60) + s;
          btnStart.textContent = (window.MTH_T?window.MTH_T("Start"):'Start');
          updateDisplay();
        });

        [minsIn, secsIn].forEach(el => el.addEventListener('input', () => {
          if (!isRunning) {
            const m = parseInt(minsIn.value) || 0;
            const s = parseInt(secsIn.value) || 0;
            remaining = (m * 60) + s;
            updateDisplay();
          }
        }));

        updateDisplay();
      });
    