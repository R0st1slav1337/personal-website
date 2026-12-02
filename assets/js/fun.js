// Projects: arcade cartridges tilt towards the pointer.
// Interests: cassette play / pause toggle.
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initArcade() {
  const carts = document.querySelectorAll('.cart');
  if (!carts.length || reduceMotion() || !window.matchMedia('(hover: hover)').matches) return;

  carts.forEach((cart) => {
    // the outer card does not move, so the pointer test is stable while the inner body tilts
    const body = cart.querySelector('.cart-body');
    cart.addEventListener('pointermove', (event) => {
      const r = cart.getBoundingClientRect();
      const x = (event.clientX - r.left) / r.width - 0.5;
      const y = (event.clientY - r.top) / r.height - 0.5;
      body.style.setProperty('--ry', `${(x * 12).toFixed(2)}deg`);
      body.style.setProperty('--rx', `${(-y * 12).toFixed(2)}deg`);
    });
    cart.addEventListener('pointerleave', () => {
      body.style.setProperty('--ry', '0deg');
      body.style.setProperty('--rx', '0deg');
    });
  });
}

export function initTape() {
  const card = document.querySelector('.tape-card');
  if (!card) return;
  const btn = card.querySelector('.tape-toggle');
  const setPaused = (paused) => {
    card.classList.toggle('is-paused', paused);
    btn.setAttribute('aria-pressed', paused ? 'true' : 'false');
  };
  setPaused(reduceMotion());
  btn.addEventListener('click', () => setPaused(!card.classList.contains('is-paused')));
}
