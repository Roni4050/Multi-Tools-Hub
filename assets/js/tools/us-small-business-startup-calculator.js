
      const legalIn = document.getElementById('sb-legal');
      const equipIn = document.getElementById('sb-equip');
      const invIn = document.getElementById('sb-inv');
      const brandIn = document.getElementById('sb-brand');
      const moIn = document.getElementById('sb-monthly');
      const mosIn = document.getElementById('sb-months');

      const resTot = document.getElementById('res-sb-total');
      const resSub = document.getElementById('res-sb-runway-sub');
      const resOne = document.getElementById('res-sb-onetime');
      const resWork = document.getElementById('res-sb-working');

      function update() {
        const legal = parseFloat(legalIn.value) || 0;
        const equip = parseFloat(equipIn.value) || 0;
        const inv = parseFloat(invIn.value) || 0;
        const brand = parseFloat(brandIn.value) || 0;

        const oneTime = legal + equip + inv + brand;
        const monthly = parseFloat(moIn.value) || 0;
        const months = parseInt(mosIn.value, 10);
        const workingCap = monthly * months;
        const total = oneTime + workingCap;

        const fmt = (n) => '$' + Math.round(n).toLocaleString();

        resTot.textContent = fmt(total);
        resSub.textContent = `Includes ${months} months of operational cash buffer`;
        resOne.textContent = fmt(oneTime);
        resWork.textContent = fmt(workingCap);
      }

      [legalIn, equipIn, invIn, brandIn, moIn, mosIn].forEach(el => el.addEventListener('input', update));
      update();
    