
      document.addEventListener('DOMContentLoaded', () => {
        const inSpend = document.getElementById('ad-spend');
        const inRev = document.getElementById('ad-rev');
        const inClicks = document.getElementById('ad-clicks');
        const inConv = document.getElementById('ad-conv');
        const outRoas = document.getElementById('ad-roas-val');
        const outCpa = document.getElementById('ad-cpa-val');
        const outCpc = document.getElementById('ad-cpc-val');

        function calc() {
          const spend = parseFloat(inSpend.value) || 0;
          const rev = parseFloat(inRev.value) || 0;
          const clicks = parseFloat(inClicks.value) || 1;
          const conv = parseFloat(inConv.value) || 1;

          const roas = spend > 0 ? rev / spend : 0;
          const cpa = conv > 0 ? spend / conv : 0;
          const cpc = clicks > 0 ? spend / clicks : 0;

          outRoas.textContent = roas.toFixed(2) + 'x (' + Math.round(roas * 100) + '%)';
          outCpa.textContent = '$' + cpa.toFixed(2);
          outCpc.textContent = '$' + cpc.toFixed(2);
        }

        [inSpend, inRev, inClicks, inConv].forEach(el => el.addEventListener('input', calc));
        calc();
      });
    