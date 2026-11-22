
      const dropzone = document.getElementById('dataurl-dropzone');
      const fileInput = document.getElementById('dataurl-file');
      const resultPanel = document.getElementById('dataurl-result-panel');
      const fileNameEl = document.getElementById('dataurl-filename');
      const fileSizeEl = document.getElementById('dataurl-filesize');
      const rawOut = document.getElementById('dataurl-output-raw');
      const htmlOut = document.getElementById('dataurl-output-html');
      const cssOut = document.getElementById('dataurl-output-css');

      dropzone.addEventListener('click', () => fileInput.click());
      dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('border-indigo-500'); });
      dropzone.addEventListener('dragleave', () => dropzone.classList.remove('border-indigo-500'));
      dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('border-indigo-500');
        if (e.dataTransfer.files.length) handleFile(e.dataTransfer.files[0]);
      });

      fileInput.addEventListener('change', (e) => {
        if (e.target.files.length) handleFile(e.target.files[0]);
      });

      function handleFile(file) {
        fileNameEl.textContent = file.name;
        const kb = (file.size / 1024).toFixed(1);
        fileSizeEl.textContent = `Size: ${kb} KB | Type: ${file.type || 'application/octet-stream'}`;

        const reader = new FileReader();
        reader.onload = (e) => {
          const dataUrl = e.target.result;
          rawOut.value = dataUrl;

          // HTML snippet
          if (file.type.startsWith('image/')) {
            htmlOut.value = `<img src="${dataUrl}" alt="${file.name.replace(/\.[^/.]+$/, '')}" />`;
            cssOut.value = `.custom-bg {\n  background-image: url('${dataUrl}');\n}`;
          } else if (file.name.endsWith('.woff2') || file.name.endsWith('.woff') || file.name.endsWith('.ttf')) {
            const fontFormat = file.name.endsWith('.woff2') ? 'woff2' : file.name.endsWith('.woff') ? 'woff' : 'truetype';
            htmlOut.value = `<!-- Font data url (${kb} KB) -->`;
            cssOut.value = `@font-face {\n  font-family: 'CustomFont';\n  src: url('${dataUrl}') format('${fontFormat}');\n  font-weight: normal;\n  font-style: normal;\n}`;
          } else {
            htmlOut.value = `<a href="${dataUrl}" download="${file.name}">Download ${file.name}</a>`;
            cssOut.value = `/* Binary data URL for ${file.name} */`;
          }

          resultPanel.classList.remove('hidden');
        };
        reader.readAsDataURL(file);
      }

      document.getElementById('btn-copy-raw-dataurl').addEventListener('click', () => {
        navigator.clipboard.writeText(rawOut.value);
        window.showToast?.('Data URL copied to clipboard!', 'success');
      });
      document.getElementById('btn-copy-html-tag').addEventListener('click', () => {
        navigator.clipboard.writeText(htmlOut.value);
        window.showToast?.('HTML snippet copied!', 'success');
      });
      document.getElementById('btn-copy-css-tag').addEventListener('click', () => {
        navigator.clipboard.writeText(cssOut.value);
        window.showToast?.('CSS snippet copied!', 'success');
      });
    