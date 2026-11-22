
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('md-in');
        const preview = document.getElementById('md-preview');
        const btnCopy = document.getElementById('btn-md-copy');
        const btnSample = document.getElementById('btn-md-sample');

        function parseMarkdown(md) {
          let html = md
            .replace(/^# (.*$)/gim, '<h1 class="text-xl font-bold mb-2">$1</h1>')
            .replace(/^## (.*$)/gim, '<h2 class="text-lg font-bold mb-2">$1</h2>')
            .replace(/^### (.*$)/gim, '<h3 class="text-base font-bold mb-1">$1</h3>')
            .replace(/^> (.*$)/gim, '<blockquote class="border-l-4 border-indigo-500 pl-3 italic text-slate-500 my-2">$1</blockquote>')
            .replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/gim, '<em>$1</em>')
            .replace(/\[([^\[]+)\]\(([^\)]+)\)/gim, '<a href="$2" class="text-indigo-600 underline" target="_blank">$1</a>')
            .replace(/^\- (.*$)/gim, '<li class="ml-4 list-disc">$1</li>')
            .replace(/\n$/gim, '<br />');

          return html.trim();
        }

        function update() {
          preview.innerHTML = parseMarkdown(input.value);
        }

        input.addEventListener('input', update);
        btnCopy.addEventListener('click', () => {
          navigator.clipboard.writeText(preview.innerHTML).then(() => {
            if (window.showToast) window.showToast('HTML copied to clipboard!', 'success');
          });
        });
        btnSample.addEventListener('click', () => {
          input.value = '# Project Overview\n\nModern web applications require **accessible design** and *fast load times*.\n\n### Key Benefits\n- Zero installation\n- Secure local processing\n- SEO friendly';
          update();
        });

        update();
      });
    