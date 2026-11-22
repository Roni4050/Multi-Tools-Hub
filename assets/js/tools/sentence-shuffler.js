
      const input = document.getElementById('shuffler-input');
      const output = document.getElementById('shuffler-output');
      const btnShufSent = document.getElementById('btn-shuffle-sentences');
      const btnShufLines = document.getElementById('btn-shuffle-lines');
      const btnRev = document.getElementById('btn-reverse-order');
      const btnBul = document.getElementById('btn-add-bullets');
      const btnClean = document.getElementById('btn-clean-spacing');
      const btnSample = document.getElementById('btn-sample-shuffler');
      const btnCopy = document.getElementById('btn-copy-shuffler');

      function shuffleArray(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
      }

      btnShufSent.addEventListener('click', () => {
        const text = input.value.trim();
        if (!text) return;
        const sentences = text.match(/[^.!?]+[.!?]+(\s+|$)|[^.!?]+$/g) || [text];
        const trimmed = sentences.map(s => s.trim()).filter(Boolean);
        output.value = shuffleArray(trimmed).join(' ');
      });

      btnShufLines.addEventListener('click', () => {
        const lines = input.value.split(/\r?\n/).filter(l => l.trim().length > 0);
        output.value = shuffleArray(lines).join('\n');
      });

      btnRev.addEventListener('click', () => {
        const lines = input.value.split(/\r?\n/);
        output.value = lines.reverse().join('\n');
      });

      btnBul.addEventListener('click', () => {
        const lines = input.value.split(/\r?\n/).filter(l => l.trim().length > 0);
        output.value = lines.map(l => '• ' + l.replace(/^[•\-*\d.]+\s*/, '')).join('\n');
      });

      btnClean.addEventListener('click', () => {
        output.value = input.value.replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n\n').trim();
      });

      btnSample.addEventListener('click', () => {
        input.value = 'First, ensure all requirements are gathered.\nSecond, design the modular database architecture.\nThird, implement unit tests for core utilities.\nFourth, deploy to staging environment.\nFifth, verify performance and launch to production.';
        btnShufLines.click();
      });

      btnCopy.addEventListener('click', () => {
        if (!output.value) return;
        navigator.clipboard.writeText(output.value);
        window.showToast?.('Copied to clipboard!', 'success');
      });

      btnSample.click();
    