
      const pctIn = document.getElementById('grd-percent');
      const passIn = document.getElementById('grd-pass-slider');
      const lblPass = document.getElementById('lbl-grd-pass');

      const resLet = document.getElementById('res-grd-letter');
      const resDesc = document.getElementById('res-grd-desc');
      const resGpa = document.getElementById('res-grd-gpa');
      const resStatus = document.getElementById('res-grd-status');

      function update() {
        const p = parseFloat(pctIn.value) || 0;
        const passThreshold = parseFloat(passIn.value);
        lblPass.textContent = passThreshold + '%';

        let letter = 'F';
        let gpa = 0.0;
        let desc = 'Failing';

        if (p >= 97) { letter = 'A+'; gpa = 4.0; desc = 'Superior / Near Perfect'; }
        else if (p >= 93) { letter = 'A'; gpa = 4.0; desc = 'Excellent Performance'; }
        else if (p >= 90) { letter = 'A-'; gpa = 3.7; desc = 'High Academic Honors'; }
        else if (p >= 87) { letter = 'B+'; gpa = 3.3; desc = 'Very Good Work'; }
        else if (p >= 83) { letter = 'B'; gpa = 3.0; desc = 'Above Average'; }
        else if (p >= 80) { letter = 'B-'; gpa = 2.7; desc = 'Solid Competence'; }
        else if (p >= 77) { letter = 'C+'; gpa = 2.3; desc = 'Satisfactory Progress'; }
        else if (p >= 73) { letter = 'C'; gpa = 2.0; desc = 'Average Standard'; }
        else if (p >= 70) { letter = 'C-'; gpa = 1.7; desc = 'Below Average'; }
        else if (p >= 67) { letter = 'D+'; gpa = 1.3; desc = 'Minimum Passing'; }
        else if (p >= 60) { letter = 'D'; gpa = 1.0; desc = 'Barely Passing'; }
        else { letter = 'F'; gpa = 0.0; desc = 'Failing / No Credit'; }

        resLet.textContent = letter;
        resDesc.textContent = desc;
        resGpa.textContent = gpa.toFixed(2);

        const isPass = p >= passThreshold;
        resStatus.textContent = isPass ? 'Passing (Credit Earned)' : 'Failing (No Credit)';
        resStatus.className = isPass ? 'font-mono font-bold text-emerald-600' : 'font-mono font-bold text-rose-500';
      }

      [pctIn, passIn].forEach(el => el.addEventListener('input', update));
      update();
    