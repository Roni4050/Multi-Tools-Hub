
      const valIn = document.getElementById('land-val');
      const unitIn = document.getElementById('land-unit');

      const resAcres = document.getElementById('res-land-acres');
      const resSqft = document.getElementById('res-land-sqft');
      const resSqyd = document.getElementById('res-land-sqyd');
      const resHect = document.getElementById('res-land-hectares');

      function update() {
        const val = parseFloat(valIn.value) || 0;
        const unit = unitIn.value;

        // Convert base to sqft
        let sqft = 0;
        if (unit === 'sqft') sqft = val;
        else if (unit === 'acres') sqft = val * 43560;
        else if (unit === 'sqyd') sqft = val * 9;
        else if (unit === 'hectares') sqft = val * 107639;

        const acres = sqft / 43560;
        const sqyd = sqft / 9;
        const hectares = sqft / 107639;

        resAcres.textContent = acres.toFixed(3) + ' ac';
        resSqft.textContent = Math.round(sqft).toLocaleString() + ' sq ft';
        resSqyd.textContent = Math.round(sqyd).toLocaleString() + ' sq yd';
        resHect.textContent = hectares.toFixed(3) + ' ha';
      }

      [valIn, unitIn].forEach(el => el.addEventListener('input', update));
      update();
    