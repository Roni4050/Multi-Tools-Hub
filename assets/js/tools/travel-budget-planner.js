
      const daysIn = document.getElementById('trv-days');
      const pplIn = document.getElementById('trv-people');
      const flightsIn = document.getElementById('trv-flights');
      const hotelIn = document.getElementById('trv-hotel');
      const foodIn = document.getElementById('trv-food');
      const esimIn = document.getElementById('trv-esim');
      const actIn = document.getElementById('trv-activities');

      const resTot = document.getElementById('res-trv-total');
      const resPerP = document.getElementById('res-trv-per-person');
      const resLodging = document.getElementById('res-trv-lodging');
      const resFood = document.getElementById('res-trv-food-tot');
      const resBuffer = document.getElementById('res-trv-buffer');

      function update() {
        const days = parseInt(daysIn.value, 10) || 1;
        const ppl = parseInt(pplIn.value, 10) || 1;
        const flights = parseFloat(flightsIn.value) || 0;
        const hotelPerNight = parseFloat(hotelIn.value) || 0;
        const foodPerDay = parseFloat(foodIn.value) || 0;
        const esim = parseFloat(esimIn.value) || 0;
        const activities = parseFloat(actIn.value) || 0;

        const totalLodging = hotelPerNight * (days - 1);
        const totalFood = foodPerDay * days;
        const totalEsim = esim * ppl;
        const subtotal = flights + totalLodging + totalFood + totalEsim + activities;
        const buffer = subtotal * 0.10;
        const grandTotal = subtotal + buffer;

        const perPerson = grandTotal / ppl;
        const perDay = grandTotal / days;

        const fmt = (n) => '$' + Math.round(n).toLocaleString();

        resTot.textContent = fmt(grandTotal);
        resPerP.textContent = `${fmt(perPerson)} per person (${fmt(perDay)}/day total)`;
        resLodging.textContent = fmt(totalLodging);
        resFood.textContent = fmt(totalFood);
        resBuffer.textContent = fmt(buffer);
      }

      [daysIn, pplIn, flightsIn, hotelIn, foodIn, esimIn, actIn].forEach(el => el.addEventListener('input', update));
      update();
    