/**
 * MultiTools Hub - Shared Core JavaScript
 * Handles Theme Toggle, Navigation, Toast Notifications, and Saved Tools (Bookmarks)
 */

// Permanent Dark Mode Enforcement - MultiTools Hub is 100% Dark Mode Only
(function enforcePermanentDarkMode() {
  function lockDark() {
    if (!document.documentElement.classList.contains('dark')) {
      document.documentElement.classList.add('dark');
    }
    document.documentElement.setAttribute('data-theme', 'dark');
    document.documentElement.style.colorScheme = 'dark';
    try {
      localStorage.setItem('theme', 'dark');
    } catch (e) {}
  }

  lockDark();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', lockDark);
  }
})();

window.toggleTheme = function () {
  document.documentElement.classList.add('dark');
  try {
    localStorage.setItem('theme', 'dark');
  } catch (e) {}
};

// Toast Notification System (auto-translates literal phrases via MTH_T when available)
window.showToast = function (message, type = 'success') {
  const displayMessage = typeof window.MTH_T === 'function' ? window.MTH_T(message, null, message) : message;
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm pointer-events-none';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-2xl text-sm font-medium border transition-all duration-300 transform translate-y-2 ${
    type === 'error'
      ? 'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/90 dark:text-rose-200 dark:border-rose-800'
      : type === 'info'
      ? 'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-950/90 dark:text-sky-200 dark:border-sky-800'
      : 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/90 dark:text-emerald-200 dark:border-emerald-800'
  }`;

  const TOAST_ICONS = {
    error: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5 flex-shrink-0"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>',
    info: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5 flex-shrink-0"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',
    success: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5 flex-shrink-0"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>'
  };
  const TOAST_CLOSE_ICON = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';

  const iconSvg = type === 'error' ? TOAST_ICONS.error : type === 'info' ? TOAST_ICONS.info : TOAST_ICONS.success;
  toast.innerHTML = `
    ${iconSvg}
    <span class="flex-1">${displayMessage}</span>
    <button type="button" class="text-current opacity-60 hover:opacity-100 transition-opacity ml-2" onclick="this.parentElement.remove()">
      ${TOAST_CLOSE_ICON}
    </button>
  `;

  container.appendChild(toast);
  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-2');
  });

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
};

// Copy to Clipboard Utility
window.copyToClipboard = async function (text, message = 'Copied to clipboard!') {
  const _t = (k, f) => (typeof window.MTH_T === 'function' ? window.MTH_T(k, null, f) : f);
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    window.showToast(_t('common.ui.copiedToClipboard', message), 'success');
    return true;
  } catch (err) {
    console.error('Copy failed:', err);
    window.showToast(_t('common.ui.copyFailed', 'Failed to copy to clipboard'), 'error');
    return false;
  }
};

// File size formatter utility
window.formatBytes = function (bytes, decimals = 2) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
};

// Setup Drag & Drop Zone helper
window.setupDropZone = function (dropZoneEl, fileInputEl, onFilesSelected) {
  if (!dropZoneEl) return;

  dropZoneEl.style.cursor = 'pointer';
  dropZoneEl.addEventListener('click', (e) => {
    if (fileInputEl && e.target !== fileInputEl) {
      fileInputEl.click();
    }
  });

  ['dragenter', 'dragover'].forEach(eventName => {
    dropZoneEl.addEventListener(eventName, (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropZoneEl.classList.add('dropzone-active');
    }, false);
  });

  ['dragleave', 'drop'].forEach(eventName => {
    dropZoneEl.addEventListener(eventName, (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropZoneEl.classList.remove('dropzone-active');
    }, false);
  });

  dropZoneEl.addEventListener('drop', (e) => {
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      if (fileInputEl) fileInputEl.files = files;
      if (typeof onFilesSelected === 'function') onFilesSelected(files);
    }
  });

  if (fileInputEl) {
    fileInputEl.addEventListener('change', (e) => {
      const files = e.target.files;
      if (files && files.length > 0 && typeof onFilesSelected === 'function') {
        onFilesSelected(files);
      }
    });
  }
};

// ── Saved Tools (Bookmarks / Favorites) System ───────────────────────────────
(function initSavedToolsSystem() {
  const STORAGE_KEY = 'mth_saved_tools_v1';

  function getStoredTools() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  function setStoredTools(tools) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tools));
    } catch (e) {}
    updateAllBadges();
    updateToolPageButtons();
    updateCardButtons();
    renderSavedToolsList();
  }

  const _t = (k, f, v) => (typeof window.MTH_T === 'function' ? window.MTH_T(k, v, f) : f);
  const _lurl = (u) => (window.MTH_I18N && typeof window.MTH_I18N.localizeUrl === 'function' ? window.MTH_I18N.localizeUrl(u) : u);

  function updateAllBadges() {
    const count = getStoredTools().length;
    document.querySelectorAll('.saved-tools-count-badge, #saved-tools-count-badge').forEach(badge => {
      badge.textContent = count;
      badge.style.display = count > 0 ? 'inline-flex' : 'none';
    });
    const drawerCounter = document.getElementById('saved-drawer-counter');
    if (drawerCounter) {
      drawerCounter.textContent = _t('common.bookmarks.bookmarkedCount', `${count} tool${count === 1 ? '' : 's'} bookmarked`, { count });
    }
  }

  function getCurrentToolInfo() {
    let path = window.location.pathname.replace(/\\/g, '/');
    let match = path.match(/\/tools\/([a-zA-Z0-9_-]+)(?:\.html)?/);
    if (!match) {
      match = path.match(/([a-zA-Z0-9_-]+)\.html$/);
    }
    if (!match) return null;

    const slug = match[1];
    if (['index', 'about', 'contact', 'privacy', 'privacy-policy', 'terms', 'blog', '404', 'disclaimer'].includes(slug)) {
      return null;
    }

    let title = document.title.split(' - ')[0].split(' | ')[0].trim();
    if (!title || title.includes('MultiTools')) {
      const h1 = document.querySelector('h1');
      title = h1 ? h1.textContent.trim() : slug.replace(/-/g, ' ');
    }

    const isToolsSubdir = path.includes('/tools/');
    const url = isToolsSubdir ? `${slug}.html` : `tools/${slug}.html`;

    return {
      slug,
      name: title,
      url,
      savedAt: Date.now()
    };
  }

  function updateToolPageButtons() {
    const current = getCurrentToolInfo();
    const btns = document.querySelectorAll('#save-current-tool-btn, .save-current-tool-btn');
    if (!btns || btns.length === 0 || !current) return;

    const saved = isToolSaved(current.slug);
    btns.forEach(btn => {
      const stateKey = saved ? '1' : '0';
      if (btn.dataset.savedState === stateKey) return;
      btn.dataset.savedState = stateKey;
      const labelSpan = btn.querySelector('.btn-label') || btn;
      const icon = btn.querySelector('i, svg');

      if (saved) {
        btn.classList.add('bg-amber-500/10', 'border-amber-500/40', 'text-amber-500');
        btn.classList.remove('bg-white/80', 'dark:bg-slate-900/80', 'text-slate-700', 'dark:text-slate-300');
        if (labelSpan && labelSpan !== btn) labelSpan.textContent = _t('common.bookmarks.savedInBookmarks', 'Saved in Bookmarks');
        if (icon) icon.classList.add('fill-amber-500');
      } else {
        btn.classList.remove('bg-amber-500/10', 'border-amber-500/40', 'text-amber-500');
        btn.classList.add('bg-white/80', 'dark:bg-slate-900/80', 'text-slate-700', 'dark:text-slate-300');
        if (labelSpan && labelSpan !== btn) labelSpan.textContent = _t('common.bookmarks.saveTool', 'Save Tool');
        if (icon) icon.classList.remove('fill-amber-500');
      }
    });
  }

  function updateCardButtons() {
    const cardBtns = document.querySelectorAll('.save-tool-card-btn');
    if (!cardBtns || cardBtns.length === 0) return;
    const savedSet = new Set(getStoredTools().map(t => t.slug));

    cardBtns.forEach(btn => {
      const slug = btn.getAttribute('data-slug');
      if (!slug) return;
      const saved = savedSet.has(slug);
      const desiredState = saved ? '1' : '0';
      if (btn.dataset.savedState === desiredState) return;
      btn.dataset.savedState = desiredState;
      const icon = btn.querySelector('i, svg');
      if (saved) {
        btn.classList.add('text-amber-500', 'bg-amber-500/10');
        btn.classList.remove('text-slate-400');
        btn.setAttribute('title', _t('common.bookmarks.savedRemoveHint', 'Saved in Bookmarks (Click to remove)'));
        if (icon) icon.classList.add('fill-amber-500');
      } else {
        btn.classList.remove('text-amber-500', 'bg-amber-500/10');
        btn.classList.add('text-slate-400');
        const name = btn.getAttribute('data-name') || 'tool';
        btn.setAttribute('title', _t('common.bookmarks.saveNamed', `Save ${name}`, { name }));
        if (icon) icon.classList.remove('fill-amber-500');
      }
    });
  }

  function isToolSaved(slug) {
    const tools = getStoredTools();
    return tools.some(t => t.slug === slug);
  }

  function toggleSaveTool(toolData) {
    if (!toolData || !toolData.slug) return;
    const tools = getStoredTools();
    const index = tools.findIndex(t => t.slug === toolData.slug);

    if (index >= 0) {
      tools.splice(index, 1);
      setStoredTools(tools);
      window.showToast(_t('common.bookmarks.removedToast', `Removed "${toolData.name}" from Saved Tools`, { name: toolData.name }), 'info');
    } else {
      tools.unshift(toolData);
      setStoredTools(tools);
      window.showToast(_t('common.bookmarks.savedToast', `Saved "${toolData.name}" for instant access!`, { name: toolData.name }), 'success');
    }
  }

  function removeTool(slug) {
    const tools = getStoredTools();
    const filtered = tools.filter(t => t.slug !== slug);
    setStoredTools(filtered);
    window.showToast(_t('common.bookmarks.removedGenericToast', 'Removed from Saved Tools'), 'info');
  }

  function clearAllTools() {
    if (confirm(_t('common.bookmarks.confirmClearAll', 'Are you sure you want to remove all saved tools?'))) {
      setStoredTools([]);
      window.showToast(_t('common.bookmarks.clearedToast', 'All saved tools cleared'), 'info');
    }
  }

  function renderSavedToolsList(searchQuery = '') {
    const listEl = document.getElementById('saved-tools-list');
    if (!listEl) return;

    let tools = getStoredTools();
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      tools = tools.filter(t => t.name.toLowerCase().includes(q) || t.slug.toLowerCase().includes(q));
    }

    if (tools.length === 0) {
      listEl.innerHTML = `
        <div class="py-12 px-4 text-center">
          <div class="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 flex items-center justify-center mx-auto mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>
          </div>
          <h4 class="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1">
            ${searchQuery ? _t('common.bookmarks.noMatching', 'No matching saved tools') : _t('common.bookmarks.noSavedYet', 'No Saved Tools Yet')}
          </h4>
          <p class="text-xs text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
            ${searchQuery ? _t('common.bookmarks.tryDifferentKeyword', 'Try a different search keyword.') : _t('common.bookmarks.emptyHint', 'Click the "Save" button on any tool page or card to bookmark your most used tools here.')}
          </p>
        </div>
      `;
      return;
    }

    const isToolsDir = window.location.pathname.includes('/tools/');
    const SVG_WRENCH = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>';
    const SVG_OPEN = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>';
    const SVG_TRASH = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>';

    listEl.innerHTML = tools.map(t => {
      let targetUrl = t.url;
      if (isToolsDir && !targetUrl.startsWith('../') && targetUrl.includes('tools/')) {
        targetUrl = targetUrl.replace('tools/', '');
      } else if (!isToolsDir && !targetUrl.includes('tools/') && !targetUrl.startsWith('http')) {
        targetUrl = 'tools/' + targetUrl;
      }
      if (window.location.protocol !== 'file:') {
        targetUrl = _lurl('/tools/' + t.slug);
      }
      const locTool = window.MTH_I18N && window.MTH_I18N.getCatalogTool ? window.MTH_I18N.getCatalogTool(t.slug) : null;
      const displayName = (locTool && locTool.name) ? locTool.name : t.name;

      return `
        <div class="group flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/40 border border-slate-200/80 dark:border-slate-800 transition-colors">
          <a href="${targetUrl}" class="flex items-center gap-3 flex-1 min-w-0 pr-2">
            <div class="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-500 flex items-center justify-center flex-shrink-0">
              ${SVG_WRENCH}
            </div>
            <div class="min-w-0">
              <div class="text-xs font-bold text-slate-900 dark:text-white truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">${displayName}</div>
              <div class="text-[10px] text-slate-400 dark:text-slate-500 truncate">${t.slug}</div>
            </div>
          </a>
          <div class="flex items-center gap-1">
            <a href="${targetUrl}" class="p-1.5 rounded-lg text-slate-400 hover:text-indigo-500 hover:bg-slate-200 dark:hover:bg-slate-700/60 transition-colors" title="${_t('common.bookmarks.openTool', 'Open Tool')}">
              ${SVG_OPEN}
            </a>
            <button type="button" class="remove-saved-btn p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-slate-200 dark:hover:bg-slate-700/60 transition-colors" data-slug="${t.slug}" title="${_t('common.bookmarks.remove', 'Remove')}">
              ${SVG_TRASH}
            </button>
          </div>
        </div>
      `;
    }).join('');

    listEl.querySelectorAll('.remove-saved-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        removeTool(btn.getAttribute('data-slug'));
      });
    });
  }

  function injectSavedToolsDrawer() {
    if (document.getElementById('saved-tools-drawer')) return;

    const isToolsDir = window.location.pathname.includes('/tools/');
    const homeUrl = window.location.protocol === 'file:' ? (isToolsDir ? '../index.html' : 'index.html') : _lurl('/');
    const initialCount = getStoredTools().length;

    const markup = `
      <div id="saved-tools-backdrop" class="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm hidden transition-opacity"></div>
      <div id="saved-tools-drawer" class="fixed top-0 right-0 z-50 h-full w-96 max-w-[90vw] bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between transform translate-x-full transition-transform duration-300 shadow-2xl">
        <div>
          <!-- Drawer Header -->
          <div class="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
            <div class="flex items-center gap-2.5">
              <div class="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"/></svg>
              </div>
              <div>
                <h3 class="font-bold text-slate-900 dark:text-white text-base">${_t('common.bookmarks.savedToolsTitle', 'Saved Tools')}</h3>
                <span id="saved-drawer-counter" class="text-xs text-slate-500 dark:text-slate-400">${_t('common.bookmarks.bookmarkedCount', `${initialCount} tool${initialCount === 1 ? '' : 's'} bookmarked`, { count: initialCount })}</span>
              </div>
            </div>
            <button type="button" id="saved-tools-close" class="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors" aria-label="${_t('common.bookmarks.closeSavedTools', 'Close saved tools')}">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
          </div>

          <!-- Quick Search -->
          <div class="mt-4">
            <div class="relative">
              <svg class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/></svg>
              <input type="text" id="saved-tools-search" placeholder="${_t('common.bookmarks.searchPlaceholder', 'Search your saved tools...')}" class="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/40">
            </div>
          </div>
        </div>

        <!-- Scrollable List -->
        <div id="saved-tools-list" class="flex-1 overflow-y-auto my-4 space-y-2 pr-1"></div>

        <!-- Drawer Footer -->
        <div class="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <button type="button" id="saved-tools-clear-btn" class="px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors">
            ${_t('common.bookmarks.clearAll', 'Clear All')}
          </button>
          <a href="${homeUrl}#tools-grid" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-sm transition-colors flex items-center gap-1.5">
            <span>${_t('common.nav.browseAll363Tools', 'Browse All 363 Tools')}</span>
            <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </a>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', markup);

    const backdrop = document.getElementById('saved-tools-backdrop');
    const drawer = document.getElementById('saved-tools-drawer');
    const closeBtn = document.getElementById('saved-tools-close');
    const searchInput = document.getElementById('saved-tools-search');
    const clearBtn = document.getElementById('saved-tools-clear-btn');

    if (closeBtn) closeBtn.addEventListener('click', closeSavedDrawer);
    if (backdrop) backdrop.addEventListener('click', closeSavedDrawer);
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        renderSavedToolsList(e.target.value);
      });
    }
    if (clearBtn) clearBtn.addEventListener('click', clearAllTools);
  }

  function openSavedDrawer() {
    injectSavedToolsDrawer();
    const backdrop = document.getElementById('saved-tools-backdrop');
    const drawer = document.getElementById('saved-tools-drawer');
    if (!drawer) return;

    renderSavedToolsList();
    updateAllBadges();

    backdrop.classList.remove('hidden');
    drawer.classList.remove('translate-x-full');
    document.body.classList.add('overflow-hidden');

    const searchInput = document.getElementById('saved-tools-search');
    if (searchInput) {
      searchInput.value = '';
      setTimeout(() => searchInput.focus(), 150);
    }
  }

  function closeSavedDrawer() {
    const backdrop = document.getElementById('saved-tools-backdrop');
    const drawer = document.getElementById('saved-tools-drawer');
    if (!drawer) return;

    drawer.classList.add('translate-x-full');
    if (backdrop) backdrop.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
  }

  // Public API
  window.SavedTools = {
    getAll: getStoredTools,
    has: isToolSaved,
    toggle: toggleSaveTool,
    remove: removeTool,
    clear: clearAllTools,
    open: openSavedDrawer,
    close: closeSavedDrawer,
    updateButtons: function() {
      updateToolPageButtons();
      updateCardButtons();
    },
    updateCardButtons: updateCardButtons,
    updateToolPageButtons: updateToolPageButtons
  };

  // Wire up listeners (drawer markup is lazy-injected on first open to minimize initial DOM size)
  document.addEventListener('DOMContentLoaded', () => {
    updateAllBadges();
    updateToolPageButtons();
    updateCardButtons();

    // Delegated trigger for .saved-tools-trigger, #saved-tools-trigger-btn, #saved-tools-mobile-trigger
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('.saved-tools-trigger, #saved-tools-trigger-btn, #saved-tools-mobile-trigger');
      if (trigger) {
        e.preventDefault();
        openSavedDrawer();
      }
    });

    // Save button on current tool page (using delegation for maximum reliability)
    document.addEventListener('click', (e) => {
      const currentToolBtn = e.target.closest('#save-current-tool-btn, .save-current-tool-btn');
      if (currentToolBtn) {
        e.preventDefault();
        e.stopPropagation();
        const info = getCurrentToolInfo();
        if (info) toggleSaveTool(info);
      }
    });

    // Record visited tool in recents if on a tool page
    const currentInfo = getCurrentToolInfo();
    if (currentInfo) {
      try {
        const RECENT_KEY = 'mth_recent_tools_v1';
        let recents = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
        recents = recents.filter(t => t.slug !== currentInfo.slug);
        recents.unshift({
          slug: currentInfo.slug,
          name: currentInfo.name,
          url: currentInfo.url,
          visitedAt: Date.now()
        });
        if (recents.length > 12) recents = recents.slice(0, 12);
        localStorage.setItem(RECENT_KEY, JSON.stringify(recents));
      } catch (e) {}
    }



    // Card bookmark triggers on catalog pages
    document.addEventListener('click', (e) => {
      const cardSaveBtn = e.target.closest('.save-tool-card-btn');
      if (cardSaveBtn) {
        e.preventDefault();
        e.stopPropagation();
        const slug = cardSaveBtn.getAttribute('data-slug');
        const name = cardSaveBtn.getAttribute('data-name') || slug;
        const url = cardSaveBtn.getAttribute('data-url') || `tools/${slug}.html`;
        toggleSaveTool({ slug, name, url, savedAt: Date.now() });
      }
    });
  });
})();

