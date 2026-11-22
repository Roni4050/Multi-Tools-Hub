
      const incIn = document.getElementById('aff-income');
      const debtsIn = document.getElementById('aff-debts');
      const downIn = document.getElementById('aff-down');
      const rateIn = document.getElementById('aff-rate');
      const termIn = document.getElementById('aff-term');

      const resPrice = document.getElementById('res-aff-price');
      const resLoanSub = document.getElementById('res-aff-loan-sub');
      const resFront = document.getElementById('res-aff-max-front');
      const resBack = document.getElementById('res-aff-max-back');
      const resAllow = document.getElementById('res-aff-allowable-pmt');

      function update() {
        const annualIncome = parseFloat(incIn.value) || 0;
        const monthlyIncome = annualIncome / 12;
        const monthlyDebts = parseFloat(debtsIn.value) || 0;
        const downPayment = parseFloat(downIn.value) || 0;
        const annualRate = (parseFloat(rateIn.value) || 6.5) / 100;
        const r = annualRate / 12;
        const years = parseInt(termIn.value, 10);
        const n = years * 12;

        const maxFront = monthlyIncome * 0.28;
        const maxBack = Math.max(0, (monthlyIncome * 0.36) - monthlyDebts);
        const allowablePmt = Math.min(maxFront, maxBack);

        // Account for ~20% of monthly housing going to property tax + insurance
        const allowablePi = allowablePmt * 0.80;

        let maxLoan = 0;
        if (r > 0) {
          maxLoan = (allowablePi * (Math.pow(1 + r, n) - 1)) / (r * Math.pow(1 + r, n));
        }

        const maxPrice = maxLoan + downPayment;

        const fmt = (n) => '$' + Math.round(n).toLocaleString();

        resPrice.textContent = fmt(maxPrice);
        resLoanSub.textContent = `${fmt(maxLoan)} max loan + ${fmt(downPayment)} down payment`;
        resFront.textContent = fmt(maxFront) + '/mo';
        resBack.textContent = fmt(monthlyIncome * 0.36) + '/mo';
        resAllow.textContent = fmt(allowablePmt) + '/mo';
      }

      [incIn, debtsIn, downIn, rateIn, termIn].forEach(el => el.addEventListener('input', update));
      update();
    