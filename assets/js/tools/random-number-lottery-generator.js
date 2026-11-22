
      document.addEventListener('DOMContentLoaded', () => {
        const minIn = document.getElementById('rng-min');
        const maxIn = document.getElementById('rng-max');
        const countIn = document.getElementById('rng-count');
        const resDiv = document.getElementById('rng-res');
        const btnRun = document.getElementById('btn-rng-run');
        const btnPb = document.getElementById('btn-rng-pb');

        function getRandomInt(min, max) {
          const range = max - min + 1;
          const bytes = new Uint32Array(1);
          window.crypto.getRandomValues(bytes);
          return min + (bytes[0] % range);
        }

        function generate() {
          const min = parseInt(minIn.value) || 1;
          const max = parseInt(maxIn.value) || 100;
          const count = Math.min(50, Math.max(1, parseInt(countIn.value) || 1));

          const nums = [];
          for (let i = 0; i < count; i++) {
            nums.push(getRandomInt(min, max));
          }

          resDiv.innerHTML = nums.map(n => {
            return '<span class="w-12 h-12 rounded-full bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 font-extrabold text-lg flex items-center justify-center shadow-sm">' + n + '</span>';
          }).join('');
        }

        btnRun.addEventListener('click', generate);
        btnPb.addEventListener('click', () => {
          const whites = new Set();
          while (whites.size < 5) whites.add(getRandomInt(1, 69));
          const red = getRandomInt(1, 26);

          const sorted = Array.from(whites).sort((a,b) => a - b);
          resDiv.innerHTML = sorted.map(n => '<span class="w-12 h-12 rounded-full bg-white dark:bg-slate-900 border border-slate-300 font-extrabold text-lg flex items-center justify-center shadow-sm">' + n + '</span>').join('') +
            '<span class="w-12 h-12 rounded-full bg-rose-600 text-white font-extrabold text-lg flex items-center justify-center shadow-sm">' + red + '</span>';
        });

        generate();
      });
    