// Global Search Shortcut (Cmd+K / Ctrl+K) & Trigger Handler
(function initGlobalSearchShortcut() {
  function focusSearchOrRedirect(e) {
    if (e) e.preventDefault();
    const searchInput = document.getElementById('tool-search-input') || document.getElementById('search-input');
    if (searchInput) {
      searchInput.focus();
      searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      const isNested = window.location.pathname.includes('/tools/') || window.location.pathname.includes('/blog/') || window.location.pathname.includes('/categories/');
      const homeBase = window.MTH_I18N && typeof window.MTH_I18N.localizeUrl === 'function'
        ? window.MTH_I18N.localizeUrl('/')
        : ((isNested ? '../' : './') + 'index.html');
      window.location.href = homeBase + '#tool-search-input';
    }
  }

  // Keyboard shortcut listener
  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
      // Don't trigger if user is already typing inside an input/textarea/select
      const activeTag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
      if (activeTag === 'input' || activeTag === 'textarea' || document.activeElement.isContentEditable) {
        // If it's already the search input, do nothing
        if ((document.activeElement.id === 'search-input' || document.activeElement.id === 'tool-search-input')) return;
      }
      focusSearchOrRedirect(e);
    }
  });

  document.addEventListener('DOMContentLoaded', () => {
    // Global search button trigger in header
    const searchTriggerBtn = document.getElementById('global-search-trigger');
    if (searchTriggerBtn) {
      searchTriggerBtn.addEventListener('click', focusSearchOrRedirect);
    }

    // Auto-focus if arriving with #search-input hash
    if ((window.location.hash === '#search-input' || window.location.hash === '#tool-search-input')) {
      setTimeout(() => {
        const searchInput = document.getElementById('tool-search-input') || document.getElementById('search-input');
        if (searchInput) {
          searchInput.focus();
          searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 200);
    }
  });
})();

