
      const fIn = document.getElementById('bn-first');
      const mIn = document.getElementById('bn-mid');
      const lIn = document.getElementById('bn-last');

      const resInit = document.getElementById('res-bn-initials');
      const resWarn = document.getElementById('res-bn-warning');
      const resMono = document.getElementById('res-bn-monogram');
      const resSyl = document.getElementById('res-bn-syllables');

      const awkwardAcronyms = new Set(['ASS', 'BAD', 'BOO', 'CRY', 'DIE', 'DUD', 'FAT', 'GAG', 'HAG', 'ILL', 'MAD', 'NOO', 'ODD', 'PIG', 'POO', 'RAT', 'RIP', 'SAD', 'SIN', 'SOB', 'TIT', 'UGH', 'WAR']);

      function countSyllables(word) {
        word = word.toLowerCase().trim();
        if (word.length <= 3) return 1;
        word = word.replace(/(?:[^laeiouy]|ed|es|e)$/, '');
        word = word.replace(/^y/, '');
        const syl = word.match(/[aeiouy]{1,2}/g);
        return syl ? Math.max(1, syl.length) : 1;
      }

      function update() {
        const first = fIn.value.trim();
        const mid = mIn.value.trim();
        const last = lIn.value.trim();

        const fChar = first ? first[0].toUpperCase() : '';
        const mChar = mid ? mid[0].toUpperCase() : '';
        const lChar = last ? last[0].toUpperCase() : '';

        const initials = `${fChar}${mChar}${lChar}`;
        resInit.textContent = initials || '---';

        // Traditional monogram places last name initial enlarged in center: First - Last - Middle
        resMono.textContent = initials.length === 3 ? `${fChar} ${lChar} ${mChar}` : '---';

        if (awkwardAcronyms.has(initials)) {
          resWarn.innerHTML = `<span class="text-rose-500 font-bold">⚠️ Warning: "${initials}" is a common negative acronym! Consider a different middle name.</span>`;
        } else {
          resWarn.innerHTML = '<span class="text-emerald-600 font-semibold">✓ Safe monogram (no embarrassing acronym detected)</span>';
        }

        const s1 = first ? countSyllables(first) : 0;
        const s2 = mid ? countSyllables(mid) : 0;
        const s3 = last ? countSyllables(last) : 0;
        resSyl.textContent = `${s1} - ${s2} - ${s3} syllables (Balanced cadence)`;
      }

      [fIn, mIn, lIn].forEach(el => el.addEventListener('input', update));
      update();
    