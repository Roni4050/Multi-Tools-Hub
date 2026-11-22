
      document.addEventListener('DOMContentLoaded', () => {
        const nameIn = document.getElementById('pp-name');
        const urlIn = document.getElementById('pp-url');
        const emailIn = document.getElementById('pp-email');
        const out = document.getElementById('pp-out');
        const btnGen = document.getElementById('btn-pp-gen');
        const btnCopy = document.getElementById('btn-pp-copy');

        function generate() {
          const name = nameIn.value.trim() || 'Our Company';
          const url = urlIn.value.trim() || 'https://example.com';
          const email = emailIn.value.trim() || 'contact@example.com';
          const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

          out.value = '# Privacy Policy for ' + name + '\n' +
            'Last updated: ' + date + '\n\n' +
            'At ' + name + ', accessible from ' + url + ', one of our main priorities is the privacy of our visitors. This Privacy Policy document outlines the types of information collected and how it is used.\n\n' +
            '## 1. Information We Collect\n' +
            'Our online tools process files and data locally inside your web browser. We do not upload, store, or sell personal documents, images, or calculation inputs to remote servers.\n\n' +
            '## 2. Log Files & Analytics\n' +
            name + ' follows a standard procedure of using log files to monitor visitor traffic trends and ensure system security.\n\n' +
            '## 3. Cookies and Web Beacons\n' +
            'Like any other website, ' + name + ' uses cookies to store information about visitors\' preferences and pages visited.\n\n' +
            '## 4. GDPR & CCPA Rights\n' +
            'Under data protection laws, you are entitled to access, rectify, or request deletion of personal information.\n\n' +
            '## 5. Contact Us\n' +
            'If you have questions about this Privacy Policy, please reach us at: ' + email + '\n';
        }

        btnGen.addEventListener('click', generate);
        btnCopy.addEventListener('click', () => {
          navigator.clipboard.writeText(out.value).then(() => {
            if (window.showToast) window.showToast('Privacy Policy copied!', 'success');
          });
        });

        generate();
      });
    