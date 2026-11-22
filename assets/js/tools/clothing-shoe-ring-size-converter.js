
      const tabShoe = document.getElementById('tab-shoe');
      const tabRing = document.getElementById('tab-ring');
      const panShoe = document.getElementById('panel-shoe');
      const panRing = document.getElementById('panel-ring');

      const genIn = document.getElementById('sz-gender');
      const usIn = document.getElementById('sz-us-val');
      const resUk = document.getElementById('res-sz-uk');
      const resEu = document.getElementById('res-sz-eu');
      const resCm = document.getElementById('res-sz-cm');

      const circIn = document.getElementById('ring-circ');
      const resRingUs = document.getElementById('res-ring-us');
      const resRingDiam = document.getElementById('res-ring-diam');

      function updateShoe() {
        const us = parseFloat(usIn.value) || 9;
        const isMen = genIn.value === 'mens';

        let uk = isMen ? us - 0.5 : us - 2.0;
        let eu = isMen ? us + 34 : us + 31.5;
        let cm = isMen ? (us * 0.85) + 19.5 : (us * 0.85) + 18.0;

        resUk.textContent = uk.toFixed(1);
        resEu.textContent = Math.round(eu);
        resCm.textContent = cm.toFixed(1);
      }

      function updateRing() {
        const circ = parseFloat(circIn.value) || 54.4;
        const diam = circ / Math.PI;
        // US ring formula: Size = (Circumference - 49.3) / 2.5 + 5
        let usSize = ((circ - 49.3) / 2.5) + 5;
        usSize = Math.max(3, Math.min(15, usSize));

        resRingUs.textContent = `US Size ${usSize.toFixed(1)}`;
        resRingDiam.textContent = `Inside Diameter: ~${diam.toFixed(1)} mm`;
      }

      tabShoe.addEventListener('click', () => {
        tabShoe.className = 'px-3.5 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 text-white';
        tabRing.className = 'px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300';
        panShoe.classList.remove('hidden');
        panRing.classList.add('hidden');
      });

      tabRing.addEventListener('click', () => {
        tabRing.className = 'px-3.5 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 text-white';
        tabShoe.className = 'px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300';
        panRing.classList.remove('hidden');
        panShoe.classList.add('hidden');
      });

      [genIn, usIn].forEach(el => el.addEventListener('input', updateShoe));
      circIn.addEventListener('input', updateRing);

      updateShoe();
      updateRing();
    