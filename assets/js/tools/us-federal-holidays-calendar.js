
      const yearIn = document.getElementById('fed-hol-year');
      const tbody = document.getElementById('fed-holidays-tbody');

      function getHolidays(year) {
        return [
          { name: "New Year's Day", date: `${year}-01-01`, note: "Standard 3-day weekend" },
          { name: "Martin Luther King Jr. Day", date: getNthDay(year, 0, 1, 3), note: "Guaranteed 3-day weekend (Monday)" },
          { name: "Washington's Birthday (Presidents' Day)", date: getNthDay(year, 1, 1, 3), note: "Guaranteed 3-day weekend (Monday)" },
          { name: "Memorial Day", date: getLastMonday(year, 4), note: "Guaranteed 3-day weekend (Monday)" },
          { name: "Juneteenth National Independence Day", date: `${year}-06-19`, note: "Summer holiday" },
          { name: "Independence Day (4th of July)", date: `${year}-07-04`, note: "Summer holiday" },
          { name: "Labor Day", date: getNthDay(year, 8, 1, 1), note: "Guaranteed 3-day weekend (Monday)" },
          { name: "Columbus Day / Indigenous Peoples' Day", date: getNthDay(year, 9, 1, 2), note: "Guaranteed 3-day weekend (Monday)" },
          { name: "Veterans Day", date: `${year}-11-11`, note: "Fixed statutory date" },
          { name: "Thanksgiving Day", date: getNthDay(year, 10, 4, 4), note: "Take Friday off for 4-day weekend!" },
          { name: "Christmas Day", date: `${year}-12-25`, note: "Winter holiday" }
        ];
      }

      function getNthDay(year, month, dayOfWeek, n) {
        let count = 0;
        for (let d = 1; d <= 31; d++) {
          const dt = new Date(year, month, d);
          if (dt.getDay() === dayOfWeek) {
            count++;
            if (count === n) return dt.toISOString().split('T')[0];
          }
        }
      }

      function getLastMonday(year, month) {
        for (let d = 31; d >= 20; d--) {
          const dt = new Date(year, month, d);
          if (dt.getDay() === 1 && dt.getMonth() === month) {
            return dt.toISOString().split('T')[0];
          }
        }
      }

      function render() {
        const year = parseInt(yearIn.value, 10);
        const list = getHolidays(year);
        const opts = { weekday: 'short', month: 'short', day: 'numeric' };

        let html = '';
        list.forEach(h => {
          const d = new Date(h.date + 'T00:00:00');
          html += `<tr class="hover:bg-slate-50 dark:hover:bg-slate-800/50">
            <td class="p-3 font-bold text-slate-800 dark:text-slate-200">${h.name}</td>
            <td class="p-3 font-mono text-slate-600 dark:text-slate-400">${h.date}</td>
            <td class="p-3 font-semibold text-indigo-600">${d.toLocaleDateString('en-US', opts)}</td>
            <td class="p-3 text-slate-500">${h.note}</td>
          </tr>`;
        });
        tbody.innerHTML = html;
      }

      yearIn.addEventListener('input', render);
      render();
    