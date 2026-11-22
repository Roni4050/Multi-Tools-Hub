
      document.addEventListener('DOMContentLoaded', () => {
        const urlsIn = document.getElementById('sm-urls');
        const freqIn = document.getElementById('sm-freq');
        const prioIn = document.getElementById('sm-prio');
        const out = document.getElementById('sm-out');
        const btnRun = document.getElementById('btn-sm-run');
        const btnCopy = document.getElementById('btn-sm-copy');

        function generate() {
          const urls = urlsIn.value.split('\n').map(u => u.trim()).filter(Boolean);
          const freq = freqIn.value;
          const prio = prioIn.value;
          const today = new Date().toISOString().split('T')[0];

          let xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

          urls.forEach(u => {
            xml += '  <url>\n' +
              '    <loc>' + u.replace(/&/g, '&amp;') + '</loc>\n' +
              '    <lastmod>' + today + '</lastmod>\n' +
              '    <changefreq>' + freq + '</changefreq>\n' +
              '    <priority>' + prio + '</priority>\n' +
              '  </url>\n';
          });

          xml += '</urlset>';
          out.value = xml;
        }

        btnRun.addEventListener('click', () => {
          generate();
          if (window.showToast) window.showToast('Sitemap generated!', 'success');
        });
        btnCopy.addEventListener('click', () => {
          if (!out.value) return;
          navigator.clipboard.writeText(out.value).then(() => {
            if (window.showToast) window.showToast('Copied to clipboard!', 'success');
          });
        });

        generate();
      });
    