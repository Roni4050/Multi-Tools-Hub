
      document.addEventListener('DOMContentLoaded', () => {
        const calsIn = document.getElementById('mc-cals');
        const styleSel = document.getElementById('mc-style');
        const protOut = document.getElementById('mc-prot');
        const carbsOut = document.getElementById('mc-carbs');
        const fatsOut = document.getElementById('mc-fats');

        function calculate() {
          const cals = parseFloat(calsIn.value) || 2000;
          const style = styleSel.value;

          let cp = 0.30, cc = 0.40, cf = 0.30;
          if (style === 'high-protein') { cp = 0.40; cc = 0.35; cf = 0.25; }
          else if (style === 'low-carb') { cp = 0.40; cc = 0.20; cf = 0.40; }
          else if (style === 'keto') { cp = 0.25; cc = 0.05; cf = 0.70; }

          const pGrams = Math.round((cals * cp) / 4);
          const cGrams = Math.round((cals * cc) / 4);
          const fGrams = Math.round((cals * cf) / 9);

          protOut.textContent = pGrams + ' g';
          carbsOut.textContent = cGrams + ' g';
          fatsOut.textContent = fGrams + ' g';
        }

        calsIn.addEventListener('input', calculate);
        styleSel.addEventListener('change', calculate);
        calculate();
      });
    