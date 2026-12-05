
      document.addEventListener('DOMContentLoaded', () => {
        let currentMode = 'j2y';
        const inArea = document.getElementById('jy-in');
        const outArea = document.getElementById('jy-out');
        const status = document.getElementById('jy-status');
        const lblSrc = document.getElementById('lbl-src');
        const lblDst = document.getElementById('lbl-dst');
        const modeJ2Y = document.getElementById('mode-j2y');
        const modeY2J = document.getElementById('mode-y2j');
        const btnRun = document.getElementById('btn-jy-run');
        const btnCopy = document.getElementById('btn-jy-copy');
        const btnSample = document.getElementById('btn-jy-sample');

        function setMode(m) {
          currentMode = m;
          if (m === 'j2y') {
            modeJ2Y.className = 'px-3.5 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-bold';
            modeY2J.className = 'px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800';
            lblSrc.textContent = (window.MTH_T?window.MTH_T("Source JSON"):'Source JSON');
            lblDst.textContent = (window.MTH_T?window.MTH_T("Target YAML"):'Target YAML');
          } else {
            modeY2J.className = 'px-3.5 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-bold';
            modeJ2Y.className = 'px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800';
            lblSrc.textContent = (window.MTH_T?window.MTH_T("Source YAML"):'Source YAML');
            lblDst.textContent = (window.MTH_T?window.MTH_T("Target JSON"):'Target JSON');
          }
          inArea.value = '';
          outArea.value = '';
        }

        modeJ2Y.addEventListener('click', () => setMode('j2y'));
        modeY2J.addEventListener('click', () => setMode('y2j'));

        function jsonToYaml(obj, indent = 0) {
          const pad = ' '.repeat(indent);
          if (Array.isArray(obj)) {
            if (obj.length === 0) return '[]';
            return obj.map(item => {
              if (typeof item === 'object' && item !== null) {
                return pad + '- ' + jsonToYaml(item, indent + 2).trim();
              }
              return pad + '- ' + item;
            }).join('\n');
          } else if (typeof obj === 'object' && obj !== null) {
            return Object.keys(obj).map(k => {
              const v = obj[k];
              if (typeof v === 'object' && v !== null) {
                return pad + k + ':\n' + jsonToYaml(v, indent + 2);
              }
              return pad + k + ': ' + (typeof v === 'string' && (v.includes(':') || v.includes('#')) ? '"' + v + '"' : v);
            }).join('\n');
          }
          return pad + String(obj);
        }

        function simpleYamlToJson(yaml) {
          const lines = yaml.split(/\r?\n/).filter(l => l.trim().length > 0 && !l.trim().startsWith('#'));
          const root = {};
          let curKey = null;
          lines.forEach(l => {
            const colon = l.indexOf(':');
            if (colon !== -1) {
              const k = l.slice(0, colon).trim();
              let v = l.slice(colon + 1).trim();
              if (v === '') {
                curKey = k;
                root[k] = [];
              } else {
                if (v.startsWith('"') && v.endsWith('"')) v = v.slice(1, -1);
                else if (v === 'true') v = true;
                else if (v === 'false') v = false;
                else if (!isNaN(Number(v))) v = Number(v);
                root[k] = v;
              }
            } else if (l.trim().startsWith('-') && curKey) {
              let item = l.trim().slice(1).trim();
              if (!isNaN(Number(item))) item = Number(item);
              root[curKey].push(item);
            }
          });
          return root;
        }

        function convert() {
          const raw = inArea.value.trim();
          if (!raw) return;
          try {
            if (currentMode === 'j2y') {
              const parsed = JSON.parse(raw);
              outArea.value = jsonToYaml(parsed);
              status.className = 'text-xs font-medium px-3 py-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800';
              status.textContent = (window.MTH_T?window.MTH_T("JSON converted to YAML."):'JSON converted to YAML.');
            } else {
              const parsed = simpleYamlToJson(raw);
              outArea.value = JSON.stringify(parsed, null, 2);
              status.className = 'text-xs font-medium px-3 py-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800';
              status.textContent = (window.MTH_T?window.MTH_T("YAML converted to JSON."):'YAML converted to JSON.');
            }
            if (window.showToast) window.showToast('Converted successfully!', 'success');
          } catch (e) {
            status.className = 'text-xs font-medium px-3 py-2 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800';
            status.textContent = (window.MTH_T?window.MTH_T("Conversion error:")+" ":'Conversion error: ') + e.message;
          }
        }

        btnRun.addEventListener('click', convert);
        btnCopy.addEventListener('click', () => {
          if (!outArea.value) return;
          navigator.clipboard.writeText(outArea.value).then(() => {
            if (window.showToast) window.showToast('Copied to clipboard!', 'success');
          });
        });
        btnSample.addEventListener('click', () => {
          if (currentMode === 'j2y') {
            inArea.value = '{\n  "apiVersion": "v1",\n  "kind": "Pod",\n  "metadata": {\n    "name": "web-service"\n  },\n  "spec": {\n    "containers": [80, 443]\n  }\n}';
          } else {
            inArea.value = 'apiVersion: v1\nkind: Pod\nmetadata: web-service\nreplicas: 3';
          }
          convert();
        });
      });
    