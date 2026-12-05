/**
 * MultiTools Hub — Centralized Internationalization (i18n) & Domain Configuration
 * Single source of truth for production origin, 20 supported languages, URL prefixes,
 * RTL directionality, OpenGraph locales, and canonical/hreflang generation.
 */

const SITE_ORIGIN = (process.env.SITE_URL || 'https://multitoolshub.de5.net').replace(/\/+$/, '');
const DEFAULT_LOCALE = 'en';

const LOCALES = [
  {
    code: 'en',
    urlPrefix: '',
    dir: 'ltr',
    ogLocale: 'en_US',
    nativeName: 'English',
    englishName: 'English',
    shortCode: 'EN',
    isDefault: true
  },
  {
    code: 'es',
    urlPrefix: 'es',
    dir: 'ltr',
    ogLocale: 'es_ES',
    nativeName: 'Español',
    englishName: 'Spanish',
    shortCode: 'ES',
    isDefault: false
  },
  {
    code: 'pt-BR',
    urlPrefix: 'pt-br',
    dir: 'ltr',
    ogLocale: 'pt_BR',
    nativeName: 'Português (Brasil)',
    englishName: 'Portuguese (Brazil)',
    shortCode: 'PT-BR',
    isDefault: false
  },
  {
    code: 'hi',
    urlPrefix: 'hi',
    dir: 'ltr',
    ogLocale: 'hi_IN',
    nativeName: 'हिन्दी',
    englishName: 'Hindi',
    shortCode: 'HI',
    isDefault: false
  },
  {
    code: 'zh-CN',
    urlPrefix: 'zh-cn',
    dir: 'ltr',
    ogLocale: 'zh_CN',
    nativeName: '简体中文',
    englishName: 'Chinese Simplified',
    shortCode: 'ZH-CN',
    isDefault: false
  },
  {
    code: 'ar',
    urlPrefix: 'ar',
    dir: 'rtl',
    ogLocale: 'ar_AR',
    nativeName: 'العربية',
    englishName: 'Arabic',
    shortCode: 'AR',
    isDefault: false
  },
  {
    code: 'fr',
    urlPrefix: 'fr',
    dir: 'ltr',
    ogLocale: 'fr_FR',
    nativeName: 'Français',
    englishName: 'French',
    shortCode: 'FR',
    isDefault: false
  },
  {
    code: 'de',
    urlPrefix: 'de',
    dir: 'ltr',
    ogLocale: 'de_DE',
    nativeName: 'Deutsch',
    englishName: 'German',
    shortCode: 'DE',
    isDefault: false
  },
  {
    code: 'ja',
    urlPrefix: 'ja',
    dir: 'ltr',
    ogLocale: 'ja_JP',
    nativeName: '日本語',
    englishName: 'Japanese',
    shortCode: 'JA',
    isDefault: false
  },
  {
    code: 'bn',
    urlPrefix: 'bn',
    dir: 'ltr',
    ogLocale: 'bn_BD',
    nativeName: 'বাংলা',
    englishName: 'Bengali',
    shortCode: 'BN',
    isDefault: false
  },
  {
    code: 'id',
    urlPrefix: 'id',
    dir: 'ltr',
    ogLocale: 'id_ID',
    nativeName: 'Bahasa Indonesia',
    englishName: 'Indonesian',
    shortCode: 'ID',
    isDefault: false
  },
  {
    code: 'ru',
    urlPrefix: 'ru',
    dir: 'ltr',
    ogLocale: 'ru_RU',
    nativeName: 'Русский',
    englishName: 'Russian',
    shortCode: 'RU',
    isDefault: false
  },
  {
    code: 'ko',
    urlPrefix: 'ko',
    dir: 'ltr',
    ogLocale: 'ko_KR',
    nativeName: '한국어',
    englishName: 'Korean',
    shortCode: 'KO',
    isDefault: false
  },
  {
    code: 'tr',
    urlPrefix: 'tr',
    dir: 'ltr',
    ogLocale: 'tr_TR',
    nativeName: 'Türkçe',
    englishName: 'Turkish',
    shortCode: 'TR',
    isDefault: false
  },
  {
    code: 'it',
    urlPrefix: 'it',
    dir: 'ltr',
    ogLocale: 'it_IT',
    nativeName: 'Italiano',
    englishName: 'Italian',
    shortCode: 'IT',
    isDefault: false
  },
  {
    code: 'vi',
    urlPrefix: 'vi',
    dir: 'ltr',
    ogLocale: 'vi_VN',
    nativeName: 'Tiếng Việt',
    englishName: 'Vietnamese',
    shortCode: 'VI',
    isDefault: false
  },
  {
    code: 'nl',
    urlPrefix: 'nl',
    dir: 'ltr',
    ogLocale: 'nl_NL',
    nativeName: 'Nederlands',
    englishName: 'Dutch',
    shortCode: 'NL',
    isDefault: false
  },
  {
    code: 'pl',
    urlPrefix: 'pl',
    dir: 'ltr',
    ogLocale: 'pl_PL',
    nativeName: 'Polski',
    englishName: 'Polish',
    shortCode: 'PL',
    isDefault: false
  },
  {
    code: 'th',
    urlPrefix: 'th',
    dir: 'ltr',
    ogLocale: 'th_TH',
    nativeName: 'ไทย',
    englishName: 'Thai',
    shortCode: 'TH',
    isDefault: false
  },
  {
    code: 'ur',
    urlPrefix: 'ur',
    dir: 'rtl',
    ogLocale: 'ur_PK',
    nativeName: 'اردو',
    englishName: 'Urdu',
    shortCode: 'UR',
    isDefault: false
  }
];

