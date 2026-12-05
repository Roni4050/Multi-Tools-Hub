
      document.addEventListener('DOMContentLoaded', () => {
        const fgPick = document.getElementById('cc-fg-pick');
        const fgHex = document.getElementById('cc-fg-hex');
        const bgPick = document.getElementById('cc-bg-pick');
        const bgHex = document.getElementById('cc-bg-hex');
        const ratioEl = document.getElementById('cc-ratio');
        const previewBox = document.getElementById('cc-preview-box');

        fgPick.addEventListener('input', (e) => { fgHex.value = e.target.value.toUpperCase(); calc(); });
        bgPick.addEventListener('input', (e) => { bgHex.value = e.target.value.toUpperCase(); calc(); });
        fgHex.addEventListener('input', (e) => { if (/^#[0-9A-Fa-f]{6}$/.test(e.target.value)) { fgPick.value = e.target.value; calc(); } });
        bgHex.addEventListener('input', (e) => { if (/^#[0-9A-Fa-f]{6}$/.test(e.target.value)) { bgPick.value = e.target.value; calc(); } });

        function hexToRgb(hex) {
          const m = hex.replace('#', '').match(/.{1,2}/g);
          return m ? m.map(x => parseInt(x, 16)) : [0, 0, 0];
        }

        function getLuminance(r, g, b) {
          const a = [r, g, b].map(v => {
            v /= 255;
            return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
          });
          return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
        }

        function calc() {
          const rgb1 = hexToRgb(fgPick.value);
          const rgb2 = hexToRgb(bgPick.value);
          const l1 = getLuminance(rgb1[0], rgb1[1], rgb1[2]);
          const l2 = getLuminance(rgb2[0], rgb2[1], rgb2[2]);

          const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
          const roundedRatio = (Math.round(ratio * 100) / 100).toFixed(2);
          ratioEl.textContent = roundedRatio + ' : 1';

          updateBadge('badge-aa-norm', ratio >= 4.5);
          updateBadge('badge-aa-large', ratio >= 3.0);
          updateBadge('badge-aaa-norm', ratio >= 7.0);
          updateBadge('badge-aaa-large', ratio >= 4.5);

          previewBox.style.color = fgPick.value;
          previewBox.style.backgroundColor = bgPick.value;
        }

        function updateBadge(id, pass) {
          const el = document.getElementById(id);
          const txt = el.querySelector('.status-text');
          if (pass) {
            el.className = 'p-3 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:border-emerald-800 dark:text-emerald-300 text-center';
            txt.textContent = (window.MTH_T?window.MTH_T("Pass ✓"):'Pass ✓');
          } else {
            el.className = 'p-3 rounded-xl border border-rose-200 bg-rose-50 text-rose-800 dark:bg-rose-950/60 dark:border-rose-800 dark:text-rose-300 text-center';
            txt.textContent = (window.MTH_T?window.MTH_T("Fail ✕"):'Fail ✕');
          }
        }

        calc();
      });
    