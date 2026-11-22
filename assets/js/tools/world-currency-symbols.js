
      const tbody = document.getElementById('curr-sym-tbody');

      const currencies = [
        { sym: '$', name: 'US Dollar', code: 'USD', entity: '&#36;' },
        { sym: '€', name: 'Euro', code: 'EUR', entity: '&euro;' },
        { sym: '£', name: 'British Pound', code: 'GBP', entity: '&pound;' },
        { sym: '¥', name: 'Japanese Yen', code: 'JPY', entity: '&yen;' },
        { sym: '₹', name: 'Indian Rupee', code: 'INR', entity: '&#8377;' },
        { sym: 'C$', name: 'Canadian Dollar', code: 'CAD', entity: 'C&#36;' },
        { sym: 'A$', name: 'Australian Dollar', code: 'AUD', entity: 'A&#36;' },
        { sym: 'CHF', name: 'Swiss Franc', code: 'CHF', entity: 'CHF' },
        { sym: '元', name: 'Chinese Yuan', code: 'CNY', entity: '&#20803;' },
        { sym: '₩', name: 'South Korean Won', code: 'KRW', entity: '&#8361;' },
        { sym: '₿', name: 'Bitcoin', code: 'BTC', entity: '&#8383;' }
      ];

      let html = '';
      currencies.forEach(c => {
        html += `<tr class="hover:bg-slate-50 dark:hover:bg-slate-800/50">
          <td class="p-3 text-lg font-bold text-indigo-600">${c.sym}</td>
          <td class="p-3 font-sans font-semibold text-slate-800 dark:text-slate-200">${c.name}</td>
          <td class="p-3 font-bold">${c.code}</td>
          <td class="p-3 text-slate-500">${c.entity.replace(/&/g, '&amp;')}</td>
          <td class="p-3">
            <button type="button" class="copy-sym px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 font-sans text-xs font-semibold" data-s="${c.sym}">Copy</button>
          </td>
        </tr>`;
      });
      tbody.innerHTML = html;

      tbody.addEventListener('click', (e) => {
        if (e.target.matches('.copy-sym')) {
          navigator.clipboard.writeText(e.target.dataset.s);
          window.showToast?.(`Copied "${e.target.dataset.s}"`, 'success');
        }
      });
    