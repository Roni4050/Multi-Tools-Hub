
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('rev-in');
        const output = document.getElementById('rev-out');
        const btnCopy = document.getElementById('btn-rev-copy');

        const flipMap = {
          'a': 'ɐ', 'b': 'q', 'c': 'ɔ', 'd': 'p', 'e': 'ǝ', 'f': 'ɟ', 'g': 'ƃ', 'h': 'ɥ',
          'i': 'ᴉ', 'j': 'ɾ', 'k': 'ʞ', 'l': 'l', 'm': 'ɯ', 'n': 'u', 'o': 'o', 'p': 'd',
          'q': 'b', 'r': 'ɹ', 's': 's', 't': 'ʇ', 'u': 'n', 'v': 'ʌ', 'w': 'ʍ', 'x': 'x',
          'y': 'ʎ', 'z': 'z', 'A': '∀', 'B': '𐐒', 'C': 'Ɔ', 'D': 'p', 'E': 'Ǝ', 'F': 'Ⅎ',
          'G': '⅁', 'H': 'H', 'I': 'I', 'J': 'ſ', 'K': 'ʞ', 'L': '˥', 'M': 'W', 'N': 'N',
          'O': 'O', 'P': 'Ԁ', 'Q': 'Q', 'R': 'ɹ', 'S': 'S', 'T': '┴', 'U': '∩', 'V': 'Λ',
          'W': 'M', 'X': 'X', 'Y': '⅄', 'Z': 'Z', '1': 'Ɩ', '2': 'ᄅ', '3': 'Ɛ', '4': 'ㄣ',
          '5': 'ϛ', '6': '9', '7': 'ㄥ', '8': '8', '9': '6', '0': '0', '.': '˙', ',': '\'',
          '?': '¿', '!': '¡', '"': '„', "'": ',', '(': ')', ')': '(', '[': ']', ']': '[',
          '{': '}', '}': '{', '<': '>', '>': '<', '&': '⅋', '_': '‾'
        };

        function reverse(mode) {
          const str = input.value;
          if (mode === 'chars') {
            output.value = Array.from(str).reverse().join('');
          } else if (mode === 'words') {
            output.value = str.split(/\s+/).reverse().join(' ');
          } else if (mode === 'flip') {
            let res = '';
            for (let i = str.length - 1; i >= 0; i--) {
              const c = str[i];
              res += flipMap[c] || c;
            }
            output.value = res;
          }
        }

        document.querySelectorAll('.btn-rev').forEach(btn => {
          btn.addEventListener('click', () => reverse(btn.getAttribute('data-mode')));
        });

        btnCopy.addEventListener('click', () => {
          if (!output.value) return;
          navigator.clipboard.writeText(output.value).then(() => {
            if (window.showToast) window.showToast('Copied to clipboard!', 'success');
          });
        });

        reverse('chars');
      });
    