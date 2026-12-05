
      const priceIn = document.getElementById('cc-price');
      const loanIn = document.getElementById('cc-loan');
      const btnBuyer = document.getElementById('cc-btn-buyer');
      const btnSeller = document.getElementById('cc-btn-seller');

      const resTotal = document.getElementById('res-cc-total');
      const resPct = document.getElementById('res-cc-pct-sub');

      const l1 = document.getElementById('lbl-fee-1');
      const v1 = document.getElementById('val-fee-1');
      const l2 = document.getElementById('lbl-fee-2');
      const v2 = document.getElementById('val-fee-2');
      const l3 = document.getElementById('lbl-fee-3');
      const v3 = document.getElementById('val-fee-3');
      const l4 = document.getElementById('lbl-fee-4');
      const v4 = document.getElementById('val-fee-4');

      let role = 'buyer';

      function update() {
        const price = parseFloat(priceIn.value) || 0;
        const loan = parseFloat(loanIn.value) || (price * 0.8);
        const fmt = (n) => '$' + Math.round(n).toLocaleString();

        if (role === 'buyer') {
          const origination = loan * 0.01;
          const title = price * 0.005;
          const appraisal = 850;
          const prepaids = price * 0.01;
          const total = origination + title + appraisal + prepaids;

          resTotal.textContent = fmt(total);
          resPct.textContent = `Approx. ${((total / price) * 100).toFixed(1)}% of purchase price`;

          l1.textContent = (window.MTH_T?window.MTH_T("Lender Origination (1%):"):'Lender Origination (1%):'); v1.textContent = fmt(origination);
          l2.textContent = (window.MTH_T?window.MTH_T("Title Search & Insurance:"):'Title Search & Insurance:'); v2.textContent = fmt(title);
          l3.textContent = (window.MTH_T?window.MTH_T("Appraisal & Recording:"):'Appraisal & Recording:'); v3.textContent = fmt(appraisal);
          l4.textContent = (window.MTH_T?window.MTH_T("Prepaid Escrows (Taxes/Ins):"):'Prepaid Escrows (Taxes/Ins):'); v4.textContent = fmt(prepaids);
        } else {
          const commission = price * 0.05; // 5% real estate agent commission
          const transferTax = price * 0.01;
          const sellerTitle = price * 0.005;
          const escrowFees = 1000;
          const total = commission + transferTax + sellerTitle + escrowFees;

          resTotal.textContent = fmt(total);
          resPct.textContent = `Approx. ${((total / price) * 100).toFixed(1)}% of sales price`;

          l1.textContent = (window.MTH_T?window.MTH_T("Agent Commission (5%):"):'Agent Commission (5%):'); v1.textContent = fmt(commission);
          l2.textContent = (window.MTH_T?window.MTH_T("Transfer Taxes / Stamps:"):'Transfer Taxes / Stamps:'); v2.textContent = fmt(transferTax);
          l3.textContent = (window.MTH_T?window.MTH_T("Owner Title Policy:"):'Owner Title Policy:'); v3.textContent = fmt(sellerTitle);
          l4.textContent = (window.MTH_T?window.MTH_T("Escrow & Settlement Fees:"):'Escrow & Settlement Fees:'); v4.textContent = fmt(escrowFees);
        }
      }

      btnBuyer.addEventListener('click', () => {
        role = 'buyer';
        btnBuyer.className = 'px-3 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white';
        btnSeller.className = 'px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300';
        update();
      });

      btnSeller.addEventListener('click', () => {
        role = 'seller';
        btnSeller.className = 'px-3 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white';
        btnBuyer.className = 'px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300';
        update();
      });

      [priceIn, loanIn].forEach(el => el.addEventListener('input', update));
      update();
    