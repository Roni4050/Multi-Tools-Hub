
      const baseIn = document.getElementById('gq-base');
      const modeIn = document.getElementById('gq-mode');
      const paramsIn = document.getElementById('gq-params-raw');
      const outStr = document.getElementById('gq-output-str');
      const copyBtn = document.getElementById('btn-copy-gq');

      function update() {
        const base = baseIn.value.trim();
        const mode = modeIn.value;
        const text = paramsIn.value.trim();

        if (mode === 'rest') {
          const lines = text.split(/\r?\n/).filter(l => l.includes('='));
          const urlParams = new URLSearchParams();
          lines.forEach(line => {
            const [k, ...vParts] = line.split('=');
            urlParams.append(k.trim(), vParts.join('=').trim());
          });
          const qs = urlParams.toString();
          outStr.value = qs ? `${base}?${qs}` : base;
        } else {
          outStr.value = `query GetUsers {\n  users(limit: 50, role: "admin") {\n    id\n    name\n    email\n    profile {\n      avatarUrl\n    }\n  }\n}`;
        }
      }

      [baseIn, modeIn, paramsIn].forEach(el => el.addEventListener('input', update));

      copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(outStr.value);
        window.showToast?.('Request string copied!', 'success');
      });

      update();
    