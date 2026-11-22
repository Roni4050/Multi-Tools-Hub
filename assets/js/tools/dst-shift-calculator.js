
      const yearIn = document.getElementById('dst-year');
      const resSpring = document.getElementById('res-dst-spring');
      const resFall = document.getElementById('res-dst-fall');

      function getNthSunday(year, month, n) {
        let count = 0;
        for (let day = 1; day <= 31; day++) {
          const d = new Date(year, month, day);
          if (d.getDay() === 0) {
            count++;
            if (count === n) return d;
          }
        }
        return null;
      }

      function update() {
        const year = parseInt(yearIn.value, 10);
        // Spring: 2nd Sunday in March (month 2)
        const springDate = getNthSunday(year, 2, 2);
        // Fall: 1st Sunday in November (month 10)
        const fallDate = getNthSunday(year, 10, 1);

        const opts = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        resSpring.textContent = `${springDate.toLocaleDateString('en-US', opts)} at 2:00 AM`;
        resFall.textContent = `${fallDate.toLocaleDateString('en-US', opts)} at 2:00 AM`;
      }

      yearIn.addEventListener('input', update);
      update();
    