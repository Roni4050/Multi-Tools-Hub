
      const sizeIn = document.getElementById('mv-home-size');
      const densIn = document.getElementById('mv-density');

      const resTruck = document.getElementById('res-mv-truck');
      const resSmall = document.getElementById('res-mv-small');
      const resMed = document.getElementById('res-mv-med');
      const resWard = document.getElementById('res-mv-wardrobe');

      const profiles = {
        studio: { truck: "10' Cargo Van / Small Truck", s: 12, m: 15, w: 2 },
        '1bed': { truck: "10' - 15' Moving Truck", s: 15, m: 25, w: 3 },
        '2bed': { truck: "15' - 17' Moving Truck", s: 22, m: 35, w: 4 },
        '3bed': { truck: "20' - 22' Moving Truck", s: 30, m: 50, w: 6 },
        '4bed': { truck: "26' Large Moving Truck", s: 45, m: 75, w: 8 }
      };

      function update() {
        const size = sizeIn.value;
        const factor = parseFloat(densIn.value);
        const p = profiles[size];

        const smallBoxes = Math.round(p.s * factor);
        const medBoxes = Math.round(p.m * factor);
        const wardBoxes = Math.round(p.w * factor);

        resTruck.textContent = p.truck;
        resSmall.textContent = `${smallBoxes} boxes`;
        resMed.textContent = `${medBoxes} boxes`;
        resWard.textContent = `${wardBoxes} boxes`;
      }

      [sizeIn, densIn].forEach(el => el.addEventListener('input', update));
      update();
    