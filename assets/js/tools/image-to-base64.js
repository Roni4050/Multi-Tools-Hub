
      document.addEventListener('DOMContentLoaded', () => {
        const dropzone = document.getElementById('enc-dropzone');
        const fileInput = document.getElementById('enc-file-input');
        const outUri = document.getElementById('out-b64-uri');
        const outCss = document.getElementById('out-b64-css');

        window.setupDropZone(dropzone, fileInput, (files) => {
          const file = files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = (e) => {
            const dataUrl = e.target.result;
            outUri.value = dataUrl;
            outCss.value = `background-image: url("${dataUrl}");`;
            window.showToast('Encoded ' + file.name + ' to Base64!', 'success');
          };
          reader.readAsDataURL(file);
        });

        document.getElementById('btn-copy-b64-uri').addEventListener('click', () => window.copyToClipboard(outUri.value));
        document.getElementById('btn-copy-b64-css').addEventListener('click', () => window.copyToClipboard(outCss.value));
      });
    