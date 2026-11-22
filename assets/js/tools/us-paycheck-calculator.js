
      const grossIn = document.getElementById('pay-gross');
      const freqIn = document.getElementById('pay-freq');
      const statusIn = document.getElementById('pay-status');
      const stateIn = document.getElementById('pay-state-rate');
      const lblState = document.getElementById('lbl-state-rate');

      const resPeriod = document.getElementById('res-pay-period');
      const resPeriodSub = document.getElementById('res-pay-period-sub');
      const resFed = document.getElementById('res-fed-tax');
      const resSoc = document.getElementById('res-soc-tax');
      const resMed = document.getElementById('res-med-tax');
      const resState = document.getElementById('res-state-tax');
      const resNet = document.getElementById('res-net-annual');

      // 2025 Standard deduction
      const DEDUCTION_SINGLE = 15000;
      const DEDUCTION_MARRIED = 30000;

      function calcFederalTax(taxable, status) {
        if (taxable <= 0) return 0;
        // Simplified IRS brackets
        const brackets = status === 'single' ? [
          { cap: 11925, rate: 0.10 },
          { cap: 48475, rate: 0.12 },
          { cap: 103350, rate: 0.22 },
          { cap: 197300, rate: 0.24 },
          { cap: 250525, rate: 0.32 },
          { cap: 626350, rate: 0.35 },
          { cap: Infinity, rate: 0.37 }
        ] : [
          { cap: 23850, rate: 0.10 },
          { cap: 96950, rate: 0.12 },
          { cap: 206700, rate: 0.22 },
          { cap: 394600, rate: 0.24 },
          { cap: 501050, rate: 0.32 },
          { cap: 751600, rate: 0.35 },
          { cap: Infinity, rate: 0.37 }
        ];

        let tax = 0;
        let prev = 0;
        for (const b of brackets) {
          if (taxable > b.cap) {
            tax += (b.cap - prev) * b.rate;
            prev = b.cap;
          } else {
            tax += (taxable - prev) * b.rate;
            break;
          }
        }
        return tax;
      }

      function update() {
        const gross = parseFloat(grossIn.value) || 0;
        const periods = parseInt(freqIn.value, 10);
        const status = statusIn.value;
        const stateRate = parseFloat(stateIn.value) || 0;
        lblState.textContent = stateRate.toFixed(1) + '%';

        const standardDed = status === 'single' ? DEDUCTION_SINGLE : DEDUCTION_MARRIED;
        const taxable = Math.max(0, gross - standardDed);

        const fedTax = calcFederalTax(taxable, status);
        const socTax = Math.min(gross, 176100) * 0.062; // Social security wage base cap
        const medTax = gross * 0.0145;
        const stateTax = gross * (stateRate / 100);

        const totalTax = fedTax + socTax + medTax + stateTax;
        const netAnnual = Math.max(0, gross - totalTax);
        const netPeriod = netAnnual / periods;

        const fmt = (n) => '$' + Math.round(n).toLocaleString();

        resPeriod.textContent = fmt(netPeriod);
        const freqText = periods === 26 ? 'bi-weekly' : periods === 24 ? 'semi-monthly' : periods === 52 ? 'weekly' : 'monthly';
        resPeriodSub.textContent = `per ${freqText} paycheck`;

        resFed.textContent = fmt(fedTax) + '/yr';
        resSoc.textContent = fmt(socTax) + '/yr';
        resMed.textContent = fmt(medTax) + '/yr';
        resState.textContent = fmt(stateTax) + '/yr';
        resNet.textContent = fmt(netAnnual);
      }

      [grossIn, freqIn, statusIn, stateIn].forEach(el => el.addEventListener('input', update));
      update();
    