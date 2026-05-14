/* ============================================================
   MODULE — Navbar
   Handles: scroll state, active-link tracking, mobile drawer
   ============================================================ */

const SCROLL_THRESHOLD = 20;
const SECTION_IDS = ['inicio', 'cursos', 'mentor', 'asesoria'];

export function initNavbar() {
  const navbar     = document.getElementById('navbar');
  const hamburger  = document.getElementById('js-hamburger');
  const mobileMenu = document.getElementById('js-mobile-menu');
  const navLinks   = document.querySelectorAll('.navbar__links a:not(.navbar__cta)');

  if (!navbar) return;

  // — Scroll state ——————————————————————————————————————————
  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > SCROLL_THRESHOLD);
    updateActiveLink(navLinks);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load

  // — Mobile drawer ——————————————————————————————————————————
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('is-open');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
  }
}

export function closeMobileMenu() {
  const mobileMenu = document.getElementById('js-mobile-menu');
  if (mobileMenu) {
    mobileMenu.classList.remove('is-open');
    document.body.style.overflow = '';
  }
}

function updateActiveLink(navLinks) {
  let current = '';

  SECTION_IDS.forEach(id => {
    const section = document.getElementById(id);
    if (section && section.getBoundingClientRect().top <= 110) {
      current = id;
    }
  });

  navLinks.forEach(link => {
    const target = link.getAttribute('href')?.replace('#', '');
    link.classList.toggle('is-active', target === current);
  });
}
