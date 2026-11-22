
      const gSpan = document.getElementById('grid-spanish');
      const gGerm = document.getElementById('grid-german');
      const gFren = document.getElementById('grid-french');
      const txtIn = document.getElementById('assembled-text');
      const copyBtn = document.getElementById('btn-copy-assembled');

      const spanishChars = ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'Á', 'É', 'Í', 'Ó', 'Ú', 'Ñ', '¿', '¡', 'ã', 'õ'];
      const germanChars = ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü', 'å', 'æ', 'ø', 'Å', 'Æ', 'Ø'];
      const frenchChars = ['à', 'è', 'ù', 'â', 'ê', 'î', 'ô', 'û', 'ç', 'À', 'È', 'Ç', 'œ', 'Œ'];

      function populate(el, arr) {
        arr.forEach(c => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-600 hover:text-white font-bold text-sm transition flex items-center justify-center';
          btn.textContent = c;
          btn.addEventListener('click', () => {
            txtIn.value += c;
            navigator.clipboard.writeText(c);
            window.showToast?.(`Copied "${c}"`, 'success');
          });
          el.appendChild(btn);
        });
      }

      populate(gSpan, spanishChars);
      populate(gGerm, germanChars);
      populate(gFren, frenchChars);

      copyBtn.addEventListener('click', () => {
        if (!txtIn.value) return;
        navigator.clipboard.writeText(txtIn.value);
        window.showToast?.('Copied assembled text!', 'success');
      });
    