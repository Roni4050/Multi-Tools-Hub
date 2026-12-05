
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('xml-in');
        const output = document.getElementById('xml-out');
        const status = document.getElementById('xml-status');
        const btnRun = document.getElementById('btn-xml-run');
        const btnCopy = document.getElementById('btn-xml-copy');
        const btnSample = document.getElementById('btn-xml-sample');

        function formatXml(xml) {
          let formatted = '';
          let indent = 0;
          const tab = '  ';
          xml.split(/>\s*</).forEach(node => {
            if (node.match(/^\/\w/)) indent = Math.max(0, indent - 1);
            formatted += tab.repeat(indent) + '<' + node + '>\r\n';
            if (node.match(/^<?\w[^>]*[^\/]$/) && !node.startsWith('?') && !node.startsWith('!')) indent++;
          });
          return formatted.substring(1, formatted.length - 3);
        }

        function run() {
          const raw = input.value.trim();
          if (!raw) return;
          const parser = new DOMParser();
          const doc = parser.parseFromString(raw, 'application/xml');
          const parseError = doc.querySelector('parsererror');
          if (parseError) {
            status.className = 'text-xs font-medium px-3 py-2 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800';
            status.textContent = (window.MTH_T?window.MTH_T("XML Error:")+" ":'XML Error: ') + parseError.textContent.split('\n')[0];
            output.value = '';
          } else {
            status.className = 'text-xs font-medium px-3 py-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800';
            status.textContent = (window.MTH_T?window.MTH_T("Valid XML document formatted successfully."):'Valid XML document formatted successfully.');
            output.value = formatXml(raw);
            if (window.showToast) window.showToast('XML formatted cleanly!', 'success');
          }
        }

        btnRun.addEventListener('click', run);
        btnCopy.addEventListener('click', () => {
          if (!output.value) return;
          navigator.clipboard.writeText(output.value).then(() => {
            if (window.showToast) window.showToast('Copied to clipboard!', 'success');
          });
        });
        btnSample.addEventListener('click', () => {
          input.value = '<catalog><product id="P10"><name>Wireless Charger</name><category>Accessories</category><price>29.99</price></product><product id="P20"><name>USB Cable</name><category>Accessories</category><price>9.99</price></product></catalog>';
          run();
        });
      });
    