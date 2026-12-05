
      const macIn = document.getElementById('mac-input');
      const resCol = document.getElementById('res-mac-colon');
      const resHyp = document.getElementById('res-mac-hyphen');
      const resCis = document.getElementById('res-mac-cisco');
      const resVen = document.getElementById('res-mac-vendor');

      function update() {
        const raw = macIn.value.replace(/[^0-9A-Fa-f]/g, '').toUpperCase();
        if (raw.length < 12) {
          resCol.textContent = (window.MTH_T?window.MTH_T("Incomplete MAC (need 12 hex digits)"):'Incomplete MAC (need 12 hex digits)');
          resHyp.textContent = '---';
          resCis.textContent = '---';
          resVen.textContent = (window.MTH_T?window.MTH_T("Awaiting input"):'Awaiting input');
          return;
        }

        const hex = raw.substring(0, 12);
        const pairs = hex.match(/.{2}/g);
        const col = pairs.join(':');
        const hyp = pairs.join('-');
        const cisc = [hex.substring(0, 4), hex.substring(4, 8), hex.substring(8, 12)].join('.').toLowerCase();

        resCol.textContent = col;
        resHyp.textContent = hyp;
        resCis.textContent = cisc;

        const oui = col.substring(0, 8);
        resVen.textContent = `${oui} (IEEE Registered Vendor Prefix)`;
      }

      macIn.addEventListener('input', update);
      update();
    