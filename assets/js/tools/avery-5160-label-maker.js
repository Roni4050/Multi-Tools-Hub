
      document.addEventListener('DOMContentLoaded', () => {
        document.getElementById('btn-print-avery').addEventListener('click', () => {
          const addr = document.getElementById('av-address').value.trim();
          if (!addr) {
            window.showToast('Please enter address lines first', 'error');
            return;
          }

          const addrHtml = addr.replace(/\n/g, '<br>');
          let labels = '';
          for (let i = 0; i < 30; i++) {
            labels += `<div class="label">${addrHtml}</div>`;
          }

          const printWin = window.open('', '_blank');
          printWin.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
              <title>Avery 5160 Labels (30-Up)</title>
              <style>
                @page { size: letter; margin: 0.5in 0.1875in; }
                body { margin: 0; font-family: sans-serif; font-size: 10pt; }
                .sheet { display: grid; grid-template-columns: repeat(3, 2.625in); grid-auto-rows: 1.0in; column-gap: 0.125in; row-gap: 0; }
                .label { box-sizing: border-box; padding: 0.125in; display: flex; flex-direction: column; justify-content: center; overflow: hidden; line-height: 1.25; }
              </style>
            </head>
            <body>
              <div class="sheet">${labels}</div>
            </body>
            </html>
          `);
          printWin.document.close();
          printWin.focus();
          setTimeout(() => {
            printWin.print();
            printWin.close();
          }, 300);
        });
      });
    