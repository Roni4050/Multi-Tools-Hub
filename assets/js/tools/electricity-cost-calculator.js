
      document.addEventListener('DOMContentLoaded', () => {
        const inW = document.getElementById('el-watt');
        const inH = document.getElementById('el-hours');
        const inR = document.getElementById('el-kwh-rate');
        const outD = document.getElementById('el-daily-val');
        const outM = document.getElementById('el-month-val');
        const outY = document.getElementById('el-year-val');

        function calc() {
          const watts = parseFloat(inW.value) || 0;
          const hours = parseFloat(inH.value) || 0;
          const rate = parseFloat(inR.value) || 0;

          const dailyKwh = (watts * hours) / 1000;
          const dailyCost = dailyKwh * rate;
          const monthlyCost = dailyCost * 30;
          const annualCost = dailyCost * 365;

          outD.textContent = '$' + dailyCost.toFixed(2);
          outM.textContent = '$' + monthlyCost.toFixed(2);
          outY.textContent = '$' + annualCost.toFixed(2);
        }

        [inW, inH, inR].forEach(el => el.addEventListener('input', calc));
        calc();
      });
    