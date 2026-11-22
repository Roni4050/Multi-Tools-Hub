
      document.addEventListener('DOMContentLoaded', () => {
        const titleIn = document.getElementById('m-title');
        const descIn = document.getElementById('m-desc');
        const robotsIn = document.getElementById('m-robots');
        const authorIn = document.getElementById('m-author');
        const tCount = document.getElementById('t-count');
        const dCount = document.getElementById('d-count');
        const out = document.getElementById('meta-out');
        const btnCopy = document.getElementById('btn-meta-copy');

        function generate() {
          const title = titleIn.value.trim();
          const desc = descIn.value.trim();
          const robots = robotsIn.value;
          const author = authorIn.value.trim();

          tCount.textContent = title.length;
          dCount.textContent = desc.length;

          const tags = [
            '<meta charset="UTF-8">',
            '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
            '<title>' + title + '</title>',
            '<meta name="description" content="' + desc.replace(/"/g, '&quot;') + '">',
            '<meta name="robots" content="' + robots + '">',
            author ? '<meta name="author" content="' + author.replace(/"/g, '&quot;') + '">' : ''
          ].filter(Boolean);

          out.value = tags.join('\n');
        }

        [titleIn, descIn, robotsIn, authorIn].forEach(el => el.addEventListener('input', generate));
        btnCopy.addEventListener('click', () => {
          navigator.clipboard.writeText(out.value).then(() => {
            if (window.showToast) window.showToast('Meta tags copied!', 'success');
          });
        });

        generate();
      });
    