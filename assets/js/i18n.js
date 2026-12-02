let currentLang = 'en';

function detectLang() {
  const urlLang = new URLSearchParams(window.location.search).get('lang');
  if (urlLang && ['kk', 'ru', 'en', 'fr'].includes(urlLang)) return urlLang;

  try {
    const saved = localStorage.getItem('lang');
    if (saved && ['kk', 'ru', 'en', 'fr'].includes(saved)) return saved;
  } catch (err) {
    /* localStorage unavailable */
  }

  return 'en';
}

function setHtmlLang(lang) {
  document.documentElement.lang = lang;
}

function getTranslation(dict, key) {
  return key.split('.').reduce((obj, part) => (obj ? obj[part] : undefined), dict);
}

function applyTranslations(dict) {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const value = getTranslation(dict, el.dataset.i18n);
    if (typeof value === 'string') el.textContent = value;
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const value = getTranslation(dict, el.dataset.i18nPlaceholder);
    if (typeof value === 'string') el.setAttribute('placeholder', value);
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const value = getTranslation(dict, el.dataset.i18nAria);
    if (typeof value === 'string') el.setAttribute('aria-label', value);
  });

  document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
    const value = getTranslation(dict, el.dataset.i18nAlt);
    if (typeof value === 'string') el.setAttribute('alt', value);
  });

  document.querySelectorAll('a[data-i18n-href]').forEach((a) => {
    a.href = a.dataset.i18nHref;
  });

  const titleEl = document.querySelector('title[data-i18n]');
  if (titleEl) {
    const value = getTranslation(dict, titleEl.dataset.i18n);
    if (typeof value === 'string') document.title = value;
  }

  const descEl = document.querySelector('meta[name="description"][data-i18n]');
  if (descEl) {
    const value = getTranslation(dict, descEl.dataset.i18n);
    if (typeof value === 'string') descEl.setAttribute('content', value);
  }
}

function markActiveLangButtons() {
  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.setAttribute('aria-pressed', btn.dataset.langBtn === currentLang ? 'true' : 'false');
  });
}

export function getCurrentLang() {
  return currentLang;
}

export function applyLangToLinks() {
  const lang = currentLang;
  document.querySelectorAll('a[data-internal]').forEach((a) => {
    const url = new URL(a.getAttribute('href'), window.location.href);
    url.searchParams.set('lang', lang);
    a.setAttribute('href', url.pathname + url.search);
  });
}

export async function initI18n() {
  currentLang = detectLang();

  let loaded = false;
  try {
    const response = await fetch(`/i18n/${currentLang}.json`);
    if (response.ok) {
      applyTranslations(await response.json());
      loaded = true;
    }
  } catch (err) {
    console.warn('i18n: falling back to inline English text', err);
  }
  // Declare the language only after its texts are on the page; otherwise keep the English fallback.
  if (!loaded) currentLang = 'en';
  setHtmlLang(currentLang);
  markActiveLangButtons();
  document.documentElement.classList.remove('i18n-loading');

  applyLangToLinks();

  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.langBtn;
      try {
        localStorage.setItem('lang', lang);
      } catch (err) {
        /* ignore */
      }
      const url = new URL(window.location.href);
      url.searchParams.set('lang', lang);
      window.location.href = url.href;
    });
  });
}
