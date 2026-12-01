// Video dimostrativi dei case study: riproduzione legata allo scroll.
// Si applica ai <video data-autoplay-in-view> (muted e playsinline).
//
// - parte quando almeno il 70% del video è visibile
// - va in pausa quando ne resta visibile meno del 50%
// - al rientro riprende dal punto in cui era: non riparte da zero
//   e, una volta finito, non ricomincia (niente loop)
// - se la persona mette in pausa a mano, lo scroll non lo riavvia
//   finché non preme di nuovo play
// - con prefers-reduced-motion niente avvio automatico
// Lo scroll della pagina non viene mai bloccato né controllato.
//
// Una pausa conta come scelta della persona solo se arriva subito
// dopo un clic, un tocco o un tasto sul video: il browser può mettere
// in pausa da solo un video muto (per esempio quando non è visibile),
// e quelle pause non devono bloccare la riproduzione automatica.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const INTERACTION_WINDOW = 1000; // ms tra interazione e pausa

document.querySelectorAll('video[data-autoplay-in-view]').forEach((video) => {
  let userPaused = false;
  let scriptPausing = false;
  let lastInteraction = -Infinity;
  let ratio = 0;

  const markInteraction = () => {
    lastInteraction = performance.now();
  };
  const isUserAction = () => performance.now() - lastInteraction < INTERACTION_WINDOW;

  function autoPause() {
    if (video.paused) return;
    scriptPausing = true;
    video.pause();
  }

  function update() {
    if (reducedMotion.matches) return;

    if (ratio >= 0.7 && video.paused && !video.ended && !userPaused) {
      video.play().catch(() => {});
    } else if (ratio < 0.5) {
      autoPause();
    }
  }

  ['pointerdown', 'keydown'].forEach((type) => {
    video.addEventListener(type, markInteraction);
  });

  video.addEventListener('pause', () => {
    // Le pause decise dallo script non sono mai una scelta della persona
    if (scriptPausing) {
      scriptPausing = false;
      return;
    }
    if (!video.ended && isUserAction()) userPaused = true;
  });

  video.addEventListener('play', () => {
    if (isUserAction()) userPaused = false;
  });

  new IntersectionObserver(([entry]) => {
    ratio = entry.intersectionRatio;
    update();
  }, { threshold: [0, 0.5, 0.7, 1] }).observe(video);

  reducedMotion.addEventListener('change', (event) => {
    if (event.matches) autoPause();
  });
});
