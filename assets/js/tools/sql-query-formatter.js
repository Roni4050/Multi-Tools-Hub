
      document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('sql-in');
        const output = document.getElementById('sql-out');
        const status = document.getElementById('sql-status');
        const btnRun = document.getElementById('btn-sql-run');
        const btnCopy = document.getElementById('btn-sql-copy');
        const btnSample = document.getElementById('btn-sql-sample');

        const SQL_KEYWORDS = [
          'SELECT', 'FROM', 'WHERE', 'AND', 'OR', 'JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'INNER JOIN', 'FULL JOIN',
          'ON', 'GROUP BY', 'ORDER BY', 'HAVING', 'LIMIT', 'OFFSET', 'INSERT INTO', 'VALUES', 'UPDATE', 'SET',
          'DELETE', 'CREATE TABLE', 'ALTER TABLE', 'DROP TABLE', 'AS', 'IN', 'NOT IN', 'BETWEEN', 'LIKE', 'IS NULL',
          'IS NOT NULL', 'UNION', 'UNION ALL', 'CASE', 'WHEN', 'THEN', 'ELSE', 'END', 'DESC', 'ASC'
        ];

        function formatSql(sql) {
          let formatted = sql.replace(/\s+/g, ' ');
          SQL_KEYWORDS.forEach(kw => {
            const re = new RegExp('\\b' + kw + '\\b', 'gi');
            formatted = formatted.replace(re, kw);
          });
          const breakClauses = ['SELECT', 'FROM', 'WHERE', 'LEFT JOIN', 'RIGHT JOIN', 'INNER JOIN', 'FULL JOIN', 'JOIN', 'GROUP BY', 'ORDER BY', 'HAVING', 'LIMIT'];
          breakClauses.forEach(clause => {
            const re = new RegExp('\\s+(' + clause + ')\\b', 'g');
            formatted = formatted.replace(re, '\n$1');
          });
          return formatted.trim();
        }

        btnRun.addEventListener('click', () => {
          const val = input.value.trim();
          if (!val) return;
          output.value = formatSql(val);
          status.className = 'text-xs font-medium px-3 py-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800';
          status.textContent = (window.MTH_T?window.MTH_T("SQL formatted with uppercase keywords and clause alignment."):'SQL formatted with uppercase keywords and clause alignment.');
          if (window.showToast) window.showToast('SQL formatted successfully!', 'success');
        });

        btnCopy.addEventListener('click', () => {
          if (!output.value) return;
          navigator.clipboard.writeText(output.value).then(() => {
            if (window.showToast) window.showToast('SQL copied to clipboard!', 'success');
          });
        });

        btnSample.addEventListener('click', () => {
          input.value = "select c.customer_id, c.name, sum(o.total_amount) as total_spent from customers c inner join orders o on c.customer_id = o.customer_id where o.order_date >= '2025-01-01' and o.status = 'completed' group by c.customer_id, c.name having sum(o.total_amount) > 500 order by total_spent desc limit 50;";
          btnRun.click();
        });
      });
    