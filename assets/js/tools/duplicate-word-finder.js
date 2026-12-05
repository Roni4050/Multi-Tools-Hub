
      const input = document.getElementById('dup-input');
      const adjCount = document.getElementById('dup-adjacent-count');
      const adjList = document.getElementById('dup-adjacent-list');
      const totalWordsEl = document.getElementById('dup-total-words');
      const freqList = document.getElementById('dup-frequency-list');
      const highlightDisp = document.getElementById('dup-highlight-display');
      const sampleBtn = document.getElementById('btn-dup-sample');

      function analyze() {
        const text = input.value;
        if (!text.trim()) {
          adjCount.textContent = (window.MTH_T?window.MTH_T("0 found"):'0 found');
          adjList.innerHTML = '<span class="text-slate-400 italic">No text entered.</span>';
          freqList.innerHTML = '';
          totalWordsEl.textContent = (window.MTH_T?window.MTH_T("0 total words"):'0 total words');
          highlightDisp.innerHTML = '';
          return;
        }

        const words = text.match(/\b[\w'-]+\b/g) || [];
        totalWordsEl.textContent = `${words.length} total words`;

        // Adjacent duplicates
        const adjacentDups = [];
        for (let i = 0; i < words.length - 1; i++) {
          if (words[i].toLowerCase() === words[i + 1].toLowerCase()) {
            adjacentDups.push(words[i].toLowerCase());
          }
        }

        adjCount.textContent = `${adjacentDups.length} found`;
        if (adjacentDups.length) {
          adjList.innerHTML = adjacentDups.map(w => `<span class="inline-block px-2 py-1 rounded bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200 font-bold mr-1">"${w} ${w}"</span>`).join(' ');
        } else {
          adjList.innerHTML = '<span class="text-emerald-600 dark:text-emerald-400 font-semibold">✓ No double adjacent words found!</span>';
        }

        // Frequency counter
        const freq = {};
        words.forEach(w => {
          const lower = w.toLowerCase();
          if (lower.length > 2) {
            freq[lower] = (freq[lower] || 0) + 1;
          }
        });

        const sorted = Object.entries(freq).filter(([_, count]) => count > 1).sort((a, b) => b[1] - a[1]).slice(0, 15);
        if (sorted.length) {
          freqList.innerHTML = sorted.map(([w, c]) => `<span class="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono">${w}: <b>${c}</b></span>`).join('');
        } else {
          freqList.innerHTML = '<span class="text-slate-400 italic">No repeated words.</span>';
        }

        // Highlight adjacent in text
        let highlighted = text.replace(/\b(\w+)\s+\1\b/gi, (match) => `<mark class="bg-amber-300 dark:bg-amber-500 px-1 rounded font-bold">${match}</mark>`);
        highlightDisp.innerHTML = highlighted.replace(/\n/g, '<br>');
      }

      input.addEventListener('input', analyze);

      sampleBtn.addEventListener('click', () => {
        input.value = 'We went to the the store in order to to buy groceries. The results of the experiment were were completely unexpected, and the the team celebrated enthusiastically.';
        analyze();
      });

      sampleBtn.click();
    