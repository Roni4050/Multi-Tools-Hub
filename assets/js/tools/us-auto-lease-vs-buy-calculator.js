
      const priceIn = document.getElementById('ab-price');
      const downIn = document.getElementById('ab-down');
      const resIn = document.getElementById('ab-residual');
      const aprIn = document.getElementById('ab-apr');
      const mfIn = document.getElementById('ab-mf');

      const resLeasePmt = document.getElementById('res-ab-lease-pmt');
      const resBuyPmt = document.getElementById('res-ab-buy-pmt');
      const resLease3 = document.getElementById('res-ab-lease-3yr');
      const resEq3 = document.getElementById('res-ab-equity-3yr');

      function update() {
        const msrp = parseFloat(priceIn.value) || 0;
        const down = parseFloat(downIn.value) || 0;
        const resPct = (parseFloat(resIn.value) || 58) / 100;
        const apr = (parseFloat(aprIn.value) || 5.9) / 100;
        const mf = parseFloat(mfIn.value) || 0.0024;

        // Lease calculation
        const capCost = msrp - down;
        const residualVal = msrp * resPct;
        const depreciation = (capCost - residualVal) / 36;
        const financeFee = (capCost + residualVal) * mf;
        const leaseMonthly = Math.max(0, depreciation + financeFee);

        // Buy loan calculation (60 months)
        const loanP = msrp - down;
        const r = apr / 12;
        const n = 60;
        const buyMonthly = (loanP * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);

        const totalLease3Yr = down + (leaseMonthly * 36);

        // Equity after 36 months of loan
        let bal = loanP;
        for (let m = 0; m < 36; m++) {
          const interest = bal * r;
          const princ = buyMonthly - interest;
          bal -= princ;
        }
        const estValueAt3Yr = msrp * resPct;
        const equity = Math.max(0, estValueAt3Yr - bal);

        const fmt = (n) => '$' + Math.round(n).toLocaleString();

        resLeasePmt.textContent = fmt(leaseMonthly) + '/mo';
        resBuyPmt.textContent = fmt(buyMonthly) + '/mo';
        resLease3.textContent = fmt(totalLease3Yr);
        resEq3.textContent = fmt(equity);
      }

      [priceIn, downIn, resIn, aprIn, mfIn].forEach(el => el.addEventListener('input', update));
      update();
    