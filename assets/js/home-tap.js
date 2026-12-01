// Homepage: microinterazione al tap sulle card che aprono una pagina
// (progetti, About, Curriculum).
// Vale solo quando l'ultimo input è un dito: mouse, trackpad e tastiera
// restano come sono (hover e focus nei CSS).
//  - Progetti: la card riceve .is-tapped, la cover scivola e il titolo
//    compare; il progetto si apre dopo 450ms, con il titolo già visibile.
//  - About: stessa logica, la pagina si apre dopo 320ms.
//  Un solo tap, nessun doppio tocco.
//  - Curriculum: il PDF si apre subito in una nuova scheda (ritardarlo
//    farebbe bloccare l'apertura dal browser); l'animazione parte
//    insieme e si chiude da sola.
// Movimento ridotto: nessuna animazione, nessun ritardo.
// Tornando indietro (cache del browser) le card ripartono da riposo.
{
  const PROJECT_DELAY = 450;   // titolo: +90ms di ritardo, 400ms di dissolvenza
  const ABOUT_DELAY = 320;
  const CV_RESET = 900;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;
  let lastPointer = '';
  let timers = [];

  // Ultimo tipo di input: un dito disattiva l'hover, il mouse lo riattiva
  const trackPointer = (event) => {
    lastPointer = event.pointerType;
    root.classList.toggle('touch-input', event.pointerType !== 'mouse');
  };
  document.addEventListener('pointerdown', trackPointer, { passive: true });
  document.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'mouse') trackPointer(event);
  }, { passive: true });
  document.addEventListener('keydown', () => { lastPointer = 'keyboard'; });

  function reset() {
    timers.forEach(clearTimeout);
    timers = [];
    document.querySelectorAll('.is-tapped').forEach((card) => card.classList.remove('is-tapped'));
  }

  document.querySelectorAll('.offset__link, .about-star, .cv-cover').forEach((link) => {
    const card = link.closest('.offset') || link;

    link.addEventListener('click', (event) => {
      const touch = lastPointer === 'touch' || lastPointer === 'pen';
      const modified = event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
      if (!touch || modified || reducedMotion.matches) return;

      // Curriculum: apertura nativa immediata, animazione di contorno
      if (link.target === '_blank') {
        card.classList.add('is-tapped');
        timers.push(setTimeout(() => card.classList.remove('is-tapped'), CV_RESET));
        return;
      }

      event.preventDefault();
      if (card.classList.contains('is-tapped')) return;   // tap ripetuto
      card.classList.add('is-tapped');
      const delay = card.classList.contains('offset') ? PROJECT_DELAY : ABOUT_DELAY;
      timers.push(setTimeout(() => window.location.assign(link.href), delay));
    });
  });

  window.addEventListener('pageshow', reset);
}
