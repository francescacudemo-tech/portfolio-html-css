const carousel = document.querySelector('.cs-carousel');
const track = carousel.querySelector('.cs-carousel__track');
const controls = carousel.querySelector('.cs-carousel__controls');
const slides = Array.from(track.children);
const buttons = Array.from(controls.querySelectorAll('button'));
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function getSlideOffsets() {
  const vertical = getComputedStyle(track).scrollSnapType.startsWith('y');
  const edge = vertical ? 'top' : 'left';
  const trackStart = track.getBoundingClientRect()[edge];

  return {
    vertical,
    offsets: slides.map((slide) => slide.getBoundingClientRect()[edge] - trackStart),
  };
}

function updatePagination() {
  const { offsets } = getSlideOffsets();
  const nearest = Math.min(...offsets.map(Math.abs));
  const active = offsets.findIndex((offset) => Math.abs(offset) === nearest);

  buttons.forEach((button, index) => {
    if (index === active) {
      button.setAttribute('aria-current', 'true');
    } else {
      button.removeAttribute('aria-current');
    }
  });
}

buttons.forEach((button, index) => {
  button.addEventListener('click', () => {
    const { vertical, offsets } = getSlideOffsets();
    const distance = offsets[index];

    track.scrollTo({
      top: vertical ? track.scrollTop + distance : 0,
      left: vertical ? 0 : track.scrollLeft + distance,
      behavior: reducedMotion.matches ? 'instant' : 'smooth',
    });
  });
});

track.addEventListener('scroll', updatePagination, { passive: true });
new ResizeObserver(updatePagination).observe(track);
controls.hidden = false;
