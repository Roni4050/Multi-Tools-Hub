
      const rateIn = document.getElementById('ot-rate');
      const regHrsIn = document.getElementById('ot-reg-hrs');
      const ot15In = document.getElementById('ot-hrs-15');
      const ot20In = document.getElementById('ot-hrs-20');

      const resTot = document.getElementById('res-ot-total-pay');
      const resReg = document.getElementById('res-ot-reg-pay');
      const res15 = document.getElementById('res-ot-15-pay');
      const res20 = document.getElementById('res-ot-20-pay');

      function update() {
        const baseRate = parseFloat(rateIn.value) || 0;
        const regHrs = parseFloat(regHrsIn.value) || 0;
        const ot15Hrs = parseFloat(ot15In.value) || 0;
        const ot20Hrs = parseFloat(ot20In.value) || 0;

        const regPay = regHrs * baseRate;
        const ot15Rate = baseRate * 1.5;
        const ot15Pay = ot15Hrs * ot15Rate;
        const ot20Rate = baseRate * 2.0;
        const ot20Pay = ot20Hrs * ot20Rate;

        const totalPay = regPay + ot15Pay + ot20Pay;

        const fmt = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

        resTot.textContent = fmt(totalPay);
        resReg.textContent = fmt(regPay);
        res15.textContent = `${fmt(ot15Pay)} (${fmt(ot15Rate)}/hr)`;
        res20.textContent = fmt(ot20Pay);
      }

      [rateIn, regHrsIn, ot15In, ot20In].forEach(el => el.addEventListener('input', update));
      update();
    