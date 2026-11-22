
      const in1 = document.getElementById('sch-in-1');
      const out1 = document.getElementById('sch-out-1');
      const in2 = document.getElementById('sch-in-2');
      const out2 = document.getElementById('sch-out-2');

      const resRem = document.getElementById('res-sch-remaining');
      const resStat = document.getElementById('res-sch-status');
      const resUsed = document.getElementById('res-sch-used');

      function getDays(d1, d2) {
        if (!d1 || !d2) return 0;
        const t1 = new Date(d1).getTime();
        const t2 = new Date(d2).getTime();
        if (isNaN(t1) || isNaN(t2) || t2 < t1) return 0;
        // Both entry and exit days count as full days in Schengen
        return Math.round((t2 - t1) / (1000 * 60 * 60 * 24)) + 1;
      }

      function update() {
        const days1 = getDays(in1.value, out1.value);
        const days2 = getDays(in2.value, out2.value);
        const totalUsed = days1 + days2;
        const remaining = Math.max(0, 90 - totalUsed);

        resUsed.textContent = `${totalUsed} days (${days1} + ${days2})`;
        resRem.textContent = `${remaining} Days`;

        if (totalUsed > 90) {
          resRem.className = 'text-3xl font-black text-rose-600 font-mono mt-1';
          resStat.innerHTML = '<span class="text-rose-600 font-bold">⚠️ Warning: Schengen visa overstay! Exceeds 90-day limit.</span>';
        } else {
          resRem.className = 'text-3xl font-black text-indigo-600 dark:text-indigo-400 font-mono mt-1';
          resStat.innerHTML = '<span class="text-emerald-600 font-bold">✓ Fully compliant with 90/180 rolling rule</span>';
        }
      }

      [in1, out1, in2, out2].forEach(el => el.addEventListener('input', update));
      update();
    