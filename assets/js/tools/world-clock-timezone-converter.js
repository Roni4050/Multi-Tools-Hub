
      document.addEventListener('DOMContentLoaded', () => {
        const timeIn = document.getElementById('wc-time');
        const cardsDiv = document.getElementById('wc-cards');

        const zones = [
          { city: 'San Francisco (PT)', tz: 'America/Los_Angeles' },
          { city: 'New York (ET)', tz: 'America/New_York' },
          { city: 'London (GMT/BST)', tz: 'Europe/London' },
          { city: 'Dubai (GST)', tz: 'Asia/Dubai' },
          { city: 'Tokyo (JST)', tz: 'Asia/Tokyo' },
          { city: 'Sydney (AEST)', tz: 'Australia/Sydney' }
        ];

        function render() {
          const [hrs, mins] = timeIn.value.split(':').map(Number);
          const baseDate = new Date();
          baseDate.setHours(hrs, mins, 0, 0);

          cardsDiv.innerHTML = zones.map(z => {
            const timeStr = baseDate.toLocaleTimeString('en-US', { timeZone: z.tz, hour: '2-digit', minute: '2-digit', hour12: true });
            return '<div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">' +
              '<span class="text-xs font-bold uppercase tracking-wider text-slate-500">' + z.city + '</span>' +
              '<div class="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400 mt-1 font-mono">' + timeStr + '</div>' +
              '</div>';
          }).join('');
        }

        timeIn.addEventListener('input', render);
        render();
      });
    