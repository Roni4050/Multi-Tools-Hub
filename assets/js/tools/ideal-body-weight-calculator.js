
      document.addEventListener('DOMContentLoaded', () => {
        const genderIn = document.getElementById('ibw-gender');
        const hIn = document.getElementById('ibw-h');
        const hUnit = document.getElementById('ibw-h-unit');
        const resEl = document.getElementById('ibw-res');
        const robEl = document.getElementById('ibw-rob');
        const milEl = document.getElementById('ibw-mil');

        function calculate() {
          const g = genderIn.value;
          let inches = parseFloat(hIn.value) || 60;
          if (hUnit.value === 'cm') inches = inches / 2.54;

          const over5ft = Math.max(0, inches - 60);

          let devineKg = g === 'male' ? 50 + (2.3 * over5ft) : 45.5 + (2.3 * over5ft);
          let robinsonKg = g === 'male' ? 52 + (1.9 * over5ft) : 49 + (1.7 * over5ft);
          let millerKg = g === 'male' ? 56.2 + (1.41 * over5ft) : 53.1 + (1.36 * over5ft);

          const devLbs = (devineKg * 2.20462).toFixed(1);
          resEl.textContent = devLbs + ' lbs (' + devineKg.toFixed(1) + ' kg)';
          robEl.textContent = (robinsonKg * 2.20462).toFixed(1) + ' lbs';
          milEl.textContent = (millerKg * 2.20462).toFixed(1) + ' lbs';
        }

        [genderIn, hIn, hUnit].forEach(el => el.addEventListener('input', calculate));
        calculate();
      });
    