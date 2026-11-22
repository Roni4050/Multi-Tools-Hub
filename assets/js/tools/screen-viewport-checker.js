
      document.addEventListener('DOMContentLoaded', () => {
        const vw = document.getElementById('v-w');
        const vh = document.getElementById('v-h');
        const sres = document.getElementById('s-res');
        const sdpr = document.getElementById('s-dpr');
        const bbp = document.getElementById('b-bp');
        const sdepth = document.getElementById('s-depth');
        const sorient = document.getElementById('s-orient');

        function update() {
          const w = window.innerWidth;
          const h = window.innerHeight;
          vw.textContent = w + ' px';
          vh.textContent = h + ' px';
          sres.textContent = window.screen.width + ' × ' + window.screen.height;
          sdpr.textContent = (window.devicePixelRatio || 1).toFixed(2);
          sdepth.textContent = (window.screen.colorDepth || 24) + ' bits';
          sorient.textContent = w > h ? 'Landscape' : 'Portrait';

          let bp = 'Mobile (< 640px)';
          if (w >= 640) bp = 'sm (≥ 640px)';
          if (w >= 768) bp = 'md (≥ 768px)';
          if (w >= 1024) bp = 'lg (≥ 1024px)';
          if (w >= 1280) bp = 'xl (≥ 1280px)';
          if (w >= 1536) bp = '2xl (≥ 1536px)';
          bbp.textContent = bp;
        }

        window.addEventListener('resize', update);
        update();
      });
    