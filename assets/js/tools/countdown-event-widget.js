
      const titleIn = document.getElementById('cd-title');
      const dateIn = document.getElementById('cd-date');
      const timeIn = document.getElementById('cd-time');
      const themeIn = document.getElementById('cd-theme');
      const prevTitle = document.getElementById('cd-preview-title');
      const cdD = document.getElementById('cd-d');
      const cdH = document.getElementById('cd-h');
      const cdM = document.getElementById('cd-m');
      const cdS = document.getElementById('cd-s');
      const codeBlock = document.getElementById('cd-code');
      const copyBtn = document.getElementById('btn-copy-cd-code');

      // Set default target to 30 days from now
      const future = new Date();
      future.setDate(future.getDate() + 30);
      dateIn.value = future.toISOString().split('T')[0];

      let timer = null;

      function update() {
        const title = titleIn.value || 'Special Event';
        prevTitle.textContent = title;

        const targetStr = `${dateIn.value}T${timeIn.value || '00:00'}:00`;
        const target = new Date(targetStr).getTime();
        const now = new Date().getTime();
        const diff = Math.max(0, target - now);

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const secs = Math.floor((diff % (1000 * 60)) / 1000);

        cdD.textContent = String(days).padStart(2, '0');
        cdH.textContent = String(hours).padStart(2, '0');
        cdM.textContent = String(mins).padStart(2, '0');
        cdS.textContent = String(secs).padStart(2, '0');

        codeBlock.textContent = `<!-- Countdown Widget for ${title} -->\n<div id="countdown-box" style="text-align:center;font-family:sans-serif;">\n  <h3>${title}</h3>\n  <div id="timer-display" style="font-size:24px;font-weight:bold;">Loading...</div>\n</div>\n<script>\n(function(){\n  var target = new Date('${targetStr}').getTime();\n  var el = document.getElementById('timer-display');\n  setInterval(function(){\n    var diff = Math.max(0, target - new Date().getTime());\n    var d = Math.floor(diff / 86400000);\n    var h = Math.floor((diff % 86400000) / 3600000);\n    var m = Math.floor((diff % 3600000) / 60000);\n    var s = Math.floor((diff % 60000) / 1000);\n    el.innerText = d + 'd ' + h + 'h ' + m + 'm ' + s + 's';\n  }, 1000);\n})();\n<\/script>`;
      }

      [titleIn, dateIn, timeIn, themeIn].forEach(el => el.addEventListener('input', update));

      if (timer) clearInterval(timer);
      timer = setInterval(update, 1000);
      update();

      copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(codeBlock.textContent);
        window.showToast?.('Widget embed code copied!', 'success');
      });
    