
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('svg-code-input');
        const stats = document.getElementById('svg-size-stats');
        const renderBox = document.getElementById('svg-render-box');

        const sample = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="96" height="96" fill="none" stroke="#6366f1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\n  <!-- Sample Icon -->\n  <circle cx="12" cy="12" r="10"/>\n  <line x1="12" y1="8" x2="12" y2="12"/>\n  <line x1="12" y1="16" x2="12.01" y2="16"/>\n</svg>';
        input.value = sample;
        updateView();

        input.addEventListener('input', updateView);
        document.getElementById('btn-load-sample-svg').addEventListener('click', () => {
          input.value = sample;
          updateView();
        });

        function updateView() {
          const val = input.value.trim();
          stats.textContent = window.formatBytes(new Blob([val]).size);
          renderBox.innerHTML = val;
        }

        document.getElementById('btn-svg-minify').addEventListener('click', () => {
          let s = input.value;
          const origSize = new Blob([s]).size;
          s = s.replace(/<!--[\s\S]*?-->/g, '');
          s = s.replace(/>\s+</g, '><');
          s = s.replace(/\s{2,}/g, ' ');
          s = s.trim();
          input.value = s;
          updateView();
          const newSize = new Blob([s]).size;
          const savings = origSize > 0 ? Math.round(((origSize - newSize) / origSize) * 100) : 0;
          window.showToast('Minified SVG! Saved ' + savings + '% (' + (origSize - newSize) + ' bytes)', 'success');
        });

        document.getElementById('btn-svg-beautify').addEventListener('click', () => {
          let xml = input.value.replace(/>\s*</g, '><').trim();
          let formatted = '';
          let indent = 0;
          const pad = '  ';

          xml.split(/>\s*</).forEach(node => {
            if (node.match(/^\/\w/)) indent = Math.max(0, indent - 1);
            formatted += pad.repeat(indent) + '<' + node + '>\n';
            if (node.match(/^<?\w[^>]*[^\/]$/) && !node.startsWith('input')) indent++;
          });
          formatted = formatted.replace(/^</, '').replace(/>\n$/, '');
          input.value = formatted.trim();
          updateView();
          window.showToast('Formatted SVG with clean indentation!', 'success');
        });

        document.getElementById('btn-svg-copy').addEventListener('click', () => {
          window.copyToClipboard(input.value, 'SVG code copied to clipboard!');
        });
      });
    