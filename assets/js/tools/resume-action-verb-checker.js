
      const input = document.getElementById('verb-input');
      const strongCount = document.getElementById('stat-strong-verbs');
      const weakCount = document.getElementById('stat-weak-verbs');
      const ratingEl = document.getElementById('stat-verb-rating');
      const display = document.getElementById('verb-highlight-display');
      const sampleBtn = document.getElementById('btn-verb-sample');

      const strongVerbs = new Set([
        'spearheaded', 'orchestrated', 'architected', 'accelerated', 'engineered',
        'automated', 'optimized', 'negotiated', 'streamlined', 'pioneered',
        'generated', 'surpassed', 'mentored', 'delivered', 'formulated', 'expanded'
      ]);

      const weakPhrases = [
        'responsible for', 'worked on', 'helped with', 'assisted in', 'handled', 'duties included'
      ];

      function analyze() {
        const text = input.value;
        if (!text.trim()) {
          strongCount.textContent = '0';
          weakCount.textContent = '0';
          ratingEl.textContent = (window.MTH_T?window.MTH_T("Empty"):'Empty');
          display.innerHTML = '<span class="text-slate-400 italic">No text analyzed yet.</span>';
          return;
        }

        let strongFound = 0;
        let weakFound = 0;

        let marked = text;

        weakPhrases.forEach(wp => {
          const re = new RegExp('\\b' + wp + '\\b', 'gi');
          const m = text.match(re);
          if (m) weakFound += m.length;
          marked = marked.replace(re, '<mark class="bg-amber-200 text-amber-900 px-1 rounded font-bold">$& (Weak Phrase)</mark>');
        });

        const words = text.toLowerCase().match(/\b[a-z]+\b/g) || [];
        words.forEach(w => {
          if (strongVerbs.has(w)) strongFound++;
        });

        strongVerbs.forEach(sv => {
          const re = new RegExp('\\b' + sv + '\\b', 'gi');
          marked = marked.replace(re, '<mark class="bg-emerald-200 text-emerald-900 px-1 rounded font-bold">$& ✓</mark>');
        });

        strongCount.textContent = strongFound;
        weakCount.textContent = weakFound;

        if (strongFound >= 3 && weakFound === 0) {
          ratingEl.textContent = (window.MTH_T?window.MTH_T("Executive Tier 🌟"):'Executive Tier 🌟');
          ratingEl.className = 'text-sm font-bold text-emerald-600 mt-2 block';
        } else if (weakFound > 0) {
          ratingEl.textContent = (window.MTH_T?window.MTH_T("Replace Weak Phrases"):'Replace Weak Phrases');
          ratingEl.className = 'text-sm font-bold text-amber-600 mt-2 block';
        } else {
          ratingEl.textContent = (window.MTH_T?window.MTH_T("Good Start"):'Good Start');
          ratingEl.className = 'text-sm font-bold text-indigo-600 mt-2 block';
        }

        display.innerHTML = marked.replace(/\n/g, '<br>');
      }

      input.addEventListener('input', analyze);

      sampleBtn.addEventListener('click', () => {
        input.value = '• Spearheaded migration of monolithic database to cloud infrastructure, reducing latency by 45%.\n• Was responsible for coordinating weekly sprint planning meetings with stakeholders.\n• Architected automated CI/CD deployment pipelines that accelerated shipping cycles.\n• Helped with customer onboarding and handled support tickets.';
        analyze();
      });

      sampleBtn.click();
    