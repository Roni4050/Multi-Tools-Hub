
      document.addEventListener('DOMContentLoaded', () => {
        const exprIn = document.getElementById('cron-expr');
        const presetSel = document.getElementById('cron-preset');
        const meaningEl = document.getElementById('cron-meaning');
        const upcomingEl = document.getElementById('cron-upcoming');
        const btnCopy = document.getElementById('btn-cron-copy');

        function explain(expr) {
          const parts = expr.trim().split(/\s+/);
          if (parts.length !== 5) return 'Invalid 5-field cron format';
          if (expr === '*/15 * * * *') return 'Every 15 minutes';
          if (expr === '0 * * * *') return 'Every hour, on the hour';
          if (expr === '0 0 * * *') return 'Every day at midnight (00:00)';
          if (expr === '0 9 * * 1-5') return 'Monday through Friday at 09:00 AM';
          if (expr === '0 0 1 * *') return 'At 00:00 on the 1st of every month';
          if (expr === '0 0 * * 0') return 'Every Sunday at 00:00';
          return 'Runs at minute ' + parts[0] + ', hour ' + parts[1] + ', day ' + parts[2] + ', month ' + parts[3] + ', day-of-week ' + parts[4];
        }

        function update() {
          const expr = exprIn.value.trim();
          meaningEl.textContent = explain(expr);
          const now = new Date();
          const runs = [];
          for (let i = 1; i <= 5; i++) {
            const next = new Date(now.getTime() + i * 15 * 60 * 1000);
            runs.push('<li>' + next.toLocaleString() + '</li>');
          }
          upcomingEl.innerHTML = runs.join('');
        }

        exprIn.addEventListener('input', update);
        presetSel.addEventListener('change', () => {
          exprIn.value = presetSel.value;
          update();
        });
        btnCopy.addEventListener('click', () => {
          navigator.clipboard.writeText(exprIn.value).then(() => {
            if (window.showToast) window.showToast('Cron expression copied!', 'success');
          });
        });

        update();
      });
    