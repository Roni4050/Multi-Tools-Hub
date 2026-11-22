
      document.addEventListener('DOMContentLoaded', () => {
        const inAmt = document.getElementById('gate-amount');
        const inGate = document.getElementById('gate-choice');
        const outFee = document.getElementById('gate-fee-val');
        const outNet = document.getElementById('gate-net-val');

        function calc() {
          const amt = parseFloat(inAmt.value) || 0;
          const choice = inGate.value;

          let pct = 0.029, fixed = 0.30;
          if (choice === 'paypal') { pct = 0.0349; fixed = 0.49; }
          else if (choice === 'shopify') { pct = 0.026; fixed = 0.30; }
          else if (choice === 'international') { pct = 0.039; fixed = 0.30; }

          const fee = (amt * pct) + fixed;
          const net = Math.max(0, amt - fee);

          outFee.textContent = '$' + fee.toFixed(2);
          outNet.textContent = '$' + net.toFixed(2);
        }

        inAmt.addEventListener('input', calc);
        inGate.addEventListener('change', calc);
        calc();
      });
    