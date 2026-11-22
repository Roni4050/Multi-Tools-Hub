
      const fobIn = document.getElementById('cd-fob');
      const frtIn = document.getElementById('cd-freight');
      const insIn = document.getElementById('cd-ins');
      const tarIn = document.getElementById('cd-tariff');
      const brkIn = document.getElementById('cd-broker');

      const resLanded = document.getElementById('res-cd-landed');
      const resCif = document.getElementById('res-cd-cif');
      const resDuty = document.getElementById('res-cd-duty-fee');
      const resMpf = document.getElementById('res-cd-mpf');

      function update() {
        const fob = parseFloat(fobIn.value) || 0;
        const freight = parseFloat(frtIn.value) || 0;
        const ins = parseFloat(insIn.value) || 0;
        const tariffRate = (parseFloat(tarIn.value) || 0) / 100;
        const broker = parseFloat(brkIn.value) || 0;

        const cif = fob + freight + ins;
        const duty = cif * tariffRate;

        // US Customs MPF (0.3464%, min $31.67, max $614.35)
        let mpf = cif * 0.003464;
        mpf = Math.max(31.67, Math.min(614.35, mpf));

        const landed = cif + duty + mpf + broker;

        const fmt = (n) => '$' + Math.round(n).toLocaleString();

        resLanded.textContent = fmt(landed);
        resCif.textContent = fmt(cif);
        resDuty.textContent = fmt(duty);
        resMpf.textContent = '$' + mpf.toFixed(2);
      }

      [fobIn, frtIn, insIn, tarIn, brkIn].forEach(el => el.addEventListener('input', update));
      update();
    