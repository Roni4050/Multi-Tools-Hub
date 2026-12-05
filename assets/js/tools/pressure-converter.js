
      document.addEventListener('DOMContentLoaded', () => {
        const fromVal = document.getElementById('prs-from-val');
        const fromUnit = document.getElementById('prs-from-unit');
        const toVal = document.getElementById('prs-to-val');
        const toUnit = document.getElementById('prs-to-unit');
        const formulaEl = document.getElementById('prs-formula');

        // To Pascals
        const toPascals = {
          'kpa': 1000, 'bar': 100000, 'psi': 6894.76,
          'atm': 101325, 'mmhg': 133.322
        };

        function convert() {
          const v = parseFloat(fromVal.value) || 0;
          const uFrom = fromUnit.value;
          const uTo = toUnit.value;

          const pa = v * toPascals[uFrom];
          const result = pa / toPascals[uTo];

          toVal.value = parseFloat(result.toFixed(4));
          formulaEl.textContent = (window.MTH_T?window.MTH_T("Result:")+" ":'Result: ') + v + ' ' + uFrom.toUpperCase() + ' = ' + toVal.value + ' ' + uTo.toUpperCase();
        }

        [fromVal, fromUnit, toUnit].forEach(el => el.addEventListener('input', convert));
        convert();
      });
    