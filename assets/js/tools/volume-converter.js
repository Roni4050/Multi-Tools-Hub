
      document.addEventListener('DOMContentLoaded', () => {
        const fromVal = document.getElementById('vol-from-val');
        const fromUnit = document.getElementById('vol-from-unit');
        const toVal = document.getElementById('vol-to-val');
        const toUnit = document.getElementById('vol-to-unit');
        const formulaEl = document.getElementById('vol-formula');

        const toLiters = {
          'l': 1, 'ml': 0.001, 'gal': 3.785411784,
          'floz': 0.0295735, 'cup': 0.236588, 'tbsp': 0.0147868, 'tsp': 0.00492892
        };

        function convert() {
          const v = parseFloat(fromVal.value) || 0;
          const uFrom = fromUnit.value;
          const uTo = toUnit.value;

          const l = v * toLiters[uFrom];
          const result = l / toLiters[uTo];

          toVal.value = parseFloat(result.toFixed(4));
          formulaEl.textContent = (window.MTH_T?window.MTH_T("Result:")+" ":'Result: ') + v + ' ' + uFrom + ' = ' + toVal.value + ' ' + uTo;
        }

        [fromVal, fromUnit, toUnit].forEach(el => el.addEventListener('input', convert));
        convert();
      });
    