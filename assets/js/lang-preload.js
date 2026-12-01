// Runs before the page is painted (classic script in <head>, allowed by the CSP).
// If a non-English language is selected, hide the body until i18n.js has applied the translations,
// so visitors do not see the English fallback text flash for a moment.
(function () {
  var lang = new URLSearchParams(window.location.search).get('lang');
  if (['kk', 'ru', 'en'].indexOf(lang) === -1) {
    try { lang = localStorage.getItem('lang'); } catch (e) { lang = null; }
  }
  if (lang === 'kk' || lang === 'ru') {
    var root = document.documentElement;
    root.classList.add('i18n-loading');
    // Safety net: never keep the page hidden if loading fails or is slow.
    setTimeout(function () { root.classList.remove('i18n-loading'); }, 2500);
  }
})();
