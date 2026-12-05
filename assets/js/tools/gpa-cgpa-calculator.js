
      document.addEventListener('DOMContentLoaded', () => {
        const rowsDiv = document.getElementById('gpa-rows');
        const btnAdd = document.getElementById('btn-gpa-add');
        const resOut = document.getElementById('gpa-res');
        const credOut = document.getElementById('gpa-credits');

        function calculate() {
          const rows = document.querySelectorAll('.gpa-row');
          let totalPts = 0;
          let totalCreds = 0;

          rows.forEach(r => {
            const grade = parseFloat(r.querySelector('.gpa-grade').value);
            const cred = parseFloat(r.querySelector('.gpa-cred').value) || 0;
            totalPts += (grade * cred);
            totalCreds += cred;
          });

          const gpa = totalCreds > 0 ? (totalPts / totalCreds) : 0;
          resOut.textContent = gpa.toFixed(2);
          credOut.textContent = (window.MTH_T?window.MTH_T("Total Credits:")+" ":'Total Credits: ') + totalCreds;
        }

        btnAdd.addEventListener('click', () => {
          const row = document.createElement('div');
          row.className = 'grid grid-cols-12 gap-2 gpa-row items-center';
          row.innerHTML = '<input type="text" placeholder="Course Name" class="col-span-6 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold">' +
            '<select class="col-span-3 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold gpa-grade"><option value="4.0">A (4.0)</option><option value="3.0">B (3.0)</option><option value="2.0">C (2.0)</option></select>' +
            '<input type="number" value="3" min="1" max="6" class="col-span-3 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold gpa-cred">';
          rowsDiv.appendChild(row);
          row.querySelectorAll('input, select').forEach(el => el.addEventListener('input', calculate));
          calculate();
        });

        rowsDiv.addEventListener('input', calculate);
        calculate();
      });
    