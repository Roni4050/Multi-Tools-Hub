
      const covIn = document.getElementById('hsa-coverage');
      const empIn = document.getElementById('hsa-employer');
      const catchIn = document.getElementById('hsa-catchup');
      const ytdIn = document.getElementById('hsa-ytd');

      const resRem = document.getElementById('res-hsa-remaining');
      const resSub = document.getElementById('res-hsa-stat-sub');
      const resLim = document.getElementById('res-hsa-limit');
      const resSav = document.getElementById('res-hsa-tax-savings');

      function update() {
        const baseLimit = parseFloat(covIn.value);
        const catchup = parseFloat(catchIn.value);
        const maxLimit = baseLimit + catchup;
        const employer = parseFloat(empIn.value) || 0;
        const ytd = parseFloat(ytdIn.value) || 0;

        const totalContributed = employer + ytd;
        const remaining = Math.max(0, maxLimit - totalContributed);
        const taxSavings = (maxLimit - employer) * 0.22; // ~22% federal bracket savings

        const fmt = (n) => '$' + Math.round(n).toLocaleString();

        resRem.textContent = fmt(remaining);
        resSub.textContent = `Out of ${fmt(maxLimit)} statutory annual limit`;
        resLim.textContent = fmt(maxLimit);
        resSav.textContent = fmt(taxSavings);
      }

      [covIn, empIn, catchIn, ytdIn].forEach(el => el.addEventListener('input', update));
      update();
    