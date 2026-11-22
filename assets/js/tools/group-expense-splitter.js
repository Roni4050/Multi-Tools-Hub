
      document.addEventListener('DOMContentLoaded', () => {
        const billIn = document.getElementById('ge-bill');
        const tipIn = document.getElementById('ge-tip');
        const peopleIn = document.getElementById('ge-people');
        const perPersonOut = document.getElementById('ge-per-person');
        const tipOut = document.getElementById('ge-total-tip');
        const totalOut = document.getElementById('ge-grand-total');

        function calculate() {
          const bill = parseFloat(billIn.value) || 0;
          const tipPct = (parseFloat(tipIn.value) || 0) / 100;
          const people = Math.max(1, parseInt(peopleIn.value) || 1);

          const tipTotal = bill * tipPct;
          const grandTotal = bill + tipTotal;
          const perPerson = grandTotal / people;

          perPersonOut.textContent = '$' + perPerson.toFixed(2);
          tipOut.textContent = '$' + tipTotal.toFixed(2);
          totalOut.textContent = '$' + grandTotal.toFixed(2);
        }

        [billIn, tipIn, peopleIn].forEach(el => el.addEventListener('input', calculate));
        calculate();
      });
    