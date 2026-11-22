
      document.addEventListener('DOMContentLoaded', () => {
        const origIn = document.getElementById('rec-orig');
        const tgtIn = document.getElementById('rec-target');
        const input = document.getElementById('rec-in');
        const output = document.getElementById('rec-out');

        function scale() {
          const orig = parseFloat(origIn.value) || 1;
          const tgt = parseFloat(tgtIn.value) || 1;
          const factor = tgt / orig;

          const lines = input.value.split(/\r?\n/);
          const scaled = lines.map(line => {
            return line.replace(/^(\d+(?:\.\d+)?)/, m => {
              const val = parseFloat(m) * factor;
              return parseFloat(val.toFixed(2));
            });
          });

          output.value = scaled.join('\n');
        }

        [origIn, tgtIn, input].forEach(el => el.addEventListener('input', scale));
        scale();
      });
    