
      const form = document.getElementById('task-add-form');
      const input = document.getElementById('task-input');
      const container = document.getElementById('task-items-container');
      const progBar = document.getElementById('task-progress-bar');
      const progLbl = document.getElementById('task-progress-lbl');
      const btnExport = document.getElementById('btn-export-tasks-md');
      const btnClearDone = document.getElementById('btn-clear-completed');

      const STORAGE_KEY = 'mth_quick_tasks_v1';
      let tasks = [];

      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        tasks = stored ? JSON.parse(stored) : [
          { id: 1, text: 'Review pull requests for release', done: false },
          { id: 2, text: 'Run automated end-to-end test suite', done: true },
          { id: 3, text: 'Backup production database tables', done: false }
        ];
      } catch (e) {
        tasks = [];
      }

      function saveAndRender() {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); } catch (e) {}

        container.innerHTML = '';
        if (tasks.length === 0) {
          container.innerHTML = '<div class="p-6 text-center text-xs text-slate-400 italic">No tasks yet. Type above to add your first checklist item!</div>';
        } else {
          tasks.forEach((t, idx) => {
            const div = document.createElement('div');
            div.className = `flex items-center justify-between p-3 rounded-xl border transition ${t.done ? 'bg-slate-50/60 dark:bg-slate-800/30 border-slate-200/50 dark:border-slate-800 text-slate-400' : 'bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200'}`;
            div.innerHTML = `
              <label class="flex items-center gap-3 cursor-pointer flex-1">
                <input type="checkbox" data-idx="${idx}" ${t.done ? 'checked' : ''} class="task-chk rounded text-indigo-600 focus:ring-indigo-500">
                <span class="text-xs font-semibold ${t.done ? 'line-through text-slate-400' : ''}">${t.text}</span>
              </label>
              <button type="button" data-del="${idx}" class="task-del text-slate-400 hover:text-rose-500 p-1 text-xs">✕</button>
            `;
            container.appendChild(div);
          });
        }

        const doneCount = tasks.filter(t => t.done).length;
        const total = tasks.length;
        const pct = total === 0 ? 0 : Math.round((doneCount / total) * 100);
        progBar.style.width = pct + '%';
        progLbl.textContent = `${doneCount} / ${total} (${pct}%)`;
      }

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = input.value.trim();
        if (!text) return;
        tasks.push({ id: Date.now(), text, done: false });
        input.value = '';
        saveAndRender();
      });

      container.addEventListener('click', (e) => {
        if (e.target.matches('.task-chk')) {
          const idx = parseInt(e.target.dataset.idx, 10);
          tasks[idx].done = e.target.checked;
          saveAndRender();
        } else if (e.target.matches('.task-del')) {
          const idx = parseInt(e.target.dataset.del, 10);
          tasks.splice(idx, 1);
          saveAndRender();
        }
      });

      btnClearDone.addEventListener('click', () => {
        tasks = tasks.filter(t => !t.done);
        saveAndRender();
      });

      btnExport.addEventListener('click', () => {
        if (!tasks.length) return;
        const md = '# Checklist\n\n' + tasks.map(t => `- [${t.done ? 'x' : ' '}] ${t.text}`).join('\n');
        navigator.clipboard.writeText(md);
        window.showToast?.('Exported checklist as Markdown to clipboard!', 'success');
      });

      saveAndRender();
    