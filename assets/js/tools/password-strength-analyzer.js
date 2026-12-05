
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('pwd-in');
        const bar = document.getElementById('pwd-bar');
        const label = document.getElementById('pwd-label');
        const entropyEl = document.getElementById('pwd-entropy');
        const crackEl = document.getElementById('pwd-crack');

        const lenSlider = document.getElementById('pwd-len');
        const lenVal = document.getElementById('pwd-len-val');
        const cUpper = document.getElementById('c-upper');
        const cLower = document.getElementById('c-lower');
        const cNum = document.getElementById('c-num');
        const cSym = document.getElementById('c-sym');
        const genOut = document.getElementById('pwd-gen-out');
        const btnGen = document.getElementById('btn-pwd-gen');
        const btnCopy = document.getElementById('btn-pwd-copy');

        lenSlider.addEventListener('input', () => lenVal.textContent = lenSlider.value);

        function analyze(pwd) {
          if (!pwd) {
            bar.style.width = '0%';
            label.textContent = (window.MTH_T?window.MTH_T("None"):'None');
            entropyEl.textContent = (window.MTH_T?window.MTH_T("0 bits"):'0 bits');
            crackEl.textContent = (window.MTH_T?window.MTH_T("Instant"):'Instant');
            return;
          }
          let pool = 0;
          if (/[a-z]/.test(pwd)) pool += 26;
          if (/[A-Z]/.test(pwd)) pool += 26;
          if (/[0-9]/.test(pwd)) pool += 10;
          if (/[^a-zA-Z0-9]/.test(pwd)) pool += 33;

          const entropy = Math.round(pwd.length * (Math.log2(pool || 1)));
          entropyEl.textContent = entropy + ' bits';

          let score = 0;
          if (entropy > 28) score = 1;
          if (entropy > 45) score = 2;
          if (entropy > 65) score = 3;
          if (entropy > 85) score = 4;

          const colors = ['bg-rose-500', 'bg-amber-500', 'bg-sky-500', 'bg-indigo-600', 'bg-emerald-500'];
          const labels = ['Very Weak', 'Weak', 'Moderate', 'Strong', 'Uncrackable'];
          const times = ['Instant', 'Hours', 'Years', 'Centuries', 'Trillions of years'];

          bar.className = 'h-full transition-all duration-300 ' + colors[score];
          bar.style.width = ((score + 1) * 20) + '%';
          label.textContent = labels[score];
          crackEl.textContent = times[score];
        }

        function generate() {
          let pool = '';
          if (cUpper.checked) pool += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
          if (cLower.checked) pool += 'abcdefghijklmnopqrstuvwxyz';
          if (cNum.checked) pool += '0123456789';
          if (cSym.checked) pool += '!@#$%^&*()_+-=[]{}|;:,.<>?';
          if (!pool) pool = 'abcdefghijklmnopqrstuvwxyz';

          const len = parseInt(lenSlider.value);
          const bytes = new Uint8Array(len);
          window.crypto.getRandomValues(bytes);
          let res = '';
          for (let i = 0; i < len; i++) {
            res += pool[bytes[i] % pool.length];
          }
          genOut.value = res;
        }

        input.addEventListener('input', () => analyze(input.value));
        btnGen.addEventListener('click', generate);
        btnCopy.addEventListener('click', () => {
          if (!genOut.value) return;
          navigator.clipboard.writeText(genOut.value).then(() => {
            if (window.showToast) window.showToast('Password copied!', 'success');
          });
        });

        generate();
        analyze(input.value);
      });
    