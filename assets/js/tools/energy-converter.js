
      document.addEventListener('DOMContentLoaded', () => {
        const fromVal = document.getElementById('en-from-val');
        const fromUnit = document.getElementById('en-from-unit');
        const toVal = document.getElementById('en-to-val');
        const toUnit = document.getElementById('en-to-unit');
        const formulaEl = document.getElementById('en-formula');

        const toJoules = {
          'j': 1, 'kj': 1000, 'kcal': 4184,
          'kwh': 3600000, 'btu': 1055.06
        };

        function convert() {
          const v = parseFloat(fromVal.value) || 0;
          const uFrom = fromUnit.value;
          const uTo = toUnit.value;

          const joules = v * toJoules[uFrom];
          const result = joules / toJoules[uTo];

          toVal.value = parseFloat(result.toFixed(4));
          formulaEl.textContent = (window.MTH_T?window.MTH_T("Result:")+" ":'Result: ') + v.toLocaleString() + ' ' + uFrom + ' = ' + toVal.value.toLocaleString() + ' ' + uTo;
        }

        [fromVal, fromUnit, toUnit].forEach(el => el.addEventListener('input', convert));
        convert();
      });
    