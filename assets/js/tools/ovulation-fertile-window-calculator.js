
      document.addEventListener('DOMContentLoaded', () => {
        const lmpIn = document.getElementById('ov-lmp');
        const cycleIn = document.getElementById('ov-cycle');
        const dayOut = document.getElementById('ov-day');
        const winOut = document.getElementById('ov-window');

        lmpIn.value = new Date().toISOString().split('T')[0];

        function calculate() {
          const lmp = new Date(lmpIn.value);
          const cycle = parseInt(cycleIn.value) || 28;
          if (isNaN(lmp.getTime())) return;

          // Ovulation typically occurs 14 days before next period: cycle - 14
          const ovOffset = cycle - 14;
          const ovDate = new Date(lmp.getTime() + (ovOffset * 24 * 60 * 60 * 1000));

          // Fertile window: 5 days prior to ovulation through ovulation day
          const startFertile = new Date(ovDate.getTime() - (5 * 24 * 60 * 60 * 1000));

          dayOut.textContent = ovDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
          winOut.textContent = startFertile.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ' - ' + ovDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        }

        lmpIn.addEventListener('input', calculate);
        cycleIn.addEventListener('input', calculate);
        calculate();
      });
    