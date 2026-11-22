
      document.addEventListener('DOMContentLoaded', () => {
        const numIn = document.getElementById('num-val');
        const formatSel = document.getElementById('num-format');
        const output = document.getElementById('num-words-out');
        const btnCopy = document.getElementById('btn-num-copy');

        const ones = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
        const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

        function convertChunk(n) {
          let s = '';
          if (n >= 100) {
            s += ones[Math.floor(n / 100)] + ' hundred ';
            n %= 100;
          }
          if (n >= 20) {
            s += tens[Math.floor(n / 10)] + (n % 10 !== 0 ? '-' + ones[n % 10] : '') + ' ';
          } else if (n > 0) {
            s += ones[n] + ' ';
          }
          return s.trim();
        }

        function numberToWords(num) {
          if (num === 0) return 'zero';
          let str = '';
          const scales = ['', 'thousand', 'million', 'billion', 'trillion'];
          let scaleIdx = 0;

          while (num > 0) {
            const chunk = num % 1000;
            if (chunk > 0) {
              const chunkStr = convertChunk(chunk);
              str = chunkStr + (scales[scaleIdx] ? ' ' + scales[scaleIdx] + ' ' : ' ') + str;
            }
            num = Math.floor(num / 1000);
            scaleIdx++;
          }
          return str.trim();
        }

        function update() {
          const val = parseFloat(numIn.value) || 0;
          const intPart = Math.floor(Math.abs(val));
          const centPart = Math.round((Math.abs(val) - intPart) * 100);

          const isCurr = formatSel.value === 'currency';
          let words = numberToWords(intPart);

          if (isCurr) {
            words = words + ' dollars and ' + centPart + '/100 cents';
          } else if (centPart > 0) {
            words = words + ' point ' + numberToWords(centPart);
          }

          output.textContent = words.charAt(0).toUpperCase() + words.slice(1);
        }

        numIn.addEventListener('input', update);
        formatSel.addEventListener('change', update);
        btnCopy.addEventListener('click', () => {
          navigator.clipboard.writeText(output.textContent).then(() => {
            if (window.showToast) window.showToast('Copied to clipboard!', 'success');
          });
        });

        update();
      });
    