/* ============================================================
   ENTRY POINT — imports and bootstraps all modules
   ============================================================ */

import { initNavbar, closeMobileMenu } from './modules/navbar.js';
import { initAnimations }              from './modules/animations.js';
import { initModal, closeModal }       from './modules/modal.js';
import { initTheme }                   from './modules/theme.js';
import { initCarousel }                from './modules/carousel.js';

// Expose close helpers globally so inline onclick attributes work
window.closeMobileMenu = closeMobileMenu;
window.closeModal      = closeModal;

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavbar();
  initAnimations();
  initModal();
  initCarousel();
});
