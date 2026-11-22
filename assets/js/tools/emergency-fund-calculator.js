
      document.addEventListener('DOMContentLoaded', () => {
        const inputs = document.querySelectorAll('.ef-inp');
        const out3 = document.getElementById('ef-3m');
        const out6 = document.getElementById('ef-6m');
        const out12 = document.getElementById('ef-12m');

        function calc() {
          let monthlyEssential = 0;
          inputs.forEach(inp => monthlyEssential += parseFloat(inp.value) || 0);

          out3.textContent = '$' + (monthlyEssential * 3).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
          out6.textContent = '$' + (monthlyEssential * 6).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
          out12.textContent = '$' + (monthlyEssential * 12).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        }

        inputs.forEach(el => el.addEventListener('input', calc));
        calc();
      });
    