
      document.addEventListener('DOMContentLoaded', () => {
        const inP = document.getElementById('si-p');
        const inR = document.getElementById('si-r');
        const inT = document.getElementById('si-t');
        const outI = document.getElementById('si-interest-val');
        const outTot = document.getElementById('si-total-val');

        function calc() {
          const P = parseFloat(inP.value) || 0;
          const r = (parseFloat(inR.value) || 0) / 100;
          const t = parseFloat(inT.value) || 0;

          const I = P * r * t;
          const total = P + I;

          outI.textContent = '$' + I.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
          outTot.textContent = '$' + total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        }

        [inP, inR, inT].forEach(el => el.addEventListener('input', calc));
        calc();
      });
    