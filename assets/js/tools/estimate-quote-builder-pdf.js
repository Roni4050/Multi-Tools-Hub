
      document.addEventListener('DOMContentLoaded', () => {
        const container = document.getElementById('line-items-container');
        const addBtn = document.getElementById('btn-add-line');
        const taxRateInput = document.getElementById('quote-tax-rate');
        const subtotalEl = document.getElementById('quote-subtotal');
        const taxEl = document.getElementById('quote-tax-total');
        const totalEl = document.getElementById('quote-grand-total');

        const initialItems = [
          { desc: 'Full-Stack Web Application Architecture', qty: 1, rate: 4500 },
          { desc: 'Client-Side Utility Engine & PDF Automation', qty: 1, rate: 2800 },
          { desc: 'SEO Schema & Performance Optimization', qty: 1, rate: 1200 }
        ];

        function createRow(item = { desc: '', qty: 1, rate: 0 }) {
          const row = document.createElement('div');
          row.className = 'line-row grid grid-cols-12 gap-2 items-center';
          row.innerHTML = `
            <div class="col-span-6 sm:col-span-7">
              <input type="text" class="item-desc w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" placeholder="Item description" value="${item.desc}">
            </div>
            <div class="col-span-2">
              <input type="number" class="item-qty w-full px-2 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-center" min="1" value="${item.qty}">
            </div>
            <div class="col-span-3 sm:col-span-2">
              <input type="number" class="item-rate w-full px-2 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" placeholder="Rate" min="0" step="10" value="${item.rate}">
            </div>
            <div class="col-span-1 text-right">
              <button type="button" class="btn-remove-row text-rose-500 hover:text-rose-700 p-1"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
            </div>
          `;
          container.appendChild(row);
          if (window.lucide) window.lucide.createIcons();

          row.querySelectorAll('input').forEach(inp => inp.addEventListener('input', calculateTotals));
          row.querySelector('.btn-remove-row').addEventListener('click', () => {
            if (container.children.length > 1) {
              row.remove();
              calculateTotals();
            } else {
              window.showToast('Quote must have at least one line item', 'info');
            }
          });
        }

        initialItems.forEach(createRow);
        calculateTotals();

        addBtn.addEventListener('click', () => {
          createRow({ desc: '', qty: 1, rate: 0 });
          calculateTotals();
        });

        taxRateInput.addEventListener('input', calculateTotals);

        function calculateTotals() {
          let subtotal = 0;
          document.querySelectorAll('.line-row').forEach(row => {
            const qty = parseFloat(row.querySelector('.item-qty').value) || 0;
            const rate = parseFloat(row.querySelector('.item-rate').value) || 0;
            subtotal += qty * rate;
          });
          const taxRate = parseFloat(taxRateInput.value) || 0;
          const tax = subtotal * (taxRate / 100);
          const grand = subtotal + tax;

          subtotalEl.textContent = '$' + subtotal.toFixed(2);
          taxEl.textContent = '$' + tax.toFixed(2);
          totalEl.textContent = '$' + grand.toFixed(2);
          return { subtotal, tax, grand };
        }

        document.getElementById('btn-download-quote-pdf').addEventListener('click', async () => {
          try {
            const { subtotal, tax, grand } = calculateTotals();
            const doc = await PDFLib.PDFDocument.create();
            const fontBold = await doc.embedFont(PDFLib.StandardFonts.HelveticaBold);
            const fontRegular = await doc.embedFont(PDFLib.StandardFonts.Helvetica);

            const page = doc.addPage([595.28, 841.89]); // A4
            const { width, height } = page.getSize();
            let y = height - 50;

            // Company & Title
            page.drawText(document.getElementById('quote-biz-name').value || 'Business Estimate', {
              x: 50, y: y, size: 16, font: fontBold, color: PDFLib.rgb(0.1, 0.1, 0.2)
            });
            page.drawText('FORMAL ESTIMATE', {
              x: width - 180, y: y, size: 14, font: fontBold, color: PDFLib.rgb(0.3, 0.3, 0.7)
            });
            y -= 30;

            page.drawText('Client: ' + (document.getElementById('quote-client-name').value || 'Valued Client'), {
              x: 50, y: y, size: 11, font: fontRegular, color: PDFLib.rgb(0.3, 0.3, 0.3)
            });
            page.drawText('Quote #: ' + (document.getElementById('quote-number').value || 'EST-001'), {
              x: width - 180, y: y, size: 10, font: fontRegular, color: PDFLib.rgb(0.4, 0.4, 0.4)
            });
            y -= 40;

            // Table Header
            page.drawRectangle({
              x: 50, y: y - 5, width: width - 100, height: 22, color: PDFLib.rgb(0.92, 0.94, 0.98)
            });
            page.drawText('Description', { x: 60, y: y, size: 10, font: fontBold, color: PDFLib.rgb(0.2, 0.2, 0.3) });
            page.drawText('Qty', { x: 380, y: y, size: 10, font: fontBold, color: PDFLib.rgb(0.2, 0.2, 0.3) });
            page.drawText('Rate', { x: 430, y: y, size: 10, font: fontBold, color: PDFLib.rgb(0.2, 0.2, 0.3) });
            page.drawText('Amount', { x: 490, y: y, size: 10, font: fontBold, color: PDFLib.rgb(0.2, 0.2, 0.3) });
            y -= 25;

            // Table Rows
            document.querySelectorAll('.line-row').forEach(row => {
              const desc = row.querySelector('.item-desc').value || 'Service Item';
              const qty = parseFloat(row.querySelector('.item-qty').value) || 0;
              const rate = parseFloat(row.querySelector('.item-rate').value) || 0;
              const amount = qty * rate;

              page.drawText(desc.substring(0, 45), { x: 60, y: y, size: 9, font: fontRegular, color: PDFLib.rgb(0.2, 0.2, 0.2) });
              page.drawText(String(qty), { x: 385, y: y, size: 9, font: fontRegular, color: PDFLib.rgb(0.2, 0.2, 0.2) });
              page.drawText('$' + rate.toFixed(2), { x: 430, y: y, size: 9, font: fontRegular, color: PDFLib.rgb(0.2, 0.2, 0.2) });
              page.drawText('$' + amount.toFixed(2), { x: 490, y: y, size: 9, font: fontBold, color: PDFLib.rgb(0.1, 0.1, 0.1) });
              y -= 20;
            });

            y -= 20;
            page.drawLine({
              start: { x: 50, y: y }, end: { x: width - 50, y: y }, thickness: 1, color: PDFLib.rgb(0.8, 0.8, 0.8)
            });
            y -= 25;

            // Totals
            page.drawText('Subtotal: $' + subtotal.toFixed(2), { x: width - 200, y: y, size: 10, font: fontRegular, color: PDFLib.rgb(0.3, 0.3, 0.3) });
            y -= 16;
            page.drawText('Tax (' + taxRateInput.value + '%): $' + tax.toFixed(2), { x: width - 200, y: y, size: 10, font: fontRegular, color: PDFLib.rgb(0.3, 0.3, 0.3) });
            y -= 20;
            page.drawText('Grand Total: $' + grand.toFixed(2), { x: width - 200, y: y, size: 14, font: fontBold, color: PDFLib.rgb(0.3, 0.2, 0.8) });

            const pdfBytes = await doc.save();
            const blob = new Blob([pdfBytes], { type: 'application/pdf' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'Estimate_' + (document.getElementById('quote-number').value || 'quote') + '.pdf';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            window.showToast('Estimate PDF generated and downloaded!', 'success');
          } catch (e) {
            window.showToast('Error generating estimate: ' + e.message, 'error');
          }
        });
      });
    