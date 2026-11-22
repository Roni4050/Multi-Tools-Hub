
      document.addEventListener('DOMContentLoaded', () => {
        const inL = document.getElementById('pw-len');
        const inW = document.getElementById('pw-wid');
        const inH = document.getElementById('pw-height');
        const inOp = document.getElementById('pw-openings');
        const outSq = document.getElementById('pw-sqft-val');
        const outGal = document.getElementById('pw-gallons-val');
        const outRoll = document.getElementById('pw-rolls-val');

        function calc() {
          const l = parseFloat(inL.value) || 0;
          const w = parseFloat(inW.value) || 0;
          const h = parseFloat(inH.value) || 0;
          const openings = parseInt(inOp.value, 10) || 0;

          const perimeter = 2 * (l + w);
          const grossWallArea = perimeter * h;
          // Approximate 20 sq ft per standard door/window opening
          const netWallArea = Math.max(0, grossWallArea - (openings * 20));

          // 1 gallon covers approx 350 sq ft (1 coat) -> 175 sq ft for 2 coats
          const gallons2Coats = (netWallArea * 2) / 350;
          // Standard wallpaper roll covers approx 50-55 sq ft usable
          const rolls = Math.ceil(netWallArea / 50);

          outSq.textContent = Math.round(netWallArea) + ' Sq Ft';
          outGal.textContent = gallons2Coats.toFixed(1) + ' Gal';
          outRoll.textContent = rolls + ' Rolls';
        }

        [inL, inW, inH, inOp].forEach(el => el.addEventListener('input', calc));
        calc();
      });
    