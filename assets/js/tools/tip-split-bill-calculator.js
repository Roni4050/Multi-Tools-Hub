
      document.addEventListener('DOMContentLoaded', () => {
        const inBill = document.getElementById('tip-bill');
        const inPct = document.getElementById('tip-pct');
        const inPpl = document.getElementById('tip-people');
        const outTip = document.getElementById('tip-amt-val');
        const outTot = document.getElementById('tip-tot-val');
        const outPer = document.getElementById('tip-per-val');

        function calc() {
          const bill = parseFloat(inBill.value) || 0;
          const pct = (parseFloat(inPct.value) || 0) / 100;
          const people = Math.max(1, parseInt(inPpl.value, 10) || 1);

          const tip = bill * pct;
          const total = bill + tip;
          const perPerson = total / people;

          outTip.textContent = '$' + tip.toFixed(2);
          outTot.textContent = '$' + total.toFixed(2);
          outPer.textContent = '$' + perPerson.toFixed(2);
        }

        [inBill, inPct, inPpl].forEach(el => el.addEventListener('input', calc));
        calc();
      });
    