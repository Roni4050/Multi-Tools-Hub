
      document.addEventListener('DOMContentLoaded', () => {
        const inL = document.getElementById('cgm-len');
        const inW = document.getElementById('cgm-wid');
        const inD = document.getElementById('cgm-dep');
        const outYds = document.getElementById('cgm-yds-val');
        const out80 = document.getElementById('cgm-80-val');
        const out60 = document.getElementById('cgm-60-val');

        function calc() {
          const l = parseFloat(inL.value) || 0;
          const w = parseFloat(inW.value) || 0;
          const dInches = parseFloat(inD.value) || 0;

          // Convert depth to feet
          const dFeet = dInches / 12;
          const cubicFeet = l * w * dFeet;
          const cubicYards = cubicFeet / 27;

          // Concrete bag coverage (1 cu yd = 45 x 80lb bags or 60 x 60lb bags)
          const bags80 = Math.ceil(cubicYards * 45);
          const bags60 = Math.ceil(cubicYards * 60);

          outYds.textContent = cubicYards.toFixed(2) + ' Yds³';
          out80.textContent = bags80 + ' Bags';
          out60.textContent = bags60 + ' Bags';
        }

        [inL, inW, inD].forEach(el => el.addEventListener('input', calc));
        calc();
      });
    