const LOCALE_MAP = new Map(LOCALES.map(l => [l.code, l]));
const PREFIX_MAP = new Map(LOCALES.filter(l => l.urlPrefix).map(l => [l.urlPrefix, l]));

function getLocale(code) {
  return LOCALE_MAP.get(code) || LOCALE_MAP.get(DEFAULT_LOCALE);
}

/**
 * Returns the canonical URL path (without origin) for a given logical route & locale.
 * routeType: 'home' | 'core' | 'category' | 'tool' | 'blog-index' | 'blog-article'
 */
function buildRoutePath(routeType, slug, localeCode = DEFAULT_LOCALE) {
  const loc = getLocale(localeCode);
  const p = loc.urlPrefix ? `/${loc.urlPrefix}` : '';

  switch (routeType) {
    case 'home':
      return p ? `${p}/` : '/';
    case 'core':
      return `${p}/${slug}`;
    case 'category':
      return `${p}/categories/${slug}`;
    case 'tool':
      return `${p}/tools/${slug}`;
    case 'blog-index':
      return `${p}/blog`;
    case 'blog-article':
      return `${p}/blog/${slug}`;
    default:
      return p ? `${p}/` : '/';
  }
}

function buildCanonicalUrl(routeType, slug, localeCode = DEFAULT_LOCALE, origin = SITE_ORIGIN) {
  return `${origin}${buildRoutePath(routeType, slug, localeCode)}`;
}

/**
 * Builds reciprocal <link rel="alternate" hreflang="..."> tags only for available locales.
 */
function buildHreflangTags(routeType, slug, availableLocaleCodes = LOCALES.map(l => l.code), origin = SITE_ORIGIN) {
  const availSet = new Set(availableLocaleCodes);
  const tags = [];
  for (const loc of LOCALES) {
    if (!availSet.has(loc.code)) continue;
    const href = buildCanonicalUrl(routeType, slug, loc.code, origin);
    tags.push(`  <link rel="alternate" hreflang="${loc.code}" href="${href}">`);
  }
  if (availSet.has(DEFAULT_LOCALE)) {
    const xDefault = buildCanonicalUrl(routeType, slug, DEFAULT_LOCALE, origin);
    tags.push(`  <link rel="alternate" hreflang="x-default" href="${xDefault}">`);
  }
  return tags.join('\n');
}

module.exports = {
  SITE_ORIGIN,
  DEFAULT_LOCALE,
  LOCALES,
  LOCALE_MAP,
  PREFIX_MAP,
  getLocale,
  buildRoutePath,
  buildCanonicalUrl,
  buildHreflangTags
};
