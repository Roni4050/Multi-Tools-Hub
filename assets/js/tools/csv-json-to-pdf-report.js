
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('data-input');
        const titleInput = document.getElementById('report-title');
        const subtitleInput = document.getElementById('report-subtitle');

        const sampleCSV = 'Product,SKU,Units Sold,Revenue,Margin %\nPremium Cloud Suite,SKU-101,1420,$71,000,78%\nClient Security License,SKU-205,890,$35,600,82%\nDatabase Optimization Pro,SKU-310,430,$43,000,65%\nEnterprise Dedicated Node,SKU-402,120,$60,000,90%\nMaintenance Retainer,SKU-501,250,$25,000,85%';

        input.value = sampleCSV;

        document.getElementById('btn-load-csv-sample').addEventListener('click', () => {
          input.value = sampleCSV;
        });

        document.getElementById('btn-generate-table-pdf').addEventListener('click', async () => {
          const raw = input.value.trim();
          if (!raw) {
            window.showToast('Please paste CSV or JSON data first', 'error');
            return;
          }

          let rows = [];
          if (raw.startsWith('[') || raw.startsWith('{')) {
            try {
              const parsed = JSON.parse(raw);
              const arr = Array.isArray(parsed) ? parsed : [parsed];
              if (arr.length > 0) {
                const headers = Object.keys(arr[0]);
                rows.push(headers);
                arr.forEach(item => {
                  rows.push(headers.map(h => String(item[h] || '')));
                });
              }
            } catch (e) {
              window.showToast('Invalid JSON: ' + e.message, 'error');
              return;
            }
          } else {
            // Parse CSV lines
            rows = raw.split('\n').map(line => line.split(',').map(cell => cell.trim().replace(/^"|"$/g, ''))).filter(r => r.length > 0 && r[0] !== '');
          }

          if (rows.length === 0) {
            window.showToast('No tabular data rows found', 'error');
            return;
          }

          try {
            const doc = await PDFLib.PDFDocument.create();
            const fontBold = await doc.embedFont(PDFLib.StandardFonts.HelveticaBold);
            const fontRegular = await doc.embedFont(PDFLib.StandardFonts.Helvetica);

            let page = doc.addPage([595.28, 841.89]); // A4 Portrait
            const { width, height } = page.getSize();
            let y = height - 50;

            // Header Title
            page.drawText(titleInput.value || 'Data Table Report', {
              x: 50,
              y: y,
              size: 18,
              font: fontBold,
              color: PDFLib.rgb(0.1, 0.1, 0.2)
            });
            y -= 20;

            page.drawText(subtitleInput.value || '', {
              x: 50,
              y: y,
              size: 10,
              font: fontRegular,
              color: PDFLib.rgb(0.4, 0.4, 0.5)
            });
            y -= 35;

            const colCount = rows[0].length;
            const usableWidth = width - 100;
            const colWidth = usableWidth / colCount;

            // Draw Header Row
            page.drawRectangle({
              x: 50,
              y: y - 5,
              width: usableWidth,
              height: 22,
              color: PDFLib.rgb(0.9, 0.92, 0.98)
            });

            rows[0].forEach((col, idx) => {
              page.drawText(String(col).substring(0, 20), {
                x: 55 + idx * colWidth,
                y: y,
                size: 9,
                font: fontBold,
                color: PDFLib.rgb(0.2, 0.2, 0.4)
              });
            });
            y -= 25;

            // Draw Data Rows
            for (let r = 1; r < rows.length; r++) {
              if (y < 60) {
                page = doc.addPage([595.28, 841.89]);
                y = height - 50;
              }

              if (r % 2 === 0) {
                page.drawRectangle({
                  x: 50,
                  y: y - 5,
                  width: usableWidth,
                  height: 20,
                  color: PDFLib.rgb(0.97, 0.98, 0.99)
                });
              }

              rows[r].forEach((cell, idx) => {
                if (idx < colCount) {
                  page.drawText(String(cell).substring(0, 24), {
                    x: 55 + idx * colWidth,
                    y: y,
                    size: 9,
                    font: fontRegular,
                    color: PDFLib.rgb(0.2, 0.2, 0.2)
                  });
                }
              });
              y -= 20;
            }

            const pdfBytes = await doc.save();
            const blob = new Blob([pdfBytes], { type: 'application/pdf' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'table_report.pdf';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            window.showToast('Generated Table Report PDF successfully!', 'success');
          } catch (e) {
            window.showToast('Error generating PDF report: ' + e.message, 'error');
          }
        });
      });
    