
      const service = document.getElementById('ph-service');
      const wIn = document.getElementById('ph-w');
      const hIn = document.getElementById('ph-h');
      const picsumOpts = document.getElementById('ph-picsum-opts');
      const textOpts = document.getElementById('ph-text-opts');
      const chkGray = document.getElementById('ph-grayscale');
      const chkBlur = document.getElementById('ph-blur');
      const customTxt = document.getElementById('ph-custom-text');
      const previewImg = document.getElementById('ph-img-preview');
      const urlOut = document.getElementById('ph-url-output');
      const copyBtn = document.getElementById('btn-copy-ph-url');

      function update() {
        const s = service.value;
        const w = parseInt(wIn.value || '600', 10);
        const h = parseInt(hIn.value || '400', 10);
        let url = '';

        if (s === 'picsum') {
          picsumOpts.classList.remove('hidden');
          textOpts.classList.add('hidden');
          url = `https://picsum.photos/${w}/${h}`;
          const params = [];
          if (chkGray.checked) params.push('grayscale');
          if (chkBlur.checked) params.push('blur=2');
          if (params.length) url += '?' + params.join('&');
        } else if (s === 'placehold') {
          picsumOpts.classList.add('hidden');
          textOpts.classList.remove('hidden');
          const txt = encodeURIComponent(customTxt.value || `${w}x${h}`);
          url = `https://placehold.co/${w}x${h}?text=${txt}`;
        } else {
          picsumOpts.classList.add('hidden');
          textOpts.classList.remove('hidden');
          const txt = encodeURIComponent(customTxt.value || `${w}x${h}`);
          url = `https://dummyimage.com/${w}x${h}/6366f1/ffffff.png&text=${txt}`;
        }

        urlOut.value = url;
        previewImg.src = url;
      }

      [service, wIn, hIn, chkGray, chkBlur, customTxt].forEach(el => el.addEventListener('input', update));

      copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(urlOut.value);
        window.showToast?.('Placeholder URL copied!', 'success');
      });

      update();
    