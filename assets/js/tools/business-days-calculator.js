
      document.addEventListener('DOMContentLoaded', () => {
        const startIn = document.getElementById('bd-start');
        const endIn = document.getElementById('bd-end');
        const resEl = document.getElementById('bd-result');
        const metaEl = document.getElementById('bd-meta');

        function calculate() {
          const d1 = new Date(startIn.value);
          const d2 = new Date(endIn.value);
          if (isNaN(d1.getTime()) || isNaN(d2.getTime())) return;

          let start = new Date(Math.min(d1.getTime(), d2.getTime()));
          const end = new Date(Math.max(d1.getTime(), d2.getTime()));

          let businessDays = 0;
          let totalDays = 0;
          let weekends = 0;

          while (start <= end) {
            totalDays++;
            const day = start.getDay();
            if (day !== 0 && day !== 6) {
              businessDays++;
            } else {
              weekends++;
            }
            start.setDate(start.getDate() + 1);
          }

          resEl.textContent = businessDays + ' Working Days';
          metaEl.textContent = (window.MTH_T?window.MTH_T("Out of")+" ":'Out of ') + totalDays + ' total calendar days (' + weekends + ' weekend days excluded)';
        }

        startIn.addEventListener('input', calculate);
        endIn.addEventListener('input', calculate);
        calculate();
      });
    