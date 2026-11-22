
      document.addEventListener('DOMContentLoaded', () => {
        const ur = document.getElementById('u-r');
        const uw = document.getElementById('u-w');
        const ux = document.getElementById('u-x');
        const gr = document.getElementById('g-r');
        const gw = document.getElementById('g-w');
        const gx = document.getElementById('g-x');
        const or = document.getElementById('o-r');
        const ow = document.getElementById('o-w');
        const ox = document.getElementById('o-x');

        const octalOut = document.getElementById('chmod-octal');
        const symOut = document.getElementById('chmod-sym');
        const cmdOut = document.getElementById('chmod-cmd');
        const btnCopy = document.getElementById('btn-chmod-copy');

        function calc() {
          const u = (ur.checked ? 4 : 0) + (uw.checked ? 2 : 0) + (ux.checked ? 1 : 0);
          const g = (gr.checked ? 4 : 0) + (gw.checked ? 2 : 0) + (gx.checked ? 1 : 0);
          const o = (or.checked ? 4 : 0) + (ow.checked ? 2 : 0) + (ox.checked ? 1 : 0);
          const octal = '' + u + g + o;

          const sym = '-' +
            (ur.checked ? 'r' : '-') + (uw.checked ? 'w' : '-') + (ux.checked ? 'x' : '-') +
            (gr.checked ? 'r' : '-') + (gw.checked ? 'w' : '-') + (gx.checked ? 'x' : '-') +
            (or.checked ? 'r' : '-') + (ow.checked ? 'w' : '-') + (ox.checked ? 'x' : '-');

          octalOut.textContent = octal;
          symOut.textContent = sym;
          cmdOut.value = 'chmod ' + octal + ' myfile';
        }

        document.querySelectorAll('.perm-cb').forEach(cb => cb.addEventListener('change', calc));
        btnCopy.addEventListener('click', () => {
          navigator.clipboard.writeText(cmdOut.value).then(() => {
            if (window.showToast) window.showToast('Command copied!', 'success');
          });
        });

        calc();
      });
    