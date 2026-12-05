
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('h-in');
        const output = document.getElementById('h-out');
        const status = document.getElementById('h-status');
        const btnB = document.getElementById('btn-h-beautify');
        const btnM = document.getElementById('btn-h-minify');
        const btnCopy = document.getElementById('btn-h-copy');
        const btnSample = document.getElementById('btn-h-sample');

        function beautify(html) {
          let formatted = '';
          let indent = 0;
          const tab = '  ';
          const singleTags = ['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'];
          html.split(/>\s*</).forEach(node => {
            if (node.match(/^\/\w/)) indent = Math.max(0, indent - 1);
            formatted += tab.repeat(indent) + '<' + node + '>\n';
            const match = node.match(/^(\w+)/);
            const tag = match ? match[1].toLowerCase() : '';
            if (node.match(/^\w[^>]*[^\/]$/) && !singleTags.includes(tag) && !node.startsWith('!') && !node.startsWith('?')) {
              indent++;
            }
          });
          return formatted.trim().replace(/^<|>$/g, m => m === '<' ? '<' : '>');
        }

        function minify(html) {
          return html.replace(/<!--[\s\S]*?-->/g, '').replace(/\s+/g, ' ').replace(/>\s+</g, '><').trim();
        }

        btnB.addEventListener('click', () => {
          const val = input.value.trim();
          if (!val) return;
          output.value = beautify(val);
          status.className = 'text-xs font-medium px-3 py-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800';
          status.textContent = (window.MTH_T?window.MTH_T("HTML beautified with clean nesting."):'HTML beautified with clean nesting.');
        });

        btnM.addEventListener('click', () => {
          const val = input.value.trim();
          if (!val) return;
          const res = minify(val);
          output.value = res;
          const saved = val.length - res.length;
          status.className = 'text-xs font-medium px-3 py-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800';
          status.textContent = (window.MTH_T?window.MTH_T("Minified! Saved")+" ":'Minified! Saved ') + Math.max(0, saved) + ' characters (' + ((Math.max(0, saved)/val.length)*100).toFixed(1) + '% reduction).';
        });

        btnCopy.addEventListener('click', () => {
          if (!output.value) return;
          navigator.clipboard.writeText(output.value).then(() => {
            if (window.showToast) window.showToast('Copied to clipboard!', 'success');
          });
        });

        btnSample.addEventListener('click', () => {
          input.value = '<section class="pricing"><!-- Pricing Table --><div class="container"><h2>Simple Plans</h2><p>Choose what suits your team best.</p></div></section>';
          btnB.click();
        });
      });
    