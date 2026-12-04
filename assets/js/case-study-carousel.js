const carousel = document.querySelector('.cs-carousel');
const track = carousel.querySelector('.cs-carousel__track');
const controls = carousel.querySelector('.cs-carousel__controls');
const playback = carousel.querySelector('.cs-carousel__playback');
const slides = Array.from(track.children);
const videos = slides.map((slide) => slide.querySelector('video'));
const buttons = Array.from(controls.querySelectorAll('button'));
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const carouselCopy = document.documentElement.lang.startsWith('en')
  ? { play: 'Play the video sequence', pause: 'Pause the video sequence' }
  : { play: 'Avvia la sequenza dei video', pause: 'Metti in pausa la sequenza dei video' };
let autoPlay = !reducedMotion.matches;
let inView = false;

function getSlideOffsets() {
  const vertical = getComputedStyle(track).scrollSnapType.startsWith('y');
  const edge = vertical ? 'top' : 'left';
  const trackStart = track.getBoundingClientRect()[edge];

  return {
    vertical,
    offsets: slides.map((slide) => slide.getBoundingClientRect()[edge] - trackStart),
  };
}

function goToSlide(index, instant = false) {
  const { vertical, offsets } = getSlideOffsets();
  const distance = offsets[index];

  track.scrollTo({
    top: vertical ? track.scrollTop + distance : 0,
    left: vertical ? 0 : track.scrollLeft + distance,
    behavior: instant || reducedMotion.matches ? 'instant' : 'smooth',
  });
}

function updateCarousel() {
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

  const canPlay = autoPlay && inView && !document.hidden && nearest < 2;
  videos.forEach((video, index) => {
    if (!canPlay || index !== active) {
      if (!video.paused) video.pause();
      return;
    }

    if (video.paused) {
      video.play().catch((error) => {
        if (error.name !== 'AbortError') setAutoPlay(false);
      });
    }
  });
}

function setAutoPlay(enabled) {
  autoPlay = enabled;
  // Solo icona: lo stato è comunicato dall'etichetta accessibile
  playback.dataset.state = enabled ? 'playing' : 'paused';
  playback.setAttribute('aria-label', enabled ? carouselCopy.pause : carouselCopy.play);
  updateCarousel();
}

buttons.forEach((button, index) => {
  button.addEventListener('click', () => goToSlide(index));
});

videos.forEach((video, index) => {
  video.addEventListener('ended', () => {
    if (autoPlay && inView && !document.hidden && buttons[index].hasAttribute('aria-current')) {
      const next = (index + 1) % slides.length;
      goToSlide(next, next === 0);
    }
  });
});

playback.addEventListener('click', () => setAutoPlay(!autoPlay));
reducedMotion.addEventListener('change', (event) => {
  if (event.matches) setAutoPlay(false);
});

track.addEventListener('scroll', updateCarousel, { passive: true });
document.addEventListener('visibilitychange', updateCarousel);
new ResizeObserver(updateCarousel).observe(track);
new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting;
  updateCarousel();
}, { threshold: 0.35 }).observe(track);

setAutoPlay(autoPlay);
controls.hidden = false;
playback.hidden = false;
