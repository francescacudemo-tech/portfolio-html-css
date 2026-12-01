// Gallerie di schermate a scorrimento orizzontale ([data-screen-gallery]).
// Lo scorrimento resta manuale (trackpad, touch, tastiera): le frecce
// spostano la galleria di una schermata e si disattivano all'inizio e
// alla fine. Niente autoplay né loop. Senza JavaScript le frecce restano
// nascoste e la galleria si scorre comunque.
// Blocco: le variabili restano locali e non si scontrano con altri script.
{
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  document.querySelectorAll('[data-screen-gallery]').forEach((gallery) => {
    const track = gallery.querySelector('.cs-screen-gallery__items');
    const controls = gallery.querySelector('.cs-screen-gallery__controls');
    const [prev, next] = controls.querySelectorAll('button');
    const screens = Array.from(track.children);

    function step() {
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return screens[0].getBoundingClientRect().width + gap;
    }

    function update() {
      const max = track.scrollWidth - track.clientWidth;
      controls.hidden = max <= 1;            // niente frecce se non c'è nulla da scorrere
      prev.disabled = track.scrollLeft <= 1;
      next.disabled = track.scrollLeft >= max - 1;
    }

    [prev, next].forEach((button) => {
      button.addEventListener('click', () => {
        track.scrollBy({
          left: Number(button.dataset.direction) * step(),
          behavior: reducedMotion.matches ? 'instant' : 'smooth',
        });
      });
    });

    track.addEventListener('scroll', update, { passive: true });
    new ResizeObserver(update).observe(track);
    screens.forEach((screen) => screen.addEventListener('load', update));
    update();
  });
}
