
      document.addEventListener('DOMContentLoaded', () => {
        const inAmt = document.getElementById('inf-amt');
        const inRate = document.getElementById('inf-rate');
        const inYrs = document.getElementById('inf-yrs');
        const outFut = document.getElementById('inf-future-val');
        const outPwr = document.getElementById('inf-power-val');

        function calc() {
          const amt = parseFloat(inAmt.value) || 0;
          const rate = (parseFloat(inRate.value) || 0) / 100;
          const yrs = parseFloat(inYrs.value) || 1;

          const factor = Math.pow(1 + rate, yrs);
          const futureCost = amt * factor;
          const power = (1 / factor) * 100;

          outFut.textContent = '$' + futureCost.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
          outPwr.textContent = power.toFixed(1) + '%';
        }

        [inAmt, inRate, inYrs].forEach(el => el.addEventListener('input', calc));
        calc();
      });
    