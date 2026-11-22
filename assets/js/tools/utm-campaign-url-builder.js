
      document.addEventListener('DOMContentLoaded', () => {
        const urlIn = document.getElementById('utm-url');
        const srcIn = document.getElementById('utm-src');
        const medIn = document.getElementById('utm-med');
        const nameIn = document.getElementById('utm-name');
        const termIn = document.getElementById('utm-term');
        const contIn = document.getElementById('utm-content');
        const out = document.getElementById('utm-out');
        const btnCopy = document.getElementById('btn-utm-copy');

        function generate() {
          const rawUrl = urlIn.value.trim();
          if (!rawUrl) {
            out.value = '';
            return;
          }

          try {
            const parsed = new URL(rawUrl);
            if (srcIn.value.trim()) parsed.searchParams.set('utm_source', srcIn.value.trim());
            if (medIn.value.trim()) parsed.searchParams.set('utm_medium', medIn.value.trim());
            if (nameIn.value.trim()) parsed.searchParams.set('utm_campaign', nameIn.value.trim());
            if (termIn.value.trim()) parsed.searchParams.set('utm_term', termIn.value.trim());
            if (contIn.value.trim()) parsed.searchParams.set('utm_content', contIn.value.trim());
            out.value = parsed.toString();
          } catch (e) {
            out.value = rawUrl + '?utm_source=' + encodeURIComponent(srcIn.value.trim()) + '&utm_medium=' + encodeURIComponent(medIn.value.trim());
          }
        }

        [urlIn, srcIn, medIn, nameIn, termIn, contIn].forEach(el => el.addEventListener('input', generate));
        btnCopy.addEventListener('click', () => {
          if (!out.value) return;
          navigator.clipboard.writeText(out.value).then(() => {
            if (window.showToast) window.showToast('UTM link copied!', 'success');
          });
        });

        generate();
      });
    