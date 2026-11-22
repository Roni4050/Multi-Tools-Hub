
      const priceIn = document.getElementById('cap-price');
      const rentIn = document.getElementById('cap-rent');
      const vacIn = document.getElementById('cap-vacancy');
      const expIn = document.getElementById('cap-expenses');

      const resCap = document.getElementById('res-cap-rate');
      const resSub = document.getElementById('res-cap-noi-sub');
      const resGross = document.getElementById('res-cap-gross-rent');
      const resYield = document.getElementById('res-cap-gross-yield');
      const resNoi = document.getElementById('res-cap-noi');

      function update() {
        const price = parseFloat(priceIn.value) || 0;
        const moRent = parseFloat(rentIn.value) || 0;
        const vacancy = (parseFloat(vacIn.value) || 0) / 100;
        const expenses = parseFloat(expIn.value) || 0;

        const grossAnnualRent = moRent * 12;
        const effectiveGross = grossAnnualRent * (1 - vacancy);
        const noi = Math.max(0, effectiveGross - expenses);

        const capRate = price > 0 ? (noi / price) * 100 : 0;
        const grossYield = price > 0 ? (grossAnnualRent / price) * 100 : 0;

        const fmt = (n) => '$' + Math.round(n).toLocaleString();

        resCap.textContent = capRate.toFixed(2) + '%';
        resSub.textContent = `Net Operating Income: ${fmt(noi)}/yr`;
        resGross.textContent = fmt(grossAnnualRent) + '/yr';
        resYield.textContent = grossYield.toFixed(2) + '%';
        resNoi.textContent = fmt(noi) + '/yr';
      }

      [priceIn, rentIn, vacIn, expIn].forEach(el => el.addEventListener('input', update));
      update();
    