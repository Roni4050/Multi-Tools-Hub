
      document.addEventListener('DOMContentLoaded', () => {
        const typeIn = document.getElementById('ht-type');
        const oldIn = document.getElementById('ht-old');
        const newIn = document.getElementById('ht-new');
        const pathGroup = document.getElementById('ht-path-group');
        const out = document.getElementById('ht-out');
        const btnGen = document.getElementById('btn-ht-gen');
        const btnCopy = document.getElementById('btn-ht-copy');

        function generate() {
          const type = typeIn.value;
          const oldP = oldIn.value.trim();
          const newP = newIn.value.trim();

          if (type === 'https') {
            pathGroup.classList.add('hidden');
            out.value = 'RewriteEngine On\nRewriteCond %{HTTPS} off\nRewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]';
          } else if (type === 'non-www') {
            pathGroup.classList.add('hidden');
            out.value = 'RewriteEngine On\nRewriteCond %{HTTP_HOST} ^www\\.(.*)$ [NC]\nRewriteRule ^(.*)$ https://%1/$1 [R=301,L]';
          } else {
            pathGroup.classList.remove('hidden');
            out.value = 'Redirect ' + type + ' ' + oldP + ' ' + newP;
          }
        }

        typeIn.addEventListener('change', generate);
        btnGen.addEventListener('click', generate);
        btnCopy.addEventListener('click', () => {
          navigator.clipboard.writeText(out.value).then(() => {
            if (window.showToast) window.showToast('Rules copied!', 'success');
          });
        });

        generate();
      });
    