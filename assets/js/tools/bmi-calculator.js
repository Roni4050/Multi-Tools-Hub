
      document.addEventListener('DOMContentLoaded', () => {
        const hIn = document.getElementById('bmi-h');
        const hUnit = document.getElementById('bmi-h-unit');
        const wIn = document.getElementById('bmi-w');
        const wUnit = document.getElementById('bmi-w-unit');
        const resEl = document.getElementById('bmi-res');
        const catEl = document.getElementById('bmi-cat');
        const healthyEl = document.getElementById('bmi-healthy');

        function calculate() {
          let h = parseFloat(hIn.value) || 0;
          let w = parseFloat(wIn.value) || 0;

          if (hUnit.value === 'in') h = h * 2.54;
          if (wUnit.value === 'lbs') w = w * 0.453592;

          const meters = h / 100;
          if (meters <= 0 || w <= 0) return;

          const bmi = w / (meters * meters);
          resEl.textContent = bmi.toFixed(1);

          let cat = 'Normal Weight';
          let color = 'text-emerald-600 dark:text-emerald-400';
          if (bmi < 18.5) {
            cat = 'Underweight (< 18.5)';
            color = 'text-sky-600 dark:text-sky-400';
          } else if (bmi >= 25 && bmi < 30) {
            cat = 'Overweight (25 - 29.9)';
            color = 'text-amber-600 dark:text-amber-400';
          } else if (bmi >= 30) {
            cat = 'Obese (≥ 30)';
            color = 'text-rose-600 dark:text-rose-400';
          }

          catEl.textContent = cat;
          catEl.className = 'text-sm font-bold ' + color;

          const minW = (18.5 * meters * meters).toFixed(1);
          const maxW = (24.9 * meters * meters).toFixed(1);
          healthyEl.textContent = (window.MTH_T?window.MTH_T("Healthy Weight Range:")+" ":'Healthy Weight Range: ') + minW + ' - ' + maxW + ' kg';
        }

        [hIn, hUnit, wIn, wUnit].forEach(el => el.addEventListener('input', calculate));
        calculate();
      });
    