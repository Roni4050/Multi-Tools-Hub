
      const tlh = document.getElementById('br-tl-h');
      const tlv = document.getElementById('br-tl-v');
      const trh = document.getElementById('br-tr-h');
      const trv = document.getElementById('br-tr-v');
      const brh = document.getElementById('br-br-h');
      const brv = document.getElementById('br-br-v');
      const blh = document.getElementById('br-bl-h');
      const blv = document.getElementById('br-bl-v');

      const lblTl = document.getElementById('lbl-tl');
      const lblTr = document.getElementById('lbl-tr');
      const lblBr = document.getElementById('lbl-br');
      const lblBl = document.getElementById('lbl-bl');

      const box = document.getElementById('br-preview-box');
      const code = document.getElementById('br-code');
      const copyBtn = document.getElementById('btn-copy-br-css');
      const randomBtn = document.getElementById('btn-br-random');

      function update() {
        lblTl.textContent = `${tlh.value}% ${tlv.value}%`;
        lblTr.textContent = `${trh.value}% ${trv.value}%`;
        lblBr.textContent = `${brh.value}% ${brv.value}%`;
        lblBl.textContent = `${blh.value}% ${blv.value}%`;

        const val = `${tlh.value}% ${trh.value}% ${brh.value}% ${blh.value}% / ${tlv.value}% ${trv.value}% ${brv.value}% ${blv.value}%`;
        box.style.borderRadius = val;
        code.textContent = `border-radius: ${val};\n-webkit-border-radius: ${val};`;
      }

      [tlh, tlv, trh, trv, brh, brv, blh, blv].forEach(el => el.addEventListener('input', update));

      randomBtn.addEventListener('click', () => {
        [tlh, tlv, trh, trv, brh, brv, blh, blv].forEach(el => {
          el.value = Math.floor(Math.random() * 70) + 15;
        });
        update();
      });

      document.querySelectorAll('.preset-br').forEach(btn => {
        btn.addEventListener('click', () => {
          const v = btn.dataset.v;
          box.style.borderRadius = v;
          code.textContent = `border-radius: ${v};`;
        });
      });

      copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(code.textContent);
        window.showToast?.('Border-radius code copied!', 'success');
      });

      update();
    