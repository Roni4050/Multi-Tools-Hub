
      document.addEventListener('DOMContentLoaded', () => {
        const fromVal = document.getElementById('temp-from-val');
        const fromUnit = document.getElementById('temp-from-unit');
        const toVal = document.getElementById('temp-to-val');
        const toUnit = document.getElementById('temp-to-unit');
        const formulaEl = document.getElementById('temp-formula');

        function convert() {
          const v = parseFloat(fromVal.value) || 0;
          const uFrom = fromUnit.value;
          const uTo = toUnit.value;

          // Normalize to Celsius
          let c = 0;
          if (uFrom === 'c') c = v;
          else if (uFrom === 'f') c = (v - 32) * (5 / 9);
          else if (uFrom === 'k') c = v - 273.15;

          // Convert from Celsius to Target
          let res = 0;
          if (uTo === 'c') res = c;
          else if (uTo === 'f') res = (c * (9 / 5)) + 32;
          else if (uTo === 'k') res = c + 273.15;

          toVal.value = parseFloat(res.toFixed(2));
          formulaEl.textContent = (window.MTH_T?window.MTH_T("Converted:")+" ":'Converted: ') + v + '°' + uFrom.toUpperCase() + ' = ' + toVal.value + '°' + uTo.toUpperCase();
        }

        [fromVal, fromUnit, toUnit].forEach(el => el.addEventListener('input', convert));
        convert();
      });
    