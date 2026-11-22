
      const salIn = document.getElementById('s2h-salary');
      const hrsIn = document.getElementById('s2h-hours');
      const wksIn = document.getElementById('s2h-weeks');

      const resHr = document.getElementById('res-s2h-hourly');
      const resWk = document.getElementById('res-s2h-weekly');
      const resBi = document.getElementById('res-s2h-biweekly');
      const resOt = document.getElementById('res-s2h-overtime');

      function update() {
        const sal = parseFloat(salIn.value) || 0;
        const hrs = parseFloat(hrsIn.value) || 40;
        const wks = parseFloat(wksIn.value) || 52;

        const totalHours = hrs * wks;
        const hourly = totalHours > 0 ? sal / totalHours : 0;
        const weekly = hourly * hrs;
        const biweekly = weekly * 2;
        const overtime = hourly * 1.5;

        const fmt = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

        resHr.textContent = fmt(hourly) + ' / hr';
        resWk.textContent = fmt(weekly);
        resBi.textContent = fmt(biweekly);
        resOt.textContent = fmt(overtime) + ' / hr';
      }

      [salIn, hrsIn, wksIn].forEach(el => el.addEventListener('input', update));
      update();
    