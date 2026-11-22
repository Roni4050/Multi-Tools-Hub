
      const gainIn = document.getElementById('cg-gain');
      const holdIn = document.getElementById('cg-holding');
      const incIn = document.getElementById('cg-income');
      const statIn = document.getElementById('cg-status');

      const resTax = document.getElementById('res-cg-tax');
      const resEff = document.getElementById('res-cg-effective');
      const resNet = document.getElementById('res-cg-net');
      const resSavings = document.getElementById('res-cg-savings');

      function update() {
        const gain = parseFloat(gainIn.value) || 0;
        const isLong = holdIn.value === 'long';
        const income = parseFloat(incIn.value) || 0;
        const status = statIn.value;

        // Long term thresholds 2025 (Single / Married)
        const t0 = status === 'single' ? 47025 : 94050;
        const t15 = status === 'single' ? 518900 : 583750;

        let tax = 0;
        let shortTax = gain * 0.22; // rough marginal ordinary tax

        if (isLong) {
          const totalInc = income + gain;
          if (totalInc <= t0) {
            tax = 0;
          } else if (totalInc <= t15) {
            tax = gain * 0.15;
          } else {
            tax = gain * 0.20;
          }
        } else {
          tax = shortTax;
        }

        const eff = gain > 0 ? ((tax / gain) * 100).toFixed(1) : '0.0';
        const net = Math.max(0, gain - tax);
        const savings = Math.max(0, shortTax - tax);

        const fmt = (n) => '$' + Math.round(n).toLocaleString();

        resTax.textContent = fmt(tax);
        resEff.textContent = `Effective tax rate: ${eff}%`;
        resNet.textContent = fmt(net);
        resSavings.textContent = isLong ? `${fmt(savings)} saved by holding &gt;1 year` : '$0 (Ordinary income rate applies)';
      }

      [gainIn, holdIn, incIn, statIn].forEach(el => el.addEventListener('input', update));
      update();
    