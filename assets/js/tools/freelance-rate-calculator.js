
      document.addEventListener('DOMContentLoaded', () => {
        const inInc = document.getElementById('fl-income');
        const inExp = document.getElementById('fl-exp');
        const inHrs = document.getElementById('fl-hours');
        const inWks = document.getElementById('fl-weeks');
        const outHr = document.getElementById('fl-hourly-val');
        const outDay = document.getElementById('fl-day-val');

        function calc() {
          const target = parseFloat(inInc.value) || 0;
          const expenses = parseFloat(inExp.value) || 0;
          const weeklyHours = parseFloat(inHrs.value) || 20;
          const vacationWeeks = parseFloat(inWks.value) || 0;

          // Self-employment tax buffer (approx 28% for federal, state & SE tax)
          const grossRequired = (target / 0.72) + expenses;
          const workingWeeks = Math.max(1, 52 - vacationWeeks);
          const annualBillableHours = workingWeeks * weeklyHours;

          const hourlyRate = Math.ceil(grossRequired / annualBillableHours);
          const dayRate = hourlyRate * 8;

          outHr.textContent = '$' + hourlyRate + ' / hr';
          outDay.textContent = '$' + dayRate.toLocaleString() + ' / day';
        }

        [inInc, inExp, inHrs, inWks].forEach(el => el.addEventListener('input', calc));
        calc();
      });
    