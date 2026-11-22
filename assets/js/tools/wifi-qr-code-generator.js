
      document.addEventListener('DOMContentLoaded', () => {
        const ssidIn = document.getElementById('wifi-ssid');
        const passIn = document.getElementById('wifi-pass');
        const secSelect = document.getElementById('wifi-sec');
        const qrMount = document.getElementById('wifi-qr-mount');
        const prevSsid = document.getElementById('wifi-prev-ssid');
        const prevPass = document.getElementById('wifi-prev-pass');

        function generate() {
          const ssid = ssidIn.value.trim();
          const pass = passIn.value.trim();
          const sec = secSelect.value;

          prevSsid.textContent = ssid || '-';
          prevPass.textContent = pass || '-';
          qrMount.innerHTML = '';

          const wifiStr = `WIFI:T:${sec};S:${ssid};P:${pass};;`;
          new QRCode(qrMount, {
            text: wifiStr,
            width: 180,
            height: 180,
            colorDark: '#0f172a',
            colorLight: '#ffffff',
            correctLevel: QRCode.CorrectLevel.M
          });
        }

        [ssidIn, passIn, secSelect].forEach(el => el.addEventListener('input', generate));
        generate();

        document.getElementById('btn-print-wifi').addEventListener('click', () => {
          const cardHtml = document.getElementById('wifi-card-preview').outerHTML;
          const printWin = window.open('', '_blank');
          printWin.document.write(`
            <!DOCTYPE html><html><head><title>Wi-Fi Access Card</title>
            <style>body { font-family: sans-serif; display: flex; align-items: center; justify-content: center; height: 100vh; margin: 0; }</style>
            </head><body>${cardHtml}</body></html>
          `);
          printWin.document.close();
          printWin.focus();
          setTimeout(() => { printWin.print(); printWin.close(); }, 300);
        });
      });
    