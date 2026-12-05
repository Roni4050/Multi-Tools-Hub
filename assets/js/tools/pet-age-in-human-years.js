
      const specIn = document.getElementById('pet-species');
      const yrIn = document.getElementById('pet-years');

      const resHum = document.getElementById('res-pet-human-age');
      const resStage = document.getElementById('res-pet-stage');
      const resVet = document.getElementById('res-pet-vet-stage');
      const resSenior = document.getElementById('res-pet-senior-age');

      function update() {
        const spec = specIn.value;
        const years = parseFloat(yrIn.value) || 1;

        let humanAge = 0;

        if (spec === 'cat') {
          // AAHA Feline: Year 1 = 15, Year 2 = 24, +4 years per year after
          if (years <= 1) humanAge = years * 15;
          else if (years <= 2) humanAge = 15 + ((years - 1) * 9);
          else humanAge = 24 + ((years - 2) * 4);
          resSenior.textContent = (window.MTH_T?window.MTH_T("Begins at ~10 years"):'Begins at ~10 years');
        } else if (spec === 'dog-small') {
          // Small dogs
          if (years <= 1) humanAge = 15;
          else if (years <= 2) humanAge = 24;
          else humanAge = 24 + ((years - 2) * 4);
          resSenior.textContent = (window.MTH_T?window.MTH_T("Begins at ~10-11 years"):'Begins at ~10-11 years');
        } else if (spec === 'dog-med') {
          if (years <= 1) humanAge = 15;
          else if (years <= 2) humanAge = 24;
          else humanAge = 24 + ((years - 2) * 5);
          resSenior.textContent = (window.MTH_T?window.MTH_T("Begins at ~8-9 years"):'Begins at ~8-9 years');
        } else if (spec === 'dog-large') {
          if (years <= 1) humanAge = 14;
          else if (years <= 2) humanAge = 22;
          else humanAge = 22 + ((years - 2) * 6);
          resSenior.textContent = (window.MTH_T?window.MTH_T("Begins at ~7 years"):'Begins at ~7 years');
        } else {
          // Giant dog
          if (years <= 1) humanAge = 12;
          else if (years <= 2) humanAge = 22;
          else humanAge = 22 + ((years - 2) * 8);
          resSenior.textContent = (window.MTH_T?window.MTH_T("Begins at ~5-6 years"):'Begins at ~5-6 years');
        }

        resHum.textContent = Math.round(humanAge) + ' Years Old';

        let stage = 'Adult';
        if (humanAge < 18) stage = 'Puppy / Adolescent';
        else if (humanAge >= 56) stage = 'Senior / Geriatric';
        else stage = 'Mature Adult';

        resStage.textContent = `Life Stage: ${stage}`;
        resVet.textContent = stage;
      }

      [specIn, yrIn].forEach(el => el.addEventListener('input', update));
      update();
    