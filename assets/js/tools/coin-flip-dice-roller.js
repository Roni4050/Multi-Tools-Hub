
      document.addEventListener('DOMContentLoaded', () => {
        const coinEl = document.getElementById('coin-graphic');
        const btnFlip = document.getElementById('btn-flip');
        const diceSel = document.getElementById('dice-type');
        const diceRes = document.getElementById('dice-res');
        const btnRoll = document.getElementById('btn-roll');

        btnFlip.addEventListener('click', () => {
          const isHeads = Math.random() < 0.5;
          coinEl.textContent = isHeads ? 'HEADS' : 'TAILS';
          coinEl.className = 'w-24 h-24 rounded-full font-extrabold text-xl flex items-center justify-center mx-auto shadow-md border-4 ' +
            (isHeads ? 'bg-amber-400 text-amber-950 border-amber-300' : 'bg-slate-300 text-slate-900 border-slate-200');
        });

        btnRoll.addEventListener('click', () => {
          const sides = parseInt(diceSel.value);
          const roll = Math.floor(Math.random() * sides) + 1;
          diceRes.textContent = roll;
        });
      });
    