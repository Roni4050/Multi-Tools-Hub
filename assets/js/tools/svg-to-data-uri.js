
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('uri-svg-input');
        const outUri = document.getElementById('out-uri');
        const outCss = document.getElementById('out-css');
        const outHtml = document.getElementById('out-html');

        const sample = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#4f46e5" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
        input.value = sample;
        convert();

        input.addEventListener('input', convert);

        function convert() {
          const raw = input.value.trim();
          if (!raw) {
            outUri.value = ''; outCss.value = ''; outHtml.value = '';
            return;
          }
          const encoded = 'data:image/svg+xml;utf8,' + encodeURIComponent(raw.replace(/\s+/g, ' '));
          outUri.value = encoded;
          outCss.value = 'background-image: url("' + encoded + '");';
          outHtml.value = '<img src="' + encoded + '" alt="Icon" />';
        }

        document.getElementById('btn-copy-uri').addEventListener('click', () => window.copyToClipboard(outUri.value));
        document.getElementById('btn-copy-css').addEventListener('click', () => window.copyToClipboard(outCss.value));
        document.getElementById('btn-copy-html').addEventListener('click', () => window.copyToClipboard(outHtml.value));
      });
    