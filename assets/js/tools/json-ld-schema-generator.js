
      document.addEventListener('DOMContentLoaded', () => {
        const typeIn = document.getElementById('sc-type');
        const nameIn = document.getElementById('sc-name');
        const descIn = document.getElementById('sc-desc');
        const out = document.getElementById('sc-out');
        const btnGen = document.getElementById('btn-sc-gen');
        const btnCopy = document.getElementById('btn-sc-copy');

        function generate() {
          const type = typeIn.value;
          const name = nameIn.value.trim();
          const desc = descIn.value.trim();

          let data = {};
          if (type === 'FAQPage') {
            data = {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": name,
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": desc
                  }
                }
              ]
            };
          } else if (type === 'WebApplication') {
            data = {
              "@context": "https://schema.org",
              "@type": "WebApplication",
              "name": name,
              "description": desc,
              "applicationCategory": "UtilitiesApplication",
              "operatingSystem": "All modern web browsers",
              "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }
            };
          } else {
            data = {
              "@context": "https://schema.org",
              "@type": "Article",
              "headline": name,
              "description": desc,
              "author": { "@type": "Organization", "name": "MultiTools Hub" }
            };
          }

          out.value = '<script type="application/ld+json">\n' + JSON.stringify(data, null, 2) + '\n<\/script>';
        }

        btnGen.addEventListener('click', generate);
        btnCopy.addEventListener('click', () => {
          navigator.clipboard.writeText(out.value).then(() => {
            if (window.showToast) window.showToast('JSON-LD copied!', 'success');
          });
        });

        generate();
      });
    