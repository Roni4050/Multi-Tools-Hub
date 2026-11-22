
      document.addEventListener('DOMContentLoaded', () => {
        const wakeIn = document.getElementById('sc-wake');
        const timesDiv = document.getElementById('sc-times');

        function update() {
          const [hrs, mins] = wakeIn.value.split(':').map(Number);
          const wakeDate = new Date();
          wakeDate.setHours(hrs, mins, 0, 0);

          // 90 min sleep cycles + 15 min fall asleep latency
          const cycles = [6, 5, 4, 3]; // 9 hrs, 7.5 hrs, 6 hrs, 4.5 hrs
          timesDiv.innerHTML = cycles.map(c => {
            const sleepDate = new Date(wakeDate.getTime() - ((c * 90 + 15) * 60 * 1000));
            const timeStr = sleepDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
            const isBest = c === 5;
            return '<div class="p-4 rounded-xl border text-center ' + (isBest ? 'border-indigo-500 bg-indigo-50/60 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-extrabold' : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200') + '">' +
              '<div class="text-lg font-mono font-bold">' + timeStr + '</div>' +
              '<div class="text-[11px] text-slate-500 mt-1 font-semibold">' + c + ' Cycles (' + (c * 1.5) + 'h)' + (isBest ? ' ★' : '') + '</div>' +
              '</div>';
          }).join('');
        }

        wakeIn.addEventListener('input', update);
        update();
      });
    