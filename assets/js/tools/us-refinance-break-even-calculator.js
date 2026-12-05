
      const balIn = document.getElementById('ref-balance');
      const oldRateIn = document.getElementById('ref-old-rate');
      const newRateIn = document.getElementById('ref-new-rate');
      const costsIn = document.getElementById('ref-costs');

      const resBe = document.getElementById('res-ref-breakeven');
      const resYrs = document.getElementById('res-ref-years');
      const resOld = document.getElementById('res-ref-old-pmt');
      const resNew = document.getElementById('res-ref-new-pmt');
      const resSav = document.getElementById('res-ref-savings');

      function pmt(p, rateAnnual, years) {
        const r = (rateAnnual / 100) / 12;
        const n = years * 12;
        if (r === 0) return p / n;
        return (p * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);
      }

      function update() {
        const p = parseFloat(balIn.value) || 0;
        const rOld = parseFloat(oldRateIn.value) || 0;
        const rNew = parseFloat(newRateIn.value) || 0;
        const costs = parseFloat(costsIn.value) || 0;

        const pmtOld = pmt(p, rOld, 30);
        const pmtNew = pmt(p, rNew, 30);
        const monthlySavings = Math.max(0, pmtOld - pmtNew);

        const fmt = (n) => '$' + Math.round(n).toLocaleString();

        resOld.textContent = fmt(pmtOld) + '/mo';
        resNew.textContent = fmt(pmtNew) + '/mo';
        resSav.textContent = fmt(monthlySavings) + '/mo';

        if (monthlySavings > 0) {
          const months = Math.ceil(costs / monthlySavings);
          resBe.textContent = months + ' Months';
          resYrs.textContent = `Recouped in ${(months / 12).toFixed(1)} years`;
        } else {
          resBe.textContent = (window.MTH_T?window.MTH_T("Never"):'Never');
          resYrs.textContent = (window.MTH_T?window.MTH_T("New payment is higher or equal to current payment"):'New payment is higher or equal to current payment');
        }
      }

      [balIn, oldRateIn, newRateIn, costsIn].forEach(el => el.addEventListener('input', update));
      update();
    