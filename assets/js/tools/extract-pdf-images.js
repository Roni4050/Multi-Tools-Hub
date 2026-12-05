
      document.addEventListener('DOMContentLoaded', () => {
        if (window.pdfjsLib) {
          pdfjsLib.GlobalWorkerOptions.workerSrc = window.location.protocol === 'file:' ? '../assets/js/vendor/pdf.worker.min.js' : '/assets/js/vendor/pdf.worker.min.js';
        }
        const dropzone = document.getElementById('img-dropzone');
        const fileInput = document.getElementById('img-file-input');
        const infoBar = document.getElementById('img-info-bar');
        const filenameEl = document.getElementById('img-filename');
        const countBadge = document.getElementById('img-count-badge');
        const clearBtn = document.getElementById('img-clear-btn');
        const gallery = document.getElementById('extracted-gallery');
        const galleryGrid = document.getElementById('gallery-grid');
        const zipBtn = document.getElementById('btn-download-all-zip');

        let extractedImages = [];

        window.setupDropZone(dropzone, fileInput, async (files) => {
          const file = files[0];
          if (!file || file.type !== 'application/pdf') {
            window.showToast('Please upload a valid PDF document', 'error');
            return;
          }
          filenameEl.textContent = file.name;
          galleryGrid.innerHTML = '';
          extractedImages = [];

          try {
            const arrayBuffer = await file.arrayBuffer();
            const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(arrayBuffer) });
            const doc = await loadingTask.promise;

            for (let i = 1; i <= doc.numPages; i++) {
              const page = await doc.getPage(i);
              const viewport = page.getViewport({ scale: 1.5 });
              const canvas = document.createElement('canvas');
              const ctx = canvas.getContext('2d');
              canvas.width = viewport.width;
              canvas.height = viewport.height;

              await page.render({ canvasContext: ctx, viewport: viewport }).promise;
              const dataUrl = canvas.toDataURL('image/png');
              extractedImages.push({
                name: 'page_' + i + '.png',
                dataUrl: dataUrl
              });

              // Add thumbnail card
              const card = document.createElement('div');
              card.className = 'p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex flex-col items-center gap-2';
              card.innerHTML = `
                <img src="${dataUrl}" class="w-full h-32 object-contain rounded border border-slate-100 dark:border-slate-800">
                <div class="flex items-center justify-between w-full text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                  <span>Page ${i}</span>
                  <a href="${dataUrl}" download="page_${i}.png" class="text-indigo-600 hover:underline">PNG</a>
                </div>
              `;
              galleryGrid.appendChild(card);
            }

            countBadge.textContent = extractedImages.length + ' Pages Extracted';
            infoBar.classList.remove('hidden');
            gallery.classList.remove('hidden');
            window.showToast('Rendered ' + extractedImages.length + ' page images successfully!', 'success');
          } catch (e) {
            window.showToast('Error extracting images: ' + e.message, 'error');
          }
        });

        clearBtn.addEventListener('click', () => {
          fileInput.value = '';
          galleryGrid.innerHTML = '';
          extractedImages = [];
          infoBar.classList.add('hidden');
          gallery.classList.add('hidden');
        });

        zipBtn.addEventListener('click', async () => {
          if (extractedImages.length === 0) return;
          try {
            const zip = new JSZip();
            extractedImages.forEach(img => {
              const base64Data = img.dataUrl.replace(/^data:image\/png;base64,/, '');
              zip.file(img.name, base64Data, { base64: true });
            });
            const zipBlob = await zip.generateAsync({ type: 'blob' });
            const url = URL.createObjectURL(zipBlob);
            const a = document.createElement('a');
            a.href = url;
            a.download = (filenameEl.textContent || 'pdf_images').replace(/\.pdf$/i, '') + '_images.zip';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            window.showToast('Downloaded ZIP file containing all images!', 'success');
          } catch (e) {
            window.showToast('Error generating ZIP: ' + e.message, 'error');
          }
        });
      });
    