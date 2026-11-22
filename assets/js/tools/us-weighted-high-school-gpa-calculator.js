
      const container = document.getElementById('course-rows-container');
      const addBtn = document.getElementById('btn-add-course');
      const resW = document.getElementById('res-hs-weighted');
      const resUnw = document.getElementById('res-hs-unweighted');

      let courses = [
        { name: 'AP Calculus BC', grade: '4.0', level: 'ap' },
        { name: 'Honors Chemistry', grade: '3.7', level: 'honors' },
        { name: 'AP US History', grade: '4.0', level: 'ap' },
        { name: 'English Literature', grade: '3.7', level: 'regular' },
        { name: 'Spanish III', grade: '3.7', level: 'regular' }
      ];

      function renderCourses() {
        container.innerHTML = '';
        courses.forEach((c, idx) => {
          const div = document.createElement('div');
          div.className = 'grid grid-cols-12 gap-2 items-center p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60';
          div.innerHTML = `
            <input type="text" value="${c.name}" class="course-name col-span-5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold" placeholder="Course Name">
            <select class="course-grade col-span-3 px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold">
              <option value="4.0" ${c.grade === '4.0' ? 'selected' : ''}>A (4.0)</option>
              <option value="3.7" ${c.grade === '3.7' ? 'selected' : ''}>A- (3.7)</option>
              <option value="3.3" ${c.grade === '3.3' ? 'selected' : ''}>B+ (3.3)</option>
              <option value="3.0" ${c.grade === '3.0' ? 'selected' : ''}>B (3.0)</option>
              <option value="2.0" ${c.grade === '2.0' ? 'selected' : ''}>C (2.0)</option>
            </select>
            <select class="course-level col-span-3 px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold">
              <option value="regular" ${c.level === 'regular' ? 'selected' : ''}>Regular (+0)</option>
              <option value="honors" ${c.level === 'honors' ? 'selected' : ''}>Honors (+0.5)</option>
              <option value="ap" ${c.level === 'ap' ? 'selected' : ''}>AP / IB (+1.0)</option>
            </select>
            <button type="button" data-del="${idx}" class="del-course col-span-1 text-slate-400 hover:text-rose-500 font-bold text-center text-xs">✕</button>
          `;
          container.appendChild(div);
        });
        calculate();
      }

      function calculate() {
        if (!courses.length) {
          resW.textContent = '0.00';
          resUnw.textContent = '0.00';
          return;
        }

        let totalUnweighted = 0;
        let totalWeighted = 0;

        courses.forEach(c => {
          const base = parseFloat(c.grade) || 0;
          totalUnweighted += base;
          let bump = 0;
          if (c.level === 'honors') bump = 0.5;
          if (c.level === 'ap') bump = 1.0;
          totalWeighted += (base + bump);
        });

        const unwGpa = totalUnweighted / courses.length;
        const wGpa = totalWeighted / courses.length;

        resW.textContent = wGpa.toFixed(2);
        resUnw.textContent = unwGpa.toFixed(2);
      }

      container.addEventListener('change', (e) => {
        const row = e.target.closest('.grid');
        if (!row) return;
        const idx = Array.from(container.children).indexOf(row);
        if (idx >= 0) {
          courses[idx].name = row.querySelector('.course-name').value;
          courses[idx].grade = row.querySelector('.course-grade').value;
          courses[idx].level = row.querySelector('.course-level').value;
          calculate();
        }
      });

      container.addEventListener('click', (e) => {
        if (e.target.matches('.del-course')) {
          const idx = parseInt(e.target.dataset.del, 10);
          courses.splice(idx, 1);
          renderCourses();
        }
      });

      addBtn.addEventListener('click', () => {
        courses.push({ name: 'New Course', grade: '4.0', level: 'regular' });
        renderCourses();
      });

      renderCourses();
    