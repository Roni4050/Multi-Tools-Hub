
      document.addEventListener('DOMContentLoaded', () => {
        const fIn = document.getElementById('vc-first');
        const lIn = document.getElementById('vc-last');
        const pIn = document.getElementById('vc-phone');
        const eIn = document.getElementById('vc-email');
        const cIn = document.getElementById('vc-company');
        const uIn = document.getElementById('vc-url');
        const mount = document.getElementById('vcard-qr-mount');

        function generate() {
          const vcard = [
            'BEGIN:VCARD',
            'VERSION:3.0',
            `N:${lIn.value};${fIn.value};;;`,
            `FN:${fIn.value} ${lIn.value}`,
            `ORG:${cIn.value}`,
            `TEL;TYPE=CELL:${pIn.value}`,
            `EMAIL:${eIn.value}`,
            `URL:${uIn.value}`,
            'END:VCARD'
          ].join('\n');

          mount.innerHTML = '';
          new QRCode(mount, {
            text: vcard,
            width: 180,
            height: 180,
            colorDark: '#1e1b4b',
            colorLight: '#ffffff',
            correctLevel: QRCode.CorrectLevel.M
          });
        }

        [fIn, lIn, pIn, eIn, cIn, uIn].forEach(el => el.addEventListener('input', generate));
        generate();
      });
    