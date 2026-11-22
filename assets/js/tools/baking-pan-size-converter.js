
      const origIn = document.getElementById('pan-orig');
      const targIn = document.getElementById('pan-target');

      const resRatio = document.getElementById('res-pan-ratio');
      const resNote = document.getElementById('res-pan-note');
      const resOrigArea = document.getElementById('res-pan-orig-area');
      const resTargArea = document.getElementById('res-pan-target-area');

      function update() {
        const origArea = parseFloat(origIn.value);
        const targArea = parseFloat(targIn.value);
        const ratio = targArea / origArea;

        resOrigArea.textContent = origArea.toFixed(1) + ' sq in';
        resTargArea.textContent = targArea.toFixed(1) + ' sq in';
        resRatio.textContent = ratio.toFixed(2) + 'x Multiplier';

        let advice = '';
        if (Math.abs(ratio - 1) < 0.05) advice = 'Nearly identical area. Bake with zero ingredient adjustments!';
        else if (ratio < 0.6) advice = 'Pan is about half size. Halve your recipe or bake in two pans.';
        else if (ratio > 1.4) advice = 'Pan is significantly larger. Double recipe or reduce baking time.';
        else advice = `Multiply all ingredients by ${ratio.toFixed(2)}x to match depth.`;

        resNote.textContent = advice;
      }

      [origIn, targIn].forEach(el => el.addEventListener('input', update));
      update();
    