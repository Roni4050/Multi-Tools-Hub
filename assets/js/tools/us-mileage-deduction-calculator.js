
      const milesIn = document.getElementById('mil-miles');
      const purpIn = document.getElementById('mil-purpose');
      const brIn = document.getElementById('mil-bracket');
      const lblBr = document.getElementById('lbl-mil-bracket');

      const resDed = document.getElementById('res-mil-deduction');
      const resRate = document.getElementById('res-mil-rate');
      const resSav = document.getElementById('res-mil-cash-savings');

      function update() {
        const miles = parseFloat(milesIn.value) || 0;
        const rate = parseFloat(purpIn.value);
        const bracket = (parseFloat(brIn.value) || 22) / 100;
        lblBr.textContent = (bracket * 100).toFixed(0) + '%';

        const totalDeduction = miles * rate;
        const cashSavings = totalDeduction * bracket;

        const fmt = (n) => '$' + Math.round(n).toLocaleString();

        resDed.textContent = fmt(totalDeduction);
        resRate.textContent = `$${rate.toFixed(2)}/mile`;
        resSav.textContent = fmt(cashSavings);
      }

      [milesIn, purpIn, brIn].forEach(el => el.addEventListener('input', update));
      update();
    