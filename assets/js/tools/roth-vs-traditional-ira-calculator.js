
      const contribIn = document.getElementById('ira-contrib');
      const yearsIn = document.getElementById('ira-years');
      const curTaxIn = document.getElementById('ira-curr-tax');
      const retTaxIn = document.getElementById('ira-ret-tax');

      const resRoth = document.getElementById('res-roth-total');
      const resTrad = document.getElementById('res-trad-total');
      const resRec = document.getElementById('res-ira-recommendation');

      function update() {
        const annual = parseFloat(contribIn.value) || 0;
        const years = parseInt(yearsIn.value, 10) || 30;
        const curRate = parseFloat(curTaxIn.value);
        const retRate = parseFloat(retTaxIn.value);
        const invRate = 0.07; // 7% average return

        // Future Value of annuity
        const fvAnnuity = annual * ((Math.pow(1 + invRate, years) - 1) / invRate);

        // Roth IRA: pay tax now, withdraw 100% tax free
        const rothBalance = fvAnnuity;

        // Traditional: tax deducted today (so user can invest extra tax savings or withdraw pre-tax balance taxed at retirement rate)
        const tradGross = fvAnnuity;
        const tradAfterRetTax = tradGross * (1 - retRate);

        const fmt = (n) => '$' + Math.round(n).toLocaleString();

        resRoth.textContent = fmt(rothBalance);
        resTrad.textContent = fmt(tradAfterRetTax);

        if (curRate < retRate) {
          resRec.innerHTML = `<span class="text-indigo-600 font-bold">Roth IRA is favored.</span> Your current tax bracket (${(curRate*100).toFixed(0)}%) is lower than your expected retirement bracket (${(retRate*100).toFixed(0)}%), saving you thousands in taxes on compounding gains.`;
        } else if (curRate > retRate) {
          resRec.innerHTML = `<span class="text-emerald-600 font-bold">Traditional IRA is favored.</span> Your current tax bracket (${(curRate*100).toFixed(0)}%) is higher than retirement (${(retRate*100).toFixed(0)}%), maximizing upfront tax write-offs today.`;
        } else {
          resRec.innerHTML = 'Both accounts yield identical spending power when your current tax bracket equals your retirement bracket.';
        }
      }

      [contribIn, yearsIn, curTaxIn, retTaxIn].forEach(el => el.addEventListener('input', update));
      update();
    