
      const inputArea = document.getElementById('flattener-input');
      const outputArea = document.getElementById('flattener-output');
      const btnFlat = document.getElementById('flattener-mode-flat');
      const btnUnflat = document.getElementById('flattener-mode-unflat');
      const btnSample = document.getElementById('btn-flattener-sample');
      const btnClear = document.getElementById('btn-flattener-clear');
      const btnCopy = document.getElementById('btn-flattener-copy');

      let mode = 'flat';

      function flattenObject(obj, prefix = '') {
        const result = {};
        for (const key in obj) {
          if (!Object.prototype.hasOwnProperty.call(obj, key)) continue;
          const pre = prefix ? prefix + '.' : '';
          if (typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])) {
            Object.assign(result, flattenObject(obj[key], pre + key));
          } else if (Array.isArray(obj[key])) {
            obj[key].forEach((item, idx) => {
              if (typeof item === 'object' && item !== null) {
                Object.assign(result, flattenObject(item, `${pre}${key}[${idx}]`));
              } else {
                result[`${pre}${key}[${idx}]`] = item;
              }
            });
          } else {
            result[pre + key] = obj[key];
          }
        }
        return result;
      }

      function unflattenObject(data) {
        if (Object(data) !== data || Array.isArray(data)) return data;
        const result = {};
        for (const p in data) {
          let cur = result;
          let prop = '';
          const parts = p.split('.');
          for (let i = 0; i < parts.length; i++) {
            const part = parts[i];
            const arrayMatch = part.match(/^([^[]+)\[(\d+)\]$/);
            if (arrayMatch) {
              const arrName = arrayMatch[1];
              const arrIdx = parseInt(arrayMatch[2], 10);
              cur[arrName] = cur[arrName] || [];
              if (i === parts.length - 1) {
                cur[arrName][arrIdx] = data[p];
              } else {
                cur[arrName][arrIdx] = cur[arrName][arrIdx] || {};
                cur = cur[arrName][arrIdx];
              }
            } else {
              if (i === parts.length - 1) {
                cur[part] = data[p];
              } else {
                cur[part] = cur[part] || {};
                cur = cur[part];
              }
            }
          }
        }
        return result;
      }

      function process() {
        const text = inputArea.value.trim();
        if (!text) {
          outputArea.value = '';
          return;
        }
        try {
          const parsed = JSON.parse(text);
          const res = mode === 'flat' ? flattenObject(parsed) : unflattenObject(parsed);
          outputArea.value = JSON.stringify(res, null, 2);
        } catch (err) {
          outputArea.value = '/* Error: Invalid JSON input - ' + err.message + ' */';
        }
      }

      btnFlat.addEventListener('click', () => {
        mode = 'flat';
        btnFlat.className = 'px-3 py-1.5 rounded-lg text-xs font-bold bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm';
        btnUnflat.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900';
        process();
      });

      btnUnflat.addEventListener('click', () => {
        mode = 'unflat';
        btnUnflat.className = 'px-3 py-1.5 rounded-lg text-xs font-bold bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm';
        btnFlat.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900';
        process();
      });

      inputArea.addEventListener('input', process);

      btnSample.addEventListener('click', () => {
        if (mode === 'flat') {
          inputArea.value = JSON.stringify({
            user: {
              id: 1042,
              profile: {
                name: "Sarah Jenkins",
                contact: { email: "sarah@example.com", phone: "+1 555-0192" },
                roles: ["admin", "editor"]
              },
              settings: { theme: "dark", notifications: { email: true, sms: false } }
            }
          }, null, 2);
        } else {
          inputArea.value = JSON.stringify({
            "user.id": 1042,
            "user.profile.name": "Sarah Jenkins",
            "user.profile.contact.email": "sarah@example.com",
            "user.profile.contact.phone": "+1 555-0192",
            "user.settings.theme": "dark",
            "user.settings.notifications.email": true
          }, null, 2);
        }
        process();
      });

      btnClear.addEventListener('click', () => {
        inputArea.value = '';
        outputArea.value = '';
      });

      btnCopy.addEventListener('click', () => {
        if (!outputArea.value) return;
        navigator.clipboard.writeText(outputArea.value);
        window.showToast?.('Copied to clipboard!', 'success');
      });
    