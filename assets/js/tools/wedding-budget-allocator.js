
      const budIn = document.getElementById('wed-budget');
      const gueIn = document.getElementById('wed-guests');

      const resPer = document.getElementById('res-wed-per-guest');
      const resVenue = document.getElementById('res-wed-venue');
      const resPhoto = document.getElementById('res-wed-photo');
      const resDecor = document.getElementById('res-wed-decor');
      const resMusic = document.getElementById('res-wed-music');
      const resAttire = document.getElementById('res-wed-attire');
      const resBuff = document.getElementById('res-wed-buffer');

      function update() {
        const total = parseFloat(budIn.value) || 0;
        const guests = parseInt(gueIn.value, 10) || 1;

        const perGuest = total / guests;
        const fmt = (n) => '$' + Math.round(n).toLocaleString();

        resPer.textContent = fmt(perGuest) + ' / guest';
        resVenue.textContent = fmt(total * 0.45);
        resPhoto.textContent = fmt(total * 0.15);
        resDecor.textContent = fmt(total * 0.10);
        resMusic.textContent = fmt(total * 0.10);
        resAttire.textContent = fmt(total * 0.10);
        resBuff.textContent = fmt(total * 0.10);
      }

      [budIn, gueIn].forEach(el => el.addEventListener('input', update));
      update();
    