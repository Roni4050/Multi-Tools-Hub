
      const balanceIn = document.getElementById('stu-balance');
      const rateIn = document.getElementById('stu-rate');
      const termIn = document.getElementById('stu-term');
      const extraIn = document.getElementById('stu-extra');

      const resMonthly = document.getElementById('res-stu-monthly');
      const resPayoff = document.getElementById('res-stu-payoff-time');
      const resPrinc = document.getElementById('res-stu-princ');
      const resInterest = document.getElementById('res-stu-interest');
      const resSaved = document.getElementById('res-stu-saved');

      function update() {
        const P = parseFloat(balanceIn.value) || 0;
        const annualRate = (parseFloat(rateIn.value) || 0) / 100;
        const r = annualRate / 12;
        const years = parseInt(termIn.value, 10);
        const n = years * 12;
        const extra = parseFloat(extraIn.value) || 0;

        // Base standard monthly payment formula
        let baseMonthly = 0;
        if (r === 0) {
          baseMonthly = P / n;
        } else {
          baseMonthly = (P * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);
        }

        const totalMonthly = baseMonthly + extra;

        // Simulate amortization with extra payment
        let bal = P;
        let totalInterestPaid = 0;
        let months = 0;

        while (bal > 0 && months < 600) {
          const interest = bal * r;
          totalInterestPaid += interest;
          const principal = Math.min(bal, totalMonthly - interest);
          bal -= principal;
          months++;
        }

        // Standard interest without extra
        const stdTotalInterest = (baseMonthly * n) - P;
        const interestSaved = Math.max(0, stdTotalInterest - totalInterestPaid);

        const fmt = (v) => '$' + Math.round(v).toLocaleString();

        resMonthly.textContent = fmt(totalMonthly);
        resPayoff.textContent = `Paid off in ${(months / 12).toFixed(1)} years (saves ${((n - months) / 12).toFixed(1)} years)`;
        resPrinc.textContent = fmt(P);
        resInterest.textContent = fmt(totalInterestPaid);
        resSaved.textContent = fmt(interestSaved);
      }

      [balanceIn, rateIn, termIn, extraIn].forEach(el => el.addEventListener('input', update));
      update();
    