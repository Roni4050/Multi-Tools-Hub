
      document.addEventListener('DOMContentLoaded', () => {
        const inOrig = document.getElementById('disc-orig');
        const inPct = document.getElementById('disc-pct');
        const inCpn = document.getElementById('disc-coupon');
        const outFinal = document.getElementById('disc-final-val');
        const outSaved = document.getElementById('disc-saved-val');

        function calc() {
          const orig = parseFloat(inOrig.value) || 0;
          const p1 = (parseFloat(inPct.value) || 0) / 100;
          const p2 = (parseFloat(inCpn.value) || 0) / 100;

          // Stacked discount
          const afterFirst = orig * (1 - p1);
          const finalPrice = Math.max(0, afterFirst * (1 - p2));
          const totalSaved = orig - finalPrice;
          const effectivePct = orig > 0 ? (totalSaved / orig) * 100 : 0;

          outFinal.textContent = '$' + finalPrice.toFixed(2);
          outSaved.textContent = '$' + totalSaved.toFixed(2) + ' (' + effectivePct.toFixed(1) + '%)';
        }

        [inOrig, inPct, inCpn].forEach(el => el.addEventListener('input', calc));
        calc();
      });
    