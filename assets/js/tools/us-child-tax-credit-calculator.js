
      const kidsIn = document.getElementById('ctc-kids');
      const otherIn = document.getElementById('ctc-other');
      const agiIn = document.getElementById('ctc-agi');
      const statusIn = document.getElementById('ctc-status');

      const resTot = document.getElementById('res-ctc-total');
      const resMax = document.getElementById('res-ctc-max');
      const resRef = document.getElementById('res-ctc-refundable');
      const resRed = document.getElementById('res-ctc-reduction');

      function update() {
        const kids = parseInt(kidsIn.value, 10) || 0;
        const other = parseInt(otherIn.value, 10) || 0;
        const agi = parseFloat(agiIn.value) || 0;
        const status = statusIn.value;

        const maxCredit = (kids * 2000) + (other * 500);
        const threshold = status === 'married' ? 400000 : 200000;

        let reduction = 0;
        if (agi > threshold) {
          const excess = agi - threshold;
          reduction = Math.ceil(excess / 1000) * 50; // $50 reduction per $1,000 over threshold
        }

        const finalCredit = Math.max(0, maxCredit - reduction);
        const maxRefundable = kids * 1700;

        const fmt = (n) => '$' + Math.round(n).toLocaleString();

        resTot.textContent = fmt(finalCredit);
        resMax.textContent = fmt(maxCredit);
        resRef.textContent = fmt(maxRefundable);
        resRed.textContent = reduction > 0 ? '-' + fmt(reduction) : '$0';
      }

      [kidsIn, otherIn, agiIn, statusIn].forEach(el => el.addEventListener('input', update));
      update();
    