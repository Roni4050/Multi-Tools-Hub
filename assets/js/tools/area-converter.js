
      document.addEventListener('DOMContentLoaded', () => {
        const fromVal = document.getElementById('ar-from-val');
        const fromUnit = document.getElementById('ar-from-unit');
        const toVal = document.getElementById('ar-to-val');
        const toUnit = document.getElementById('ar-to-unit');
        const formulaEl = document.getElementById('ar-formula');

        const toSqMeters = {
          'sqm': 1, 'sqft': 0.092903, 'acre': 4046.85642,
          'hectare': 10000, 'sqyd': 0.836127, 'sqin': 0.00064516
        };

        function convert() {
          const v = parseFloat(fromVal.value) || 0;
          const uFrom = fromUnit.value;
          const uTo = toUnit.value;

          const sqM = v * toSqMeters[uFrom];
          const result = sqM / toSqMeters[uTo];

          toVal.value = parseFloat(result.toFixed(4));
          formulaEl.textContent = (window.MTH_T?window.MTH_T("Result:")+" ":'Result: ') + v.toLocaleString() + ' ' + uFrom + ' = ' + toVal.value + ' ' + uTo;
        }

        [fromVal, fromUnit, toUnit].forEach(el => el.addEventListener('input', convert));
        convert();
      });
    