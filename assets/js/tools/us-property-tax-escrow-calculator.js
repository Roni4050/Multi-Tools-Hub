
      const valIn = document.getElementById('esc-value');
      const rateIn = document.getElementById('esc-tax-rate');
      const insIn = document.getElementById('esc-insurance');
      const hoaIn = document.getElementById('esc-hoa');

      const resMo = document.getElementById('res-esc-monthly');
      const resTaxAnn = document.getElementById('res-esc-tax-ann');
      const resTaxMo = document.getElementById('res-esc-tax-mo');
      const resInsMo = document.getElementById('res-esc-ins-mo');
      const resHoaMo = document.getElementById('res-esc-hoa-mo');

      function update() {
        const val = parseFloat(valIn.value) || 0;
        const rate = (parseFloat(rateIn.value) || 0) / 100;
        const ins = parseFloat(insIn.value) || 0;
        const hoa = parseFloat(hoaIn.value) || 0;

        const annualTax = val * rate;
        const moTax = annualTax / 12;
        const moIns = ins / 12;
        const moHoa = hoa / 12;
        const totalMo = moTax + moIns + moHoa;

        const fmt = (n) => '$' + Math.round(n).toLocaleString();

        resMo.textContent = fmt(totalMo);
        resTaxAnn.textContent = fmt(annualTax) + '/yr';
        resTaxMo.textContent = fmt(moTax) + '/mo';
        resInsMo.textContent = fmt(moIns) + '/mo';
        resHoaMo.textContent = fmt(moHoa) + '/mo';
      }

      [valIn, rateIn, insIn, hoaIn].forEach(el => el.addEventListener('input', update));
      update();
    