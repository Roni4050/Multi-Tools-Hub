
      const modeIn = document.getElementById('cfg-mode');
      const inText = document.getElementById('cfg-input');
      const outText = document.getElementById('cfg-output');
      const lblIn = document.getElementById('lbl-cfg-in');
      const lblOut = document.getElementById('lbl-cfg-out');
      const copyBtn = document.getElementById('btn-copy-cfg');

      function objToYaml(obj, indent = 0) {
        let yaml = '';
        const spaces = ' '.repeat(indent);
        for (const k in obj) {
          const val = obj[k];
          if (typeof val === 'object' && val !== null && !Array.isArray(val)) {
            yaml += `${spaces}${k}:\n${objToYaml(val, indent + 2)}`;
          } else if (Array.isArray(val)) {
            yaml += `${spaces}${k}:\n`;
            val.forEach(item => {
              yaml += `${spaces}  - ${typeof item === 'object' ? JSON.stringify(item) : item}\n`;
            });
          } else {
            yaml += `${spaces}${k}: ${val}\n`;
          }
        }
        return yaml;
      }

      function update() {
        const mode = modeIn.value;
        const text = inText.value.trim();

        if (mode === 'json2yaml') {
          lblIn.textContent = (window.MTH_T?window.MTH_T("Source JSON"):'Source JSON');
          lblOut.textContent = (window.MTH_T?window.MTH_T("Converted YAML"):'Converted YAML');
          try {
            const parsed = JSON.parse(text);
            outText.value = objToYaml(parsed);
          } catch (e) {
            outText.value = '# Error: Invalid JSON syntax';
          }
        } else {
          lblIn.textContent = (window.MTH_T?window.MTH_T("Source YAML"):'Source YAML');
          lblOut.textContent = (window.MTH_T?window.MTH_T("Converted JSON"):'Converted JSON');
          // Simple key-value yaml line parser
          try {
            const lines = text.split('\n');
            const result = {};
            lines.forEach(l => {
              const parts = l.split(':');
              if (parts.length >= 2) {
                result[parts[0].trim()] = parts.slice(1).join(':').trim();
              }
            });
            outText.value = JSON.stringify(result, null, 2);
          } catch (e) {
            outText.value = '// Error parsing YAML';
          }
        }
      }

      modeIn.addEventListener('change', update);
      inText.addEventListener('input', update);

      copyBtn.addEventListener('click', () => {
        if (!outText.value) return;
        navigator.clipboard.writeText(outText.value);
        window.showToast?.('Copied configuration to clipboard!', 'success');
      });

      inText.value = JSON.stringify({
        server: { port: 8080, host: "0.0.0.0" },
        database: { url: "postgres://localhost:5432/db", pool: 10 },
        tags: ["api", "production", "v2"]
      }, null, 2);
      update();
    