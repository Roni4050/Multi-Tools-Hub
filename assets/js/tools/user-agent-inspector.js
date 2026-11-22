
      document.addEventListener('DOMContentLoaded', () => {
        const uaStr = document.getElementById('ua-str');
        const specs = document.getElementById('ua-specs');
        const apis = document.getElementById('ua-apis');
        const btnCopy = document.getElementById('btn-ua-copy');

        uaStr.value = navigator.userAgent;

        const items = [
          ['Platform / OS', navigator.platform || 'Unknown'],
          ['Browser Language', navigator.language || 'Unknown'],
          ['Cookies Enabled', navigator.cookieEnabled ? 'Yes' : 'No'],
          ['CPU Cores', navigator.hardwareConcurrency || 'Unknown'],
          ['Online Connection', navigator.onLine ? 'Connected' : 'Offline']
        ];

        specs.innerHTML = items.map(([k, v]) => '<li class="flex justify-between items-center"><span class="text-slate-500">' + k + ':</span><strong class="text-slate-900 dark:text-white font-mono">' + v + '</strong></li>').join('');

        const apiList = [
          ['Web Cryptography API', !!window.crypto && !!window.crypto.subtle],
          ['Service Workers', 'serviceWorker' in navigator],
          ['WebAssembly (WASM)', typeof WebAssembly === 'object'],
          ['Local Storage', typeof localStorage !== 'undefined'],
          ['WebSockets', 'WebSocket' in window]
        ];

        apis.innerHTML = apiList.map(([k, supp]) => '<li class="flex justify-between items-center"><span class="text-slate-500">' + k + ':</span>' +
          (supp ? '<span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 font-bold">Supported</span>' : '<span class="px-2 py-0.5 rounded bg-slate-200 text-slate-600 font-bold">Unsupported</span>') + '</li>').join('');

        btnCopy.addEventListener('click', () => {
          navigator.clipboard.writeText(uaStr.value).then(() => {
            if (window.showToast) window.showToast('User-Agent copied!', 'success');
          });
        });
      });
    