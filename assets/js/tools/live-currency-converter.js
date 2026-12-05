
      const amtIn = document.getElementById('curr-amount');
      const fromIn = document.getElementById('curr-from');
      const toIn = document.getElementById('curr-to');
      const customRateIn = document.getElementById('curr-custom-rate');
      const resetBtn = document.getElementById('btn-reset-rate');

      const resConv = document.getElementById('res-curr-converted');
      const resRateLbl = document.getElementById('res-curr-rate-label');
      const resRev = document.getElementById('res-curr-reverse');
      const resSpread = document.getElementById('res-curr-spread');
      const timeEl = document.getElementById('curr-timestamp');

      timeEl.textContent = (window.MTH_T?window.MTH_T("Reference Rates (Q1 2026 Baseline)"):'Reference Rates (Q1 2026 Baseline)');

      // Baseline rates relative to USD
      const usdRates = {
        USD: 1.0,
        EUR: 0.92,
        GBP: 0.78,
        JPY: 154.5,
        CAD: 1.38,
        AUD: 1.52,
        CHF: 0.88,
        INR: 84.5
      };

      const symbols = {
        USD: '$', EUR: '€', GBP: '£', JPY: '¥', CAD: 'C$', AUD: 'A$', CHF: 'CHF ', INR: '₹'
      };

      let userOverrodeRate = false;

      function calcBaseRate() {
        const from = fromIn.value;
        const to = toIn.value;
        return usdRates[to] / usdRates[from];
      }

      function update() {
        const amt = parseFloat(amtIn.value) || 0;
        const from = fromIn.value;
        const to = toIn.value;

        let rate = calcBaseRate();
        if (userOverrodeRate && customRateIn.value) {
          rate = parseFloat(customRateIn.value) || rate;
        } else {
          customRateIn.value = rate.toFixed(4);
        }

        const converted = amt * rate;
        const reverseRate = rate > 0 ? 1 / rate : 0;
        const spreadAmount = converted * 0.975; // 2.5% typical card fx fee

        const sym = symbols[to] || '';
        resConv.textContent = `${sym}${converted.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        resRateLbl.textContent = `1 ${from} = ${rate.toFixed(4)} ${to}`;
        resRev.textContent = `1 ${to} = ${reverseRate.toFixed(4)} ${from}`;
        resSpread.textContent = `${sym}${spreadAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} with markup`;
      }

      customRateIn.addEventListener('input', () => {
        userOverrodeRate = true;
        update();
      });

      resetBtn.addEventListener('click', () => {
        userOverrodeRate = false;
        update();
      });

      fromIn.addEventListener('change', () => {
        userOverrodeRate = false;
        update();
      });

      toIn.addEventListener('change', () => {
        userOverrodeRate = false;
        update();
      });

      amtIn.addEventListener('input', update);
      update();
    