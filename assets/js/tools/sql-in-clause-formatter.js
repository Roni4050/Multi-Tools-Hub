
      const rawIn = document.getElementById('sql-raw-input');
      const colIn = document.getElementById('sql-col-name');
      const quoteIn = document.getElementById('sql-quote-mode');
      const outSql = document.getElementById('sql-clause-output');
      const copyBtn = document.getElementById('btn-copy-sql');
      const statCount = document.getElementById('sql-item-count');

      function update() {
        const text = rawIn.value.trim();
        if (!text) {
          outSql.value = '';
          statCount.textContent = (window.MTH_T?window.MTH_T("0 items formatted"):'0 items formatted');
          return;
        }

        const col = colIn.value.trim() || 'id';
        const qMode = quoteIn.value;

        // Split by lines or commas
        const items = text.split(/[\r?\n,]+/).map(s => s.trim()).filter(Boolean);

        const formatted = items.map(item => {
          const clean = item.replace(/['"]/g, '');
          if (qMode === 'single') return `'${clean}'`;
          if (qMode === 'double') return `"${clean}"`;
          return clean;
        });

        const sql = `WHERE ${col} IN (\n  ${formatted.join(', ')}\n)`;
        outSql.value = sql;
        statCount.textContent = `Formatted ${items.length} items for SQL execution`;
      }

      [rawIn, colIn, quoteIn].forEach(el => el.addEventListener('input', update));

      copyBtn.addEventListener('click', () => {
        if (!outSql.value) return;
        navigator.clipboard.writeText(outSql.value);
        window.showToast?.('SQL clause copied!', 'success');
      });

      rawIn.value = 'usr_98a7c2\nusr_45b10e\nusr_77f39a\nusr_12d48c';
      update();
    