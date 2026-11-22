
      document.addEventListener('DOMContentLoaded', () => {
        let pdfBytes = null;
        let pdfDoc = null;
        let totalPages = 0;

        const dropzone = document.getElementById('pdf-dropzone');
        const fileInput = document.getElementById('pdf-file-input');
        const infoBar = document.getElementById('pdf-info-bar');
        const filenameEl = document.getElementById('pdf-filename');
        const pageCountEl = document.getElementById('pdf-page-count');
        const clearBtn = document.getElementById('pdf-clear-btn');
        const statusEl = document.getElementById('status-message');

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
            pdfDoc = await PDFLib.PDFDocument.load(pdfBytes);
            totalPages = pdfDoc.getPageCount();
            pageCountEl.textContent = totalPages + ' Pages';
            infoBar.classList.remove('hidden');
            window.showToast('Loaded ' + totalPages + ' pages successfully!', 'success');
          } catch (e) {
            window.showToast('Failed to parse PDF: ' + e.message, 'error');
          }
        });

        clearBtn.addEventListener('click', () => {
          pdfBytes = null;
          pdfDoc = null;
          fileInput.value = '';
          infoBar.classList.add('hidden');
          statusEl.classList.add('hidden');
        });

        function parsePageRanges(str, max) {
          if (!str || str.trim().toLowerCase() === 'all') {
            return Array.from({ length: max }, (_, i) => i);
          }
          const indices = new Set();
          const parts = str.split(',');
          for (let part of parts) {
            part = part.trim();
            if (part.includes('-')) {
              const [start, end] = part.split('-').map(n => parseInt(n.trim(), 10));
              if (!isNaN(start) && !isNaN(end)) {
                for (let i = Math.max(1, start); i <= Math.min(max, end); i++) {
                  indices.add(i - 1);
                }
              }
            } else {
              const num = parseInt(part, 10);
              if (!isNaN(num) && num >= 1 && num <= max) {
                indices.add(num - 1);
              }
            }
          }
          return Array.from(indices).sort((a, b) => a - b);
        }

        document.getElementById('btn-rotate-download').addEventListener('click', async () => {
          if (!pdfBytes) {
            window.showToast('Please upload a PDF first', 'error');
            return;
          }
          try {
            const angle = parseInt(document.getElementById('rotation-angle').value, 10);
            const targetStr = document.getElementById('target-pages').value;
            const doc = await PDFLib.PDFDocument.load(pdfBytes);
            const pages = doc.getPages();
            const selectedIndices = parsePageRanges(targetStr, pages.length);

            selectedIndices.forEach(idx => {
              const page = pages[idx];
              const currentRotation = page.getRotation().angle;
              page.setRotation(PDFLib.degrees((currentRotation + angle) % 360));
            });

            const modifiedBytes = await doc.save();
            downloadBlob(modifiedBytes, 'rotated_' + (filenameEl.textContent || 'document.pdf'));
            window.showToast('Rotated ' + selectedIndices.length + ' page(s) successfully!', 'success');
          } catch (err) {
            window.showToast('Error rotating PDF: ' + err.message, 'error');
          }
        });

        document.getElementById('btn-extract-download').addEventListener('click', async () => {
          if (!pdfBytes) {
            window.showToast('Please upload a PDF first', 'error');
            return;
          }
          try {
            const targetStr = document.getElementById('target-pages').value;
            const srcDoc = await PDFLib.PDFDocument.load(pdfBytes);
            const selectedIndices = parsePageRanges(targetStr, srcDoc.getPageCount());

            if (selectedIndices.length === 0) {
              window.showToast('No valid pages selected for extraction', 'error');
              return;
            }

            const newDoc = await PDFLib.PDFDocument.create();
            const copiedPages = await newDoc.copyPages(srcDoc, selectedIndices);
            copiedPages.forEach(p => newDoc.addPage(p));

            const newBytes = await newDoc.save();
            downloadBlob(newBytes, 'extracted_' + (filenameEl.textContent || 'document.pdf'));
            window.showToast('Extracted ' + selectedIndices.length + ' page(s) successfully!', 'success');
          } catch (err) {
            window.showToast('Error extracting PDF: ' + err.message, 'error');
          }
        });

        document.getElementById('btn-reset').addEventListener('click', () => {
          clearBtn.click();
          document.getElementById('target-pages').value = 'all';
          document.getElementById('rotation-angle').value = '90';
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
    