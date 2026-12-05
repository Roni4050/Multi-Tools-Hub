
      document.addEventListener('DOMContentLoaded', () => {
        const fromVal = document.getElementById('len-from-val');
        const fromUnit = document.getElementById('len-from-unit');
        const toVal = document.getElementById('len-to-val');
        const toUnit = document.getElementById('len-to-unit');
        const formulaEl = document.getElementById('len-formula');

        // Conversion factors to meters
        const toMeters = {
          'm': 1, 'km': 1000, 'cm': 0.01, 'mm': 0.001,
          'in': 0.0254, 'ft': 0.3048, 'yd': 0.9144, 'mi': 1609.344, 'nmi': 1852
        };

        function convert() {
          const v = parseFloat(fromVal.value) || 0;
          const uFrom = fromUnit.value;
          const uTo = toUnit.value;

          const meters = v * toMeters[uFrom];
          const result = meters / toMeters[uTo];

          toVal.value = parseFloat(result.toFixed(6));
          formulaEl.textContent = (window.MTH_T?window.MTH_T("Result:")+" ":'Result: ') + v + ' ' + uFrom + ' = ' + toVal.value + ' ' + uTo;
        }

        [fromVal, fromUnit, toUnit].forEach(el => el.addEventListener('input', convert));
        convert();
      });
    