
      document.addEventListener('DOMContentLoaded', () => {
        const kCode = document.getElementById('k-code');
        const kKey = document.getElementById('k-key');
        const kECode = document.getElementById('k-e-code');
        const kWhich = document.getElementById('k-which');
        const kLoc = document.getElementById('k-loc');
        const kMods = document.getElementById('k-mods');
        const kRepeat = document.getElementById('k-repeat');

        window.addEventListener('keydown', e => {
          kCode.textContent = e.which || e.keyCode;
          kKey.textContent = e.key === ' ' ? 'Space' : e.key;
          kECode.textContent = e.code;
          kWhich.textContent = e.which || e.keyCode;
          kLoc.textContent = e.location;

          const mods = [];
          if (e.ctrlKey) mods.push('Ctrl');
          if (e.shiftKey) mods.push('Shift');
          if (e.altKey) mods.push('Alt');
          if (e.metaKey) mods.push('Meta');
          kMods.textContent = mods.length > 0 ? mods.join(' + ') : 'None';
          kRepeat.textContent = e.repeat ? 'Yes' : 'No';
        });
      });
    