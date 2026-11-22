
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('md-input');
        const preview = document.getElementById('md-preview');

        function parseMarkdown(md) {
          let html = md
            .replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold mb-3">$1</h1>')
            .replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold mb-2">$1</h2>')
            .replace(/^### (.*$)/gim, '<h3 class="text-lg font-bold mb-1">$1</h3>')
            .replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/gim, '<em>$1</em>')
            .replace(/^\> (.*$)/gim, '<blockquote class="border-l-4 border-indigo-500 pl-3 my-2 italic">$1</blockquote>')
            .replace(/^- (.*$)/gim, '<li class="ml-4 list-disc">$1</li>')
            .replace(/\n\n/gim, '<p class="mb-3"></p>')
            .replace(/\n/gim, '<br>');
          return html;
        }

        function updatePreview() {
          preview.innerHTML = parseMarkdown(input.value);
        }

        input.addEventListener('input', updatePreview);

        const sample = '# Project Technical Specification\n\n## Executive Summary\nThis document outlines system architecture, offline capabilities, and security boundaries.\n\n## Core Deliverables\n- 100% Client-Side Privacy\n- High Performance Web APIs\n- Comprehensive SEO Coverage\n\n> MultiTools Hub provides private utilities without server subscriptions.\n\n### Status\nReady for production deployment.';
        input.value = sample;
        updatePreview();

        document.getElementById('btn-load-md-sample').addEventListener('click', () => {
          input.value = sample;
          updatePreview();
        });

        document.getElementById('btn-print-doc').addEventListener('click', () => {
          window.print();
        });

        document.getElementById('btn-export-pdf').addEventListener('click', async () => {
          try {
            const doc = await PDFLib.PDFDocument.create();
            const fontBold = await doc.embedFont(PDFLib.StandardFonts.HelveticaBold);
            const fontRegular = await doc.embedFont(PDFLib.StandardFonts.Helvetica);
            let page = doc.addPage([595.28, 841.89]); // A4
            let y = 800;

            const lines = input.value.split('\n');
            for (let line of lines) {
              if (y < 60) {
                page = doc.addPage([595.28, 841.89]);
                y = 800;
              }

              if (line.startsWith('# ')) {
                page.drawText(line.replace('# ', ''), { x: 50, y: y, size: 20, font: fontBold, color: PDFLib.rgb(0.1, 0.1, 0.1) });
                y -= 30;
              } else if (line.startsWith('## ')) {
                page.drawText(line.replace('## ', ''), { x: 50, y: y, size: 15, font: fontBold, color: PDFLib.rgb(0.2, 0.2, 0.2) });
                y -= 24;
              } else if (line.startsWith('### ')) {
                page.drawText(line.replace('### ', ''), { x: 50, y: y, size: 12, font: fontBold, color: PDFLib.rgb(0.3, 0.3, 0.3) });
                y -= 20;
              } else if (line.startsWith('- ')) {
                page.drawText('• ' + line.replace('- ', ''), { x: 65, y: y, size: 10, font: fontRegular, color: PDFLib.rgb(0.2, 0.2, 0.2) });
                y -= 16;
              } else if (line.trim().length > 0) {
                page.drawText(line, { x: 50, y: y, size: 10, font: fontRegular, color: PDFLib.rgb(0.25, 0.25, 0.25) });
                y -= 16;
              } else {
                y -= 10;
              }
            }

            const pdfBytes = await doc.save();
            const blob = new Blob([pdfBytes], { type: 'application/pdf' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'document.pdf';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            window.showToast('Exported Markdown to styled PDF!', 'success');
          } catch (e) {
            window.showToast('Error exporting PDF: ' + e.message, 'error');
          }
        });
      });
    