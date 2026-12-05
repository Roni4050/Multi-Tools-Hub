
      const btnFlex = document.getElementById('btn-mode-flex');
      const btnGrid = document.getElementById('btn-mode-grid');
      const flexControls = document.getElementById('flex-controls');
      const gridControls = document.getElementById('grid-controls');
      const stage = document.getElementById('layout-stage');
      const codeBlock = document.getElementById('layout-code');
      const copyBtn = document.getElementById('btn-copy-layout-css');
      const addItemBtn = document.getElementById('btn-add-item');
      const removeItemBtn = document.getElementById('btn-remove-item');

      const selFlexDir = document.getElementById('sel-flex-dir');
      const selJustify = document.getElementById('sel-justify');
      const selAlign = document.getElementById('sel-align');
      const selWrap = document.getElementById('sel-wrap');
      const selGridCols = document.getElementById('sel-grid-cols');
      const rangeGap = document.getElementById('layout-gap');
      const lblGap = document.getElementById('lbl-gap');

      let currentMode = 'flex';
      let itemCount = 4;
      const colors = ['bg-indigo-500', 'bg-purple-500', 'bg-emerald-500', 'bg-amber-500', 'bg-rose-500', 'bg-cyan-500'];

      function update() {
        const gap = rangeGap.value + 'px';
        lblGap.textContent = gap;

        if (currentMode === 'flex') {
          stage.style.display = 'flex';
          stage.style.flexDirection = selFlexDir.value;
          stage.style.justifyContent = selJustify.value;
          stage.style.alignItems = selAlign.value;
          stage.style.flexWrap = selWrap.value;
          stage.style.gap = gap;
          stage.style.gridTemplateColumns = '';

          codeBlock.textContent = `.container {\n  display: flex;\n  flex-direction: ${selFlexDir.value};\n  justify-content: ${selJustify.value};\n  align-items: ${selAlign.value};\n  flex-wrap: ${selWrap.value};\n  gap: ${gap};\n}`;
        } else {
          stage.style.display = 'grid';
          stage.style.gridTemplateColumns = selGridCols.value;
          stage.style.gap = gap;
          stage.style.flexDirection = '';
          stage.style.justifyContent = '';
          stage.style.alignItems = '';
          stage.style.flexWrap = '';

          codeBlock.textContent = `.container {\n  display: grid;\n  grid-template-columns: ${selGridCols.value};\n  gap: ${gap};\n}`;
        }
      }

      btnFlex.addEventListener('click', () => {
        currentMode = 'flex';
        btnFlex.className = 'px-3 py-1.5 rounded-lg text-xs font-bold bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm';
        btnGrid.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900';
        flexControls.classList.remove('hidden');
        gridControls.classList.add('hidden');
        update();
      });

      btnGrid.addEventListener('click', () => {
        currentMode = 'grid';
        btnGrid.className = 'px-3 py-1.5 rounded-lg text-xs font-bold bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm';
        btnFlex.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900';
        gridControls.classList.remove('hidden');
        flexControls.classList.add('hidden');
        update();
      });

      [selFlexDir, selJustify, selAlign, selWrap, selGridCols, rangeGap].forEach(el => el.addEventListener('input', update));

      addItemBtn.addEventListener('click', () => {
        if (itemCount >= 12) return;
        itemCount++;
        const div = document.createElement('div');
        const color = colors[(itemCount - 1) % colors.length];
        div.className = `p-4 rounded-xl ${color} text-white font-bold text-xs flex items-center justify-center`;
        div.textContent = (window.MTH_T?window.MTH_T("Item")+" ":'Item ') + itemCount;
        stage.appendChild(div);
      });

      removeItemBtn.addEventListener('click', () => {
        if (itemCount <= 1) return;
        stage.removeChild(stage.lastElementChild);
        itemCount--;
      });

      copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(codeBlock.textContent);
        window.showToast?.('Layout CSS copied!', 'success');
      });

      update();
    