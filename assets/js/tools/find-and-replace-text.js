
      document.addEventListener('DOMContentLoaded', () => {
        const findIn = document.getElementById('fr-find');
        const repIn = document.getElementById('fr-rep');
        const caseCheck = document.getElementById('fr-case');
        const regexCheck = document.getElementById('fr-regex');
        const countEl = document.getElementById('fr-count');
        const input = document.getElementById('fr-in');
        const output = document.getElementById('fr-out');
        const btnCopy = document.getElementById('btn-fr-copy');

        function doReplace() {
          const text = input.value;
          const f = findIn.value;
          const r = repIn.value;
          if (!f) {
            output.value = text;
            countEl.textContent = (window.MTH_T?window.MTH_T("0 Replacements"):'0 Replacements');
            return;
          }

          try {
            let re;
            let flags = 'g';
            if (!caseCheck.checked) flags += 'i';

            if (regexCheck.checked) {
              re = new RegExp(f, flags);
            } else {
              const esc = f.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
              re = new RegExp(esc, flags);
            }

            const matches = text.match(re) || [];
            countEl.textContent = matches.length + ' Replacement' + (matches.length === 1 ? '' : 's');
            output.value = text.replace(re, r);
          } catch (e) {
            countEl.textContent = (window.MTH_T?window.MTH_T("Regex Error"):'Regex Error');
          }
        }

        [findIn, repIn, caseCheck, regexCheck, input].forEach(el => el.addEventListener('input', doReplace));
        btnCopy.addEventListener('click', () => {
          if (!output.value) return;
          navigator.clipboard.writeText(output.value).then(() => {
            if (window.showToast) window.showToast('Copied to clipboard!', 'success');
          });
        });

        doReplace();
      });
    