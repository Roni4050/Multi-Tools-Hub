
      const btnSat = document.getElementById('btn-mode-sat');
      const btnAct = document.getElementById('btn-mode-act');
      const boxSat = document.getElementById('box-inp-sat');
      const boxAct = document.getElementById('box-inp-act');
      const satIn = document.getElementById('inp-sat-val');
      const actIn = document.getElementById('inp-act-val');

      const lblTitle = document.getElementById('lbl-converted-title');
      const resEquiv = document.getElementById('res-test-equiv');
      const resPct = document.getElementById('res-test-percentile');
      const resPctVal = document.getElementById('res-test-pct-val');
      const resTier = document.getElementById('res-test-tier');

      let currentMode = 'sat';

      // Official concordance reference pairs [SAT, ACT, Percentile]
      const concordance = [
        { sat: 1570, act: 36, pct: 99 },
        { sat: 1530, act: 35, pct: 99 },
        { sat: 1490, act: 34, pct: 99 },
        { sat: 1450, act: 33, pct: 98 },
        { sat: 1420, act: 32, pct: 97 },
        { sat: 1390, act: 31, pct: 95 },
        { sat: 1360, act: 30, pct: 91 },
        { sat: 1330, act: 29, pct: 89 },
        { sat: 1300, act: 28, pct: 86 },
        { sat: 1260, act: 27, pct: 83 },
        { sat: 1230, act: 26, pct: 79 },
        { sat: 1200, act: 25, pct: 76 },
        { sat: 1160, act: 24, pct: 71 },
        { sat: 1130, act: 23, pct: 67 },
        { sat: 1100, act: 22, pct: 62 },
        { sat: 1060, act: 21, pct: 57 },
        { sat: 1030, act: 20, pct: 51 },
        { sat: 990, act: 19, pct: 45 },
        { sat: 960, act: 18, pct: 39 },
        { sat: 920, act: 17, pct: 33 }
      ];

      function update() {
        if (currentMode === 'sat') {
          lblTitle.textContent = (window.MTH_T?window.MTH_T("Equivalent ACT Composite"):'Equivalent ACT Composite');
          const s = parseInt(satIn.value, 10) || 1200;
          let match = concordance.find(c => s >= c.sat) || concordance[concordance.length - 1];
          resEquiv.textContent = match.act;
          resPct.textContent = `Top ${match.pct}th National Percentile`;
          resPctVal.textContent = match.pct + '%';
          resTier.textContent = match.pct >= 95 ? 'Ivy / Highly Selective' : match.pct >= 80 ? 'Competitive Selective' : 'State Flagship Average';
        } else {
          lblTitle.textContent = (window.MTH_T?window.MTH_T("Equivalent SAT Score"):'Equivalent SAT Score');
          const a = parseInt(actIn.value, 10) || 25;
          let match = concordance.find(c => a >= c.act) || concordance[concordance.length - 1];
          resEquiv.textContent = match.sat;
          resPct.textContent = `Top ${match.pct}th National Percentile`;
          resPctVal.textContent = match.pct + '%';
          resTier.textContent = match.pct >= 95 ? 'Ivy / Highly Selective' : match.pct >= 80 ? 'Competitive Selective' : 'State Flagship Average';
        }
      }

      btnSat.addEventListener('click', () => {
        currentMode = 'sat';
        btnSat.className = 'px-3 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white';
        btnAct.className = 'px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300';
        boxSat.classList.remove('hidden');
        boxAct.classList.add('hidden');
        update();
      });

      btnAct.addEventListener('click', () => {
        currentMode = 'act';
        btnAct.className = 'px-3 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white';
        btnSat.className = 'px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300';
        boxAct.classList.remove('hidden');
        boxSat.classList.add('hidden');
        update();
      });

      [satIn, actIn].forEach(el => el.addEventListener('input', update));
      update();
    