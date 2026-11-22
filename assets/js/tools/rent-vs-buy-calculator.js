
      document.addEventListener('DOMContentLoaded', () => {
        const inPrice = document.getElementById('rvb-price');
        const inRent = document.getElementById('rvb-rent');
        const inApprec = document.getElementById('rvb-apprec');
        const inInvest = document.getElementById('rvb-invest');
        const outBuy = document.getElementById('rvb-buy-net');
        const outRent = document.getElementById('rvb-rent-net');

        function calc() {
          const price = parseFloat(inPrice.value) || 0;
          const rent = parseFloat(inRent.value) || 0;
          const apprec = (parseFloat(inApprec.value) || 0) / 100;
          const invest = (parseFloat(inInvest.value) || 0) / 100;
          const years = 10;

          // Buying calculation (Estimated future value minus maintenance and loan paydown)
          const futureHomeVal = price * Math.pow(1 + apprec, years);
          const equityGained = (futureHomeVal - price * 0.7); // approximate equity

          // Renting calculation (Investing 20% down payment equivalent: price * 0.2)
          const downPayment = price * 0.2;
          const futurePortfolio = downPayment * Math.pow(1 + invest, years);

          outBuy.textContent = '$' + Math.round(equityGained).toLocaleString();
          outRent.textContent = '$' + Math.round(futurePortfolio).toLocaleString();
        }

        [inPrice, inRent, inApprec, inInvest].forEach(el => el.addEventListener('input', calc));
        calc();
      });
    