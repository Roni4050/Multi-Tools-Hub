
      document.addEventListener('DOMContentLoaded', () => {
        let pdfBytes = null;
        let originalFileName = 'document.pdf';
        const dropzone = document.getElementById('meta-dropzone');
        const fileInput = document.getElementById('meta-file-input');
        const titleInput = document.getElementById('meta-title');
        const authorInput = document.getElementById('meta-author');
        const subjectInput = document.getElementById('meta-subject');
        const keywordsInput = document.getElementById('meta-keywords');
        const producerInput = document.getElementById('meta-producer');
        const creatorInput = document.getElementById('meta-creator');

        window.setupDropZone(dropzone, fileInput, async (files) => {
          const file = files[0];
          if (!file || file.type !== 'application/pdf') {
            window.showToast('Please upload a valid PDF document', 'error');
            return;
          }
          originalFileName = file.name;
          const arrayBuffer = await file.arrayBuffer();
          pdfBytes = new Uint8Array(arrayBuffer);
          try {
            const doc = await PDFLib.PDFDocument.load(pdfBytes);
            titleInput.value = doc.getTitle() || '';
            authorInput.value = doc.getAuthor() || '';
            subjectInput.value = doc.getSubject() || '';
            keywordsInput.value = (doc.getKeywords() || []).join(', ');
            producerInput.value = doc.getProducer() || '';
            creatorInput.value = doc.getCreator() || '';
            window.showToast('Loaded metadata from ' + file.name, 'success');
          } catch (e) {
            window.showToast('Error reading metadata: ' + e.message, 'error');
          }
        });

        document.getElementById('btn-save-metadata').addEventListener('click', async () => {
          if (!pdfBytes) {
            window.showToast('Please upload a PDF first', 'error');
            return;
          }
          try {
            const doc = await PDFLib.PDFDocument.load(pdfBytes);
            doc.setTitle(titleInput.value.trim());
            doc.setAuthor(authorInput.value.trim());
            doc.setSubject(subjectInput.value.trim());
            const kw = keywordsInput.value.split(',').map(s => s.trim()).filter(Boolean);
            doc.setKeywords(kw);
            doc.setProducer(producerInput.value.trim());
            doc.setCreator(creatorInput.value.trim());

            const updatedBytes = await doc.save();
            downloadBlob(updatedBytes, 'updated_' + originalFileName);
            window.showToast('Saved metadata and downloaded PDF!', 'success');
          } catch (e) {
            window.showToast('Error updating metadata: ' + e.message, 'error');
          }
        });

        document.getElementById('btn-strip-metadata').addEventListener('click', async () => {
          if (!pdfBytes) {
            window.showToast('Please upload a PDF first', 'error');
            return;
          }
          try {
            const doc = await PDFLib.PDFDocument.load(pdfBytes);
            doc.setTitle('');
            doc.setAuthor('');
            doc.setSubject('');
            doc.setKeywords([]);
            doc.setProducer('');
            doc.setCreator('');

            titleInput.value = '';
            authorInput.value = '';
            subjectInput.value = '';
            keywordsInput.value = '';
            producerInput.value = '';
            creatorInput.value = '';

            const strippedBytes = await doc.save();
            downloadBlob(strippedBytes, 'anonymized_' + originalFileName);
            window.showToast('All metadata stripped completely!', 'success');
          } catch (e) {
            window.showToast('Error stripping metadata: ' + e.message, 'error');
          }
        });

        function downloadBlob(bytes, filename) {
          const blob = new Blob([bytes], { type: 'application/pdf' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = filename;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        }
      });
    