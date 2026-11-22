
      document.addEventListener('DOMContentLoaded', () => {
        const typeSel = document.getElementById('id-type');
        const qtyIn = document.getElementById('id-qty');
        const upperCheck = document.getElementById('id-upper');
        const output = document.getElementById('id-output');
        const btnGen = document.getElementById('btn-id-gen');
        const btnCopy = document.getElementById('btn-id-copy');

        function generateNanoid(size = 21) {
          const alphabet = 'useandom-26T1983_40STXAkyribMexQGnRivera_z';
          const bytes = new Uint8Array(size);
          window.crypto.getRandomValues(bytes);
          let id = '';
          for (let i = 0; i < size; i++) {
            id += 'ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_kOqYTJLabdefghwpxz'[bytes[i] & 63];
          }
          return id;
        }

        function generate() {
          const type = typeSel.value;
          const qty = Math.min(100, Math.max(1, parseInt(qtyIn.value) || 1));
          const upper = upperCheck.checked;
          const list = [];

          for (let i = 0; i < qty; i++) {
            let id = '';
            if (type === 'uuid') {
              id = crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
                const r = Math.random() * 16 | 0;
                return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
              });
            } else if (type === 'uuid-plain') {
              id = (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxxxxxx4xxxyxxxxxxxxxxxxxxx').replace(/-/g, '');
            } else if (type === 'nanoid-short') {
              id = generateNanoid(12);
            } else {
              id = generateNanoid(21);
            }
            if (upper) id = id.toUpperCase();
            list.push(id);
          }
          output.value = list.join('\n');
        }

        btnGen.addEventListener('click', generate);
        btnCopy.addEventListener('click', () => {
          if (!output.value) return;
          navigator.clipboard.writeText(output.value).then(() => {
            if (window.showToast) window.showToast('IDs copied to clipboard!', 'success');
          });
        });

        generate();
      });
    