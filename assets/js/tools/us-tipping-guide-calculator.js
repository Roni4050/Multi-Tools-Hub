
      const subIn = document.getElementById('tip-subtotal');
      const splitIn = document.getElementById('tip-split');
      const tipBtns = document.querySelectorAll('.btn-tip-pct');

      const resPerPerson = document.getElementById('res-tip-per-person');
      const resSplitSub = document.getElementById('res-tip-split-sub');
      const resTip = document.getElementById('res-tip-amount');
      const resGrand = document.getElementById('res-tip-grand');

      let currentPct = 20;

      function update() {
        const sub = parseFloat(subIn.value) || 0;
        const people = parseInt(splitIn.value, 10) || 1;
        const tipAmt = sub * (currentPct / 100);
        const grandTotal = sub + tipAmt;
        const perPerson = grandTotal / people;

        const fmt = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

        resPerPerson.textContent = fmt(perPerson);
        resSplitSub.textContent = `Split equally between ${people} ${people === 1 ? 'guest' : 'guests'}`;
        resTip.textContent = fmt(tipAmt);
        resGrand.textContent = fmt(grandTotal);
      }

      tipBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          tipBtns.forEach(b => {
            b.className = 'btn-tip-pct px-2 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800';
          });
          btn.className = 'btn-tip-pct px-2 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white';
          currentPct = parseInt(btn.dataset.p, 10);
          update();
        });
      });

      [subIn, splitIn].forEach(el => el.addEventListener('input', update));
      update();
    