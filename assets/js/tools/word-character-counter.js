
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('cnt-input');
        const wordsEl = document.getElementById('cnt-words');
        const charsEl = document.getElementById('cnt-chars');
        const noSpacesEl = document.getElementById('cnt-nospaces');
        const sentencesEl = document.getElementById('cnt-sentences');
        const parasEl = document.getElementById('cnt-paras');
        const readEl = document.getElementById('cnt-read');
        const btnCopy = document.getElementById('btn-cnt-copy');
        const btnClear = document.getElementById('btn-cnt-clear');

        function update() {
          const text = input.value;
          const words = text.trim() ? (text.match(/\S+/g) || []).length : 0;
          const chars = text.length;
          const noSpaces = text.replace(/\s/g, '').length;
          const sentences = text.trim() ? (text.split(/[.!?]+/).filter(s => s.trim().length > 0).length) : 0;
          const paras = text.trim() ? (text.split(/\r?\n+/).filter(p => p.trim().length > 0).length) : 0;
          const readMins = Math.ceil(words / 200);

          wordsEl.textContent = words.toLocaleString();
          charsEl.textContent = chars.toLocaleString();
          noSpacesEl.textContent = noSpaces.toLocaleString();
          sentencesEl.textContent = sentences.toLocaleString();
          parasEl.textContent = paras.toLocaleString();
          readEl.textContent = readMins + 'm';
        }

        input.addEventListener('input', update);
        btnCopy.addEventListener('click', () => {
          if (!input.value) return;
          navigator.clipboard.writeText(input.value).then(() => {
            if (window.showToast) window.showToast('Text copied to clipboard!', 'success');
          });
        });
        btnClear.addEventListener('click', () => {
          input.value = '';
          update();
        });

        input.value = 'Welcome to MultiTools Hub 2026! Our platform offers 300 free online tools for creators, developers, designers, and students.\n\nAll file processing and computations run completely inside your web browser. No remote servers ever see your files or sensitive information.';
        update();
      });
    