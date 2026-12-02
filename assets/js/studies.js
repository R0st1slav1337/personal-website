// Studies page: area filter buttons and flip cards (keyboard and touch friendly).
export function initStudies() {
  const grid = document.querySelector('.flip-grid');
  if (!grid) return;

  const buttons = document.querySelectorAll('.filter-btn');
  const cards = grid.querySelectorAll('.flip-card');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const area = btn.dataset.filter;
      buttons.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
      cards.forEach((card) => {
        card.hidden = area !== 'all' && card.dataset.area !== area;
      });
    });
  });

  cards.forEach((card) => {
    const flipBtn = card.querySelector('.flip-btn');
    flipBtn.addEventListener('click', () => {
      const flipped = card.classList.toggle('is-flipped');
      flipBtn.setAttribute('aria-pressed', flipped ? 'true' : 'false');
    });
  });
}
