
      document.addEventListener('DOMContentLoaded', () => {
        const fromVal = document.getElementById('wt-from-val');
        const fromUnit = document.getElementById('wt-from-unit');
        const toVal = document.getElementById('wt-to-val');
        const toUnit = document.getElementById('wt-to-unit');
        const formulaEl = document.getElementById('wt-formula');

        const toGrams = {
          'g': 1, 'kg': 1000, 'mg': 0.001, 'ton': 1000000,
          'lbs': 453.59237, 'oz': 28.349523, 'stone': 6350.29318
        };

        function convert() {
          const v = parseFloat(fromVal.value) || 0;
          const uFrom = fromUnit.value;
          const uTo = toUnit.value;

          const grams = v * toGrams[uFrom];
          const result = grams / toGrams[uTo];

          toVal.value = parseFloat(result.toFixed(6));
          formulaEl.textContent = (window.MTH_T?window.MTH_T("Result:")+" ":'Result: ') + v + ' ' + uFrom + ' = ' + toVal.value + ' ' + uTo;
        }

        [fromVal, fromUnit, toUnit].forEach(el => el.addEventListener('input', convert));
        convert();
      });
    