
      document.addEventListener('DOMContentLoaded', () => {
        const fromVal = document.getElementById('ds-from-val');
        const fromUnit = document.getElementById('ds-from-unit');
        const toVal = document.getElementById('ds-to-val');
        const toUnit = document.getElementById('ds-to-unit');
        const formulaEl = document.getElementById('ds-formula');

        const toBytes = {
          'b': 1,
          'kb': 1024,
          'mb': Math.pow(1024, 2),
          'gb': Math.pow(1024, 3),
          'tb': Math.pow(1024, 4),
          'pb': Math.pow(1024, 5)
        };

        function convert() {
          const v = parseFloat(fromVal.value) || 0;
          const uFrom = fromUnit.value;
          const uTo = toUnit.value;

          const bytes = v * toBytes[uFrom];
          const result = bytes / toBytes[uTo];

          toVal.value = parseFloat(result.toFixed(4));
          formulaEl.textContent = (window.MTH_T?window.MTH_T("Result:")+" ":'Result: ') + v + ' ' + uFrom.toUpperCase() + ' = ' + toVal.value.toLocaleString() + ' ' + uTo.toUpperCase();
        }

        [fromVal, fromUnit, toUnit].forEach(el => el.addEventListener('input', convert));
        convert();
      });
    