// Language selector is handled by assets/js/i18n-runtime.js
(function ensureI18nSelectorInit() {
  document.addEventListener('DOMContentLoaded', () => {
    if (window.MTH_I18N && typeof window.MTH_I18N.initUI === 'function') {
      window.MTH_I18N.initUI();
    }
  });
})();


// Mobile Drawer Navigation Setup
document.addEventListener('DOMContentLoaded', () => {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenuDrawer = document.getElementById('mobile-menu-drawer');
  const mobileMenuClose = document.getElementById('mobile-menu-close');
  const mobileMenuBackdrop = document.getElementById('mobile-menu-backdrop');

  function openMobileMenu() {
    if (!mobileMenuDrawer) return;
    mobileMenuDrawer.classList.remove('translate-x-full');
    if (mobileMenuBackdrop) mobileMenuBackdrop.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
  }

  function closeMobileMenu() {
    if (!mobileMenuDrawer) return;
    mobileMenuDrawer.classList.add('translate-x-full');
    if (mobileMenuBackdrop) mobileMenuBackdrop.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openMobileMenu);
  if (mobileMenuClose) mobileMenuClose.addEventListener('click', closeMobileMenu);
  if (mobileMenuBackdrop) mobileMenuBackdrop.addEventListener('click', closeMobileMenu);

  const runLucideIfNeeded = () => {
    if (window.lucide && document.querySelector('i[data-lucide]')) {
      window.lucide.createIcons();
    }
  };

  if (window.lucide) {
    runLucideIfNeeded();
  } else {
    const existingLucideScript = document.querySelector('script[src*="lucide"]');
    const isNested = window.location.pathname.includes('/tools/') || window.location.pathname.includes('/blog/') || window.location.pathname.includes('/categories/');
    const localLucideSrc = (window.location.protocol === 'file:' ? (isNested ? '../' : './') : '/') + 'assets/js/vendor/lucide.min.js';
    const appendFallback = () => {
      if (window.lucide || document.querySelector('script[data-lucide-fallback]')) return;
      const fb = document.createElement('script');
      fb.src = localLucideSrc;
      fb.defer = true;
      fb.setAttribute('data-lucide-fallback', '1');
      fb.onload = runLucideIfNeeded;
      document.head.appendChild(fb);
    };
    if (existingLucideScript) {
      existingLucideScript.addEventListener('load', runLucideIfNeeded, { once: true });
      existingLucideScript.addEventListener('error', appendFallback, { once: true });
    } else {
      appendFallback();
    }
  }
});


