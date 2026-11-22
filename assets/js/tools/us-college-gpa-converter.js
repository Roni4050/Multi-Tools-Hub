
      const modeIn = document.getElementById('gpa-mode');
      const boxPct = document.getElementById('box-gpa-percent');
      const boxLet = document.getElementById('box-gpa-letter');
      const boxTen = document.getElementById('box-gpa-ten');

      const pctIn = document.getElementById('gpa-percent');
      const letIn = document.getElementById('gpa-letter');
      const tenIn = document.getElementById('gpa-ten');

      const resVal = document.getElementById('res-gpa-val');
      const resHonors = document.getElementById('res-gpa-honors');
      const resLet = document.getElementById('res-gpa-let');
      const resStanding = document.getElementById('res-gpa-standing');

      function update() {
        const mode = modeIn.value;
        boxPct.classList.toggle('hidden', mode !== 'percent');
        boxLet.classList.toggle('hidden', mode !== 'letter');
        boxTen.classList.toggle('hidden', mode !== 'ten');

        let gpa = 0;
        let letter = 'F';

        if (mode === 'percent') {
          const p = parseFloat(pctIn.value) || 0;
          if (p >= 93) { gpa = 4.0; letter = 'A'; }
          else if (p >= 90) { gpa = 3.7; letter = 'A-'; }
          else if (p >= 87) { gpa = 3.3; letter = 'B+'; }
          else if (p >= 83) { gpa = 3.0; letter = 'B'; }
          else if (p >= 80) { gpa = 2.7; letter = 'B-'; }
          else if (p >= 77) { gpa = 2.3; letter = 'C+'; }
          else if (p >= 73) { gpa = 2.0; letter = 'C'; }
          else if (p >= 70) { gpa = 1.7; letter = 'C-'; }
          else if (p >= 65) { gpa = 1.0; letter = 'D'; }
          else { gpa = 0.0; letter = 'F'; }
        } else if (mode === 'letter') {
          gpa = parseFloat(letIn.value);
          letter = letIn.options[letIn.selectedIndex].text.split(' ')[0];
        } else {
          const ten = parseFloat(tenIn.value) || 0;
          // Standard WES conversion approximation
          gpa = Math.max(0, Math.min(4.0, (ten / 10) * 4.0));
          if (gpa >= 3.7) letter = 'A';
          else if (gpa >= 3.0) letter = 'B';
          else if (gpa >= 2.0) letter = 'C';
          else letter = 'D';
        }

        resVal.textContent = gpa.toFixed(2);
        resLet.textContent = letter;
        resHonors.textContent = `Letter Equivalent: ${letter} (${gpa >= 3.5 ? 'Dean\'s List Candidate' : gpa >= 3.0 ? 'Good Standing' : 'Satisfactory'})`;
        resStanding.textContent = gpa >= 3.5 ? 'Magna / Cum Laude Tier' : gpa >= 2.0 ? 'Good Standing' : 'Academic Warning';
      }

      [modeIn, pctIn, letIn, tenIn].forEach(el => el.addEventListener('input', update));
      update();
    