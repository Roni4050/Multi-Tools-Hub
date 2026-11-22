
      document.addEventListener('DOMContentLoaded', () => {
        const startIn = document.getElementById('dd-start');
        const endIn = document.getElementById('dd-end');
        const daysEl = document.getElementById('dd-days');
        const weeksEl = document.getElementById('dd-weeks');
        const monthsEl = document.getElementById('dd-months');
        const weekendsEl = document.getElementById('dd-weekends');

        function calculate() {
          const d1 = new Date(startIn.value);
          const d2 = new Date(endIn.value);
          if (isNaN(d1.getTime()) || isNaN(d2.getTime())) return;

          const diffMs = Math.abs(d2.getTime() - d1.getTime());
          const totalDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
          const totalWeeks = (totalDays / 7).toFixed(1);
          const totalMonths = (totalDays / 30.4375).toFixed(1);

          // Count weekend days
          let weekends = 0;
          const cur = new Date(Math.min(d1.getTime(), d2.getTime()));
          const end = new Date(Math.max(d1.getTime(), d2.getTime()));
          while (cur <= end) {
            const day = cur.getDay();
            if (day === 0 || day === 6) weekends++;
            cur.setDate(cur.getDate() + 1);
          }

          daysEl.textContent = totalDays.toLocaleString();
          weeksEl.textContent = totalWeeks;
          monthsEl.textContent = totalMonths;
          weekendsEl.textContent = weekends;
        }

        startIn.addEventListener('input', calculate);
        endIn.addEventListener('input', calculate);
        calculate();
      });
    