
      const hrsIn = document.getElementById('fl-hours');
      const tzIn = document.getElementById('fl-tz-diff');
      const dirIn = document.getElementById('fl-dir');

      const resRec = document.getElementById('res-fl-recovery-days');
      const resSpd = document.getElementById('res-fl-speed');
      const resLight = document.getElementById('res-fl-light');
      const resMel = document.getElementById('res-fl-melatonin');

      function update() {
        const tz = parseInt(tzIn.value, 10) || 0;
        const isEast = dirIn.value === 'east';

        // Eastward recovery is roughly 1 day per 1.5 time zones; westward is 1 day per 2 time zones
        const recoveryDays = isEast ? (tz / 1.5).toFixed(1) : (tz / 2.0).toFixed(1);

        resRec.textContent = `${recoveryDays} Days`;
        resSpd.textContent = isEast ? `Adapting to +${tz} hr advance (Eastward)` : `Adapting to -${tz} hr delay (Westward)`;

        if (isEast) {
          resLight.textContent = (window.MTH_T?window.MTH_T("Morning sunlight, avoid late screens"):'Morning sunlight, avoid late screens');
          resMel.textContent = (window.MTH_T?window.MTH_T("Take 1-3mg melatonin at 10 PM local"):'Take 1-3mg melatonin at 10 PM local');
        } else {
          resLight.textContent = (window.MTH_T?window.MTH_T("Seek late afternoon sunlight"):'Seek late afternoon sunlight');
          resMel.textContent = (window.MTH_T?window.MTH_T("Only if waking too early at 3 AM"):'Only if waking too early at 3 AM');
        }
      }

      [hrsIn, tzIn, dirIn].forEach(el => el.addEventListener('input', update));
      update();
    