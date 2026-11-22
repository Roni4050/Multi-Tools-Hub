
      document.addEventListener('DOMContentLoaded', () => {
        const inInit = document.getElementById('ci-init');
        const inMon = document.getElementById('ci-monthly');
        const inRate = document.getElementById('ci-rate');
        const inYrs = document.getElementById('ci-years');
        const outFut = document.getElementById('ci-future-val');
        const outCont = document.getElementById('ci-total-contrib');
        const outInt = document.getElementById('ci-total-interest');

        function calc() {
          const P = parseFloat(inInit.value) || 0;
          const PMT = parseFloat(inMon.value) || 0;
          const r = (parseFloat(inRate.value) || 0) / 100;
          const t = parseFloat(inYrs.value) || 1;
          const n = 12; // monthly compounding

          const months = t * n;
          const monthlyRate = r / n;

          // Compound Principal: P * (1 + r/n)^(nt)
          const fvP = P * Math.pow(1 + monthlyRate, months);
          // Compound Annuity: PMT * [((1 + r/n)^(nt) - 1) / (r/n)]
          const fvPMT = monthlyRate > 0 ? PMT * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) : PMT * months;

          const futureValue = fvP + fvPMT;
          const totalInvested = P + (PMT * months);
          const totalInterest = Math.max(0, futureValue - totalInvested);

          outFut.textContent = '$' + futureValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
          outCont.textContent = '$' + totalInvested.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
          outInt.textContent = '$' + totalInterest.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        }

        [inInit, inMon, inRate, inYrs].forEach(el => el.addEventListener('input', calc));
        calc();
      });
    