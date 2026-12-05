
      document.addEventListener('DOMContentLoaded', () => {
        if (window.pdfjsLib) {
          pdfjsLib.GlobalWorkerOptions.workerSrc = window.location.protocol === 'file:' ? '../assets/js/vendor/pdf.worker.min.js' : '/assets/js/vendor/pdf.worker.min.js';
        }
        const dropzone = document.getElementById('txt-dropzone');
        const fileInput = document.getElementById('txt-file-input');
        const infoBar = document.getElementById('txt-info-bar');
        const filenameEl = document.getElementById('txt-filename');
        const statsEl = document.getElementById('txt-stats');
        const output = document.getElementById('extracted-output');
        const clearBtn = document.getElementById('txt-clear-btn');

        window.setupDropZone(dropzone, fileInput, async (files) => {
          const file = files[0];
          if (!file || file.type !== 'application/pdf') {
            window.showToast('Please upload a valid PDF document', 'error');
            return;
          }
          filenameEl.textContent = file.name;
          const arrayBuffer = await file.arrayBuffer();
          try {
            output.value = 'Parsing PDF text... Please wait...';
            const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(arrayBuffer) });
            const doc = await loadingTask.promise;
            let fullText = '';
            let totalWords = 0;

            for (let i = 1; i <= doc.numPages; i++) {
              const page = await doc.getPage(i);
              const textContent = await page.getTextContent();
              let pageText = '';
              let lastY = null;

              for (const item of textContent.items) {
                if (lastY !== null && Math.abs(item.transform[5] - lastY) > 5) {
                  pageText += '\n';
                }
                pageText += item.str + ' ';
                lastY = item.transform[5];
              }

              fullText += '## Page ' + i + '\n\n' + pageText.trim() + '\n\n';
            }

            output.value = fullText.trim();
            const words = fullText.trim().split(/\s+/).filter(Boolean).length;
            statsEl.textContent = doc.numPages + ' Pages • ' + words + ' Words';
            infoBar.classList.remove('hidden');
            window.showToast('Extracted ' + words + ' words from ' + doc.numPages + ' pages!', 'success');
          } catch (e) {
            output.value = '';
            window.showToast('Error extracting text: ' + e.message, 'error');
          }
        });

        clearBtn.addEventListener('click', () => {
          fileInput.value = '';
          output.value = '';
          infoBar.classList.add('hidden');
        });

        document.getElementById('btn-copy-txt').addEventListener('click', () => {
          if (!output.value) return;
          window.copyToClipboard(output.value, 'Extracted text copied to clipboard!');
        });

        document.getElementById('btn-download-txt').addEventListener('click', () => {
          if (!output.value) {
            window.showToast('No text available to download', 'error');
            return;
          }
          const blob = new Blob([output.value], { type: 'text/plain;charset=utf-8' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = (filenameEl.textContent || 'document').replace(/\.pdf$/i, '') + '.txt';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        });

        document.getElementById('btn-download-md').addEventListener('click', () => {
          if (!output.value) {
            window.showToast('No text available to download', 'error');
            return;
          }
          const blob = new Blob([output.value], { type: 'text/markdown;charset=utf-8' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = (filenameEl.textContent || 'document').replace(/\.pdf$/i, '') + '.md';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        });
      });
    