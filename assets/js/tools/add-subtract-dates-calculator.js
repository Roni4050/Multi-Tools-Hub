
      document.addEventListener('DOMContentLoaded', () => {
        const startIn = document.getElementById('as-start');
        const opSel = document.getElementById('as-op');
        const amountIn = document.getElementById('as-amount');
        const resEl = document.getElementById('as-result');
        const dayNameEl = document.getElementById('as-dayname');

        startIn.value = new Date().toISOString().split('T')[0];

        function calculate() {
          const d = new Date(startIn.value);
          if (isNaN(d.getTime())) return;
          const days = parseInt(amountIn.value) || 0;
          const mult = opSel.value === 'sub' ? -1 : 1;

          d.setDate(d.getDate() + (days * mult));

          resEl.textContent = d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
          dayNameEl.textContent = d.toLocaleDateString('en-US', { weekday: 'long' });
        }

        [startIn, opSel, amountIn].forEach(el => el.addEventListener('input', calculate));
        calculate();
      });
    