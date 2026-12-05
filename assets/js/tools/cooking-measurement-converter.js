
      document.addEventListener('DOMContentLoaded', () => {
        const fromVal = document.getElementById('ck-from-val');
        const fromUnit = document.getElementById('ck-from-unit');
        const toVal = document.getElementById('ck-to-val');
        const toUnit = document.getElementById('ck-to-unit');
        const formulaEl = document.getElementById('ck-formula');

        // To Milliliters
        const toMl = {
          'ml': 1, 'tsp': 4.92892, 'tbsp': 14.7868,
          'floz': 29.5735, 'cup': 236.588
        };

        function convert() {
          const v = parseFloat(fromVal.value) || 0;
          const uFrom = fromUnit.value;
          const uTo = toUnit.value;

          const ml = v * toMl[uFrom];
          const result = ml / toMl[uTo];

          toVal.value = parseFloat(result.toFixed(2));
          formulaEl.textContent = (window.MTH_T?window.MTH_T("Result:")+" ":'Result: ') + v + ' ' + uFrom + ' = ' + toVal.value + ' ' + uTo;
        }

        [fromVal, fromUnit, toUnit].forEach(el => el.addEventListener('input', convert));
        convert();
      });
    