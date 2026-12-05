
      document.addEventListener('DOMContentLoaded', () => {
        const wIn = document.getElementById('wi-w');
        const exIn = document.getElementById('wi-ex');
        const lOut = document.getElementById('wi-liters');
        const cupsOut = document.getElementById('wi-cups');

        function calculate() {
          const w = parseFloat(wIn.value) || 70;
          const exMins = parseFloat(exIn.value) || 0;

          // Baseline: ~35ml per kg of body weight
          let ml = w * 35;
          // Add ~350ml per 30 minutes of exercise
          ml += (exMins / 30) * 350;

          const liters = (ml / 1000).toFixed(1);
          const floz = Math.round(ml * 0.033814);
          const glasses = Math.round(floz / 8);

          lOut.textContent = liters + ' Liters';
          cupsOut.textContent = (window.MTH_T?window.MTH_T("Approx.")+" ":'Approx. ') + glasses + ' Glasses (8 oz each) / ' + floz + ' fl oz';
        }

        wIn.addEventListener('input', calculate);
        exIn.addEventListener('input', calculate);
        calculate();
      });
    