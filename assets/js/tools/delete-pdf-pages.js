
      document.addEventListener('DOMContentLoaded', () => {
        let pdfBytes = null;
        let totalPages = 0;

        const dropzone = document.getElementById('delete-dropzone');
        const fileInput = document.getElementById('delete-file-input');
        const infoBar = document.getElementById('delete-info-bar');
        const filenameEl = document.getElementById('delete-filename');
        const pageCountEl = document.getElementById('delete-page-count');
        const clearBtn = document.getElementById('delete-clear-btn');
        const pagesInput = document.getElementById('pages-to-delete');

        window.setupDropZone(dropzone, fileInput, async (files) => {
          const file = files[0];
          if (!file || file.type !== 'application/pdf') {
            window.showToast('Please upload a valid PDF document', 'error');
            return;
          }
          filenameEl.textContent = file.name;
          const arrayBuffer = await file.arrayBuffer();
          pdfBytes = new Uint8Array(arrayBuffer);
          try {
            const doc = await PDFLib.PDFDocument.load(pdfBytes);
            totalPages = doc.getPageCount();
            pageCountEl.textContent = totalPages + ' Pages';
            infoBar.classList.remove('hidden');
            window.showToast('Loaded PDF with ' + totalPages + ' pages', 'success');
          } catch (e) {
            window.showToast('Failed to load PDF: ' + e.message, 'error');
          }
        });

        clearBtn.addEventListener('click', () => {
          pdfBytes = null;
          fileInput.value = '';
          infoBar.classList.add('hidden');
        });

        document.getElementById('btn-delete-download').addEventListener('click', async () => {
          if (!pdfBytes) {
            window.showToast('Please upload a PDF file first', 'error');
            return;
          }
          const val = pagesInput.value.trim();
          if (!val) {
            window.showToast('Specify page numbers to delete', 'error');
            return;
          }

          try {
            const deleteIndices = new Set();
            val.split(',').forEach(part => {
              part = part.trim();
              if (part.includes('-')) {
                const [s, e] = part.split('-').map(n => parseInt(n.trim(), 10));
                if (!isNaN(s) && !isNaN(e)) {
                  for (let i = s; i <= e; i++) {
                    if (i >= 1 && i <= totalPages) deleteIndices.add(i - 1);
                  }
                }
              } else {
                const n = parseInt(part, 10);
                if (!isNaN(n) && n >= 1 && n <= totalPages) deleteIndices.add(n - 1);
              }
            });

            if (deleteIndices.size === 0) {
              window.showToast('No matching page numbers found', 'error');
              return;
            }
            if (deleteIndices.size >= totalPages) {
              window.showToast('Cannot delete all pages from the document', 'error');
              return;
            }

            const doc = await PDFLib.PDFDocument.load(pdfBytes);
            // Delete in reverse order so indices remain stable
            const sortedIndices = Array.from(deleteIndices).sort((a, b) => b - a);
            sortedIndices.forEach(idx => doc.removePage(idx));

            const modified = await doc.save();
            const blob = new Blob([modified], { type: 'application/pdf' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'cleaned_' + (filenameEl.textContent || 'document.pdf');
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            window.showToast('Deleted ' + sortedIndices.length + ' page(s) successfully!', 'success');
          } catch (e) {
            window.showToast('Error removing pages: ' + e.message, 'error');
          }
        });

        document.getElementById('btn-delete-reset').addEventListener('click', () => {
          clearBtn.click();
          pagesInput.value = '';
        });
      });
    