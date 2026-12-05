
      document.addEventListener('DOMContentLoaded', () => {
        const curEl = document.getElementById('epoch-current');
        const btnNow = document.getElementById('btn-epoch-now');
        const input = document.getElementById('ep-in');
        const localEl = document.getElementById('ep-local');
        const utcEl = document.getElementById('ep-utc');
        const relEl = document.getElementById('ep-rel');
        const btnConvert = document.getElementById('btn-ep-to-date');

        function updateCurrent() {
          curEl.textContent = Math.floor(Date.now() / 1000);
        }
        setInterval(updateCurrent, 1000);
        updateCurrent();

        function convert() {
          let val = input.value.trim();
          if (!val) return;
          let num = parseInt(val, 10);
          if (isNaN(num)) return;

          // If 10 digits, convert seconds to ms
          if (val.length <= 10) num *= 1000;

          const date = new Date(num);
          localEl.textContent = date.toLocaleString();
          utcEl.textContent = date.toUTCString();

          const diffSec = Math.round((num - Date.now()) / 1000);
          if (Math.abs(diffSec) < 60) {
            relEl.textContent = (window.MTH_T?window.MTH_T("Just now"):'Just now');
          } else if (diffSec > 0) {
            relEl.textContent = (window.MTH_T?window.MTH_T("In")+" ":'In ') + Math.round(diffSec / 86400) + ' days';
          } else {
            relEl.textContent = Math.round(Math.abs(diffSec) / 86400) + ' days ago';
          }
        }

        btnConvert.addEventListener('click', convert);
        btnNow.addEventListener('click', () => {
          input.value = Math.floor(Date.now() / 1000);
          convert();
        });

        convert();
      });
    