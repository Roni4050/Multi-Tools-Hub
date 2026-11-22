
      document.addEventListener('DOMContentLoaded', () => {
        const numIn = document.getElementById('rom-num');
        const romIn = document.getElementById('rom-str');
        const btnToRom = document.getElementById('btn-to-rom');
        const btnToNum = document.getElementById('btn-to-num');

        const map = [
          [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
          [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
          [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']
        ];

        function toRoman(num) {
          let res = '';
          map.forEach(([val, sym]) => {
            while (num >= val) {
              res += sym;
              num -= val;
            }
          });
          return res;
        }

        const romVal = { 'I': 1, 'V': 5, 'X': 10, 'L': 50, 'C': 100, 'D': 500, 'M': 1000 };

        function fromRoman(str) {
          str = str.toUpperCase().trim();
          let res = 0;
          for (let i = 0; i < str.length; i++) {
            const cur = romVal[str[i]] || 0;
            const next = romVal[str[i + 1]] || 0;
            if (cur < next) {
              res += (next - cur);
              i++;
            } else {
              res += cur;
            }
          }
          return res;
        }

        btnToRom.addEventListener('click', () => {
          const n = parseInt(numIn.value) || 1;
          romIn.value = toRoman(Math.min(3999, Math.max(1, n)));
          if (window.showToast) window.showToast('Converted to Roman!', 'success');
        });

        btnToNum.addEventListener('click', () => {
          numIn.value = fromRoman(romIn.value);
          if (window.showToast) window.showToast('Converted to Arabic number!', 'success');
        });
      });
    