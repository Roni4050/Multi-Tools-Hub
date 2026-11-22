
      document.addEventListener('DOMContentLoaded', () => {
        const gIn = document.getElementById('bf-gender');
        const hIn = document.getElementById('bf-h');
        const neckIn = document.getElementById('bf-neck');
        const waistIn = document.getElementById('bf-waist');
        const resEl = document.getElementById('bf-res');
        const catEl = document.getElementById('bf-cat');

        function calculate() {
          const g = gIn.value;
          const h = parseFloat(hIn.value) || 170;
          const neck = parseFloat(neckIn.value) || 35;
          const waist = parseFloat(waistIn.value) || 80;

          let bf = 0;
          if (g === 'male') {
            // US Navy Male: 495 / (1.0324 - 0.19077*log10(waist-neck) + 0.15456*log10(height)) - 450
            const diff = Math.max(1, waist - neck);
            const denom = 1.0324 - (0.19077 * Math.log10(diff)) + (0.15456 * Math.log10(h));
            bf = (495 / denom) - 450;
          } else {
            const diff = Math.max(1, waist - neck);
            const denom = 1.29579 - (0.35004 * Math.log10(diff)) + (0.22100 * Math.log10(h));
            bf = (495 / denom) - 450;
          }

          bf = Math.max(3, Math.min(60, bf));
          resEl.textContent = bf.toFixed(1) + '%';

          let cat = 'Fitness';
          if (bf < 14) cat = 'Athletic';
          else if (bf <= 17) cat = 'Fitness';
          else if (bf <= 24) cat = 'Average';
          else cat = 'Higher Body Fat';
          catEl.textContent = cat;
        }

        [gIn, hIn, neckIn, waistIn].forEach(el => el.addEventListener('input', calculate));
        calculate();
      });
    