
      const fIn = document.getElementById('ov-f');
      const resC = document.getElementById('res-ov-c');
      const resFan = document.getElementById('res-ov-fan');
      const resGas = document.getElementById('res-ov-gas');

      function update() {
        const f = parseFloat(fIn.value) || 350;
        const c = (f - 32) * (5 / 9);
        const fanC = c - 15; // 25°F (~15°C) reduction for convection

        let gas = '-';
        if (f >= 475) gas = '9';
        else if (f >= 450) gas = '8';
        else if (f >= 425) gas = '7';
        else if (f >= 400) gas = '6';
        else if (f >= 375) gas = '5';
        else if (f >= 350) gas = '4';
        else if (f >= 325) gas = '3';
        else if (f >= 300) gas = '2';
        else if (f >= 275) gas = '1';
        else gas = '1/2';

        resC.textContent = Math.round(c) + '°C';
        resFan.textContent = Math.round(fanC) + '°C';
        resGas.textContent = (window.MTH_T?window.MTH_T("Gas")+" ":'Gas ') + gas;
      }

      document.querySelectorAll('.btn-ov').forEach(btn => {
        btn.addEventListener('click', () => {
          fIn.value = btn.dataset.f;
          update();
        });
      });

      fIn.addEventListener('input', update);
      update();
    