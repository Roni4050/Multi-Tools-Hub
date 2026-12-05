/**
 * MultiTools Hub — Homepage Interactive Controller
 * Features:
 * 1. Progressive directory rendering (24 tools initially + 24 on Load More)
 * 2. Intelligent global search with multi-token weighted relevance scoring
 * 3. Category prefix search shortcuts (e.g. "pdf: merge", "dev: json", "calc: tax")
 * 4. Global hotkeys: '/' and 'Ctrl+K' / 'Cmd+K' focus search from anywhere
 * 5. Recent search history with quick-recall chips and clear history
 * 6. Keyboard navigation (ArrowDown, ArrowUp, Enter, Escape)
 * 7. Category filter tabs and sort options
 */

document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('tool-search-input');
  const searchClearBtn = document.getElementById('search-clear-btn');
  const quickDropdown = document.getElementById('search-quick-dropdown');
  const quickResults = document.getElementById('search-quick-results');
  const quickCount = document.getElementById('search-quick-count');
  const footerCountEl = document.getElementById('search-quick-footer-count');
  const panelClearBtn = document.getElementById('search-panel-clear-btn');
  const announcer = document.getElementById('search-announcer');

  const toolsGrid = document.getElementById('tools-grid');
  const loadMoreBtn = document.getElementById('load-more-btn');
  const loadMoreContainer = document.getElementById('load-more-container');
  const matchCounter = document.getElementById('directory-match-counter');
  const noResults = document.getElementById('no-search-results');
  const noResultsResetBtn = document.getElementById('no-results-reset-btn');
  const dirResetBtn = document.getElementById('directory-reset-btn');
  const sortSelect = document.getElementById('directory-sort');

  const dirFilterPills = document.querySelectorAll('.dir-filter-pill');
  const popularTags = document.querySelectorAll('.quick-suggest-btn');

  const rawTools = window.TOOLS_CATALOG || [];
  const toolsMap = new Map(rawTools.map(t => [t.slug, t]));
  const PAGE_SIZE = 24;
  const _t = (k, f, v) => (typeof window.MTH_T === 'function' ? window.MTH_T(k, v, f) : f);
  const _lurl = (u) => (window.MTH_I18N && typeof window.MTH_I18N.localizeUrl === 'function' ? window.MTH_I18N.localizeUrl(u) : u);
  const _locTool = (t) => {
    const loc = window.MTH_I18N && typeof window.MTH_I18N.getCatalogTool === 'function' ? window.MTH_I18N.getCatalogTool(t.slug) : null;
    if (!loc) return t;
    return {
      ...t,
      name: loc.name || t.name,
      title: loc.title || t.title,
      description: loc.description || t.description,
      enName: t.name,
      enDescription: t.description
    };
  };

  let currentQuery = '';
  let currentCategory = 'all';
  let currentSort = 'recommended';
  let renderedCount = 0;
  let filteredTools = [];
  let selectedQuickIndex = -1;

  // Category Prefix Shortcuts
  const CATEGORY_PREFIXES = {
    'pdf:': 'pdf',
    'converters:': 'converters',
    'converter:': 'converters',
    'convert:': 'converters',
    'conv:': 'converters',
    'developer:': 'developer',
    'dev:': 'developer',
    'code:': 'developer',
    'utility:': 'utility',
    'utilities:': 'utility',
    'util:': 'utility',
    'image:': 'image',
    'img:': 'image',
    'finance:': 'finance',
    'tax:': 'finance',
    'calc:': 'finance',
    'creator:': 'creator',
    'productivity:': 'productivity',
    'prod:': 'productivity',
    'seo:': 'seo',
    'usa-lifestyle:': 'usa-lifestyle',
    'usa:': 'usa-lifestyle',
    'global:': 'global',
    'text:': 'text',
    'health:': 'health'
  };

  // Recent Searches Management
  const RECENTS_KEY = 'mth_recent_searches_v1';
  function getRecentSearches() {
    try {
      return JSON.parse(localStorage.getItem(RECENTS_KEY) || '[]');
    } catch (e) {
      return [];
    }
  }

  function saveRecentSearch(q) {
    if (!q || !q.trim() || q.trim().length < 2) return;
    const clean = q.trim();
    try {
      let recents = getRecentSearches().filter(item => item.toLowerCase() !== clean.toLowerCase());
      recents.unshift(clean);
      if (recents.length > 8) recents = recents.slice(0, 8);
      localStorage.setItem(RECENTS_KEY, JSON.stringify(recents));
    } catch (e) {}
  }

  function removeRecentSearch(q) {
    try {
      let recents = getRecentSearches().filter(item => item.toLowerCase() !== q.toLowerCase());
      localStorage.setItem(RECENTS_KEY, JSON.stringify(recents));
    } catch (e) {}
  }

  function clearAllRecentSearches() {
    try {
      localStorage.removeItem(RECENTS_KEY);
    } catch (e) {}
  }

  // Escape HTML helper
  function escapeHTML(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Keyword match highlighter (Unslop standard)
  function highlightMatches(text, queryTerms) {
    if (!queryTerms || queryTerms.length === 0) return escapeHTML(text);
    const safeTerms = queryTerms
      .map(t => t.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&'))
      .filter(Boolean);
    if (safeTerms.length === 0) return escapeHTML(text);
    const regex = new RegExp('(' + safeTerms.join('|') + ')', 'gi');
    return escapeHTML(text).replace(regex, '<mark class="bg-indigo-500/25 text-indigo-300 rounded px-0.5 font-semibold">$1</mark>');
  }

  const ICON_WRENCH_12 = '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-3 h-3" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>';
  const ICON_WRENCH_14 = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>';
  const ICON_BOOKMARK_14 = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5" aria-hidden="true"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>';
  const ICON_ARROW_RIGHT_14 = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';
  const ICON_X_12 = '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-3 h-3" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';

  // Pre-compute normalized search targets (includes both localized & English names/descriptions)
  const indexedTools = rawTools.map((rawT, idx) => {
    const t = _locTool(rawT);
    const title = t.title || t.name;
    const desc = t.description || '';
    const keywords = t.keywords || '';
    const category = t.category || '';
    const subcategory = t.subcategory || '';
    const slug = t.slug || '';
    const enExtra = (t.enName || '') + ' ' + (t.enDescription || '');
    const target = (t.name + ' ' + title + ' ' + desc + ' ' + keywords + ' ' + category + ' ' + subcategory + ' ' + slug + ' ' + enExtra).toLowerCase();
    return {
      ...t,
      originalIndex: idx,
      searchTarget: target
    };
  });

  // Announce for screen readers
  function announce(msg) {
    if (announcer) {
      announcer.textContent = msg;
    }
  }

  // Weighted Multi-Token Scoring
  function calculateToolScore(tool, queryTerms, rawQuery) {
    const name = (tool.name || '').toLowerCase();
    const title = (tool.title || tool.name || '').toLowerCase();
    const slug = (tool.slug || '').toLowerCase();
    const cat = (tool.category || '').toLowerCase();
    const subcat = (tool.subcategory || '').toLowerCase();
    const desc = (tool.description || '').toLowerCase();
    const keywords = (tool.keywords || '').toLowerCase();

    let score = 0;

    // Exact phrase matches
    if (name === rawQuery || title === rawQuery) {
      score += 250;
    } else if (name.startsWith(rawQuery) || title.startsWith(rawQuery)) {
      score += 150;
    } else if (slug === rawQuery) {
      score += 130;
    } else if (slug.startsWith(rawQuery)) {
      score += 110;
    }

    // Token match checks
    for (const term of queryTerms) {
      let termFound = false;

      if (name.startsWith(term)) {
        score += 70;
        termFound = true;
      } else if (name.includes(term)) {
        score += 45;
        termFound = true;
      }

      if (title.startsWith(term)) {
        score += 60;
        termFound = true;
      } else if (title.includes(term)) {
        score += 40;
        termFound = true;
      }

      if (slug.includes(term)) {
        score += 35;
        termFound = true;
      }

      if (cat.includes(term) || subcat.includes(term)) {
        score += 30;
        termFound = true;
      }

      if (keywords.includes(term)) {
        score += 25;
        termFound = true;
      }

      if (desc.includes(term)) {
        score += 15;
        termFound = true;
      }

      if (!termFound) {
        return 0; // All tokens must match somewhere
      }
    }

    return score;
  }

  // Parse query for category prefix shortcuts (e.g. "pdf: merge")
  function parseQuery(raw) {
    let text = (raw || '').trim().toLowerCase();
    let forcedCat = null;
    for (const [prefix, cat] of Object.entries(CATEGORY_PREFIXES)) {
      if (text.startsWith(prefix)) {
        forcedCat = cat;
        text = text.substring(prefix.length).trim();
        break;
      }
    }
    return {
      queryText: text,
      forcedCategory: forcedCat,
      terms: text ? text.split(/\s+/).filter(Boolean) : []
    };
  }

  // Update Favorites Count Badge
  function updateFavoritesBadge() {
    try {
      const saved = JSON.parse(localStorage.getItem('mth_saved_tools_v1') || '[]');
      const badge = document.getElementById('favorites-pill-count');
      if (badge) badge.textContent = saved.length;
    } catch (e) {}
  }
  updateFavoritesBadge();

  // Render Recently Used Tools Strip
  function renderRecentlyUsed() {
    const recentsSection = document.getElementById('recently-used-section');
    const recentsList = document.getElementById('recent-tools-list');
    if (!recentsSection || !recentsList) return;

    try {
      const recents = JSON.parse(localStorage.getItem('mth_recent_tools_v1') || '[]');
      if (recents.length === 0) {
        recentsSection.classList.add('hidden');
        return;
      }

      recentsSection.classList.remove('hidden');
      const displayRecents = recents.slice(0, 6);
      recentsList.innerHTML = displayRecents.map(r => {
        const rawTool = toolsMap.get(r.slug) || r;
        const tool = _locTool(rawTool);
        const name = escapeHTML(tool.name || r.name);
        const slug = escapeHTML(r.slug);
        return `
          <a href="${_lurl('/tools/' + slug)}" class="flex items-center gap-2 p-2 rounded-lg bg-[#141518] border border-white/[0.08] hover:border-white/[0.18] hover:bg-[#181a1d] transition-colors group block text-left no-underline">
            <div class="w-6 h-6 rounded-md bg-white/[0.04] text-zinc-400 border border-white/[0.06] flex items-center justify-center flex-shrink-0 group-hover:text-zinc-200 transition-colors">
              ${ICON_WRENCH_12}
            </div>
            <div class="min-w-0 flex-1">
              <div class="text-xs font-medium text-zinc-200 group-hover:text-white transition-colors truncate">${name}</div>
              <div class="text-[10px] text-zinc-500 truncate font-mono">${slug}</div>
            </div>
          </a>`;
      }).join('');
    } catch (e) {
      recentsSection.classList.add('hidden');
    }
  }
  renderRecentlyUsed();

  const clearRecentsBtn = document.getElementById('clear-recents-btn');
  if (clearRecentsBtn) {
    clearRecentsBtn.addEventListener('click', () => {
      try {
        localStorage.removeItem('mth_recent_tools_v1');
        renderRecentlyUsed();
        if (window.showToast) window.showToast('Recent tools history cleared', 'info');
      } catch (e) {}
    });
  }

  // Filter & Sort calculation
  function computeFilteredTools() {
    const parsed = parseQuery(currentQuery);
    let list = indexedTools;

    // Apply category filter (or forced prefix category)
    const activeCategory = parsed.forcedCategory || currentCategory;

    if (activeCategory === 'saved') {
      try {
        const saved = JSON.parse(localStorage.getItem('mth_saved_tools_v1') || '[]');
        const savedSlugs = new Set(saved.map(s => s.slug));
        list = list.filter(t => savedSlugs.has(t.slug));
      } catch (e) {
        list = [];
      }
    } else if (activeCategory !== 'all') {
      list = list.filter(t => t.category === activeCategory);
    }

    // Apply Search Scoring if query present
    if (parsed.terms.length > 0) {
      const scored = [];
      for (const tool of list) {
        const score = calculateToolScore(tool, parsed.terms, parsed.queryText);
        if (score > 0) {
          scored.push({ tool, score });
        }
      }
      // Sort by relevance score descending
      scored.sort((a, b) => b.score - a.score || a.tool.originalIndex - b.tool.originalIndex);
      filteredTools = scored.map(s => s.tool);
    } else {
      // Sorting when no search query
      const sorted = [...list];
      if (currentSort === 'name-asc') {
        sorted.sort((a, b) => a.name.localeCompare(b.name));
      } else if (currentSort === 'name-desc') {
        sorted.sort((a, b) => b.name.localeCompare(a.name));
      } else if (currentSort === 'category') {
        sorted.sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
      } else {
        sorted.sort((a, b) => a.originalIndex - b.originalIndex);
      }
      filteredTools = sorted;
    }
  }

  // Generate Tool Card HTML (Unslop Standard, inline SVGs avoid full-DOM lucide rescans)
  function createCardHtml(t) {
    const escapedName = escapeHTML(t.name);
    const cat = escapeHTML(t.category);
    const catDisplay = escapeHTML(_t('categories.items.' + t.category + '.shortName', t.category));
    const saveTitle = escapeHTML(_t('common.bookmarks.saveNamed', `Save ${t.name}`, { name: t.name }));
    const openLabel = escapeHTML(_t('common.ui.open', 'Open'));
    return `
      <a href="${_lurl('/tools/' + t.slug)}" class="tool-card group p-4 rounded-xl bg-[#141518] border border-white/[0.08] hover:border-white/[0.16] hover:bg-[#181a1d] transition-colors duration-150 flex flex-col justify-between block relative text-left cursor-pointer no-underline focus:outline-none focus:ring-1 focus:ring-indigo-500/50" data-slug="${t.slug}" data-category="${cat}">
        <div>
          <div class="mb-3">
            <div class="tool-card-icon w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0">
              ${ICON_WRENCH_14}
            </div>
          </div>
          <h3 class="text-sm font-medium text-zinc-100 leading-snug line-clamp-2">
            ${escapedName}
          </h3>
        </div>
        <div class="mt-3 pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2">
          <span class="tool-card-cat font-mono truncate min-w-0">${catDisplay}</span>
          <div class="flex items-center gap-1.5 flex-shrink-0">
            <button type="button" class="save-tool-card-btn p-1.5 rounded-md text-zinc-400 hover:text-amber-400 hover:bg-white/[0.06] transition-colors z-10" data-slug="${t.slug}" data-name="${escapedName}" data-url="tools/${t.slug}.html" title="${saveTitle}">
              ${ICON_BOOKMARK_14}
            </button>
            <span class="tool-card-open inline-flex items-center gap-1 text-xs font-medium" aria-hidden="true">
              <span>${openLabel}</span>
              ${ICON_ARROW_RIGHT_14}
            </span>
          </div>
        </div>
      </a>`;
  }

  // Render Directory (Progressive Slice)
  function renderDirectory(reset = false) {
    if (reset) {
      toolsGrid.innerHTML = '';
      renderedCount = 0;
    }

    const total = filteredTools.length;
    const nextBatch = filteredTools.slice(renderedCount, renderedCount + PAGE_SIZE);

    if (nextBatch.length > 0) {
      const cardsHtml = nextBatch.map(createCardHtml).join('');
      toolsGrid.insertAdjacentHTML('beforeend', cardsHtml);
      renderedCount += nextBatch.length;
    }

    // Match counter & reset button
    if (matchCounter) {
      if (total === 0) {
        matchCounter.textContent = _t('home.directory.zeroToolsFound', '0 tools found matching your criteria');
      } else {
        const catLabels = {
          'pdf': _t('categories.items.pdf.shortName', 'PDF Suite'),
          'converters': _t('categories.items.converters.shortName', 'Converters'),
          'developer': _t('categories.items.developer.shortName', 'Developer'),
          'utility': _t('categories.items.utility.shortName', 'Utilities'),
          'finance': _t('categories.items.finance.shortName', 'Finance & Tax'),
          'image': _t('categories.items.image.shortName', 'Image Tools'),
          'creator': _t('categories.items.creator.shortName', 'Creator'),
          'text': _t('categories.items.text.shortName', 'Text & Lists'),
          'productivity': _t('categories.items.productivity.shortName', 'Productivity'),
          'seo': _t('categories.items.seo.shortName', 'SEO'),
          'usa-lifestyle': _t('categories.items.usa-lifestyle.shortName', 'USA Standards'),
          'health': _t('categories.items.health.shortName', 'Health'),
          'global': _t('categories.items.global.shortName', 'Global Trade'),
          'saved': _t('home.directory.favorites', 'Favorites')
        };
        const catLabel = currentCategory !== 'all' ? (catLabels[currentCategory] || (currentCategory.charAt(0).toUpperCase() + currentCategory.slice(1))) : '';
        matchCounter.textContent = catLabel
          ? _t('home.directory.showingRangeInCat', `Showing ${renderedCount} of ${total} tools in ${catLabel}`, { shown: renderedCount, total, category: catLabel })
          : _t('home.directory.showingRange', `Showing ${renderedCount} of ${total} tools`, { shown: renderedCount, total });
      }
    }

    // Empty state
    if (noResults) {
      noResults.classList.toggle('hidden', total > 0);
    }

    // Load More button visibility
    if (loadMoreContainer) {
      loadMoreContainer.classList.toggle('hidden', renderedCount >= total);
    }

    // Filter reset button visibility
    const isFiltered = currentQuery.length > 0 || currentCategory !== 'all' || currentSort !== 'recommended';
    if (dirResetBtn) {
      dirResetBtn.classList.toggle('hidden', !isFiltered);
    }

    if (window.SavedTools && typeof window.SavedTools.updateButtons === 'function') {
      window.SavedTools.updateButtons();
    }
  }

  // Render Recent Searches & Quick Suggestions in Dropdown
  function renderRecentSearchesDropdown() {
    if (!quickDropdown || !quickResults) return;
    selectedQuickIndex = -1;
    quickDropdown.classList.remove('hidden');
    if (searchInput) searchInput.setAttribute('aria-expanded', 'true');

    const recents = getRecentSearches();

    let html = '';

    if (recents.length > 0) {
      html += `
        <div class="p-3 bg-[#131417] border-b border-white/[0.06]">
          <div class="flex items-center justify-between text-xs text-zinc-400 mb-2 px-1">
            <span class="font-semibold text-zinc-300 flex items-center gap-1.5">
              <span>${escapeHTML(_t('home.searchDropdown.recentSearches', 'Recent Searches'))}</span>
            </span>
            <button type="button" id="clear-search-history-btn" class="text-[11px] text-zinc-500 hover:text-rose-400 transition-colors">${escapeHTML(_t('home.searchDropdown.clearAll', 'Clear All'))}</button>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${recents.map(q => `
              <div class="inline-flex items-center gap-1 pl-2.5 pr-1.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] hover:border-white/[0.18] text-xs text-zinc-300 transition-colors">
                <span class="cursor-pointer recent-search-term hover:text-indigo-300" data-query="${escapeHTML(q)}">${escapeHTML(q)}</span>
                <button type="button" class="remove-recent-btn text-zinc-500 hover:text-zinc-200 p-0.5 rounded" data-query="${escapeHTML(q)}" title="${escapeHTML(_t('home.searchDropdown.removeQuery', `Remove ${q}`, { query: q }))}">
                  ${ICON_X_12}
                </button>
              </div>
            `).join('')}
          </div>
        </div>`;
    }

    // Quick Category Shortcuts
    html += `
      <div class="p-3.5 bg-[#141518]">
        <div class="text-xs font-medium text-zinc-400 mb-2.5 px-1">${escapeHTML(_t('home.searchDropdown.quickCategoryFilters', 'Quick category filters'))}</div>
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-1.5 text-xs">
          <button type="button" class="quick-cat-btn flex items-center gap-2 p-2 rounded-lg bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06] text-zinc-300 hover:text-white transition-colors text-left" data-category="pdf">
            <i data-lucide="file-text" class="w-3.5 h-3.5 text-zinc-400" stroke-width="1.5"></i>
            <span>${escapeHTML(_t('categories.items.pdf.shortName', 'PDF Suite'))} (32)</span>
          </button>
          <button type="button" class="quick-cat-btn flex items-center gap-2 p-2 rounded-lg bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06] text-zinc-300 hover:text-white transition-colors text-left" data-category="converters">
            <i data-lucide="refresh-cw" class="w-3.5 h-3.5 text-zinc-400" stroke-width="1.5"></i>
            <span>${escapeHTML(_t('categories.items.converters.shortName', 'Converters'))} (84)</span>
          </button>
          <button type="button" class="quick-cat-btn flex items-center gap-2 p-2 rounded-lg bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06] text-zinc-300 hover:text-white transition-colors text-left" data-category="developer">
            <i data-lucide="code" class="w-3.5 h-3.5 text-zinc-400" stroke-width="1.5"></i>
            <span>${escapeHTML(_t('categories.items.developer.shortName', 'Developer'))} (30)</span>
          </button>
          <button type="button" class="quick-cat-btn flex items-center gap-2 p-2 rounded-lg bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06] text-zinc-300 hover:text-white transition-colors text-left" data-category="finance">
            <i data-lucide="calculator" class="w-3.5 h-3.5 text-zinc-400" stroke-width="1.5"></i>
            <span>${escapeHTML(_t('categories.items.finance.shortName', 'Finance & Tax'))} (33)</span>
          </button>
          <button type="button" class="quick-cat-btn flex items-center gap-2 p-2 rounded-lg bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06] text-zinc-300 hover:text-white transition-colors text-left" data-category="image">
            <i data-lucide="image" class="w-3.5 h-3.5 text-zinc-400" stroke-width="1.5"></i>
            <span>${escapeHTML(_t('categories.items.image.shortName', 'Image Tools'))} (25)</span>
          </button>
          <button type="button" class="quick-cat-btn flex items-center gap-2 p-2 rounded-lg bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06] text-zinc-300 hover:text-white transition-colors text-left" data-category="utility">
            <i data-lucide="wrench" class="w-3.5 h-3.5 text-zinc-400" stroke-width="1.5"></i>
            <span>${escapeHTML(_t('categories.items.utility.shortName', 'Utilities'))} (84)</span>
          </button>
        </div>
        
        <div class="mt-3 pt-2.5 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-zinc-500 font-mono">
          <span>${escapeHTML(_t('home.searchDropdown.tipPrefix', 'Tip: Type'))} <code class="text-indigo-400">pdf:</code> ${escapeHTML(_t('home.searchDropdown.tipMiddle', 'or'))} <code class="text-indigo-400">dev:</code> ${escapeHTML(_t('home.searchDropdown.tipSuffix', 'for category filter'))}</span>
          <span><kbd class="px-1 py-0.5 rounded bg-white/[0.04] border border-white/[0.08]">Esc</kbd> ${escapeHTML(_t('home.searchDropdown.escToClose', 'to close'))}</span>
        </div>
      </div>`;

    quickResults.innerHTML = html;
    if (quickCount) quickCount.textContent = _t('home.searchDropdown.searchOrSelect', 'Search or select category');
    if (footerCountEl) footerCountEl.textContent = _t('home.searchDropdown.totalAvailable', '363 total tools available');

    // Attach listeners
    const clearHistoryBtn = document.getElementById('clear-search-history-btn');
    if (clearHistoryBtn) {
      clearHistoryBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        clearAllRecentSearches();
        renderRecentSearchesDropdown();
      });
    }

    quickResults.querySelectorAll('.recent-search-term').forEach(el => {
      el.addEventListener('click', () => {
        const q = el.getAttribute('data-query');
        if (searchInput && q) {
          searchInput.value = q;
          currentQuery = q;
          if (searchClearBtn) searchClearBtn.classList.remove('hidden');
          computeFilteredTools();
          renderDirectory(true);
          renderQuickDropdown();
          searchInput.focus();
        }
      });
    });

    quickResults.querySelectorAll('.remove-recent-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const q = btn.getAttribute('data-query');
        removeRecentSearch(q);
        renderRecentSearchesDropdown();
      });
    });

    quickResults.querySelectorAll('.quick-cat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-category');
        if (cat) {
          window.filterByCategory(cat);
          if (quickDropdown) quickDropdown.classList.add('hidden');
          if (searchInput) searchInput.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  // Update Floating Dropdown Results
  function renderQuickDropdown(precomputedMatches) {
    if (!quickDropdown || !quickResults) return;

    const parsed = parseQuery(currentQuery);
    if (parsed.terms.length === 0 && !parsed.forcedCategory) {
      renderRecentSearchesDropdown();
      return;
    }

    selectedQuickIndex = -1;
    quickDropdown.classList.remove('hidden');
    if (searchInput) searchInput.setAttribute('aria-expanded', 'true');

    let matches = Array.isArray(precomputedMatches) ? precomputedMatches : null;
    if (!matches) {
      let pool = indexedTools;
      if (parsed.forcedCategory) {
        pool = pool.filter(t => t.category === parsed.forcedCategory);
      }
      if (parsed.terms.length === 0 && parsed.forcedCategory) {
        matches = pool;
      } else {
        const scored = [];
        for (const tool of pool) {
          const score = calculateToolScore(tool, parsed.terms, parsed.queryText);
          if (score > 0) scored.push({ tool, score });
        }
        scored.sort((a, b) => b.score - a.score || a.tool.originalIndex - b.tool.originalIndex);
        matches = scored.map(s => s.tool);
      }
    }

    if (quickCount) {
      quickCount.textContent = matches.length === 1 
        ? _t('home.searchDropdown.oneToolFound', '1 tool found')
        : _t('home.searchDropdown.toolsFoundFor', `${matches.length} tools found for "${currentQuery}"`, { count: matches.length, query: currentQuery });
    }

    if (footerCountEl) {
      footerCountEl.textContent = _t('home.searchDropdown.matchingRanked', `${matches.length} matching tools ranked by relevance`, { count: matches.length });
    }

    announce(matches.length + ' tools found matching ' + currentQuery);

    if (matches.length > 0) {
      const openWord = escapeHTML(_t('common.ui.open', 'Open'));
      quickResults.innerHTML = matches.slice(0, 24).map((t, idx) => {
        const highlightedTitle = highlightMatches(t.title || t.name, parsed.terms);
        const cat = escapeHTML(_t('categories.items.' + t.category + '.shortName', t.category));
        return `
          <a href="${_lurl('/tools/' + t.slug)}" class="quick-result-item flex items-center justify-between px-3.5 py-2.5 hover:bg-white/[0.04] transition-colors group cursor-pointer border-l-2 border-transparent" data-index="${idx}" data-slug="${t.slug}" data-name="${escapeHTML(t.name)}" role="option">
            <div class="flex items-center gap-3 min-w-0 pr-3">
              <div class="w-7 h-7 rounded-lg bg-white/[0.04] text-zinc-400 border border-white/[0.08] flex items-center justify-center flex-shrink-0 group-hover:text-zinc-200 group-hover:border-white/[0.14] transition-colors">
                ${ICON_WRENCH_14}
              </div>
              <div class="min-w-0 text-left">
                <div class="text-sm font-medium text-zinc-100 group-hover:text-white transition-colors leading-snug line-clamp-2">${highlightedTitle}</div>
              </div>
            </div>
            <div class="flex items-center gap-3 flex-shrink-0">
              <span class="text-[11px] font-mono text-zinc-400">${cat}</span>
              <span class="hidden group-hover:inline-flex text-[11px] font-mono text-zinc-400 items-center gap-1">
                <span>${openWord}</span>
                <kbd class="text-[10px] px-1 py-0.5 bg-white/[0.05] rounded border border-white/[0.1]">↵</kbd>
              </span>
              ${ICON_ARROW_RIGHT_14}
            </div>
          </a>`;
      }).join('');

      quickResults.querySelectorAll('.quick-result-item').forEach(item => {
        item.addEventListener('click', () => {
          saveRecentSearch(currentQuery);
        });
      });
    } else {
      quickResults.innerHTML = `
        <div class="py-10 px-6 text-center">
          <div class="w-10 h-10 rounded-lg bg-white/[0.04] text-zinc-400 border border-white/[0.08] flex items-center justify-center mx-auto mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><path d="m13.5 8.5-5 5"/><path d="m8.5 8.5 5 5"/><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </div>
          <div class="text-sm font-semibold text-zinc-200">${escapeHTML(_t('home.searchDropdown.noToolsMatching', `No tools found matching "${currentQuery}"`, { query: currentQuery }))}</div>
          <p class="text-xs text-zinc-400 mt-1 max-w-xs mx-auto">${escapeHTML(_t('home.searchDropdown.noToolsHint', 'Try searching by general format (e.g., PDF, JPG, PNG, JSON, QR, Tax) or browse our 13 categories.'))}</p>
          <div class="mt-4 flex flex-wrap items-center justify-center gap-2">
            <button type="button" id="quick-empty-reset-btn" class="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-colors">
              ${escapeHTML(_t('home.searchDropdown.clearSearch', 'Clear Search'))}
            </button>
          </div>
        </div>`;
      
      const quickResetBtn = document.getElementById('quick-empty-reset-btn');
      if (quickResetBtn) quickResetBtn.addEventListener('click', resetAllFilters);
    }
  }

  // Synchronize active states on pills
  function syncPillStates() {
    dirFilterPills.forEach(pill => {
      const cat = pill.getAttribute('data-category');
      const badge = pill.querySelector('.pill-badge');
      if (cat === currentCategory) {
        pill.classList.add('bg-indigo-600', 'text-white', 'border-indigo-500');
        pill.classList.remove('bg-[#141518]', 'border-white/[0.08]', 'text-zinc-400', 'hover:border-white/[0.18]', 'hover:text-zinc-200', 'hover:bg-[#181a1d]');
        if (badge) {
          badge.classList.add('bg-white/20', 'text-white');
          badge.classList.remove('bg-white/[0.06]', 'text-zinc-400');
        }
      } else {
        pill.classList.remove('bg-indigo-600', 'text-white', 'border-indigo-500');
        pill.classList.add('bg-[#141518]', 'border-white/[0.08]', 'text-zinc-400', 'hover:border-white/[0.18]', 'hover:text-zinc-200', 'hover:bg-[#181a1d]');
        if (badge) {
          badge.classList.remove('bg-white/20', 'text-white');
          badge.classList.add('bg-white/[0.06]', 'text-zinc-400');
        }
      }
    });
  }

  // Reset All Filters
  function resetAllFilters() {
    currentQuery = '';
    currentCategory = 'all';
    currentSort = 'recommended';
    if (searchInput) searchInput.value = '';
    if (sortSelect) sortSelect.value = 'recommended';
    if (searchClearBtn) searchClearBtn.classList.add('hidden');
    if (quickDropdown) quickDropdown.classList.add('hidden');
    if (searchInput) searchInput.setAttribute('aria-expanded', 'false');

    syncPillStates();
    computeFilteredTools();
    renderDirectory(true);
  }

  window.resetToolSearch = resetAllFilters;

  // Filter by category method (in-place filtering without jumping or scrolling)
  window.filterByCategory = function(category) {
    if (!category) return;
    currentCategory = category;
    syncPillStates();
    computeFilteredTools();
    renderDirectory(true);

    const activePill = document.querySelector(`.dir-filter-pill[data-category="${category}"]`);
    const pContainer = document.getElementById('pills-scroll-container');
    if (activePill && pContainer) {
      activePill.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  };

  // Event Listeners: Load More
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      renderDirectory(false);
    });
  }

  // Event Listeners: Sort
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      currentSort = e.target.value;
      computeFilteredTools();
      renderDirectory(true);
    });
  }

  // Event Listeners: Search Input
  let searchTimer = null;
  let directorySyncTimer = null;
  function applyQuickSelection(quickItems, prevIdx, nextIdx) {
    if (prevIdx >= 0 && prevIdx < quickItems.length) {
      const prevEl = quickItems[prevIdx];
      prevEl.classList.remove('bg-white/[0.08]', '!border-l-indigo-500');
      prevEl.setAttribute('aria-selected', 'false');
    }
    if (nextIdx >= 0 && nextIdx < quickItems.length) {
      const nextEl = quickItems[nextIdx];
      nextEl.classList.add('bg-white/[0.08]', '!border-l-indigo-500');
      nextEl.setAttribute('aria-selected', 'true');
      nextEl.scrollIntoView({ block: 'nearest' });
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      clearTimeout(searchTimer);
      clearTimeout(directorySyncTimer);
      const val = e.target.value;
      if (searchClearBtn) {
        searchClearBtn.classList.toggle('hidden', val.trim().length === 0);
      }
      searchTimer = setTimeout(() => {
        currentQuery = val;
        computeFilteredTools();
        renderQuickDropdown(currentCategory === 'all' ? filteredTools : undefined);
        directorySyncTimer = setTimeout(() => {
          renderDirectory(true);
        }, 0);
      }, 140);
    });

    searchInput.addEventListener('focus', () => {
      renderQuickDropdown();
    });

    // Keyboard navigation in search dropdown
    searchInput.addEventListener('keydown', (e) => {
      const quickItems = quickResults ? quickResults.querySelectorAll('.quick-result-item') : [];

      if (e.key === 'Escape') {
        if (quickDropdown) quickDropdown.classList.add('hidden');
        searchInput.setAttribute('aria-expanded', 'false');
        searchInput.blur();
      } else if (e.key === 'ArrowDown' && quickItems.length > 0) {
        e.preventDefault();
        const prevIdx = selectedQuickIndex;
        selectedQuickIndex = (selectedQuickIndex + 1) % quickItems.length;
        applyQuickSelection(quickItems, prevIdx, selectedQuickIndex);
      } else if (e.key === 'ArrowUp' && quickItems.length > 0) {
        e.preventDefault();
        const prevIdx = selectedQuickIndex;
        selectedQuickIndex = (selectedQuickIndex - 1 + quickItems.length) % quickItems.length;
        applyQuickSelection(quickItems, prevIdx, selectedQuickIndex);
      } else if (e.key === 'Enter') {
        if (selectedQuickIndex >= 0 && quickItems[selectedQuickIndex]) {
          saveRecentSearch(currentQuery);
          quickItems[selectedQuickIndex].click();
        } else if (quickItems.length > 0) {
          saveRecentSearch(currentQuery);
          quickItems[0].click();
        }
      }
    });
  }

  // Global hotkeys: '/' and 'Ctrl+K' / 'Cmd+K' focus search bar from anywhere
  document.addEventListener('keydown', (e) => {
    const activeTag = document.activeElement ? document.activeElement.tagName : '';
    const isEditing = activeTag === 'INPUT' || activeTag === 'TEXTAREA' || (document.activeElement && document.activeElement.isContentEditable);

    if ((e.key === '/' && !isEditing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
      e.preventDefault();
      if (searchInput) {
        searchInput.focus();
        searchInput.select();
        renderQuickDropdown();
      }
    }
  });

  // Clear button in search bar
  if (searchClearBtn) {
    searchClearBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      currentQuery = '';
      searchClearBtn.classList.add('hidden');
      renderRecentSearchesDropdown();
      computeFilteredTools();
      renderDirectory(true);
      if (searchInput) searchInput.focus();
    });
  }

  // Dismiss button in floating panel
  if (panelClearBtn) {
    panelClearBtn.addEventListener('click', () => {
      if (quickDropdown) quickDropdown.classList.add('hidden');
      if (searchInput) searchInput.setAttribute('aria-expanded', 'false');
    });
  }

  // Reset buttons
  if (noResultsResetBtn) noResultsResetBtn.addEventListener('click', resetAllFilters);
  if (dirResetBtn) dirResetBtn.addEventListener('click', resetAllFilters);

  // Directory category pills
  dirFilterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const cat = pill.getAttribute('data-category');
      window.filterByCategory(cat);
    });
  });

  // Horizontal Side Scroll Navigation Buttons for Category Filter Pills
  const pillsContainer = document.getElementById('pills-scroll-container');
  const scrollLeftBtn = document.getElementById('pills-scroll-left');
  const scrollRightBtn = document.getElementById('pills-scroll-right');
  const fadeLeft = document.getElementById('pills-fade-left');
  const fadeRight = document.getElementById('pills-fade-right');

  if (pillsContainer && scrollLeftBtn && scrollRightBtn) {
    function updatePillsScrollState() {
      const scrollLeft = pillsContainer.scrollLeft;
      const maxScroll = pillsContainer.scrollWidth - pillsContainer.clientWidth;
      
      const canScrollLeft = scrollLeft > 8;
      const canScrollRight = maxScroll - scrollLeft > 8;

      if (canScrollLeft) {
        scrollLeftBtn.classList.remove('opacity-0', 'pointer-events-none');
        scrollLeftBtn.classList.add('opacity-100', 'pointer-events-auto');
        if (fadeLeft) fadeLeft.classList.remove('opacity-0');
      } else {
        scrollLeftBtn.classList.add('opacity-0', 'pointer-events-none');
        scrollLeftBtn.classList.remove('opacity-100', 'pointer-events-auto');
        if (fadeLeft) fadeLeft.classList.add('opacity-0');
      }

      if (canScrollRight) {
        scrollRightBtn.classList.remove('opacity-0', 'pointer-events-none');
        scrollRightBtn.classList.add('opacity-100', 'pointer-events-auto');
        if (fadeRight) fadeRight.classList.remove('opacity-0');
      } else {
        scrollRightBtn.classList.add('opacity-0', 'pointer-events-none');
        scrollRightBtn.classList.remove('opacity-100', 'pointer-events-auto');
        if (fadeRight) fadeRight.classList.add('opacity-0');
      }
    }

    pillsContainer.addEventListener('scroll', updatePillsScrollState, { passive: true });
    window.addEventListener('resize', updatePillsScrollState, { passive: true });
    setTimeout(updatePillsScrollState, 150);

    // Click to scroll by chunk (260px)
    scrollLeftBtn.addEventListener('click', () => {
      pillsContainer.scrollBy({ left: -260, behavior: 'smooth' });
    });
    scrollRightBtn.addEventListener('click', () => {
      pillsContainer.scrollBy({ left: 260, behavior: 'smooth' });
    });

    // Press and hold (mouse down / touch start) to continuous scroll smoothly
    let scrollInterval = null;
    function startContinuousScroll(step) {
      if (scrollInterval) clearInterval(scrollInterval);
      scrollInterval = setInterval(() => {
        pillsContainer.scrollLeft += step;
        updatePillsScrollState();
      }, 16);
    }
    function stopContinuousScroll() {
      if (scrollInterval) {
        clearInterval(scrollInterval);
        scrollInterval = null;
      }
    }

    scrollLeftBtn.addEventListener('mousedown', (e) => {
      if (e.button === 0) startContinuousScroll(-8);
    });
    scrollLeftBtn.addEventListener('mouseup', stopContinuousScroll);
    scrollLeftBtn.addEventListener('mouseleave', stopContinuousScroll);
    scrollLeftBtn.addEventListener('touchstart', () => startContinuousScroll(-8), { passive: true });
    scrollLeftBtn.addEventListener('touchend', stopContinuousScroll);

    scrollRightBtn.addEventListener('mousedown', (e) => {
      if (e.button === 0) startContinuousScroll(8);
    });
    scrollRightBtn.addEventListener('mouseup', stopContinuousScroll);
    scrollRightBtn.addEventListener('mouseleave', stopContinuousScroll);
    scrollRightBtn.addEventListener('touchstart', () => startContinuousScroll(8), { passive: true });
    scrollRightBtn.addEventListener('touchend', stopContinuousScroll);

    // Mouse drag scrolling on pillsContainer (click & drag horizontally)
    let isMouseDown = false;
    let startX = 0;
    let initialScrollLeft = 0;
    let hasDragged = false;

    pillsContainer.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      isMouseDown = true;
      startX = e.pageX - pillsContainer.offsetLeft;
      initialScrollLeft = pillsContainer.scrollLeft;
      hasDragged = false;
    });

    window.addEventListener('mousemove', (e) => {
      if (!isMouseDown) return;
      const currentX = e.pageX - pillsContainer.offsetLeft;
      const walk = (currentX - startX) * 1.5;
      if (Math.abs(walk) > 4) hasDragged = true;
      pillsContainer.scrollLeft = initialScrollLeft - walk;
    });

    window.addEventListener('mouseup', () => {
      isMouseDown = false;
    });

    // Prevent accidental pill navigation when dragging
    pillsContainer.addEventListener('click', (e) => {
      if (hasDragged) {
        e.preventDefault();
        e.stopPropagation();
        hasDragged = false;
      }
    }, true);
  }

  // Popular tag suggestions
  popularTags.forEach(btn => {
    btn.addEventListener('click', () => {
      const q = btn.getAttribute('data-query');
      if (searchInput && q) {
        searchInput.value = q;
        currentQuery = q;
        saveRecentSearch(q);
        if (searchClearBtn) searchClearBtn.classList.remove('hidden');
        computeFilteredTools();
        renderDirectory(true);
        renderQuickDropdown();
        searchInput.focus();
      }
    });
  });

  // Close dropdown when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#tool-search-input') && !e.target.closest('#search-quick-dropdown') && !e.target.closest('.quick-suggest-btn')) {
      if (quickDropdown) quickDropdown.classList.add('hidden');
      if (searchInput) searchInput.setAttribute('aria-expanded', 'false');
    }
  });

  // Handle URL Hash / Query Parameter on Load
  function checkInitialUrlState() {
    const urlParams = new URLSearchParams(window.location.search);
    let cat = urlParams.get('category');
    if (!cat && window.location.hash.startsWith('#category=')) {
      cat = window.location.hash.replace('#category=', '').trim();
    }
    if (cat) {
      window.filterByCategory(cat);
    } else {
      // Initial unfiltered directory (24 cards + counters) is already SSR-rendered in index.html
      filteredTools = indexedTools;
      if (toolsGrid && toolsGrid.children.length > 0) {
        renderedCount = Math.min(toolsGrid.children.length, indexedTools.length);
        if (loadMoreContainer) {
          loadMoreContainer.classList.toggle('hidden', renderedCount >= indexedTools.length);
        }
        if (window.SavedTools && typeof window.SavedTools.updateButtons === 'function') {
          window.SavedTools.updateButtons();
        }
      } else {
        computeFilteredTools();
        renderDirectory(true);
      }
    }
  }

  checkInitialUrlState();
  window.addEventListener('hashchange', checkInitialUrlState);
});
