import { initI18n } from './i18n.js';
import { initNav } from './nav.js';
import { initContact } from './contact.js';
import { initReveal } from './reveal.js';
import { initStudies } from './studies.js';
import { initArcade, initTape } from './fun.js';
import { initTheme, initGameOver } from './theme.js';

// One entry point for every page: each init function returns early if its elements are missing.
initNav();
initTheme();
initI18n().then(() => {
  initContact();
  initStudies();
  initArcade();
  initTape();
  initGameOver();
  initReveal();
});
