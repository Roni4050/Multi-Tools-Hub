
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('ig-caption-input');
        const charsEl = document.getElementById('ig-chars');
        const tagsEl = document.getElementById('ig-tags');

        input.addEventListener('input', () => {
          const val = input.value;
          const chars = val.length;
          const tags = (val.match(/#[\w]+/g) || []).length;

          charsEl.textContent = `${chars.toLocaleString()} / 2,200 Chars`;
          tagsEl.textContent = `${tags} / 30 Tags`;
          charsEl.className = chars > 2200 ? 'text-rose-600 font-mono font-bold' : 'text-slate-500 font-mono font-bold';
          tagsEl.className = tags > 30 ? 'text-rose-600 font-mono font-bold' : 'text-slate-500 font-mono font-bold';
        });

        document.getElementById('btn-ig-copy').addEventListener('click', () => {
          const lines = input.value.split('\n');
          // Replace empty lines with invisible braille pattern blank U+2800
          const spaced = lines.map(line => line.trim() === '' ? '\u2800' : line).join('\n');
          window.copyToClipboard(spaced, 'Formatted Instagram caption copied! Line breaks preserved.');
        });
      });
    