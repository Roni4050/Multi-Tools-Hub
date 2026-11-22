
      document.addEventListener('DOMContentLoaded', () => {
        let pdfBytes = null;
        const dropzone = document.getElementById('wm-dropzone');
        const fileInput = document.getElementById('wm-file-input');
        const infoBar = document.getElementById('wm-info-bar');
        const filenameEl = document.getElementById('wm-filename');
        const pageCountEl = document.getElementById('wm-page-count');
        const clearBtn = document.getElementById('wm-clear-btn');
        const opacitySlider = document.getElementById('wm-opacity');
        const opacityVal = document.getElementById('wm-opacity-val');

        opacitySlider.addEventListener('input', (e) => {
          opacityVal.textContent = Math.round(parseFloat(e.target.value) * 100) + '%';
        });

        document.querySelectorAll('.wm-preset').forEach(btn => {
          btn.addEventListener('click', () => {
            document.getElementById('wm-text').value = btn.getAttribute('data-val');
          });
        });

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
            pageCountEl.textContent = doc.getPageCount() + ' Pages';
            infoBar.classList.remove('hidden');
            window.showToast('PDF loaded successfully!', 'success');
          } catch (e) {
            window.showToast('Failed to load PDF: ' + e.message, 'error');
          }
        });

        clearBtn.addEventListener('click', () => {
          pdfBytes = null;
          fileInput.value = '';
          infoBar.classList.add('hidden');
        });

        document.getElementById('btn-watermark-download').addEventListener('click', async () => {
          if (!pdfBytes) {
            window.showToast('Please upload a PDF file first', 'error');
            return;
          }
          const text = document.getElementById('wm-text').value.trim();
          if (!text) {
            window.showToast('Please enter watermark text', 'error');
            return;
          }

          try {
            const doc = await PDFLib.PDFDocument.load(pdfBytes);
            const font = await doc.embedFont(PDFLib.StandardFonts.HelveticaBold);
            const pages = doc.getPages();
            const angleVal = parseInt(document.getElementById('wm-angle').value, 10);
            const fontSize = parseInt(document.getElementById('wm-fontsize').value, 10);
            const opacity = parseFloat(document.getElementById('wm-opacity').value);
            const colorMode = document.getElementById('wm-color').value;
            const posMode = document.getElementById('wm-position').value;

            let color;
            if (colorMode === 'red') color = PDFLib.rgb(0.85, 0.15, 0.15);
            else if (colorMode === 'blue') color = PDFLib.rgb(0.15, 0.35, 0.85);
            else if (colorMode === 'black') color = PDFLib.rgb(0.05, 0.05, 0.05);
            else color = PDFLib.rgb(0.5, 0.5, 0.5);

            const textWidth = font.widthOfTextAtSize(text, fontSize);
            const textHeight = font.heightAtSize(fontSize);

            pages.forEach(page => {
              const { width, height } = page.getSize();
              let x = width / 2;
              let y = height / 2;

              if (posMode === 'top') y = height - 80;
              if (posMode === 'bottom') y = 60;

              // Center text relative to coordinates
              page.drawText(text, {
                x: x - (textWidth / 2) * Math.cos((angleVal * Math.PI) / 180),
                y: y - (textWidth / 2) * Math.sin((angleVal * Math.PI) / 180),
                size: fontSize,
                font: font,
                color: color,
                opacity: opacity,
                rotate: PDFLib.degrees(angleVal)
              });
            });

            const modified = await doc.save();
            const blob = new Blob([modified], { type: 'application/pdf' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'watermarked_' + (filenameEl.textContent || 'document.pdf');
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            window.showToast('Watermark added to ' + pages.length + ' pages!', 'success');
          } catch (e) {
            window.showToast('Error applying watermark: ' + e.message, 'error');
          }
        });

        document.getElementById('btn-watermark-reset').addEventListener('click', () => {
          clearBtn.click();
          document.getElementById('wm-text').value = 'CONFIDENTIAL';
          document.getElementById('wm-opacity').value = '0.25';
          opacityVal.textContent = '25%';
        });
      });
    