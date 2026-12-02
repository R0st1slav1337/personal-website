// Colour theme switcher in the footer: Neon Night (default), Outrun Sunset, High contrast.
export function initTheme() {
  const buttons = document.querySelectorAll('[data-theme-btn]');
  if (!buttons.length) return;
  const root = document.documentElement;

  const apply = (theme) => {
    if (theme === 'neon') delete root.dataset.theme;
    else root.dataset.theme = theme;
    buttons.forEach((b) => b.setAttribute('aria-pressed', b.dataset.themeBtn === theme ? 'true' : 'false'));
  };

  apply(root.dataset.theme || 'neon');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const theme = btn.dataset.themeBtn;
      apply(theme);
      try { localStorage.setItem('theme', theme); } catch (e) { /* ignore */ }
    });
  });
}

// 404 page: arcade "CONTINUE?" countdown that returns to Home; the visitor can stop it.
export function initGameOver() {
  const counter = document.getElementById('countdown');
  if (!counter) return;
  const home = document.getElementById('continue-now');
  const stay = document.getElementById('stay-here');
  let left = 10;
  const timer = setInterval(() => {
    left -= 1;
    counter.textContent = String(left);
    if (left <= 0) {
      clearInterval(timer);
      window.location.href = home.href;
    }
  }, 1000);
  stay.addEventListener('click', () => {
    clearInterval(timer);
    counter.textContent = '—';
    stay.disabled = true;
  });
}
