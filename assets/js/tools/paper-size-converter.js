
      const fmtIn = document.getElementById('pp-format');
      const resMm = document.getElementById('res-pp-mm');
      const resIn = document.getElementById('res-pp-in');
      const resPx = document.getElementById('res-pp-px');

      const sizes = {
        A4: { mmW: 210, mmH: 297 },
        A3: { mmW: 297, mmH: 420 },
        A5: { mmW: 148, mmH: 210 },
        Letter: { inW: 8.5, inH: 11.0 },
        Legal: { inW: 8.5, inH: 14.0 },
        Tabloid: { inW: 11.0, inH: 17.0 },
        B5: { mmW: 176, mmH: 250 },
        C4: { mmW: 229, mmH: 324 }
      };

      function update() {
        const item = sizes[fmtIn.value];
        let mmW = item.mmW || (item.inW * 25.4);
        let mmH = item.mmH || (item.inH * 25.4);
        let inW = item.inW || (item.mmW / 25.4);
        let inH = item.inH || (item.mmH / 25.4);

        const pxW = Math.round((inW * 300));
        const pxH = Math.round((inH * 300));

        resMm.textContent = `${Math.round(mmW)} × ${Math.round(mmH)} mm`;
        resIn.textContent = `${inW.toFixed(2)} × ${inH.toFixed(2)} in`;
        resPx.textContent = `${pxW} × ${pxH} px`;
      }

      fmtIn.addEventListener('change', update);
      update();
    