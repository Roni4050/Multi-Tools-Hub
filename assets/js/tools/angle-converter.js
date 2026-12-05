
      document.addEventListener('DOMContentLoaded', () => {
        const fromVal = document.getElementById('ang-from-val');
        const fromUnit = document.getElementById('ang-from-unit');
        const toVal = document.getElementById('ang-to-val');
        const toUnit = document.getElementById('ang-to-unit');
        const formulaEl = document.getElementById('ang-formula');

        function convert() {
          const v = parseFloat(fromVal.value) || 0;
          const uFrom = fromUnit.value;
          const uTo = toUnit.value;

          // Normalize to radians
          let rad = 0;
          if (uFrom === 'rad') rad = v;
          else if (uFrom === 'deg') rad = v * (Math.PI / 180);
          else if (uFrom === 'grad') rad = v * (Math.PI / 200);

          let res = 0;
          if (uTo === 'rad') res = rad;
          else if (uTo === 'deg') res = rad * (180 / Math.PI);
          else if (uTo === 'grad') res = rad * (200 / Math.PI);

          toVal.value = parseFloat(res.toFixed(6));
          formulaEl.textContent = (window.MTH_T?window.MTH_T("Result:")+" ":'Result: ') + v + ' ' + uFrom + ' = ' + toVal.value + ' ' + uTo;
        }

        [fromVal, fromUnit, toUnit].forEach(el => el.addEventListener('input', convert));
        convert();
      });
    