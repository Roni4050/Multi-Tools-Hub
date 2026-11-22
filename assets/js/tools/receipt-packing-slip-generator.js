
      document.addEventListener('DOMContentLoaded', () => {
        const container = document.getElementById('slip-items-container');
        const addBtn = document.getElementById('btn-add-slip-item');

        const initial = [
          { sku: 'APX-701', desc: 'Ergonomic Wireless Trackball', qty: 1 },
          { sku: 'APX-204', desc: 'Braided USB-C Fast Charging Cable (2m)', qty: 2 },
          { sku: 'APX-910', desc: 'Microfiber Optical Cleaning Cloth', qty: 3 }
        ];

        function addRow(item = { sku: '', desc: '', qty: 1 }) {
          const row = document.createElement('div');
          row.className = 'slip-row grid grid-cols-12 gap-2 items-center';
          row.innerHTML = `
            <div class="col-span-3">
              <input type="text" class="slip-sku w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" placeholder="SKU" value="${item.sku}">
            </div>
            <div class="col-span-7">
              <input type="text" class="slip-desc w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" placeholder="Item Name & Description" value="${item.desc}">
            </div>
            <div class="col-span-1">
              <input type="number" class="slip-qty w-full px-2 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-center" min="1" value="${item.qty}">
            </div>
            <div class="col-span-1 text-right">
              <button type="button" class="btn-remove-slip-row text-rose-500 hover:text-rose-700 p-1"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
            </div>
          `;
          container.appendChild(row);
          if (window.lucide) window.lucide.createIcons();
          row.querySelector('.btn-remove-slip-row').addEventListener('click', () => {
            if (container.children.length > 1) row.remove();
          });
        }

        initial.forEach(addRow);
        addBtn.addEventListener('click', () => addRow({ sku: '', desc: '', qty: 1 }));

        document.getElementById('btn-download-slip-pdf').addEventListener('click', async () => {
          try {
            const doc = await PDFLib.PDFDocument.create();
            const fontBold = await doc.embedFont(PDFLib.StandardFonts.HelveticaBold);
            const fontRegular = await doc.embedFont(PDFLib.StandardFonts.Helvetica);

            const page = doc.addPage([595.28, 841.89]); // A4
            const { width, height } = page.getSize();
            let y = height - 50;

            page.drawText('PACKING SLIP / DELIVERY MANIFEST', {
              x: 50, y: y, size: 16, font: fontBold, color: PDFLib.rgb(0.1, 0.1, 0.2)
            });
            y -= 30;

            page.drawText('Sender: ' + (document.getElementById('slip-from').value || 'Warehouse'), {
              x: 50, y: y, size: 10, font: fontRegular, color: PDFLib.rgb(0.3, 0.3, 0.3)
            });
            page.drawText('Order #: ' + (document.getElementById('slip-order').value || 'ORD-001'), {
              x: width - 200, y: y, size: 10, font: fontBold, color: PDFLib.rgb(0.2, 0.2, 0.4)
            });
            y -= 18;

            page.drawText('Carrier: ' + (document.getElementById('slip-carrier').value || 'Standard'), {
              x: width - 200, y: y, size: 10, font: fontRegular, color: PDFLib.rgb(0.4, 0.4, 0.4)
            });
            page.drawText('Recipient: ' + (document.getElementById('slip-to').value || 'Customer'), {
              x: 50, y: y, size: 10, font: fontRegular, color: PDFLib.rgb(0.3, 0.3, 0.3)
            });
            y -= 40;

            // Table Header
            page.drawRectangle({
              x: 50, y: y - 5, width: width - 100, height: 20, color: PDFLib.rgb(0.92, 0.94, 0.98)
            });
            page.drawText('SKU', { x: 60, y: y, size: 9, font: fontBold, color: PDFLib.rgb(0.2, 0.2, 0.3) });
            page.drawText('Item Description', { x: 180, y: y, size: 9, font: fontBold, color: PDFLib.rgb(0.2, 0.2, 0.3) });
            page.drawText('Qty Shipped', { x: 450, y: y, size: 9, font: fontBold, color: PDFLib.rgb(0.2, 0.2, 0.3) });
            y -= 25;

            document.querySelectorAll('.slip-row').forEach(row => {
              const sku = row.querySelector('.slip-sku').value || '-';
              const desc = row.querySelector('.slip-desc').value || 'Product';
              const qty = row.querySelector('.slip-qty').value || '1';

              page.drawText(sku, { x: 60, y: y, size: 9, font: fontRegular, color: PDFLib.rgb(0.3, 0.3, 0.3) });
              page.drawText(desc.substring(0, 40), { x: 180, y: y, size: 9, font: fontRegular, color: PDFLib.rgb(0.2, 0.2, 0.2) });
              page.drawText(String(qty), { x: 470, y: y, size: 9, font: fontBold, color: PDFLib.rgb(0.1, 0.1, 0.1) });
              y -= 20;
            });

            y -= 30;
            page.drawText('Thank you for your order! Please inspect contents upon receipt.', {
              x: 50, y: y, size: 9, font: fontRegular, color: PDFLib.rgb(0.5, 0.5, 0.5)
            });

            const pdfBytes = await doc.save();
            const blob = new Blob([pdfBytes], { type: 'application/pdf' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'Packing_Slip_' + (document.getElementById('slip-order').value || 'order') + '.pdf';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            window.showToast('Packing slip PDF created!', 'success');
          } catch (e) {
            window.showToast('Error generating packing slip: ' + e.message, 'error');
          }
        });
      });
    