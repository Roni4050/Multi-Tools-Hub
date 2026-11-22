
      document.addEventListener('DOMContentLoaded', () => {
        const qtyIn = document.getElementById('li-qty');
        const typeIn = document.getElementById('li-type');
        const output = document.getElementById('li-out');
        const btnGen = document.getElementById('btn-li-gen');
        const btnCopy = document.getElementById('btn-li-copy');

        const vocab = [
          'lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit', 'curabitur', 'vel',
          'hendrerit', 'libero', 'eleifend', 'blandit', 'nunc', 'ornare', 'odio', 'ut', 'orci', 'gravida',
          'imperdiet', 'nullam', 'purus', 'lacinia', 'a', 'pretium', 'quis', 'congue', 'praesent', 'sagittis',
          'laoreet', 'auctor', 'mauris', 'non', 'velit', 'eros', 'dictum', 'proin', 'accumsan', 'sapien'
        ];

        function getSentence() {
          const len = 8 + Math.floor(Math.random() * 8);
          const words = [];
          for (let i = 0; i < len; i++) {
            words.push(vocab[Math.floor(Math.random() * vocab.length)]);
          }
          const s = words.join(' ');
          return s.charAt(0).toUpperCase() + s.slice(1) + '.';
        }

        function getParagraph() {
          const count = 4 + Math.floor(Math.random() * 3);
          const sentences = [];
          for (let i = 0; i < count; i++) sentences.push(getSentence());
          return sentences.join(' ');
        }

        function generate() {
          const qty = Math.min(50, Math.max(1, parseInt(qtyIn.value) || 1));
          const type = typeIn.value;
          const res = [];

          if (type === 'paragraphs') {
            for (let i = 0; i < qty; i++) {
              res.push(i === 0 ? 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. ' + getParagraph() : getParagraph());
            }
            output.value = res.join('\n\n');
          } else if (type === 'sentences') {
            for (let i = 0; i < qty; i++) res.push(getSentence());
            output.value = res.join(' ');
          } else {
            for (let i = 0; i < qty; i++) res.push(vocab[Math.floor(Math.random() * vocab.length)]);
            output.value = res.join(' ');
          }
        }

        btnGen.addEventListener('click', generate);
        btnCopy.addEventListener('click', () => {
          if (!output.value) return;
          navigator.clipboard.writeText(output.value).then(() => {
            if (window.showToast) window.showToast('Lorem ipsum copied!', 'success');
          });
        });

        generate();
      });
    