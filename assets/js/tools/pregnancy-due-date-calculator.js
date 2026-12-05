
      document.addEventListener('DOMContentLoaded', () => {
        const lmpIn = document.getElementById('preg-lmp');
        const eddOut = document.getElementById('preg-edd');
        const ageOut = document.getElementById('preg-age');

        // Default 8 weeks ago
        const defaultDate = new Date(Date.now() - (56 * 24 * 60 * 60 * 1000));
        lmpIn.value = defaultDate.toISOString().split('T')[0];

        function calculate() {
          const lmp = new Date(lmpIn.value);
          if (isNaN(lmp.getTime())) return;

          // Naegele's rule: LMP + 280 days (40 weeks)
          const edd = new Date(lmp.getTime() + (280 * 24 * 60 * 60 * 1000));
          eddOut.textContent = edd.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

          const diffMs = Date.now() - lmp.getTime();
          const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
          const weeks = Math.floor(totalDays / 7);
          const days = totalDays % 7;

          let trimester = '1st Trimester';
          if (weeks >= 14 && weeks < 28) trimester = '2nd Trimester';
          if (weeks >= 28) trimester = '3rd Trimester';

          ageOut.textContent = (window.MTH_T?window.MTH_T("Gestational Age:")+" ":'Gestational Age: ') + weeks + ' weeks, ' + days + ' days (' + trimester + ')';
        }

        lmpIn.addEventListener('input', calculate);
        calculate();
      });
    