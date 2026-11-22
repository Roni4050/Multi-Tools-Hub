
      document.addEventListener('DOMContentLoaded', () => {
        const inDist = document.getElementById('fuel-dist');
        const inMpg = document.getElementById('fuel-mpg');
        const inPrice = document.getElementById('fuel-price');
        const inPass = document.getElementById('fuel-passengers');
        const outOne = document.getElementById('fuel-one-val');
        const outRnd = document.getElementById('fuel-round-val');
        const outSpl = document.getElementById('fuel-split-val');

        function calc() {
          const dist = parseFloat(inDist.value) || 0;
          const mpg = parseFloat(inMpg.value) || 1;
          const price = parseFloat(inPrice.value) || 0;
          const pass = Math.max(1, parseInt(inPass.value, 10) || 1);

          const gallonsOneWay = dist / mpg;
          const costOneWay = gallonsOneWay * price;
          const costRoundTrip = costOneWay * 2;
          const costPerPerson = costRoundTrip / pass;

          outOne.textContent = '$' + costOneWay.toFixed(2);
          outRnd.textContent = '$' + costRoundTrip.toFixed(2);
          outSpl.textContent = '$' + costPerPerson.toFixed(2);
        }

        [inDist, inMpg, inPrice, inPass].forEach(el => el.addEventListener('input', calc));
        calc();
      });
    