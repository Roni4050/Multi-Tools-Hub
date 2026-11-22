
      const birthIn = document.getElementById('k-birth');
      const cutoffIn = document.getElementById('k-cutoff-rule');

      const resYear = document.getElementById('res-k-year');
      const resDesc = document.getElementById('res-k-status-desc');
      const resAge = document.getElementById('res-k-age');
      const resGrad = document.getElementById('res-k-grad');

      function update() {
        const bDate = new Date(birthIn.value);
        if (isNaN(bDate.getTime())) return;

        const birthYear = bDate.getFullYear();
        const [cMonth, cDay] = cutoffIn.value.split('-').map(Number);

        // Kindergarten requires age 5 by cut-off date
        let startYear = birthYear + 5;
        const cutoffDate = new Date(startYear, cMonth - 1, cDay);

        if (bDate > cutoffDate) {
          // Born after cut-off date, enters the following year
          startYear += 1;
        }

        const ageAtCutoff = ((new Date(startYear, cMonth - 1, cDay) - bDate) / (1000 * 60 * 60 * 24 * 365.25)).toFixed(1);
        const gradYear = startYear + 13; // K through 12

        resYear.textContent = `Fall ${startYear}`;
        resDesc.textContent = `Eligible to start kindergarten in Autumn ${startYear}`;
        resAge.textContent = `${ageAtCutoff} years old`;
        resGrad.textContent = `Class of ${gradYear}`;
      }

      [birthIn, cutoffIn].forEach(el => el.addEventListener('input', update));
      update();
    