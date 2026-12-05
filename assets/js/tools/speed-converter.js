
      document.addEventListener('DOMContentLoaded', () => {
        const fromVal = document.getElementById('spd-from-val');
        const fromUnit = document.getElementById('spd-from-unit');
        const toVal = document.getElementById('spd-to-val');
        const toUnit = document.getElementById('spd-to-unit');
        const formulaEl = document.getElementById('spd-formula');

        const toMetersPerSec = {
          'ms': 1, 'kmh': 0.277778, 'mph': 0.44704,
          'knot': 0.514444, 'fps': 0.3048
        };

        function convert() {
          const v = parseFloat(fromVal.value) || 0;
          const uFrom = fromUnit.value;
          const uTo = toUnit.value;

          const ms = v * toMetersPerSec[uFrom];
          const result = ms / toMetersPerSec[uTo];

          toVal.value = parseFloat(result.toFixed(2));
          formulaEl.textContent = (window.MTH_T?window.MTH_T("Result:")+" ":'Result: ') + v + ' ' + uFrom + ' = ' + toVal.value + ' ' + uTo;
        }

        [fromVal, fromUnit, toUnit].forEach(el => el.addEventListener('input', convert));
        convert();
      });
    