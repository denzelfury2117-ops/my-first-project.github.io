// ─── Reviews Slider ───────────────────────────────────────────
const track    = document.getElementById('sliderTrack');
const viewport = track.closest('.slider-window');
const cards    = Array.from(track.querySelectorAll('.review-cards'));
const dots     = Array.from(document.querySelectorAll('.review-dots .dot'));
const total    = cards.length;
let current    = 1;

function getGap() {
  // Читаем реальный gap из computed styles вместо хардкода
  return parseFloat(getComputedStyle(track).gap) || 0;
}

cards.forEach((card, i) => card.addEventListener('click', () => {
  current = i;
  updateSlider();
}));

function updateSlider() {
  const vw     = viewport.offsetWidth;
  const cardW  = cards[0].offsetWidth; // реальная ширина карточки
  const gap    = getGap();
  const offset = vw / 2 - cardW / 2 - current * (cardW + gap);

  track.style.transform = `translateX(${offset}px)`;
  cards.forEach((c, i) => c.classList.toggle('active', i === current));
  dots.forEach((d, i)  => d.classList.toggle('active', i === current));
}

dots.forEach((dot, i) => dot.addEventListener('click', () => {
  current = i;
  updateSlider();
}));

let touchStartX = 0;
viewport.addEventListener('touchstart', e => {
  touchStartX = e.touches[0].clientX;
}, { passive: true });

viewport.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 40) {
    current = dx < 0
      ? Math.min(current + 1, total - 1)
      : Math.max(current - 1, 0);
    updateSlider();
  }
}, { passive: true });

window.addEventListener('resize', updateSlider);

// Ждём загрузки изображений чтобы offsetWidth был точным
window.addEventListener('load', updateSlider);