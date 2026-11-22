
      document.addEventListener('DOMContentLoaded', () => {
        const palIn = document.getElementById('pal-in');
        const palRes = document.getElementById('pal-res');
        const a1 = document.getElementById('ana-1');
        const a2 = document.getElementById('ana-2');
        const anaRes = document.getElementById('ana-res');

        function checkPal() {
          const raw = palIn.value.toLowerCase().replace(/[^a-z0-9]/g, '');
          const rev = Array.from(raw).reverse().join('');
          if (!raw) {
            palRes.textContent = 'Enter text to test';
            palRes.className = 'p-3 rounded-xl bg-slate-200 text-slate-600 font-bold text-xs text-center';
            return;
          }
          if (raw === rev) {
            palRes.textContent = '✓ Valid Palindrome!';
            palRes.className = 'p-3 rounded-xl bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 font-bold text-xs text-center';
          } else {
            palRes.textContent = '✗ Not a Palindrome';
            palRes.className = 'p-3 rounded-xl bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300 font-bold text-xs text-center';
          }
        }

        function checkAna() {
          const s1 = a1.value.toLowerCase().replace(/[^a-z0-9]/g, '').split('').sort().join('');
          const s2 = a2.value.toLowerCase().replace(/[^a-z0-9]/g, '').split('').sort().join('');
          if (!s1 || !s2) {
            anaRes.textContent = 'Enter two phrases';
            anaRes.className = 'p-3 rounded-xl bg-slate-200 text-slate-600 font-bold text-xs text-center';
            return;
          }
          if (s1 === s2) {
            anaRes.textContent = '✓ Valid Anagram!';
            anaRes.className = 'p-3 rounded-xl bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 font-bold text-xs text-center';
          } else {
            anaRes.textContent = '✗ Not an Anagram';
            anaRes.className = 'p-3 rounded-xl bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300 font-bold text-xs text-center';
          }
        }

        palIn.addEventListener('input', checkPal);
        a1.addEventListener('input', checkAna);
        a2.addEventListener('input', checkAna);

        checkPal();
        checkAna();
      });
    