// Suite Header Quick-Nav Synchronization
(function initSuiteHeaderNav() {
  function syncActiveSuitePill(category) {
    document.querySelectorAll('.suite-header-pill').forEach(pill => {
      const pillCat = pill.getAttribute('data-suite-cat');
      if (pillCat === category) {
        pill.classList.add('bg-indigo-600/25', 'text-indigo-300', 'border-indigo-500/40');
        pill.classList.remove('text-slate-300');
      } else {
        pill.classList.remove('bg-indigo-600/25', 'text-indigo-300', 'border-indigo-500/40');
        pill.classList.add('text-slate-300');
      }
    });
  }

  function handleCategoryHash() {
    if (window.location.hash && window.location.hash.startsWith('#category=')) {
      const cat = window.location.hash.replace('#category=', '').trim();
      if (cat) {
        setTimeout(() => {
          if (typeof window.filterByCategory === 'function') {
            window.filterByCategory(cat);
          }
          syncActiveSuitePill(cat);
        }, 100);
      }
    }
  }

  // Hook into window.filterByCategory to sync active state
  document.addEventListener('DOMContentLoaded', () => {
    const origFilter = window.filterByCategory;
    if (typeof origFilter === 'function') {
      window.filterByCategory = function(category) {
        origFilter(category);
        syncActiveSuitePill(category);
      };
    }

    handleCategoryHash();
    window.addEventListener('hashchange', handleCategoryHash);
  });
})();
