
      document.addEventListener('DOMContentLoaded', () => {
        const nameIn = document.getElementById('tos-name');
        const urlIn = document.getElementById('tos-url');
        const jurIn = document.getElementById('tos-jur');
        const out = document.getElementById('tos-out');
        const btnGen = document.getElementById('btn-tos-gen');
        const btnCopy = document.getElementById('btn-tos-copy');

        function generate() {
          const name = nameIn.value.trim() || 'Our Website';
          const url = urlIn.value.trim() || 'https://example.com';
          const jur = jurIn.value.trim() || 'Applicable Jurisdiction';
          const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

          out.value = '# Terms of Service for ' + name + '\n' +
            'Last updated: ' + date + '\n\n' +
            '## 1. Acceptance of Terms\n' +
            'By accessing and using ' + url + ', you agree to be bound by these Terms of Service.\n\n' +
            '## 2. Disclaimer of Warranties\n' +
            'The tools and services on ' + name + ' are provided on an "as is" and "as available" basis without warranties of any kind. You use these calculations, utilities, and outputs at your own risk.\n\n' +
            '## 3. Limitation of Liability\n' +
            'In no event shall ' + name + ' or its creators be liable for any indirect, incidental, or consequential damages resulting from the use or inability to use our tools.\n\n' +
            '## 4. User Responsibility\n' +
            'You are responsible for verifying all calculation outputs, financial estimations, and generated documents before relying on them for legal or business decisions.\n\n' +
            '## 5. Governing Law\n' +
            'These terms shall be governed by and construed in accordance with the laws of ' + jur + '.\n';
        }

        btnGen.addEventListener('click', generate);
        btnCopy.addEventListener('click', () => {
          navigator.clipboard.writeText(out.value).then(() => {
            if (window.showToast) window.showToast('Terms copied!', 'success');
          });
        });

        generate();
      });
    