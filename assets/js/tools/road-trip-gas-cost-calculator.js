
      const milesIn = document.getElementById('rt-miles');
      const mpgIn = document.getElementById('rt-mpg');
      const priceIn = document.getElementById('rt-price');
      const speedIn = document.getElementById('rt-speed');

      const resCost = document.getElementById('res-rt-fuel-cost');
      const resGal = document.getElementById('res-rt-fuel-gal');
      const resDrive = document.getElementById('res-rt-drive-time');
      const resStops = document.getElementById('res-rt-stops');
      const resTotDur = document.getElementById('res-rt-total-duration');

      function update() {
        const miles = parseFloat(milesIn.value) || 0;
        const mpg = parseFloat(mpgIn.value) || 28;
        const price = parseFloat(priceIn.value) || 3.5;
        const speed = parseFloat(speedIn.value) || 65;

        const gallons = mpg > 0 ? miles / mpg : 0;
        const fuelCost = gallons * price;

        const driveHours = speed > 0 ? miles / speed : 0;
        const stopsCount = Math.floor(driveHours / 2.5); // 1 stop every ~2.5 hours
        const stopMinutes = stopsCount * 25; // 25 min break per stop

        const totalMinutes = Math.round((driveHours * 60) + stopMinutes);
        const driveH = Math.floor(driveHours);
        const driveM = Math.round((driveHours - driveH) * 60);

        const totH = Math.floor(totalMinutes / 60);
        const totM = totalMinutes % 60;

        const fmt = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

        resCost.textContent = fmt(fuelCost);
        resGal.textContent = `Requires ~${gallons.toFixed(1)} gallons of fuel`;
        resDrive.textContent = `${driveH}h ${driveM}m`;
        resStops.textContent = `${stopsCount} stops (~${stopMinutes}m break)`;
        resTotDur.textContent = `${totH}h ${totM}m`;
      }

      [milesIn, mpgIn, priceIn, speedIn].forEach(el => el.addEventListener('input', update));
      update();
    