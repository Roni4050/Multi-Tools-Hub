
      const curOrigin = document.getElementById('cur-origin');
      const statLocalKeys = document.getElementById('stat-local-keys');
      const statLocalSize = document.getElementById('stat-local-size');
      const statSessKeys = document.getElementById('stat-sess-keys');
      const statCookieCount = document.getElementById('stat-cookie-count');
      const tbody = document.getElementById('storage-tbody');
      const refreshBtn = document.getElementById('btn-refresh-storage');

      curOrigin.textContent = window.location.origin || 'Current Domain';

      function scan() {
        // localStorage stats
        const localCount = localStorage.length;
        statLocalKeys.textContent = localCount;

        let totalBytes = 0;
        let rowsHtml = '';

        for (let i = 0; i < localCount; i++) {
          const key = localStorage.key(i);
          const val = localStorage.getItem(key) || '';
          const bytes = (key.length + val.length) * 2; // UTF-16 in JS memory
          totalBytes += bytes;

          const preview = val.length > 60 ? val.substring(0, 60) + '...' : val;
          rowsHtml += `<tr class="hover:bg-slate-50 dark:hover:bg-slate-800/50">
            <td class="p-2.5 font-bold text-indigo-600">${key}</td>
            <td class="p-2.5 text-slate-600 dark:text-slate-400">${preview.replace(/</g, '&lt;')}</td>
            <td class="p-2.5 text-slate-500">${(bytes / 1024).toFixed(2)} KB</td>
            <td class="p-2.5 text-right">
              <button type="button" class="del-key text-rose-500 hover:underline font-sans font-semibold text-xs" data-k="${key}">Delete</button>
            </td>
          </tr>`;
        }

        statLocalSize.textContent = (totalBytes / 1024).toFixed(1) + ' KB';
        statSessKeys.textContent = sessionStorage.length;

        // Cookies
        const cookies = document.cookie ? document.cookie.split(';').length : 0;
        statCookieCount.textContent = cookies;

        tbody.innerHTML = rowsHtml || '<tr><td colspan="4" class="p-4 text-center italic text-slate-400">No localStorage keys stored in this domain yet.</td></tr>';
      }

      tbody.addEventListener('click', (e) => {
        if (e.target.matches('.del-key')) {
          const k = e.target.dataset.k;
          localStorage.removeItem(k);
          scan();
          window.showToast?.(`Deleted key "${k}"`, 'info');
        }
      });

      refreshBtn.addEventListener('click', () => {
        scan();
        window.showToast?.('Storage refreshed', 'success');
      });

      scan();
    