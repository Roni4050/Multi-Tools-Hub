
      document.addEventListener('DOMContentLoaded', () => {
        const wIn = document.getElementById('ar-w');
        const hIn = document.getElementById('ar-h');
        const preset = document.getElementById('ar-preset');
        const ratioOut = document.getElementById('ar-ratio');
        const decOut = document.getElementById('ar-decimal');

        function gcd(a, b) {
          return b === 0 ? a : gcd(b, a % b);
        }

        function calculate() {
          const w = parseInt(wIn.value) || 1920;
          const h = parseInt(hIn.value) || 1080;

          const divisor = gcd(w, h);
          const rW = w / divisor;
          const rH = h / divisor;

          ratioOut.textContent = rW + ':' + rH;
          decOut.textContent = (window.MTH_T?window.MTH_T("Decimal:")+" ":'Decimal: ') + (w / h).toFixed(2) + ':1';
        }

        preset.addEventListener('change', () => {
          const [w, h] = preset.value.split('x').map(Number);
          wIn.value = w;
          hIn.value = h;
          calculate();
        });

        wIn.addEventListener('input', calculate);
        hIn.addEventListener('input', calculate);
        calculate();
      });
    