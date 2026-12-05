
      document.addEventListener('DOMContentLoaded', () => {
        let pdfBytes = null;
        let originalFileName = 'form.pdf';
        const dropzone = document.getElementById('flat-dropzone');
        const fileInput = document.getElementById('flat-file-input');
        const infoBar = document.getElementById('flat-info-bar');
        const filenameEl = document.getElementById('flat-filename');
        const fieldCountEl = document.getElementById('flat-field-count');
        const clearBtn = document.getElementById('flat-clear-btn');

        window.setupDropZone(dropzone, fileInput, async (files) => {
          const file = files[0];
          if (!file || file.type !== 'application/pdf') {
            window.showToast('Please upload a valid PDF document', 'error');
            return;
          }
          originalFileName = file.name;
          filenameEl.textContent = file.name;
          const arrayBuffer = await file.arrayBuffer();
          pdfBytes = new Uint8Array(arrayBuffer);
          try {
            const doc = await PDFLib.PDFDocument.load(pdfBytes);
            const form = doc.getForm();
            const fields = form.getFields();
            fieldCountEl.textContent = fields.length + ' Form Fields Detected';
            infoBar.classList.remove('hidden');
            window.showToast('Found ' + fields.length + ' interactive form fields!', 'success');
          } catch (e) {
            fieldCountEl.textContent = (window.MTH_T?window.MTH_T("Document Loaded (No standard form detected)"):'Document Loaded (No standard form detected)');
            infoBar.classList.remove('hidden');
          }
        });

        clearBtn.addEventListener('click', () => {
          pdfBytes = null;
          fileInput.value = '';
          infoBar.classList.add('hidden');
        });

        document.getElementById('btn-flatten-download').addEventListener('click', async () => {
          if (!pdfBytes) {
            window.showToast('Please upload a PDF form first', 'error');
            return;
          }
          try {
            const doc = await PDFLib.PDFDocument.load(pdfBytes);
            try {
              const form = doc.getForm();
              form.flatten();
            } catch (err) {
              // no form or already flattened
            }

            const modified = await doc.save();
            const blob = new Blob([modified], { type: 'application/pdf' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'flattened_' + originalFileName;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            window.showToast('PDF form flattened and downloaded!', 'success');
          } catch (e) {
            window.showToast('Error flattening PDF: ' + e.message, 'error');
          }
        });
      });
    