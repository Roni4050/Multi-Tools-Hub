
      document.addEventListener('DOMContentLoaded', () => {
        const inCost = document.getElementById('pm-cost');
        const inPrice = document.getElementById('pm-price');
        const outMargin = document.getElementById('pm-margin-val');
        const outMarkup = document.getElementById('pm-markup-val');
        const outProfit = document.getElementById('pm-profit-val');

        function calc() {
          const cost = parseFloat(inCost.value) || 0;
          const price = parseFloat(inPrice.value) || 0;

          const profit = price - cost;
          const margin = price > 0 ? (profit / price) * 100 : 0;
          const markup = cost > 0 ? (profit / cost) * 100 : 0;

          outMargin.textContent = margin.toFixed(2) + '%';
          outMarkup.textContent = markup.toFixed(2) + '%';
          outProfit.textContent = '$' + profit.toFixed(2);
        }

        inCost.addEventListener('input', calc);
        inPrice.addEventListener('input', calc);
        calc();
      });
    