
      const ibIn = document.getElementById('ib-val');
      const bicIn = document.getElementById('bic-val');

      const resStat = document.getElementById('res-ib-status');
      const resCty = document.getElementById('res-ib-country');
      const resChk = document.getElementById('res-ib-check');
      const resBic = document.getElementById('res-bic-status');

      function validateIban(raw) {
        const clean = raw.replace(/[\s-]/g, '').toUpperCase();
        if (clean.length < 5) return { valid: false, err: 'Too short' };

        const country = clean.substring(0, 2);
        if (!/^[A-Z]{2}$/.test(country)) return { valid: false, err: 'Invalid country code' };

        // Rearrange: Move first 4 characters to the end
        const rearranged = clean.substring(4) + clean.substring(0, 4);

        // Convert letters to numbers (A=10, B=11 ... Z=35)
        let numStr = '';
        for (let i = 0; i < rearranged.length; i++) {
          const code = rearranged.charCodeAt(i);
          if (code >= 65 && code <= 90) {
            numStr += (code - 55);
          } else if (code >= 48 && code <= 57) {
            numStr += rearranged[i];
          } else {
            return { valid: false, err: 'Contains invalid characters' };
          }
        }

        // Mod 97 on large numbers using chunking
        let remainder = 0;
        for (let i = 0; i < numStr.length; i += 7) {
          const chunk = remainder + numStr.substring(i, i + 7);
          remainder = parseInt(chunk, 10) % 97;
        }

        return {
          valid: remainder === 1,
          country: country,
          len: clean.length,
          remainder: remainder
        };
      }

      function update() {
        const r = validateIban(ibIn.value);
        if (r.valid) {
          resStat.textContent = (window.MTH_T?window.MTH_T("✓ Valid IBAN"):'✓ Valid IBAN');
          resStat.className = 'text-2xl font-black text-emerald-600 font-mono mt-1';
          resCty.textContent = `Country: ${r.country} (${r.len} characters)`;
          resChk.textContent = (window.MTH_T?window.MTH_T("Passed (MOD-97 Remainder = 1)"):'Passed (MOD-97 Remainder = 1)');
        } else {
          resStat.textContent = (window.MTH_T?window.MTH_T("✕ Invalid IBAN"):'✕ Invalid IBAN');
          resStat.className = 'text-2xl font-black text-rose-600 font-mono mt-1';
          resCty.textContent = r.err || 'Checksum calculation failed';
          resChk.textContent = (window.MTH_T?window.MTH_T("Failed"):'Failed');
        }

        // BIC validation: 8 or 11 characters
        const cleanBic = bicIn.value.replace(/\s/g, '').toUpperCase();
        const bicValid = /^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$/.test(cleanBic);
        resBic.textContent = bicValid ? '✓ Valid BIC / SWIFT' : '✕ Invalid BIC format';
        resBic.className = bicValid ? 'font-mono font-bold text-emerald-600' : 'font-mono font-bold text-rose-500';
      }

      ibIn.addEventListener('input', update);
      bicIn.addEventListener('input', update);
      update();
    