/**
 * MultiTools Hub — Client-Side Localization Runtime & Language Switcher
 * Zero dependencies, single-locale bundle loading, zero layout shift (CLS < 0.05),
 * full RTL support (ar, ur), keyboard-accessible language switcher,
 * and Googlebot-safe language preference persistence.
 */
(function () {
  'use strict';

  var LOCALES = [
    { code: 'en', prefix: '', dir: 'ltr', nativeName: 'English', shortCode: 'EN' },
    { code: 'es', prefix: 'es', dir: 'ltr', nativeName: 'Español', shortCode: 'ES' },
    { code: 'pt-BR', prefix: 'pt-br', dir: 'ltr', nativeName: 'Português (Brasil)', shortCode: 'PT-BR' },
    { code: 'hi', prefix: 'hi', dir: 'ltr', nativeName: 'हिन्दी', shortCode: 'HI' },
    { code: 'zh-CN', prefix: 'zh-cn', dir: 'ltr', nativeName: '简体中文', shortCode: 'ZH-CN' },
    { code: 'ar', prefix: 'ar', dir: 'rtl', nativeName: 'العربية', shortCode: 'AR' },
    { code: 'fr', prefix: 'fr', dir: 'ltr', nativeName: 'Français', shortCode: 'FR' },
    { code: 'de', prefix: 'de', dir: 'ltr', nativeName: 'Deutsch', shortCode: 'DE' },
    { code: 'ja', prefix: 'ja', dir: 'ltr', nativeName: '日本語', shortCode: 'JA' },
    { code: 'bn', prefix: 'bn', dir: 'ltr', nativeName: 'বাংলা', shortCode: 'BN' },
    { code: 'id', prefix: 'id', dir: 'ltr', nativeName: 'Bahasa Indonesia', shortCode: 'ID' },
    { code: 'ru', prefix: 'ru', dir: 'ltr', nativeName: 'Русский', shortCode: 'RU' },
    { code: 'ko', prefix: 'ko', dir: 'ltr', nativeName: '한국어', shortCode: 'KO' },
    { code: 'tr', prefix: 'tr', dir: 'ltr', nativeName: 'Türkçe', shortCode: 'TR' },
    { code: 'it', prefix: 'it', dir: 'ltr', nativeName: 'Italiano', shortCode: 'IT' },
    { code: 'vi', prefix: 'vi', dir: 'ltr', nativeName: 'Tiếng Việt', shortCode: 'VI' },
    { code: 'nl', prefix: 'nl', dir: 'ltr', nativeName: 'Nederlands', shortCode: 'NL' },
    { code: 'pl', prefix: 'pl', dir: 'ltr', nativeName: 'Polski', shortCode: 'PL' },
    { code: 'th', prefix: 'th', dir: 'ltr', nativeName: 'ไทย', shortCode: 'TH' },
    { code: 'ur', prefix: 'ur', dir: 'rtl', nativeName: 'اردو', shortCode: 'UR' }
  ];

  var BY_CODE = {};
  var BY_PREFIX = {};
  for (var i = 0; i < LOCALES.length; i++) {
    BY_CODE[LOCALES[i].code.toLowerCase()] = LOCALES[i];
    if (LOCALES[i].prefix) BY_PREFIX[LOCALES[i].prefix] = LOCALES[i];
  }

  var LANG_STORAGE_KEY = 'mth_preferred_lang';
  var SUGGEST_DISMISS_KEY = 'mth_lang_suggest_dismissed';

  function detectLocaleFromPath() {
    var pathname = (window.location.pathname || '/').replace(/\\/g, '/');
    var segs = pathname.split('/').filter(Boolean);
    if (segs.length > 0) {
      var first = segs[0].toLowerCase();
      if (BY_PREFIX[first]) return BY_PREFIX[first];
    }
    var htmlLang = (document.documentElement.getAttribute('lang') || 'en').toLowerCase();
    if (BY_CODE[htmlLang]) return BY_CODE[htmlLang];
    return LOCALES[0];
  }

  var ACTIVE_LOCALE = detectLocaleFromPath();

  // Ensure document dir & lang match active locale
  if (document.documentElement) {
    document.documentElement.setAttribute('lang', ACTIVE_LOCALE.code);
    document.documentElement.setAttribute('dir', ACTIVE_LOCALE.dir);
  }

  // Bot detection (never auto-redirect crawlers)
  function isSearchBot() {
    if (navigator.webdriver) return true;
    var ua = navigator.userAgent || '';
    return /bot|crawl|spider|slurp|googlebot|bingbot|yandex|baiduspider|duckduckbot|facebookexternalhit|twitterbot|rogerbot|linkedinbot|embedly|quora link preview|showyoubot|outbrain|pinterest|slackbot|vkShare|W3C_Validator|lighthouse|pagespeed/i.test(ua);
  }

  // Preference restoration ONLY on root English homepage '/' when user previously picked a language
  (function maybeRestorePreference() {
    try {
      if (isSearchBot()) return;
      var pathname = (window.location.pathname || '/').replace(/\\/g, '/');
      if (pathname !== '/' && pathname !== '/index.html' && pathname !== '/index') return;
      var saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (!saved) return;
      var target = BY_CODE[saved.toLowerCase()];
      if (target && target.code !== 'en' && target.prefix) {
        // Avoid redirect loop if user arrived from the site itself via clicking English
        var targetUrl = '/' + target.prefix + '/' + (window.location.search || '') + (window.location.hash || '');
        window.location.replace(targetUrl);
      }
    } catch (e) {}
  })();

  // Dictionary store populated by /assets/js/i18n/{lang}.js
  window.MTH_LOCALE_DATA = window.MTH_LOCALE_DATA || { keys: {}, phrases: {}, catalog: {} };

  function interpolate(str, vars) {
    if (!vars || typeof str !== 'string') return str;
    return str.replace(/\{([a-zA-Z0-9_]+)\}/g, function (m, k) {
      return Object.prototype.hasOwnProperty.call(vars, k) ? String(vars[k]) : m;
    });
  }

  var missingKeysLogged = {};
  function reportMissing(key) {
    if (ACTIVE_LOCALE.code === 'en') return;
    if (window.location.search.indexOf('i18n_debug=1') !== -1 && !missingKeysLogged[key]) {
      missingKeysLogged[key] = true;
      console.warn('[MTH_I18N missing]', ACTIVE_LOCALE.code, key);
    }
  }

  function t(key, vars, fallback) {
    if (!key && key !== '') return '';
    var data = window.MTH_LOCALE_DATA || {};
    var keys = data.keys || {};
    var phrases = data.phrases || {};

    // Plural support when vars.count is provided
    var lookupKey = key;
    if (vars && typeof vars.count === 'number') {
      var pluralKey = vars.count === 1 ? key + '_one' : key + '_other';
      if (Object.prototype.hasOwnProperty.call(keys, pluralKey)) {
        return interpolate(keys[pluralKey], vars);
      }
    }

    if (Object.prototype.hasOwnProperty.call(keys, lookupKey)) {
      return interpolate(keys[lookupKey], vars);
    }
    if (Object.prototype.hasOwnProperty.call(phrases, lookupKey)) {
      return interpolate(phrases[lookupKey], vars);
    }

    if (ACTIVE_LOCALE.code !== 'en') reportMissing(key);
    var base = fallback !== undefined ? fallback : key;
    return interpolate(base, vars);
  }

  function getStrippedPath() {
    var pathname = (window.location.pathname || '/').replace(/\\/g, '/');
    var segs = pathname.split('/').filter(Boolean);
    if (segs.length > 0 && BY_PREFIX[segs[0].toLowerCase()]) {
      segs.shift();
    }
    if (segs.length === 0) return '/';
    return '/' + segs.join('/');
  }

  function buildPathForLocale(targetCode, logicalPath) {
    var target = BY_CODE[(targetCode || 'en').toLowerCase()] || LOCALES[0];
    var clean = (logicalPath || getStrippedPath() || '/').replace(/\\/g, '/');
    if (!clean.startsWith('/')) clean = '/' + clean;
    if (clean === '/index.html' || clean === '/index') clean = '/';
    // Strip .html for clean canonical paths except assets or sitemap.xml
    if (clean.endsWith('.html') && !clean.startsWith('/assets/')) {
      clean = clean.slice(0, -5);
      if (clean === '/index' || clean === '') clean = '/';
      if (clean.endsWith('/index')) clean = clean.slice(0, -6) || '/';
    }
    if (!target.prefix) return clean;
    if (clean === '/') return '/' + target.prefix + '/';
    return '/' + target.prefix + clean;
  }

  function localizeUrl(rawHref) {
    if (!rawHref) return rawHref;
    if (/^(https?:|mailto:|tel:|javascript:|#|data:|blob:)/i.test(rawHref)) return rawHref;
    if (rawHref.indexOf('sitemap.xml') !== -1 || rawHref.indexOf('assets/') !== -1 || rawHref.indexOf('ads.txt') !== -1 || rawHref.indexOf('robots.txt') !== -1) {
      return rawHref;
    }
    if (!ACTIVE_LOCALE.prefix) return rawHref;

    // Resolve against root
    var cleaned = rawHref;
    // Remove leading ../ or ./
    cleaned = cleaned.replace(/^(\.\.\/)+/, '/').replace(/^\.\//, '/');
    if (!cleaned.startsWith('/')) cleaned = '/' + cleaned;

    // Separate hash & query
    var hashIdx = cleaned.indexOf('#');
    var hash = '';
    if (hashIdx !== -1) {
      hash = cleaned.slice(hashIdx);
      cleaned = cleaned.slice(0, hashIdx);
    }
    var qIdx = cleaned.indexOf('?');
    var query = '';
    if (qIdx !== -1) {
      query = cleaned.slice(qIdx);
      cleaned = cleaned.slice(0, qIdx);
    }

    // Check if already prefixed with a locale
    var firstSeg = cleaned.split('/').filter(Boolean)[0];
    if (firstSeg && BY_PREFIX[firstSeg.toLowerCase()]) {
      return cleaned + query + hash;
    }

    return buildPathForLocale(ACTIVE_LOCALE.code, cleaned) + query + hash;
  }

  function switchLanguage(targetCode) {
    var target = BY_CODE[(targetCode || 'en').toLowerCase()] || LOCALES[0];
    try {
      localStorage.setItem(LANG_STORAGE_KEY, target.code);
    } catch (e) {}

    var destPath = buildPathForLocale(target.code, getStrippedPath());
    var dest = destPath + (window.location.search || '') + (window.location.hash || '');
    window.location.href = dest;
  }

  function formatNumber(val, opts) {
    try {
      return new Intl.NumberFormat(ACTIVE_LOCALE.code, opts).format(val);
    } catch (e) {
      return String(val);
    }
  }

  function formatDate(dateVal, opts) {
    try {
      var d = dateVal instanceof Date ? dateVal : new Date(dateVal);
      return new Intl.DateTimeFormat(ACTIVE_LOCALE.code, opts).format(d);
    } catch (e) {
      return String(dateVal);
    }
  }

  function getCatalogTool(slug) {
    var data = window.MTH_LOCALE_DATA || {};
    return (data.catalog && data.catalog[slug]) || null;
  }

  // ── Language Selector UI & Mobile Drawer Integration ────────────────────────
  function buildDropdownItemsHtml() {
    return LOCALES.map(function (loc) {
      var isActive = loc.code === ACTIVE_LOCALE.code;
      return (
        '<button type="button" role="option" aria-selected="' + (isActive ? 'true' : 'false') + '" ' +
        'data-lang-code="' + loc.code + '" ' +
        'class="mth-lang-option w-full flex items-center justify-between gap-2 px-3 py-2 text-xs rounded-lg transition-colors text-left ' +
        (isActive
          ? 'bg-indigo-600/20 text-indigo-300 font-semibold'
          : 'text-zinc-300 hover:bg-white/[0.06] hover:text-white') + '">' +
        '<span class="flex items-center gap-2 min-w-0">' +
        '<span class="inline-block w-11 text-[10px] font-mono uppercase tracking-wider text-zinc-400 flex-shrink-0">' + loc.shortCode + '</span>' +
        '<span class="truncate">' + loc.nativeName + '</span>' +
        '</span>' +
        (isActive
          ? '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5 text-indigo-400 flex-shrink-0"><polyline points="20 6 9 17 4 12"/></svg>'
          : '') +
        '</button>'
      );
    }).join('');
  }

  function initLanguageSelectorUI() {
    var mount = document.getElementById('lang-selector-mount');
    if (mount && !mount.dataset.wired) {
      mount.dataset.wired = '1';
      var isRtl = ACTIVE_LOCALE.dir === 'rtl';
      var alignCls = isRtl ? 'left-0' : 'right-0';

      mount.innerHTML =
        '<div class="relative" id="mth-lang-wrap">' +
          '<button type="button" id="mth-lang-btn" ' +
            'class="gh-ctrl-btn gap-1.5 px-2.5 h-8 rounded-lg border border-white/[0.08] bg-[#19191b] hover:bg-[#232325] text-zinc-300 hover:text-white text-xs font-medium inline-flex items-center cursor-pointer whitespace-nowrap" ' +
            'aria-haspopup="listbox" aria-expanded="false" aria-label="' + t('common.lang.selectLanguage', null, 'Select language') + '" ' +
            'title="' + ACTIVE_LOCALE.nativeName + '">' +
            '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5 text-indigo-400 flex-shrink-0" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>' +
            '<span class="font-mono text-[11px] uppercase">' + ACTIVE_LOCALE.shortCode + '</span>' +
            '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-3 h-3 text-zinc-500 flex-shrink-0" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>' +
          '</button>' +
          '<div id="mth-lang-menu" role="listbox" aria-label="' + t('common.lang.selectLanguage', null, 'Select language') + '" ' +
            'class="hidden absolute ' + alignCls + ' top-full mt-2 w-60 max-h-80 overflow-y-auto p-1.5 rounded-xl bg-[#141518] border border-white/[0.12] shadow-2xl z-[250] custom-scrollbar">' +
            buildDropdownItemsHtml() +
          '</div>' +
        '</div>';

      var btn = document.getElementById('mth-lang-btn');
      var menu = document.getElementById('mth-lang-menu');
      var options = Array.prototype.slice.call(menu.querySelectorAll('.mth-lang-option'));

      function openMenu() {
        menu.classList.remove('hidden');
        btn.setAttribute('aria-expanded', 'true');
      }
      function closeMenu() {
        menu.classList.add('hidden');
        btn.setAttribute('aria-expanded', 'false');
      }
      function toggleMenu(e) {
        if (e) { e.preventDefault(); e.stopPropagation(); }
        if (menu.classList.contains('hidden')) openMenu();
        else closeMenu();
      }

      btn.addEventListener('click', toggleMenu);
      btn.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openMenu();
          if (options[0]) options[0].focus();
        } else if (e.key === 'Escape') {
          closeMenu();
        }
      });

      options.forEach(function (opt, idx) {
        opt.addEventListener('click', function (e) {
          e.preventDefault();
          var code = opt.getAttribute('data-lang-code');
          closeMenu();
          if (code && code !== ACTIVE_LOCALE.code) {
            switchLanguage(code);
          } else {
            try { localStorage.setItem(LANG_STORAGE_KEY, ACTIVE_LOCALE.code); } catch (err) {}
          }
        });
        opt.addEventListener('keydown', function (e) {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            options[(idx + 1) % options.length].focus();
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            options[(idx - 1 + options.length) % options.length].focus();
          } else if (e.key === 'Escape') {
            e.preventDefault();
            closeMenu();
            btn.focus();
          }
        });
      });

      document.addEventListener('click', function (e) {
        if (!mount.contains(e.target)) closeMenu();
      });
    }

    // Mobile drawer language selector
    var mobileMount = document.getElementById('mobile-lang-selector-mount');
    if (mobileMount && !mobileMount.dataset.wired) {
      mobileMount.dataset.wired = '1';
      mobileMount.innerHTML =
        '<div class="pt-3 mt-3 border-t border-white/10">' +
          '<label for="mobile-lang-select" class="block text-[10px] font-mono font-semibold text-slate-500 uppercase tracking-widest px-1 mb-2">' +
            t('common.lang.label', null, 'Language') +
          '</label>' +
          '<select id="mobile-lang-select" class="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-medium text-slate-200 focus:outline-none focus:border-indigo-500">' +
            LOCALES.map(function (loc) {
              return '<option value="' + loc.code + '"' + (loc.code === ACTIVE_LOCALE.code ? ' selected' : '') + '>' + loc.nativeName + ' (' + loc.shortCode + ')</option>';
            }).join('') +
          '</select>' +
        '</div>';
      var sel = document.getElementById('mobile-lang-select');
      if (sel) {
        sel.addEventListener('change', function (e) {
          switchLanguage(e.target.value);
        });
      }
    }

    // Browser language suggestion (first visit only, non-intrusive, zero CLS inside #gh-announce)
    maybeSuggestBrowserLanguage();
  }

  function maybeSuggestBrowserLanguage() {
    try {
      if (isSearchBot()) return;
      if (ACTIVE_LOCALE.code !== 'en') return;
      if (localStorage.getItem(LANG_STORAGE_KEY)) return;
      if (sessionStorage.getItem(SUGGEST_DISMISS_KEY) === '1') return;

      var browserLang = (navigator.language || (navigator.languages && navigator.languages[0]) || '').trim();
      if (!browserLang || browserLang.toLowerCase().startsWith('en')) return;

      var match = BY_CODE[browserLang.toLowerCase()];
      if (!match) {
        var base = browserLang.split('-')[0].toLowerCase();
        if (base === 'pt') match = BY_CODE['pt-br'];
        else if (base === 'zh') match = BY_CODE['zh-cn'];
        else match = BY_CODE[base];
      }
      if (!match || match.code === 'en') return;

      var announceBar = document.getElementById('gh-announce');
      if (!announceBar || announceBar.classList.contains('hidden')) return;
      var inner = announceBar.querySelector('div');
      if (!inner || document.getElementById('mth-lang-suggest-btn')) return;

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'mth-lang-suggest-btn';
      btn.className = 'ml-2 px-2 py-0.5 rounded bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/30 text-indigo-300 text-[11px] font-medium transition-colors cursor-pointer';
      btn.textContent = match.nativeName;
      btn.title = 'Switch to ' + match.nativeName;
      btn.addEventListener('click', function () {
        switchLanguage(match.code);
      });

      var closeBtn = document.getElementById('gh-announce-close');
      if (closeBtn) {
        inner.insertBefore(btn, closeBtn);
        closeBtn.addEventListener('click', function () {
          try { sessionStorage.setItem(SUGGEST_DISMISS_KEY, '1'); } catch (e) {}
        });
      } else {
        inner.appendChild(btn);
      }
    } catch (e) {}
  }

  window.MTH_I18N = {
    LOCALES: LOCALES,
    getLocale: function () { return ACTIVE_LOCALE; },
    getCode: function () { return ACTIVE_LOCALE.code; },
    getPrefix: function () { return ACTIVE_LOCALE.prefix ? '/' + ACTIVE_LOCALE.prefix : ''; },
    isRTL: function () { return ACTIVE_LOCALE.dir === 'rtl'; },
    t: t,
    localizeUrl: localizeUrl,
    buildPathForLocale: buildPathForLocale,
    switchLanguage: switchLanguage,
    formatNumber: formatNumber,
    formatDate: formatDate,
    getCatalogTool: getCatalogTool,
    initUI: initLanguageSelectorUI
  };

  window.MTH_T = t;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLanguageSelectorUI);
  } else {
    initLanguageSelectorUI();
  }
})();
