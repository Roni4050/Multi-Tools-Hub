
      document.addEventListener('DOMContentLoaded', () => {
        let pdfBytes = null;
        let totalPages = 0;
        const dropzone = document.getElementById('pn-dropzone');
        const fileInput = document.getElementById('pn-file-input');
        const infoBar = document.getElementById('pn-info-bar');
        const filenameEl = document.getElementById('pn-filename');
        const pageCountEl = document.getElementById('pn-page-count');
        const clearBtn = document.getElementById('pn-clear-btn');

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
            window.showToast('PDF loaded with ' + totalPages + ' pages', 'success');
          } catch (e) {
            window.showToast('Failed to load PDF: ' + e.message, 'error');
          }
        });

        clearBtn.addEventListener('click', () => {
          pdfBytes = null;
          fileInput.value = '';
          infoBar.classList.add('hidden');
        });

        document.getElementById('btn-add-numbers-download').addEventListener('click', async () => {
          if (!pdfBytes) {
            window.showToast('Please upload a PDF document first', 'error');
            return;
          }

          try {
            const doc = await PDFLib.PDFDocument.load(pdfBytes);
            const font = await doc.embedFont(PDFLib.StandardFonts.Helvetica);
            const pages = doc.getPages();
            const format = document.getElementById('pn-format').value;
            const position = document.getElementById('pn-position').value;
            const prefix = document.getElementById('pn-prefix').value.trim();
            const startNum = parseInt(document.getElementById('pn-start-num').value, 10) || 1;
            const fontSize = parseInt(document.getElementById('pn-fontsize').value, 10) || 11;
            const padLen = parseInt(document.getElementById('pn-pad').value, 10) || 0;

            pages.forEach((page, idx) => {
              const currentNum = startNum + idx;
              let numStr = padLen > 0 ? String(currentNum).padStart(padLen, '0') : String(currentNum);
              let textToDraw = '';

              if (format === 'page_x_of_y') {
                textToDraw = 'Page ' + (idx + 1) + ' of ' + pages.length;
              } else if (format === 'number_only') {
                textToDraw = numStr;
              } else {
                textToDraw = prefix + numStr;
              }

              const textWidth = font.widthOfTextAtSize(textToDraw, fontSize);
              const { width, height } = page.getSize();
              let x = (width - textWidth) / 2;
              let y = 30; // default bottom-center

              if (position === 'bottom-right') {
                x = width - textWidth - 40;
                y = 30;
              } else if (position === 'top-right') {
                x = width - textWidth - 40;
                y = height - 35;
              } else if (position === 'top-center') {
                x = (width - textWidth) / 2;
                y = height - 35;
              }

              page.drawText(textToDraw, {
                x: x,
                y: y,
                size: fontSize,
                font: font,
                color: PDFLib.rgb(0.2, 0.2, 0.2)
              });
            });

            const modified = await doc.save();
            const blob = new Blob([modified], { type: 'application/pdf' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'numbered_' + (filenameEl.textContent || 'document.pdf');
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            window.showToast('Page numbers applied successfully!', 'success');
          } catch (e) {
            window.showToast('Error numbering PDF: ' + e.message, 'error');
          }
        });

        document.getElementById('btn-pn-reset').addEventListener('click', () => {
          clearBtn.click();
          document.getElementById('pn-start-num').value = '1';
        });
      });
    