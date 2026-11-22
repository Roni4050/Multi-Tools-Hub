
      document.addEventListener('DOMContentLoaded', () => {
        const dobIn = document.getElementById('age-dob');
        const targetIn = document.getElementById('age-target');
        const resEl = document.getElementById('age-result');
        const breakEl = document.getElementById('age-breakdown');

        targetIn.value = new Date().toISOString().split('T')[0];

        function calculate() {
          const dob = new Date(dobIn.value);
          const target = new Date(targetIn.value);
          if (isNaN(dob.getTime()) || isNaN(target.getTime())) return;

          let y = target.getFullYear() - dob.getFullYear();
          let m = target.getMonth() - dob.getMonth();
          let d = target.getDate() - dob.getDate();

          if (d < 0) {
            m--;
            const prevMonthDays = new Date(target.getFullYear(), target.getMonth(), 0).getDate();
            d += prevMonthDays;
          }
          if (m < 0) {
            y--;
            m += 12;
          }

          resEl.textContent = y + ' Years, ' + m + ' Months, ' + d + ' Days';

          const diffMs = target.getTime() - dob.getTime();
          const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
          const totalHours = Math.floor(diffMs / (1000 * 60 * 60));
          breakEl.textContent = 'Or ' + totalDays.toLocaleString() + ' days | ' + totalHours.toLocaleString() + ' hours lived';
        }

        dobIn.addEventListener('input', calculate);
        targetIn.addEventListener('input', calculate);
        calculate();
      });
    