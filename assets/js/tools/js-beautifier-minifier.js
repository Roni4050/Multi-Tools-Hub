
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('j-in');
        const output = document.getElementById('j-out');
        const status = document.getElementById('j-status');
        const btnB = document.getElementById('btn-j-beautify');
        const btnM = document.getElementById('btn-j-minify');
        const btnCopy = document.getElementById('btn-j-copy');
        const btnSample = document.getElementById('btn-j-sample');

        function beautify(code) {
          let indent = 0;
          let out = '';
          const lines = code.replace(/\{/g, '{\n').replace(/\}/g, '\n}\n').replace(/;/g, ';\n').split('\n');
          for (let line of lines) {
            line = line.trim();
            if (!line) continue;
            if (line.startsWith('}')) indent = Math.max(0, indent - 1);
            out += '  '.repeat(indent) + line + '\n';
            if (line.endsWith('{')) indent++;
          }
          return out.trim();
        }

        function minify(code) {
          return code
            .replace(/\/\*[\s\S]*?\*\//g, '')
            .replace(/\/\/.*$/gm, '')
            .replace(/\s+/g, ' ')
            .replace(/\s*([=+\-*\/<>!&|{}();,:])\s*/g, '$1')
            .trim();
        }

        btnB.addEventListener('click', () => {
          const val = input.value.trim();
          if (!val) return;
          output.value = beautify(val);
          status.className = 'text-xs font-medium px-3 py-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800';
          status.textContent = (window.MTH_T?window.MTH_T("JavaScript beautified successfully."):'JavaScript beautified successfully.');
        });

        btnM.addEventListener('click', () => {
          const val = input.value.trim();
          if (!val) return;
          const res = minify(val);
          output.value = res;
          const saved = val.length - res.length;
          status.className = 'text-xs font-medium px-3 py-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800';
          status.textContent = (window.MTH_T?window.MTH_T("Minified! Saved")+" ":'Minified! Saved ') + Math.max(0, saved) + ' bytes (' + ((Math.max(0, saved)/val.length)*100).toFixed(1) + '% reduction).';
        });

        btnCopy.addEventListener('click', () => {
          if (!output.value) return;
          navigator.clipboard.writeText(output.value).then(() => {
            if (window.showToast) window.showToast('Copied to clipboard!', 'success');
          });
        });

        btnSample.addEventListener('click', () => {
          input.value = '// Calculate factorial\nfunction factorial(n){if(n===0||n===1)return 1;return n*factorial(n-1);}console.log(factorial(5));';
          btnB.click();
        });
      });
    