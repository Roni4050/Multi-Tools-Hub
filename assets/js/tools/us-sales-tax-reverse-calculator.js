
      const totIn = document.getElementById('st-total');
      const rateIn = document.getElementById('st-rate');
      const lblRate = document.getElementById('lbl-st-rate');

      const resPre = document.getElementById('res-st-pretax');
      const resTax = document.getElementById('res-st-tax');
      const resPaid = document.getElementById('res-st-paid');

      function update() {
        const total = parseFloat(totIn.value) || 0;
        const rate = (parseFloat(rateIn.value) || 0) / 100;
        lblRate.textContent = (rate * 100).toFixed(2) + '%';

        const preTax = total / (1 + rate);
        const taxPaid = total - preTax;

        const fmt = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

        resPre.textContent = fmt(preTax);
        resTax.textContent = fmt(taxPaid);
        resPaid.textContent = fmt(total);
      }

      document.querySelectorAll('.btn-st-rate').forEach(btn => {
        btn.addEventListener('click', () => {
          rateIn.value = btn.dataset.r;
          update();
        });
      });

      [totIn, rateIn].forEach(el => el.addEventListener('input', update));
      update();
    