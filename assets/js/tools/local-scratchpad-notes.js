
      document.addEventListener('DOMContentLoaded', () => {
        const textIn = document.getElementById('sp-text');
        const btnCopy = document.getElementById('btn-sp-copy');
        const btnDl = document.getElementById('btn-sp-dl');
        const btnClear = document.getElementById('btn-sp-clear');

        const STORAGE_KEY = 'mth_quick_scratchpad_v1';
        textIn.value = localStorage.getItem(STORAGE_KEY) || 'Welcome to your private offline scratchpad.\n\nEverything written here is automatically saved to your browser local storage. No server accounts or internet connections are required!';

        textIn.addEventListener('input', () => {
          localStorage.setItem(STORAGE_KEY, textIn.value);
        });

        btnCopy.addEventListener('click', () => {
          navigator.clipboard.writeText(textIn.value).then(() => {
            if (window.showToast) window.showToast('Notes copied to clipboard!', 'success');
          });
        });

        btnDl.addEventListener('click', () => {
          const blob = new Blob([textIn.value], { type: 'text/plain;charset=utf-8' });
          const a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = 'scratchpad_notes.txt';
          a.click();
        });

        btnClear.addEventListener('click', () => {
          if (confirm('Clear all scratchpad text?')) {
            textIn.value = '';
            localStorage.removeItem(STORAGE_KEY);
          }
        });
      });
    