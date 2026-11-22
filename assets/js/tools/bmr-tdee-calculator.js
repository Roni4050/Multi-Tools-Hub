
      document.addEventListener('DOMContentLoaded', () => {
        const genderIn = document.getElementById('bmr-gender');
        const ageIn = document.getElementById('bmr-age');
        const hIn = document.getElementById('bmr-height');
        const wIn = document.getElementById('bmr-weight');
        const actIn = document.getElementById('bmr-act');
        const bmrOut = document.getElementById('bmr-val');
        const tdeeOut = document.getElementById('tdee-val');
        const lossOut = document.getElementById('tdee-loss');

        function calculate() {
          const g = genderIn.value;
          const age = parseFloat(ageIn.value) || 25;
          const h = parseFloat(hIn.value) || 170;
          const w = parseFloat(wIn.value) || 70;
          const mult = parseFloat(actIn.value);

          // Mifflin-St Jeor: 10*W + 6.25*H - 5*Age + (s)
          const s = g === 'male' ? 5 : -161;
          const bmr = (10 * w) + (6.25 * h) - (5 * age) + s;
          const tdee = bmr * mult;

          bmrOut.textContent = Math.round(bmr).toLocaleString() + ' kcal/day';
          tdeeOut.textContent = Math.round(tdee).toLocaleString() + ' kcal/day';
          lossOut.textContent = Math.round(tdee - 300).toLocaleString() + ' kcal';
        }

        [genderIn, ageIn, hIn, wIn, actIn].forEach(el => el.addEventListener('input', calculate));
        calculate();
      });
    