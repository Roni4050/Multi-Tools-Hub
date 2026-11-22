
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('hash-text');
        const h256 = document.getElementById('hash-256');
        const h512 = document.getElementById('hash-512');
        const h1 = document.getElementById('hash-1');

        async function calcHash(algo, str) {
          const msg = new TextEncoder().encode(str);
          const buf = await crypto.subtle.digest(algo, msg);
          return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
        }

        async function update() {
          const val = input.value;
          if (!val) {
            h256.value = '';
            h512.value = '';
            h1.value = '';
            return;
          }
          h256.value = await calcHash('SHA-256', val);
          h512.value = await calcHash('SHA-512', val);
          h1.value = await calcHash('SHA-1', val);
        }

        input.addEventListener('input', update);
        document.querySelectorAll('.btn-hash-copy').forEach(btn => {
          btn.addEventListener('click', () => {
            const target = document.getElementById(btn.getAttribute('data-target'));
            if (target && target.value) {
              navigator.clipboard.writeText(target.value).then(() => {
                if (window.showToast) window.showToast('Hash copied!', 'success');
              });
            }
          });
        });

        update();
      });
    