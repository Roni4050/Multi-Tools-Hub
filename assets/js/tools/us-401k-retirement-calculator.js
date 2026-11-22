
      const ageIn = document.getElementById('k-age');
      const retAgeIn = document.getElementById('k-ret-age');
      const salaryIn = document.getElementById('k-salary');
      const balanceIn = document.getElementById('k-balance');
      const contribIn = document.getElementById('k-contrib');
      const matchIn = document.getElementById('k-match');
      const returnIn = document.getElementById('k-return');
      const lblReturn = document.getElementById('lbl-k-return');

      const resTotal = document.getElementById('res-k-total');
      const resYears = document.getElementById('res-k-years-sub');
      const resEmployee = document.getElementById('res-k-employee');
      const resEmployer = document.getElementById('res-k-employer');
      const resGrowth = document.getElementById('res-k-growth');

      function update() {
        const curAge = parseInt(ageIn.value, 10) || 30;
        const retAge = parseInt(retAgeIn.value, 10) || 65;
        const salary = parseFloat(salaryIn.value) || 0;
        const initBalance = parseFloat(balanceIn.value) || 0;
        const contribPct = (parseFloat(contribIn.value) || 0) / 100;
        const matchPct = (parseFloat(matchIn.value) || 0) / 100;
        const rate = (parseFloat(returnIn.value) || 7) / 100;
        lblReturn.textContent = (rate * 100).toFixed(1) + '%';

        const years = Math.max(1, retAge - curAge);
        const annualEmployee = salary * contribPct;
        const annualEmployer = salary * matchPct;
        const totalAnnualContrib = annualEmployee + annualEmployer;

        let balance = initBalance;
        let totalEmployeeContrib = 0;
        let totalEmployerContrib = 0;

        for (let y = 0; y < years; y++) {
          balance = balance * (1 + rate) + totalAnnualContrib;
          totalEmployeeContrib += annualEmployee;
          totalEmployerContrib += annualEmployer;
        }

        const totalContributed = initBalance + totalEmployeeContrib + totalEmployerContrib;
        const totalGrowth = Math.max(0, balance - totalContributed);

        const fmt = (n) => '$' + Math.round(n).toLocaleString();

        resTotal.textContent = fmt(balance);
        resYears.textContent = `across ${years} years of compounding (Age ${curAge} → ${retAge})`;
        resEmployee.textContent = fmt(totalEmployeeContrib + initBalance);
        resEmployer.textContent = fmt(totalEmployerContrib);
        resGrowth.textContent = fmt(totalGrowth);
      }

      [ageIn, retAgeIn, salaryIn, balanceIn, contribIn, matchIn, returnIn].forEach(el => el.addEventListener('input', update));
      update();
    