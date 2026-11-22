
      const rentIn = document.getElementById('pro-rent');
      const dayIn = document.getElementById('pro-day');
      const monthDaysIn = document.getElementById('pro-month-days');
      const depIn = document.getElementById('pro-deposit');

      const resRent = document.getElementById('res-pro-rent');
      const resDaysSub = document.getElementById('res-pro-days-sub');
      const resDaily = document.getElementById('res-pro-daily');
      const resDep = document.getElementById('res-pro-deposit');
      const resTotal = document.getElementById('res-pro-total');

      function update() {
        const moRent = parseFloat(rentIn.value) || 0;
        const moveDay = parseInt(dayIn.value, 10) || 1;
        const totalDays = parseInt(monthDaysIn.value, 10);
        const deposit = parseFloat(depIn.value) || 0;

        const dailyRate = totalDays > 0 ? moRent / totalDays : 0;
        const billableDays = Math.max(0, totalDays - moveDay + 1);
        const proratedRent = dailyRate * billableDays;
        const totalDue = proratedRent + deposit;

        const fmt = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

        resRent.textContent = fmt(proratedRent);
        resDaysSub.textContent = `Covers ${billableDays} remaining days in month (Day ${moveDay} to ${totalDays})`;
        resDaily.textContent = fmt(dailyRate) + '/day';
        resDep.textContent = fmt(deposit);
        resTotal.textContent = fmt(totalDue);
      }

      [rentIn, dayIn, monthDaysIn, depIn].forEach(el => el.addEventListener('input', update));
      update();
    