
      document.addEventListener('DOMContentLoaded', () => {
        const curIn = document.getElementById('wg-current');
        const tgtIn = document.getElementById('wg-target');
        const wtIn = document.getElementById('wg-weight');
        const resOut = document.getElementById('wg-res');
        const noteOut = document.getElementById('wg-note');

        function calculate() {
          const cur = parseFloat(curIn.value) || 0;
          const tgt = parseFloat(tgtIn.value) || 0;
          const wt = (parseFloat(wtIn.value) || 30) / 100;

          // Target = (Current * (1 - Weight)) + (Final * Weight)
          // Final = (Target - (Current * (1 - Weight))) / Weight
          const needed = (tgt - (cur * (1 - wt))) / wt;

          resOut.textContent = needed.toFixed(1) + '%';
          if (needed > 100) {
            noteOut.textContent = 'Requires extra credit or grading curve to achieve target!';
            noteOut.className = 'text-xs text-rose-600 font-bold mt-1';
          } else if (needed <= 50) {
            noteOut.textContent = 'Easily achievable! Keep up the good work.';
            noteOut.className = 'text-xs text-emerald-600 font-bold mt-1';
          } else {
            noteOut.textContent = 'Realistic target. Plan dedicated study time.';
            noteOut.className = 'text-xs text-slate-500 font-bold mt-1';
          }
        }

        [curIn, tgtIn, wtIn].forEach(el => el.addEventListener('input', calculate));
        calculate();
      });
    