
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('slug-in');
        const lowerCheck = document.getElementById('slug-lower');
        const output = document.getElementById('slug-out');
        const btnCopy = document.getElementById('btn-slug-copy');

        function slugify() {
          let str = input.value.trim();
          const sep = document.querySelector('input[name="slug-sep"]:checked').value;
          if (lowerCheck.checked) str = str.toLowerCase();

          // normalize unicode accents
          str = str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

          // replace special symbols with separator
          str = str.replace(/[^a-zA-Z0-9_-]+/g, sep);

          // collapse consecutive separators
          const sepRegex = new RegExp('\\' + sep + '+', 'g');
          str = str.replace(sepRegex, sep);

          // trim ends
          const trimRegex = new RegExp('^\\' + sep + '+|\\' + sep + '+$', 'g');
          str = str.replace(trimRegex, '');

          output.value = str;
        }

        input.addEventListener('input', slugify);
        lowerCheck.addEventListener('change', slugify);
        document.querySelectorAll('input[name="slug-sep"]').forEach(r => r.addEventListener('change', slugify));
        btnCopy.addEventListener('click', () => {
          if (!output.value) return;
          navigator.clipboard.writeText(output.value).then(() => {
            if (window.showToast) window.showToast('Slug copied!', 'success');
          });
        });

        slugify();
      });
    