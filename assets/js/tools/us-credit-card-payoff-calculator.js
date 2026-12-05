
      const balIn = document.getElementById('ccp-balance');
      const aprIn = document.getElementById('ccp-apr');
      const pmtIn = document.getElementById('ccp-payment');

      const resMo = document.getElementById('res-ccp-months');
      const resYrs = document.getElementById('res-ccp-years-sub');
      const resP = document.getElementById('res-ccp-princ');
      const resInt = document.getElementById('res-ccp-interest');
      const resTot = document.getElementById('res-ccp-total');

      function update() {
        const balance = parseFloat(balIn.value) || 0;
        const apr = (parseFloat(aprIn.value) || 0) / 100;
        const r = apr / 12;
        const monthlyPmt = parseFloat(pmtIn.value) || 0;

        let bal = balance;
        let totalInterest = 0;
        let months = 0;

        if (monthlyPmt <= balance * r) {
          resMo.textContent = (window.MTH_T?window.MTH_T("Never"):'Never');
          resYrs.textContent = (window.MTH_T?window.MTH_T("Monthly payment is too low to cover interest!"):'Monthly payment is too low to cover interest!');
          return;
        }

        while (bal > 0 && months < 360) {
          const interest = bal * r;
          totalInterest += interest;
          const principal = Math.min(bal, monthlyPmt - interest);
          bal -= principal;
          months++;
        }

        const fmt = (n) => '$' + Math.round(n).toLocaleString();

        resMo.textContent = months + ' Months';
        resYrs.textContent = `Approx. ${(months / 12).toFixed(1)} years to debt freedom`;
        resP.textContent = fmt(balance);
        resInt.textContent = fmt(totalInterest);
        resTot.textContent = fmt(balance + totalInterest);
      }

      [balIn, aprIn, pmtIn].forEach(el => el.addEventListener('input', update));
      update();
    