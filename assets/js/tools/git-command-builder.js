
      const catBtns = document.querySelectorAll('.git-cat-btn');
      const taskSelect = document.getElementById('git-task-select');
      const dynamicInputs = document.getElementById('git-dynamic-inputs');
      const codeOutput = document.getElementById('git-code-output');
      const explanation = document.getElementById('git-explanation');
      const copyBtn = document.getElementById('btn-copy-git');

      const recipes = {
        undo: [
          {
            id: 'undo-last-soft',
            label: 'Undo last commit but keep changes staged',
            cmd: () => 'git reset --soft HEAD~1',
            desc: 'Rewinds the last commit while keeping your work safely staged in your working directory.'
          },
          {
            id: 'undo-last-hard',
            label: 'Discard last commit AND all uncommitted work (Danger)',
            cmd: () => 'git reset --hard HEAD~1',
            desc: 'Completely destroys the last commit and all modified files permanently.'
          },
          {
            id: 'change-commit-msg',
            label: 'Change the message of the most recent commit',
            inputs: [{ id: 'msg', label: 'New Commit Message', default: 'fix: updated configuration' }],
            cmd: (p) => `git commit --amend -m "${p.msg}"`,
            desc: 'Amends the message of the last local commit without creating a new commit.'
          },
          {
            id: 'unstage-file',
            label: 'Unstage a specific file without losing changes',
            inputs: [{ id: 'file', label: 'File Path', default: 'src/app.js' }],
            cmd: (p) => `git restore --staged ${p.file}`,
            desc: 'Removes the file from the staging index while retaining edits on disk.'
          }
        ],
        branch: [
          {
            id: 'create-switch',
            label: 'Create and switch to a new branch',
            inputs: [{ id: 'branch', label: 'Branch Name', default: 'feature/payment-gate' }],
            cmd: (p) => `git checkout -b ${p.branch}`,
            desc: 'Creates a new branch from current HEAD and switches your workspace immediately.'
          },
          {
            id: 'rename-branch',
            label: 'Rename current branch',
            inputs: [{ id: 'newName', label: 'New Branch Name', default: 'main' }],
            cmd: (p) => `git branch -m ${p.newName}`,
            desc: 'Renames the currently checked out branch locally.'
          },
          {
            id: 'delete-branch',
            label: 'Delete a local branch',
            inputs: [{ id: 'bName', label: 'Branch Name', default: 'old-feature' }],
            cmd: (p) => `git branch -d ${p.bName}`,
            desc: 'Deletes branch if already merged. Use -D to force delete unmerged branches.'
          }
        ],
        stash: [
          {
            id: 'stash-save',
            label: 'Save work in progress to stash with a message',
            inputs: [{ id: 'smsg', label: 'Stash Note', default: 'wip auth logic' }],
            cmd: (p) => `git stash save "${p.smsg}"`,
            desc: 'Saves your dirty working directory so you can pull or switch branches cleanly.'
          },
          {
            id: 'stash-pop',
            label: 'Apply and remove most recent stash',
            cmd: () => 'git stash pop',
            desc: 'Re-applies the stashed changes back onto your working branch and deletes the stash entry.'
          },
          {
            id: 'clean-merged',
            label: 'Prune local branches that have been merged into main',
            cmd: () => 'git branch --merged main | grep -v "main" | xargs -n 1 git branch -d',
            desc: 'Safe bulk cleanup of stale feature branches that are already landed.'
          }
        ]
      };

      let activeCat = 'undo';

      function loadTasks(cat) {
        activeCat = cat;
        taskSelect.innerHTML = '';
        recipes[cat].forEach((item, idx) => {
          const opt = document.createElement('option');
          opt.value = idx;
          opt.textContent = item.label;
          taskSelect.appendChild(opt);
        });
        updateInputs();
      }

      function updateInputs() {
        const idx = parseInt(taskSelect.value || '0', 10);
        const item = recipes[activeCat][idx];
        dynamicInputs.innerHTML = '';

        if (item.inputs) {
          item.inputs.forEach(inp => {
            const div = document.createElement('div');
            div.className = 'space-y-1';
            div.innerHTML = `<label class="text-xs font-semibold text-slate-600 dark:text-slate-400">${inp.label}</label><input type="text" id="git-inp-${inp.id}" value="${inp.default}" class="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-mono">`;
            dynamicInputs.appendChild(div);
            div.querySelector('input').addEventListener('input', renderCmd);
          });
        }
        renderCmd();
      }

      function renderCmd() {
        const idx = parseInt(taskSelect.value || '0', 10);
        const item = recipes[activeCat][idx];
        const params = {};
        if (item.inputs) {
          item.inputs.forEach(inp => {
            const el = document.getElementById('git-inp-' + inp.id);
            params[inp.id] = el ? el.value.trim() : inp.default;
          });
        }
        codeOutput.textContent = item.cmd(params);
        explanation.textContent = item.desc;
      }

      catBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          catBtns.forEach(b => {
            b.className = 'git-cat-btn px-4 py-2.5 rounded-xl border text-xs font-semibold text-left transition bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400';
          });
          btn.className = 'git-cat-btn px-4 py-2.5 rounded-xl border text-xs font-bold text-left transition bg-indigo-600 text-white border-indigo-600';
          loadTasks(btn.dataset.cat);
        });
      });

      taskSelect.addEventListener('change', updateInputs);

      copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(codeOutput.textContent);
        window.showToast?.('Git command copied!', 'success');
      });

      loadTasks('undo');
    