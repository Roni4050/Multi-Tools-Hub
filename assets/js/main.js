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

  if (typeof MutationObserver !== 'undefined') {
    const observer = new MutationObserver(() => {
      if (!document.documentElement.classList.contains('dark')) {
        document.documentElement.classList.add('dark');
      }
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  }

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

// Toast Notification System
window.showToast = function (message, type = 'success') {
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

  const iconName = type === 'error' ? 'alert-circle' : type === 'info' ? 'info' : 'check-circle-2';
  toast.innerHTML = `
    <i data-lucide="${iconName}" class="w-5 h-5 flex-shrink-0"></i>
    <span class="flex-1">${message}</span>
    <button type="button" class="text-current opacity-60 hover:opacity-100 transition-opacity ml-2" onclick="this.parentElement.remove()">
      <i data-lucide="x" class="w-4 h-4"></i>
    </button>
  `;

  container.appendChild(toast);
  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-2');
  });

  if (window.lucide) {
    window.lucide.createIcons();
  }

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
};

// Copy to Clipboard Utility
window.copyToClipboard = async function (text, message = 'Copied to clipboard!') {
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
    window.showToast(message, 'success');
    return true;
  } catch (err) {
    console.error('Copy failed:', err);
    window.showToast('Failed to copy to clipboard', 'error');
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

  function updateAllBadges() {
    const count = getStoredTools().length;
    document.querySelectorAll('.saved-tools-count-badge, #saved-tools-count-badge').forEach(badge => {
      badge.textContent = count;
      badge.style.display = count > 0 ? 'inline-flex' : 'none';
    });
    const drawerCounter = document.getElementById('saved-drawer-counter');
    if (drawerCounter) {
      drawerCounter.textContent = `${count} tool${count === 1 ? '' : 's'} bookmarked`;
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
      const labelSpan = btn.querySelector('.btn-label') || btn;
      const icon = btn.querySelector('i, svg');

      if (saved) {
        btn.classList.add('bg-amber-500/10', 'border-amber-500/40', 'text-amber-500');
        btn.classList.remove('bg-white/80', 'dark:bg-slate-900/80', 'text-slate-700', 'dark:text-slate-300');
        if (labelSpan && labelSpan !== btn) labelSpan.textContent = 'Saved in Bookmarks';
        if (icon) {
          icon.setAttribute('data-lucide', 'bookmark-check');
          icon.classList.add('fill-amber-500');
        }
      } else {
        btn.classList.remove('bg-amber-500/10', 'border-amber-500/40', 'text-amber-500');
        btn.classList.add('bg-white/80', 'dark:bg-slate-900/80', 'text-slate-700', 'dark:text-slate-300');
        if (labelSpan && labelSpan !== btn) labelSpan.textContent = 'Save Tool';
        if (icon) {
          icon.setAttribute('data-lucide', 'bookmark');
          icon.classList.remove('fill-amber-500');
        }
      }
    });
    if (window.lucide) window.lucide.createIcons();
  }

  function initFullPageViewToggle() {
    const isToolPage = window.location.pathname.includes('/tools/') || document.querySelector('main[data-pdf-tool]') || document.getElementById('save-current-tool-btn');
    if (!isToolPage) return;

    const isFullPage = localStorage.getItem('mth_full_page_mode') === 'true';
    if (isFullPage) {
      document.body.classList.add('full-page-mode');
    }

    const saveBtns = document.querySelectorAll('#save-current-tool-btn, .save-current-tool-btn');
    if (saveBtns.length > 0) {
      saveBtns.forEach(saveBtn => {
        let toggleBtn = saveBtn.parentElement.querySelector('#full-page-toggle-btn');
        if (!toggleBtn) {
          toggleBtn = document.createElement('button');
          toggleBtn.type = 'button';
          toggleBtn.id = 'full-page-toggle-btn';
          toggleBtn.className = 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 transition-colors shadow-sm cursor-pointer ml-1.5';
          saveBtn.insertAdjacentElement('afterend', toggleBtn);
        }

        toggleBtn.title = isFullPage ? 'Switch to Standard View' : 'Full Page View (Hide Sidebar & Expand)';
        toggleBtn.innerHTML = isFullPage
          ? `<i data-lucide="minimize-2" class="w-3.5 h-3.5 text-indigo-400"></i><span class="view-label">Standard View</span>`
          : `<i data-lucide="maximize-2" class="w-3.5 h-3.5 text-indigo-400"></i><span class="view-label">Full Page View</span>`;

        if (isFullPage) {
          toggleBtn.classList.add('bg-indigo-500/10', 'border-indigo-500/40', 'text-indigo-400');
        }

        toggleBtn.onclick = (e) => {
          e.preventDefault();
          const active = document.body.classList.toggle('full-page-mode');
          localStorage.setItem('mth_full_page_mode', active ? 'true' : 'false');

          document.querySelectorAll('#full-page-toggle-btn').forEach(btn => {
            btn.title = active ? 'Switch to Standard View' : 'Full Page View (Hide Sidebar & Expand)';
            btn.innerHTML = active
              ? `<i data-lucide="minimize-2" class="w-3.5 h-3.5 text-indigo-400"></i><span class="view-label">Standard View</span>`
              : `<i data-lucide="maximize-2" class="w-3.5 h-3.5 text-indigo-400"></i><span class="view-label">Full Page View</span>`;
            if (active) {
              btn.classList.add('bg-indigo-500/10', 'border-indigo-500/40', 'text-indigo-400');
            } else {
              btn.classList.remove('bg-indigo-500/10', 'border-indigo-500/40', 'text-indigo-400');
            }
          });

          if (window.lucide) window.lucide.createIcons();
          window.dispatchEvent(new Event('resize'));
          if (window.showToast) {
            window.showToast(active ? 'Full Page View Enabled' : 'Standard View Restored', 'info');
          }
        };
      });
    }

    if (window.lucide) window.lucide.createIcons();
  }

  function updateCardButtons() {
    const cardBtns = document.querySelectorAll('.save-tool-card-btn');
    if (!cardBtns || cardBtns.length === 0) return;

    cardBtns.forEach(btn => {
      const slug = btn.getAttribute('data-slug');
      if (!slug) return;
      const saved = isToolSaved(slug);
      const icon = btn.querySelector('i, svg');
      if (saved) {
        btn.classList.add('text-amber-500', 'bg-amber-500/10');
        btn.classList.remove('text-slate-400');
        btn.setAttribute('title', 'Saved in Bookmarks (Click to remove)');
        if (icon) {
          icon.setAttribute('data-lucide', 'bookmark-check');
          icon.classList.add('fill-amber-500');
        }
      } else {
        btn.classList.remove('text-amber-500', 'bg-amber-500/10');
        btn.classList.add('text-slate-400');
        const name = btn.getAttribute('data-name') || 'tool';
        btn.setAttribute('title', `Save ${name}`);
        if (icon) {
          icon.setAttribute('data-lucide', 'bookmark');
          icon.classList.remove('fill-amber-500');
        }
      }
    });
    if (window.lucide) window.lucide.createIcons();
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
      window.showToast(`Removed "${toolData.name}" from Saved Tools`, 'info');
    } else {
      tools.unshift(toolData);
      setStoredTools(tools);
      window.showToast(`Saved "${toolData.name}" for instant access!`, 'success');
    }
  }

  function removeTool(slug) {
    const tools = getStoredTools();
    const filtered = tools.filter(t => t.slug !== slug);
    setStoredTools(filtered);
    window.showToast('Removed from Saved Tools', 'info');
  }

  function clearAllTools() {
    if (confirm('Are you sure you want to remove all saved tools?')) {
      setStoredTools([]);
      window.showToast('All saved tools cleared', 'info');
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
            <i data-lucide="bookmark" class="w-6 h-6"></i>
          </div>
          <h4 class="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1">
            ${searchQuery ? 'No matching saved tools' : 'No Saved Tools Yet'}
          </h4>
          <p class="text-xs text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
            ${searchQuery ? 'Try a different search keyword.' : 'Click the "Save" button on any tool page or card to bookmark your most used tools here.'}
          </p>
        </div>
      `;
      if (window.lucide) window.lucide.createIcons();
      return;
    }

    const isToolsDir = window.location.pathname.includes('/tools/');

    listEl.innerHTML = tools.map(t => {
      let targetUrl = t.url;
      if (isToolsDir && !targetUrl.startsWith('../') && targetUrl.includes('tools/')) {
        targetUrl = targetUrl.replace('tools/', '');
      } else if (!isToolsDir && !targetUrl.includes('tools/') && !targetUrl.startsWith('http')) {
        targetUrl = 'tools/' + targetUrl;
      }

      return `
        <div class="group flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/40 border border-slate-200/80 dark:border-slate-800 transition-all">
          <a href="${targetUrl}" class="flex items-center gap-3 flex-1 min-w-0 pr-2">
            <div class="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-500 flex items-center justify-center flex-shrink-0">
              <i data-lucide="wrench" class="w-4 h-4"></i>
            </div>
            <div class="min-w-0">
              <div class="text-xs font-bold text-slate-900 dark:text-white truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">${t.name}</div>
              <div class="text-[10px] text-slate-400 dark:text-slate-500 truncate">${t.slug}</div>
            </div>
          </a>
          <div class="flex items-center gap-1">
            <a href="${targetUrl}" class="p-1.5 rounded-lg text-slate-400 hover:text-indigo-500 hover:bg-slate-200 dark:hover:bg-slate-700/60 transition-colors" title="Open Tool">
              <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
            </a>
            <button type="button" class="remove-saved-btn p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-slate-200 dark:hover:bg-slate-700/60 transition-colors" data-slug="${t.slug}" title="Remove">
              <i data-lucide="trash-2" class="w-4 h-4"></i>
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

    if (window.lucide) window.lucide.createIcons();
  }

  function injectSavedToolsDrawer() {
    if (document.getElementById('saved-tools-drawer')) return;

    const isToolsDir = window.location.pathname.includes('/tools/');
    const homeUrl = isToolsDir ? '../index.html' : 'index.html';

    const markup = `
      <div id="saved-tools-backdrop" class="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm hidden transition-opacity"></div>
      <div id="saved-tools-drawer" class="fixed top-0 right-0 z-50 h-full w-96 max-w-[90vw] bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between transform translate-x-full transition-transform duration-300 shadow-2xl">
        <div>
          <!-- Drawer Header -->
          <div class="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
            <div class="flex items-center gap-2.5">
              <div class="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center">
                <i data-lucide="bookmark" class="w-4 h-4"></i>
              </div>
              <div>
                <h3 class="font-bold text-slate-900 dark:text-white text-base">Saved Tools</h3>
                <span id="saved-drawer-counter" class="text-xs text-slate-500 dark:text-slate-400">0 tools bookmarked</span>
              </div>
            </div>
            <button type="button" id="saved-tools-close" class="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>

          <!-- Quick Search -->
          <div class="mt-4">
            <div class="relative">
              <i data-lucide="search" class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i>
              <input type="text" id="saved-tools-search" placeholder="Search your saved tools..." class="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/40">
            </div>
          </div>
        </div>

        <!-- Scrollable List -->
        <div id="saved-tools-list" class="flex-1 overflow-y-auto my-4 space-y-2 pr-1"></div>

        <!-- Drawer Footer -->
        <div class="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <button type="button" id="saved-tools-clear-btn" class="px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors">
            Clear All
          </button>
          <a href="${homeUrl}#tools-grid" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-sm transition-colors flex items-center gap-1.5">
            <span>Browse All 363 Tools</span>
            <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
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

    if (window.lucide) window.lucide.createIcons();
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
    }
  };

  // Wire up listeners
  document.addEventListener('DOMContentLoaded', () => {
    injectSavedToolsDrawer();
    updateAllBadges();
    updateToolPageButtons();
    updateCardButtons();
    initFullPageViewToggle();

    // Any trigger with .saved-tools-trigger or #saved-tools-trigger-btn
    document.querySelectorAll('.saved-tools-trigger, #saved-tools-trigger-btn, #saved-tools-mobile-trigger').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openSavedDrawer();
      });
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
      const isNested = window.location.pathname.includes('/tools/') || window.location.pathname.includes('/blog/');
      const targetUrl = (isNested ? '../' : './') + 'index.html#tool-search-input';
      window.location.href = targetUrl;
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

// International Language Selector Interactivity
(function initLanguageSelector() {
  document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('mth_preferred_lang') || 'EN';
    const codeSpan = document.getElementById('lang-selector-code');
    if (codeSpan) {
      codeSpan.textContent = savedLang;
    }

    document.querySelectorAll('.lang-select-option').forEach(option => {
      option.addEventListener('click', (e) => {
        e.preventDefault();
        const langName = option.getAttribute('data-lang-name') || 'English (Global)';
        const langCode = option.getAttribute('data-lang-code') || 'EN';
        
        localStorage.setItem('mth_preferred_lang', langCode);
        if (codeSpan) {
          codeSpan.textContent = langCode;
        }

        // Highlight active checkmark
        document.querySelectorAll('.lang-select-option').forEach(btn => {
          const checkIcon = btn.querySelector('.lang-check-icon');
          if (checkIcon) {
            checkIcon.classList.toggle('hidden', btn.getAttribute('data-lang-code') !== langCode);
          }
        });

        if (typeof window.showToast === 'function') {
          window.showToast(`Language preference set to ${langName} (${langCode})`, 'info');
        }
      });
    });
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

  if (window.lucide) {
    window.lucide.createIcons();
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
        if (window.SavedTools && typeof window.SavedTools.updateButtons === 'function') {
          setTimeout(() => window.SavedTools.updateButtons(), 50);
        }
      };
    }

    handleCategoryHash();
    window.addEventListener('hashchange', handleCategoryHash);
  });
})();
