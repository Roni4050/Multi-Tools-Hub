
      document.addEventListener('DOMContentLoaded', () => {
        const textIn = document.getElementById('kd-text');
        const totalWordsEl = document.getElementById('kd-total-words');
        const uniqueWordsEl = document.getElementById('kd-unique-words');
        const charsEl = document.getElementById('kd-chars');
        const readTimeEl = document.getElementById('kd-read-time');
        const tableDiv = document.getElementById('kd-table');

        const stopWords = new Set(['the','and','a','to','of','in','is','it','that','you','for','on','with','as','are','this','be','by','at','from','or','your','we','our']);

        function analyze() {
          const raw = textIn.value;
          charsEl.textContent = raw.length;
          const words = raw.toLowerCase().match(/\b[a-z0-9_-]+\b/g) || [];
          totalWordsEl.textContent = words.length;
          readTimeEl.textContent = Math.ceil(words.length / 200) + 'm';

          if (words.length === 0) {
            uniqueWordsEl.textContent = '0';
            tableDiv.innerHTML = '<div class="text-xs text-slate-400 p-2">Enter text above to inspect keyword frequency.</div>';
            return;
          }

          const freq = {};
          words.forEach(w => {
            if (!stopWords.has(w) && w.length > 2) {
              freq[w] = (freq[w] || 0) + 1;
            }
          });

          const entries = Object.entries(freq).sort((a, b) => b[1] - a[1]);
          uniqueWordsEl.textContent = Object.keys(freq).length;

          tableDiv.innerHTML = entries.slice(0, 8).map(([word, count]) => {
            const density = ((count / words.length) * 100).toFixed(1);
            return '<div class="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-800/40 text-xs">' +
              '<span class="font-bold text-slate-800 dark:text-slate-200">' + word + '</span>' +
              '<div class="flex items-center gap-3"><span class="text-slate-500">' + count + 'x</span><strong class="text-indigo-600 dark:text-indigo-400">' + density + '%</strong></div>' +
              '</div>';
          }).join('');
        }

        textIn.addEventListener('input', analyze);
        analyze();
      });
    