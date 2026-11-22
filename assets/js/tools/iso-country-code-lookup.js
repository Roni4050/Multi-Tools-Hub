
      const searchIn = document.getElementById('iso-search');
      const tbody = document.getElementById('iso-tbody');

      const countries = [
        { name: 'United States', a2: 'US', a3: 'USA', dial: '+1', tld: '.us' },
        { name: 'United Kingdom', a2: 'GB', a3: 'GBR', dial: '+44', tld: '.uk' },
        { name: 'Canada', a2: 'CA', a3: 'CAN', dial: '+1', tld: '.ca' },
        { name: 'Germany', a2: 'DE', a3: 'DEU', dial: '+49', tld: '.de' },
        { name: 'France', a2: 'FR', a3: 'FRA', dial: '+33', tld: '.fr' },
        { name: 'Japan', a2: 'JP', a3: 'JPN', dial: '+81', tld: '.jp' },
        { name: 'Australia', a2: 'AU', a3: 'AUS', dial: '+61', tld: '.au' },
        { name: 'India', a2: 'IN', a3: 'IND', dial: '+91', tld: '.in' },
        { name: 'Brazil', a2: 'BR', a3: 'BRA', dial: '+55', tld: '.br' },
        { name: 'Spain', a2: 'ES', a3: 'ESP', dial: '+34', tld: '.es' },
        { name: 'Italy', a2: 'IT', a3: 'ITA', dial: '+39', tld: '.it' },
        { name: 'Netherlands', a2: 'NL', a3: 'NLD', dial: '+31', tld: '.nl' },
        { name: 'Switzerland', a2: 'CH', a3: 'CHE', dial: '+41', tld: '.ch' },
        { name: 'Singapore', a2: 'SG', a3: 'SGP', dial: '+65', tld: '.sg' },
        { name: 'Mexico', a2: 'MX', a3: 'MEX', dial: '+52', tld: '.mx' }
      ];

      function render(filter = '') {
        const q = filter.toLowerCase().trim();
        const matches = countries.filter(c => 
          c.name.toLowerCase().includes(q) ||
          c.a2.toLowerCase().includes(q) ||
          c.a3.toLowerCase().includes(q) ||
          c.dial.includes(q)
        );

        let html = '';
        matches.forEach(c => {
          html += `<tr class="hover:bg-slate-50 dark:hover:bg-slate-800/50">
            <td class="p-3 font-sans font-bold text-slate-800 dark:text-slate-200">${c.name}</td>
            <td class="p-3 text-indigo-600 font-bold">${c.a2}</td>
            <td class="p-3 text-slate-600 dark:text-slate-400">${c.a3}</td>
            <td class="p-3 text-slate-600 dark:text-slate-400">${c.dial}</td>
            <td class="p-3 text-slate-500">${c.tld}</td>
          </tr>`;
        });

        tbody.innerHTML = html || '<tr><td colspan="5" class="p-4 text-center italic text-slate-400">No matching country code found.</td></tr>';
      }

      searchIn.addEventListener('input', () => render(searchIn.value));
      render();
    