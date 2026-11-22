
      const colIn = document.getElementById('cb-color');
      const hexIn = document.getElementById('cb-hex');

      const bNorm = document.getElementById('box-norm');
      const bProt = document.getElementById('box-prot');
      const bDeut = document.getElementById('box-deut');
      const bTrit = document.getElementById('box-trit');

      function hexToRgb(hex) {
        let c = hex.replace('#', '');
        if (c.length === 3) c = c.split('').map(x => x + x).join('');
        const num = parseInt(c, 16);
        return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
      }

      function rgbToHex(r, g, b) {
        return '#' + [r, g, b].map(x => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, '0')).join('');
      }

      function update() {
        const hex = colIn.value;
        hexIn.value = hex.toUpperCase();
        const [r, g, b] = hexToRgb(hex);

        bNorm.style.backgroundColor = hex;

        // Machado / Brettel color blindness simulation matrices
        // Protanopia simulation (L-cone absence)
        const pR = 0.56667 * r + 0.43333 * g;
        const pG = 0.55833 * r + 0.44167 * g;
        const pB = 0.24167 * g + 0.75833 * b;
        bProt.style.backgroundColor = rgbToHex(pR, pG, pB);

        // Deuteranopia simulation (M-cone absence)
        const dR = 0.625 * r + 0.375 * g;
        const dG = 0.70 * r + 0.30 * g;
        const dB = 0.30 * g + 0.70 * b;
        bDeut.style.backgroundColor = rgbToHex(dR, dG, dB);

        // Tritanopia simulation (S-cone absence)
        const tR = 0.95 * r + 0.05 * g;
        const tG = 0.43333 * g + 0.56667 * b;
        const tB = 0.475 * g + 0.525 * b;
        bTrit.style.backgroundColor = rgbToHex(tR, tG, tB);
      }

      colIn.addEventListener('input', update);
      hexIn.addEventListener('input', () => {
        if (/^#[0-9A-Fa-f]{6}$/.test(hexIn.value)) {
          colIn.value = hexIn.value;
          update();
        }
      });
      update();
    