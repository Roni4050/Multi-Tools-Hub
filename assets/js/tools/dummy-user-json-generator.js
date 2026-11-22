
      const countIn = document.getElementById('dum-count');
      const outJson = document.getElementById('dum-json-output');
      const regenBtn = document.getElementById('btn-regen-dum');
      const copyBtn = document.getElementById('btn-copy-dum');

      const firstNames = ['James', 'Emma', 'Liam', 'Olivia', 'Noah', 'Sophia', 'Ethan', 'Isabella', 'Lucas', 'Mia'];
      const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez'];
      const roles = ['Software Engineer', 'Product Designer', 'DevOps Specialist', 'Marketing Lead', 'Data Analyst'];
      const companies = ['Acme Corp', 'Starlight Labs', 'Apex Systems', 'Vanguard Digital', 'Horizon Technologies'];

      function generate() {
        const count = parseInt(countIn.value, 10);
        const users = [];

        for (let i = 1; i <= count; i++) {
          const fn = firstNames[Math.floor(Math.random() * firstNames.length)];
          const ln = lastNames[Math.floor(Math.random() * lastNames.length)];
          const role = roles[Math.floor(Math.random() * roles.length)];
          const comp = companies[Math.floor(Math.random() * companies.length)];
          const email = `${fn.toLowerCase()}.${ln.toLowerCase()}@example.com`;

          users.push({
            id: 1000 + i,
            name: `${fn} ${ln}`,
            email: email,
            role: role,
            company: comp,
            phone: `+1 (555) 01${Math.floor(Math.random() * 90) + 10}`,
            active: Math.random() > 0.2
          });
        }

        outJson.value = JSON.stringify(users, null, 2);
      }

      countIn.addEventListener('change', generate);
      regenBtn.addEventListener('click', generate);

      copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(outJson.value);
        window.showToast?.('Mock user JSON copied!', 'success');
      });

      generate();
    