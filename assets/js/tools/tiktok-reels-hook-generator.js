
      document.addEventListener('DOMContentLoaded', () => {
        const nicheSelect = document.getElementById('hook-niche');
        const kwInput = document.getElementById('hook-keyword');
        const container = document.getElementById('hook-results-list');

        const hookBank = {
          tech: [
            "Stop doing {TOPIC} like this in 2026.",
            "99% of developers don't know this {TOPIC} feature exists.",
            "If you're still building {TOPIC} manually, watch this.",
            "Here's the tool that replaced 3 engineers on my team.",
            "The biggest mistake people make with {TOPIC}."
          ],
          business: [
            "How I made my first $10,000 using {TOPIC}.",
            "Stop trading time for money. Try this instead.",
            "3 businesses you can launch with $0 and a laptop.",
            "The secret strategy top creators use to monetize {TOPIC}.",
            "Why your current side hustle is wasting your time."
          ],
          education: [
            "Here's the simplest way to understand {TOPIC}.",
            "Learn {TOPIC} in 60 seconds or less.",
            "The 3 rules you need to master before starting {TOPIC}.",
            "Everything you need to know about {TOPIC} summarized.",
            "Why nobody explained {TOPIC} to you like this."
          ],
          controversial: [
            "I'm going to get hate for this, but {TOPIC} is overrated.",
            "Why everything you've been told about {TOPIC} is wrong.",
            "The uncomfortable truth about {TOPIC} nobody talks about.",
            "Why 95% of people fail at {TOPIC} within 30 days."
          ]
        };

        function render() {
          const niche = nicheSelect.value;
          const kw = kwInput.value.trim() || 'this';
          const list = hookBank[niche] || hookBank.tech;

          container.innerHTML = '';
          list.forEach(template => {
            const text = template.replace(/{TOPIC}/g, kw);
            const card = document.createElement('div');
            card.className = 'p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 flex items-center justify-between gap-3';
            card.innerHTML = `
              <span class="text-sm font-semibold text-slate-800 dark:text-slate-200 flex-1">${text}</span>
              <button type="button" class="btn-copy-hook px-3 py-1.5 rounded-lg bg-indigo-600 text-white font-semibold text-xs shadow hover:bg-indigo-700 flex-shrink-0">
                Copy
              </button>
            `;
            card.querySelector('.btn-copy-hook').addEventListener('click', () => {
              window.copyToClipboard(text, 'Hook copied to clipboard!');
            });
            container.appendChild(card);
          });
        }

        nicheSelect.addEventListener('change', render);
        kwInput.addEventListener('input', render);
        render();
      });
    