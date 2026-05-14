export function initCarousel() {
  const track = document.getElementById('resultsTrack');
  const dotsContainer = document.getElementById('resultsDots');
  const prevBtn = document.getElementById('resultsPrev');
  const nextBtn = document.getElementById('resultsNext');
  if (!track) return;

  const slides = Array.from(track.children);
  const GAP = 20;
  let current = 0;
  let autoTimer;

  function slidesVisible() {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
  }

  function maxIndex() {
    return Math.max(0, slides.length - slidesVisible());
  }

  function goTo(index) {
    current = Math.max(0, Math.min(index, maxIndex()));
    const slideWidth = slides[0].offsetWidth + GAP;
    track.style.transform = `translateX(-${current * slideWidth}px)`;
    updateDots();
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === maxIndex();
  }

  function updateDots() {
    dotsContainer.querySelectorAll('.results__dot').forEach((d, i) => {
      d.classList.toggle('results__dot--active', i === current);
    });
  }

  // Build dots
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'results__dot' + (i === 0 ? ' results__dot--active' : '');
    dot.setAttribute('aria-label', `Resultado ${i + 1}`);
    dot.addEventListener('click', () => { goTo(i); resetAuto(); });
    dotsContainer.appendChild(dot);
  });

  prevBtn.addEventListener('click', () => { goTo(current - 1); resetAuto(); });
  nextBtn.addEventListener('click', () => { goTo(current + 1); resetAuto(); });

  // Auto-advance
  function startAuto() {
    autoTimer = setInterval(() => {
      goTo(current >= maxIndex() ? 0 : current + 1);
    }, 4500);
  }

  function resetAuto() {
    clearInterval(autoTimer);
    startAuto();
  }

  // Pause on hover
  const wrap = track.closest('.results__carousel-wrap');
  wrap.addEventListener('mouseenter', () => clearInterval(autoTimer));
  wrap.addEventListener('mouseleave', startAuto);

  // Touch swipe
  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) goTo(diff > 0 ? current + 1 : current - 1);
    resetAuto();
  });

  // Recalculate on resize
  window.addEventListener('resize', () => goTo(Math.min(current, maxIndex())));

  goTo(0);
  startAuto();
}
