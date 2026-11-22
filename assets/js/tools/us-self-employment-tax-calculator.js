
      const revIn = document.getElementById('se-revenue');
      const expIn = document.getElementById('se-expenses');
      const brIn = document.getElementById('se-bracket');
      const lblBr = document.getElementById('lbl-se-bracket');

      const resQ = document.getElementById('res-se-quarterly');
      const resNetProf = document.getElementById('res-se-net-profit');
      const resSeTax = document.getElementById('res-se-tax-total');
      const resIncTax = document.getElementById('res-se-income-tax');
      const resAnn = document.getElementById('res-se-annual-tax');

      function update() {
        const rev = parseFloat(revIn.value) || 0;
        const exp = parseFloat(expIn.value) || 0;
        const netProfit = Math.max(0, rev - exp);
        const incBracket = (parseFloat(brIn.value) || 12) / 100;
        lblBr.textContent = (incBracket * 100).toFixed(0) + '%';

        // Schedule SE formula: 92.35% of net profit is subject to SE tax
        const seTaxable = netProfit * 0.9235;
        const socSec = Math.min(seTaxable, 176100) * 0.124;
        const medicare = seTaxable * 0.029;
        const seTax = socSec + medicare;

        // Deduct 50% of SE tax on 1040 Schedule 1
        const seDeduction = seTax * 0.5;
        const taxableForIncome = Math.max(0, netProfit - seDeduction);
        const incomeTax = taxableForIncome * incBracket;

        const totalTax = seTax + incomeTax;
        const quarterly = totalTax / 4;

        const fmt = (n) => '$' + Math.round(n).toLocaleString();

        resQ.textContent = fmt(quarterly);
        resNetProf.textContent = fmt(netProfit);
        resSeTax.textContent = fmt(seTax);
        resIncTax.textContent = fmt(incomeTax);
        resAnn.textContent = fmt(totalTax);
      }

      [revIn, expIn, brIn].forEach(el => el.addEventListener('input', update));
      update();
    