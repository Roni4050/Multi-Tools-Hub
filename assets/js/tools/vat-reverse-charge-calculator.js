
      const netIn = document.getElementById('vat-net');
      const ctyIn = document.getElementById('vat-country');
      const b2bIn = document.getElementById('vat-is-b2b');

      const resGross = document.getElementById('res-vat-gross');
      const resNote = document.getElementById('res-vat-note');
      const resTax = document.getElementById('res-vat-tax');
      const resClause = document.getElementById('res-vat-clause');

      function update() {
        const net = parseFloat(netIn.value) || 0;
        const rate = parseFloat(ctyIn.value);
        const isB2B = b2bIn.checked;

        const fmt = (n) => '€' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

        if (isB2B) {
          resGross.textContent = fmt(net);
          resTax.textContent = fmt(0);
          resNote.textContent = (window.MTH_T?window.MTH_T("0% VAT applied under Reverse Charge"):'0% VAT applied under Reverse Charge');
          resClause.textContent = (window.MTH_T?window.MTH_T("\"VAT reverse charge applies according to Art. 196 EU VAT Directive\""):'"VAT reverse charge applies according to Art. 196 EU VAT Directive"');
        } else {
          const tax = net * rate;
          const gross = net + tax;
          resGross.textContent = fmt(gross);
          resTax.textContent = fmt(tax);
          resNote.textContent = `Includes ${(rate * 100).toFixed(0)}% standard B2C VAT`;
          resClause.textContent = (window.MTH_T?window.MTH_T("Standard domestic destination VAT"):'Standard domestic destination VAT');
        }
      }

      [netIn, ctyIn, b2bIn].forEach(el => el.addEventListener('input', update));
      update();
    