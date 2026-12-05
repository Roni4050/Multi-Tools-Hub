
      document.addEventListener('DOMContentLoaded', () => {
        const urlIn = document.getElementById('serp-url');
        const titleIn = document.getElementById('serp-title');
        const descIn = document.getElementById('serp-desc');
        const tChars = document.getElementById('serp-t-chars');
        const tPx = document.getElementById('serp-t-px');
        const tStatus = document.getElementById('serp-t-status');
        const dChars = document.getElementById('serp-d-chars');
        const dStatus = document.getElementById('serp-d-status');

        const prevCite = document.getElementById('prev-cite');
        const prevTitle = document.getElementById('prev-title');
        const prevDesc = document.getElementById('prev-desc');

        function update() {
          const title = titleIn.value.trim();
          const desc = descIn.value.trim();
          const url = urlIn.value.trim();

          tChars.textContent = title.length;
          dChars.textContent = desc.length;

          // Approx Google desktop pixel width (Arial 20px) ~9.5px per char average
          const px = Math.round(title.length * 9.5);
          tPx.textContent = px;

          if (px > 580) {
            tStatus.textContent = (window.MTH_T?window.MTH_T("Too Long (Will Truncate)"):'Too Long (Will Truncate)');
            tStatus.className = 'text-rose-600 font-bold';
          } else {
            tStatus.textContent = (window.MTH_T?window.MTH_T("Optimal Length"):'Optimal Length');
            tStatus.className = 'text-emerald-600 font-bold';
          }

          if (desc.length > 160) {
            dStatus.textContent = (window.MTH_T?window.MTH_T("Too Long (> 160 chars)"):'Too Long (> 160 chars)');
            dStatus.className = 'text-rose-600 font-bold';
          } else {
            dStatus.textContent = (window.MTH_T?window.MTH_T("Optimal Length"):'Optimal Length');
            dStatus.className = 'text-emerald-600 font-bold';
          }

          try {
            const parsed = new URL(url);
            prevCite.textContent = parsed.hostname + ' ' + parsed.pathname.replace(/\//g, ' › ');
          } catch (e) {
            prevCite.textContent = url;
          }

          prevTitle.textContent = title || 'Title Not Specified';
          prevDesc.textContent = desc || 'Description preview will show here...';
        }

        [urlIn, titleIn, descIn].forEach(el => el.addEventListener('input', update));
        update();
      });
    