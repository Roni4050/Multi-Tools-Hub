
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('html-source-input');
        const frame = document.getElementById('html-render-frame');

        const sample = '<div style="font-family: sans-serif; padding: 20px;">\n  <h2 style="color: #4f46e5; border-bottom: 2px solid #e0e7ff; padding-bottom: 8px;">Order Confirmation</h2>\n  <p>Thank you for your order with <strong>MultiTools Hub</strong>.</p>\n  <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">\n    <thead>\n      <tr style="background: #f1f5f9; text-align: left;">\n        <th style="padding: 8px; border: 1px solid #cbd5e1;">Item</th>\n        <th style="padding: 8px; border: 1px solid #cbd5e1;">Qty</th>\n        <th style="padding: 8px; border: 1px solid #cbd5e1;">Price</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr>\n        <td style="padding: 8px; border: 1px solid #cbd5e1;">Creator Suite License</td>\n        <td style="padding: 8px; border: 1px solid #cbd5e1;">1</td>\n        <td style="padding: 8px; border: 1px solid #cbd5e1;">$0.00</td>\n      </tr>\n    </tbody>\n  </table>\n</div>';

        input.value = sample;
        frame.innerHTML = sample;

        input.addEventListener('input', () => {
          frame.innerHTML = input.value;
        });

        document.getElementById('btn-load-html-sample').addEventListener('click', () => {
          input.value = sample;
          frame.innerHTML = sample;
        });

        document.getElementById('btn-html-print').addEventListener('click', () => {
          const printWindow = window.open('', '_blank');
          printWindow.document.write('<!DOCTYPE html><html><head><title>Print Document</title></head><body>' + input.value + '</body></html>');
          printWindow.document.close();
          printWindow.focus();
          setTimeout(() => {
            printWindow.print();
            printWindow.close();
          }, 250);
        });
      });
    