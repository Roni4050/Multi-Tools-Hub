
      document.addEventListener('DOMContentLoaded', () => {
        const fromVal = document.getElementById('fe-from-val');
        const fromUnit = document.getElementById('fe-from-unit');
        const toVal = document.getElementById('fe-to-val');
        const toUnit = document.getElementById('fe-to-unit');
        const formulaEl = document.getElementById('fe-formula');

        function toUsMpg(val, unit) {
          if (unit === 'us-mpg') return val;
          if (unit === 'l100km') return val > 0 ? (235.215 / val) : 0;
          if (unit === 'kml') return val * 2.35215;
          if (unit === 'uk-mpg') return val / 1.20095;
          return val;
        }

        function fromUsMpg(usMpg, target) {
          if (target === 'us-mpg') return usMpg;
          if (target === 'l100km') return usMpg > 0 ? (235.215 / usMpg) : 0;
          if (target === 'kml') return usMpg / 2.35215;
          if (target === 'uk-mpg') return usMpg * 1.20095;
          return usMpg;
        }

        function convert() {
          const v = parseFloat(fromVal.value) || 0;
          const uFrom = fromUnit.value;
          const uTo = toUnit.value;

          const base = toUsMpg(v, uFrom);
          const res = fromUsMpg(base, uTo);

          toVal.value = parseFloat(res.toFixed(2));
          formulaEl.textContent = (window.MTH_T?window.MTH_T("Converted:")+" ":'Converted: ') + v + ' ' + uFrom + ' = ' + toVal.value + ' ' + uTo;
        }

        [fromVal, fromUnit, toUnit].forEach(el => el.addEventListener('input', convert));
        convert();
      });
    