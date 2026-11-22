
      document.addEventListener('DOMContentLoaded', () => {
        const l1 = document.getElementById('kp-1');
        const l2 = document.getElementById('kp-2');
        const l3 = document.getElementById('kp-3');
        const countEl = document.getElementById('kp-count');
        const out = document.getElementById('kp-out');
        const btnRun = document.getElementById('btn-kp-run');
        const btnCopy = document.getElementById('btn-kp-copy');

        function multiply() {
          const a = l1.value.split('\n').map(s => s.trim()).filter(Boolean);
          const b = l2.value.split('\n').map(s => s.trim()).filter(Boolean);
          const c = l3.value.split('\n').map(s => s.trim()).filter(Boolean);

          const combos = [];
          a.forEach(w1 => {
            b.forEach(w2 => {
              if (c.length > 0) {
                c.forEach(w3 => combos.push(w1 + ' ' + w2 + ' ' + w3));
              } else {
                combos.push(w1 + ' ' + w2);
              }
            });
          });

          countEl.textContent = combos.length + ' Total Combinations';
          out.value = combos.join('\n');
        }

        btnRun.addEventListener('click', multiply);
        btnCopy.addEventListener('click', () => {
          if (!out.value) return;
          navigator.clipboard.writeText(out.value).then(() => {
            if (window.showToast) window.showToast('Combinations copied!', 'success');
          });
        });

        multiply();
      });
    