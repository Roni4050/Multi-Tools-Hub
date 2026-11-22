
      document.addEventListener('DOMContentLoaded', () => {
        const inPrice = document.getElementById('auto-price');
        const inDown = document.getElementById('auto-down');
        const inTrade = document.getElementById('auto-trade');
        const inRate = document.getElementById('auto-rate');
        const inTerm = document.getElementById('auto-term');
        const inTax = document.getElementById('auto-tax');
        const outPmt = document.getElementById('auto-pmt-val');
        const outFin = document.getElementById('auto-fin-val');
        const outInt = document.getElementById('auto-int-val');

        function calc() {
          const price = parseFloat(inPrice.value) || 0;
          const down = parseFloat(inDown.value) || 0;
          const trade = parseFloat(inTrade.value) || 0;
          const apr = (parseFloat(inRate.value) || 0) / 100;
          const term = parseInt(inTerm.value, 10) || 60;
          const taxRate = (parseFloat(inTax.value) || 0) / 100;

          // Tax applies to (Price - Trade-in in most US states)
          const taxable = Math.max(0, price - trade);
          const salesTax = taxable * taxRate;
          const financed = Math.max(0, price + salesTax - down - trade);

          const monthlyRate = apr / 12;
          let pmt = 0;
          if (monthlyRate > 0) {
            pmt = (financed * monthlyRate * Math.pow(1 + monthlyRate, term)) / (Math.pow(1 + monthlyRate, term) - 1);
          } else {
            pmt = financed / term;
          }

          const totalPaid = pmt * term;
          const totalInterest = Math.max(0, totalPaid - financed);

          outPmt.textContent = '$' + pmt.toFixed(2);
          outFin.textContent = '$' + financed.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
          outInt.textContent = '$' + totalInterest.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        }

        [inPrice, inDown, inTrade, inRate, inTerm, inTax].forEach(el => el.addEventListener('input', calc));
        calc();
      });
    