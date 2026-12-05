
      document.addEventListener('DOMContentLoaded', () => {
        if (window.pdfjsLib) {
          pdfjsLib.GlobalWorkerOptions.workerSrc = window.location.protocol === 'file:' ? '../assets/js/vendor/pdf.worker.min.js' : '/assets/js/vendor/pdf.worker.min.js';
        }
        let pdfBytes = null;
        let totalPages = 0;
        const dropzone = document.getElementById('gray-dropzone');
        const fileInput = document.getElementById('gray-file-input');
        const infoBar = document.getElementById('gray-info-bar');
        const filenameEl = document.getElementById('gray-filename');
        const pageCountEl = document.getElementById('gray-page-count');
        const clearBtn = document.getElementById('gray-clear-btn');
        const progressBar = document.getElementById('gray-progress-bar');
        const progressFill = document.getElementById('gray-progress-fill');
        const progressText = document.getElementById('gray-progress-text');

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
            const loadingTask = pdfjsLib.getDocument({ data: pdfBytes });
            const doc = await loadingTask.promise;
            totalPages = doc.numPages;
            pageCountEl.textContent = totalPages + ' Pages';
            infoBar.classList.remove('hidden');
            window.showToast('Loaded ' + totalPages + ' pages for grayscale conversion', 'success');
          } catch (e) {
            window.showToast('Error loading PDF: ' + e.message, 'error');
          }
        });

        clearBtn.addEventListener('click', () => {
          pdfBytes = null;
          fileInput.value = '';
          infoBar.classList.add('hidden');
          progressBar.classList.add('hidden');
        });

        document.getElementById('btn-convert-grayscale').addEventListener('click', async () => {
          if (!pdfBytes) {
            window.showToast('Please upload a PDF document first', 'error');
            return;
          }

          progressBar.classList.remove('hidden');
          const contrastMode = document.getElementById('gray-contrast').value;
          const renderScale = parseFloat(document.getElementById('gray-scale').value) || 1.5;

          try {
            const loadingTask = pdfjsLib.getDocument({ data: pdfBytes });
            const pdfDoc = await loadingTask.promise;
            const newDoc = await PDFLib.PDFDocument.create();

            for (let i = 1; i <= pdfDoc.numPages; i++) {
              const page = await pdfDoc.getPage(i);
              const viewport = page.getViewport({ scale: renderScale });
              const canvas = document.createElement('canvas');
              const ctx = canvas.getContext('2d');
              canvas.width = viewport.width;
              canvas.height = viewport.height;

              await page.render({ canvasContext: ctx, viewport: viewport }).promise;

              // Convert to grayscale
              const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
              const d = imgData.data;
              for (let j = 0; j < d.length; j += 4) {
                let gray = 0.299 * d[j] + 0.587 * d[j + 1] + 0.114 * d[j + 2];
                if (contrastMode === 'high') {
                  gray = gray > 180 ? 255 : gray < 70 ? 0 : gray;
                } else if (contrastMode === 'darker') {
                  gray = Math.max(0, gray - 20);
                }
                d[j] = gray;
                d[j + 1] = gray;
                d[j + 2] = gray;
              }
              ctx.putImageData(imgData, 0, 0);

              const jpgUrl = canvas.toDataURL('image/jpeg', 0.85);
              const jpgImageBytes = await fetch(jpgUrl).then(res => res.arrayBuffer());
              const embeddedJpg = await newDoc.embedJpg(jpgImageBytes);

              // Original unscaled page dimensions in PDF points
              const origViewport = page.getViewport({ scale: 1.0 });
              const newPage = newDoc.addPage([origViewport.width, origViewport.height]);
              newPage.drawImage(embeddedJpg, {
                x: 0,
                y: 0,
                width: origViewport.width,
                height: origViewport.height
              });

              const percent = Math.round((i / pdfDoc.numPages) * 100);
              progressFill.style.width = percent + '%';
              progressText.textContent = percent + '% (' + i + '/' + pdfDoc.numPages + ')';
            }

            const finalBytes = await newDoc.save();
            const blob = new Blob([finalBytes], { type: 'application/pdf' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'grayscale_' + (filenameEl.textContent || 'document.pdf');
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            progressBar.classList.add('hidden');
            window.showToast('Converted all pages to grayscale successfully!', 'success');
          } catch (e) {
            progressBar.classList.add('hidden');
            window.showToast('Error converting to grayscale: ' + e.message, 'error');
          }
        });

        document.getElementById('btn-gray-reset').addEventListener('click', () => {
          clearBtn.click();
        });
      });
    