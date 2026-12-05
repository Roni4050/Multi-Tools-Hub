
      document.addEventListener('DOMContentLoaded', () => {
        const fromVal = document.getElementById('pwr-from-val');
        const fromUnit = document.getElementById('pwr-from-unit');
        const toVal = document.getElementById('pwr-to-val');
        const toUnit = document.getElementById('pwr-to-unit');
        const formulaEl = document.getElementById('pwr-formula');

        const toWatts = {
          'w': 1, 'kw': 1000, 'hp': 745.699872, 'ps': 735.49875
        };

        function convert() {
          const v = parseFloat(fromVal.value) || 0;
          const uFrom = fromUnit.value;
          const uTo = toUnit.value;

          const watts = v * toWatts[uFrom];
          const result = watts / toWatts[uTo];

          toVal.value = parseFloat(result.toFixed(2));
          formulaEl.textContent = (window.MTH_T?window.MTH_T("Result:")+" ":'Result: ') + v + ' ' + uFrom.toUpperCase() + ' = ' + toVal.value + ' ' + uTo.toUpperCase();
        }

        [fromVal, fromUnit, toUnit].forEach(el => el.addEventListener('input', convert));
        convert();
      });
    