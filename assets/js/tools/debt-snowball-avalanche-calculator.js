
      document.addEventListener('DOMContentLoaded', () => {
        const inTot = document.getElementById('debt-tot');
        const inApr = document.getElementById('debt-apr');
        const inPmt = document.getElementById('debt-pmt');
        const outMo = document.getElementById('debt-months-val');
        const outInt = document.getElementById('debt-int-val');

        function calc() {
          let balance = parseFloat(inTot.value) || 0;
          const apr = (parseFloat(inApr.value) || 0) / 100;
          const monthlyRate = apr / 12;
          const pmt = parseFloat(inPmt.value) || 0;

          if (pmt <= balance * monthlyRate) {
            outMo.textContent = (window.MTH_T?window.MTH_T("Payment too low (Never paid off)"):'Payment too low (Never paid off)');
            outInt.textContent = (window.MTH_T?window.MTH_T("Infinite"):'Infinite');
            return;
          }

          let months = 0;
          let totalInterest = 0;

          while (balance > 0 && months < 360) {
            const interestThisMonth = balance * monthlyRate;
            totalInterest += interestThisMonth;
            const principal = pmt - interestThisMonth;
            balance -= principal;
            months++;
          }

          outMo.textContent = months + ' Months (' + (months / 12).toFixed(1) + ' Yrs)';
          outInt.textContent = '$' + Math.round(totalInterest).toLocaleString();
        }

        [inTot, inApr, inPmt].forEach(el => el.addEventListener('input', calc));
        calc();
      });
    