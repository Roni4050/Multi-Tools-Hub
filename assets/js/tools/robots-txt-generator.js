
      document.addEventListener('DOMContentLoaded', () => {
        const defIn = document.getElementById('rob-default');
        const disIn = document.getElementById('rob-disallow');
        const sitemapIn = document.getElementById('rob-sitemap');
        const blockAiIn = document.getElementById('rob-block-ai');
        const out = document.getElementById('rob-out');
        const btnCopy = document.getElementById('btn-rob-copy');

        function generate() {
          const lines = [];
          lines.push('User-agent: *');
          if (defIn.value === 'disallow') {
            lines.push('Disallow: /');
          } else {
            lines.push('Allow: /');
            const paths = disIn.value.split('\n').map(p => p.trim()).filter(Boolean);
            paths.forEach(p => lines.push('Disallow: ' + (p.startsWith('/') ? p : '/' + p)));
          }

          if (blockAiIn.checked) {
            lines.push('');
            lines.push('User-agent: GPTBot');
            lines.push('Disallow: /');
            lines.push('');
            lines.push('User-agent: CCBot');
            lines.push('Disallow: /');
          }

          if (sitemapIn.value.trim()) {
            lines.push('');
            lines.push('Sitemap: ' + sitemapIn.value.trim());
          }

          out.value = lines.join('\n');
        }

        [defIn, disIn, sitemapIn, blockAiIn].forEach(el => el.addEventListener('input', generate));
        btnCopy.addEventListener('click', () => {
          navigator.clipboard.writeText(out.value).then(() => {
            if (window.showToast) window.showToast('robots.txt copied!', 'success');
          });
        });

        generate();
      });
    