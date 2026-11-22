
      document.addEventListener('DOMContentLoaded', () => {
        const assets = document.querySelectorAll('.nw-asset');
        const liabs = document.querySelectorAll('.nw-liab');
        const outNet = document.getElementById('nw-total-val');

        function calc() {
          let totalAssets = 0;
          assets.forEach(inp => totalAssets += parseFloat(inp.value) || 0);

          let totalLiabs = 0;
          liabs.forEach(inp => totalLiabs += parseFloat(inp.value) || 0);

          const net = totalAssets - totalLiabs;
          outNet.textContent = '$' + net.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
          outNet.className = net >= 0 ? 'text-4xl sm:text-5xl font-black text-indigo-600 dark:text-indigo-400 mt-1' : 'text-4xl sm:text-5xl font-black text-rose-600 mt-1';
        }

        [...assets, ...liabs].forEach(el => el.addEventListener('input', calc));
        calc();
      });
    