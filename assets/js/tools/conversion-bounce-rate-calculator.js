
      document.addEventListener('DOMContentLoaded', () => {
        const inVis = document.getElementById('cr-visitors');
        const inGoal = document.getElementById('cr-goals');
        const inBnc = document.getElementById('cr-bounces');
        const outCr = document.getElementById('cr-rate-val');
        const outBnc = document.getElementById('cr-bounce-val');

        function calc() {
          const vis = parseFloat(inVis.value) || 1;
          const goal = parseFloat(inGoal.value) || 0;
          const bnc = parseFloat(inBnc.value) || 0;

          const cr = (goal / vis) * 100;
          const bounce = (bnc / vis) * 100;

          outCr.textContent = cr.toFixed(2) + '%';
          outBnc.textContent = bounce.toFixed(2) + '%';
        }

        [inVis, inGoal, inBnc].forEach(el => el.addEventListener('input', calc));
        calc();
      });
    