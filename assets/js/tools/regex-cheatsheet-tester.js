
      const presetIn = document.getElementById('reg-presets');
      const patIn = document.getElementById('reg-pattern');
      const strIn = document.getElementById('reg-test-str');
      const display = document.getElementById('reg-matches-display');

      const presets = {
        email: { pat: '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}', test: 'Contact support@example.com or admin@site.io' },
        url: { pat: 'https?:\\/\\/[\\w.-]+(?:\\.[\\w.-]+)+[\\w\\-._~:/?#[\\]@!$&\'()*+,;=]+', test: 'Visit https://google.com or http://localhost:8080' },
        ipv4: { pat: '\\b(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\b', test: 'Primary 192.168.1.1 and gateway 10.0.0.254' },
        hex: { pat: '#(?:[0-9a-fA-F]{3}){1,2}\\b', test: 'Colors #6366f1, #fff, and #000' },
        phone: { pat: '\\(?\\d{3}\\)?[-.\\s]?\\d{3}[-.\\s]?\\d{4}', test: 'Call (555) 123-4567 or 800-555-0199' }
      };

      function update() {
        try {
          const re = new RegExp(patIn.value, 'g');
          const text = strIn.value;
          const matches = text.match(re) || [];

          if (matches.length) {
            display.innerHTML = matches.map(m => `<span class="inline-block px-2 py-1 rounded bg-emerald-100 text-emerald-900 dark:bg-emerald-900/60 dark:text-emerald-200 font-bold mr-2 mb-1">"${m}"</span>`).join('');
          } else {
            display.innerHTML = '<span class="text-slate-400 italic">No matches found.</span>';
          }
        } catch (e) {
          display.innerHTML = `<span class="text-rose-500 font-bold">Regex Syntax Error: ${e.message}</span>`;
        }
      }

      presetIn.addEventListener('change', () => {
        const item = presets[presetIn.value];
        patIn.value = item.pat;
        strIn.value = item.test;
        update();
      });

      patIn.addEventListener('input', update);
      strIn.addEventListener('input', update);
      update();
    