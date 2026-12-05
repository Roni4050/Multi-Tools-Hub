
      document.addEventListener('DOMContentLoaded', () => {
        const inFix = document.getElementById('be-fixed');
        const inPrice = document.getElementById('be-price');
        const inVar = document.getElementById('be-var');
        const outUnits = document.getElementById('be-units-val');
        const outRev = document.getElementById('be-rev-val');

        function calc() {
          const fixed = parseFloat(inFix.value) || 0;
          const price = parseFloat(inPrice.value) || 0;
          const variable = parseFloat(inVar.value) || 0;

          const contributionMargin = price - variable;
          if (contributionMargin <= 0) {
            outUnits.textContent = (window.MTH_T?window.MTH_T("Infinite (Cost >= Price)"):'Infinite (Cost >= Price)');
            outRev.textContent = 'N/A';
            return;
          }

          const units = Math.ceil(fixed / contributionMargin);
          const revenue = units * price;

          outUnits.textContent = units.toLocaleString() + ' Units';
          outRev.textContent = '$' + revenue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        }

        [inFix, inPrice, inVar].forEach(el => el.addEventListener('input', calc));
        calc();
      });
    