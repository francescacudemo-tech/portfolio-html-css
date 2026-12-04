// Riproduzione al 70% di visibilità, pausa sotto il 50%.
const prototypeVideoCopy = document.documentElement.lang.startsWith('en')
  ? { play: 'Play the prototype video', pause: 'Pause the prototype video' }
  : { play: 'Riproduci il video del prototipo', pause: 'Metti in pausa il video del prototipo' };
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

document.querySelectorAll('video[data-autoplay-in-view]').forEach((video) => {
  const button = document.querySelector(`button[aria-controls="${CSS.escape(video.id)}"]`);
  if (!button || !('IntersectionObserver' in window)) return;

  let userPaused = false;
  let ratio = 0;

  function updatePlayback() {
    if (ratio < 0.5) {
      video.pause();
    } else if (ratio >= 0.7 && !reducedMotion.matches && !userPaused && video.paused && !video.ended) {
      video.play().catch(() => {});
    }
  }

  function updateButton() {
    const playing = !video.paused && !video.ended;
    button.dataset.state = playing ? 'playing' : 'paused';
    button.setAttribute('aria-label', playing ? prototypeVideoCopy.pause : prototypeVideoCopy.play);
  }

  button.addEventListener('click', () => {
    userPaused = !video.paused && !video.ended;
    if (userPaused) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  });

  ['play', 'pause', 'ended'].forEach((event) => {
    video.addEventListener(event, updateButton);
  });

  new IntersectionObserver(([entry]) => {
    ratio = entry.intersectionRatio;
    updatePlayback();
  }, { threshold: [0, 0.5, 0.7, 1] }).observe(video);

  reducedMotion.addEventListener('change', (event) => {
    if (event.matches) video.pause();
    else updatePlayback();
  });

  video.controls = false;
  updateButton();
  button.hidden = false;
});
