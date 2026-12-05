
      document.addEventListener('DOMContentLoaded', () => {
        const eventSel = document.getElementById('pace-event');
        const hrsIn = document.getElementById('pace-hrs');
        const minsIn = document.getElementById('pace-mins');
        const unitSel = document.getElementById('pace-unit');
        const paceOut = document.getElementById('pace-res');
        const speedOut = document.getElementById('pace-speed');

        function calculate() {
          const km = parseFloat(eventSel.value);
          const hrs = parseFloat(hrsIn.value) || 0;
          const mins = parseFloat(minsIn.value) || 0;
          const totalMins = (hrs * 60) + mins;
          if (totalMins <= 0 || km <= 0) return;

          const isMile = unitSel.value === 'mi';
          const dist = isMile ? (km * 0.621371) : km;
          const pacePerUnit = totalMins / dist;

          const pMins = Math.floor(pacePerUnit);
          const pSecs = Math.round((pacePerUnit - pMins) * 60);

          paceOut.textContent = pMins + ':' + (pSecs < 10 ? '0' : '') + pSecs + (isMile ? ' min/mile' : ' min/km');

          const speed = (dist / (totalMins / 60)).toFixed(2);
          speedOut.textContent = (window.MTH_T?window.MTH_T("Average Speed:")+" ":'Average Speed: ') + speed + (isMile ? ' mph' : ' km/h');
        }

        [eventSel, hrsIn, minsIn, unitSel].forEach(el => el.addEventListener('input', calculate));
        calculate();
      });
    