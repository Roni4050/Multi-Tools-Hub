
      const c1In = document.getElementById('tz-city-1');
      const c2In = document.getElementById('tz-city-2');
      const resultsContainer = document.getElementById('tz-overlap-results');

      function update() {
        const off1 = parseFloat(c1In.value);
        const off2 = parseFloat(c2In.value);
        const diff = off2 - off1;

        let html = '';
        let overlapCount = 0;

        // Iterate through normal 9 AM - 5 PM working hours of city 1
        for (let h = 9; h <= 17; h++) {
          const h2 = (h + diff + 24) % 24;
          // Check if h2 is between 9 AM and 6 PM in location 2
          if (h2 >= 9 && h2 <= 18) {
            overlapCount++;
            const fmt1 = h > 12 ? (h - 12) + ' PM' : h + ' AM';
            const fmt2 = h2 > 12 ? Math.floor(h2 - 12) + ' PM' : Math.floor(h2) + ' AM';
            html += `<div class="p-3 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900/60">
              <span class="text-indigo-600 dark:text-indigo-400 font-bold block">${fmt1}</span>
              <span class="text-slate-500 font-mono text-[11px] block mt-1">${fmt2} colleague</span>
            </div>`;
          }
        }

        if (overlapCount === 0) {
          html = '<div class="col-span-4 p-6 text-center text-xs text-amber-600 italic">No standard 9-5 working overlap. Consider asynchronous updates or early/late compromise calls.</div>';
        }

        resultsContainer.innerHTML = html;
      }

      c1In.addEventListener('change', update);
      c2In.addEventListener('change', update);
      update();
    