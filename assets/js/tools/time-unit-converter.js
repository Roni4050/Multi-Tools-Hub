
      document.addEventListener('DOMContentLoaded', () => {
        const fromVal = document.getElementById('time-from-val');
        const fromUnit = document.getElementById('time-from-unit');
        const toVal = document.getElementById('time-to-val');
        const toUnit = document.getElementById('time-to-unit');
        const formulaEl = document.getElementById('time-formula');

        const toSeconds = {
          'ms': 0.001, 's': 1, 'min': 60,
          'hr': 3600, 'day': 86400, 'wk': 604800
        };

        function convert() {
          const v = parseFloat(fromVal.value) || 0;
          const uFrom = fromUnit.value;
          const uTo = toUnit.value;

          const sec = v * toSeconds[uFrom];
          const result = sec / toSeconds[uTo];

          toVal.value = parseFloat(result.toFixed(6));
          formulaEl.textContent = (window.MTH_T?window.MTH_T("Result:")+" ":'Result: ') + v.toLocaleString() + ' ' + uFrom + ' = ' + toVal.value.toLocaleString() + ' ' + uTo;
        }

        [fromVal, fromUnit, toUnit].forEach(el => el.addEventListener('input', convert));
        convert();
      });
    