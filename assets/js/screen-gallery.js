// Gallerie di schermate a scorrimento orizzontale ([data-screen-gallery]).
// Lo scorrimento resta manuale (trackpad, touch, tastiera). Sotto la galleria
// un indicatore per ogni posizione davvero raggiungibile: ogni schermata si
// aggancia al bordo sinistro finché c'è spazio, l'ultima posizione è la fine
// della galleria. Il numero cambia con la larghezza disponibile.
// Clic su un indicatore: la galleria scorre fino a quella posizione.
// Niente autoplay né loop. Senza JavaScript gli indicatori restano nascosti
// e la galleria si scorre comunque.
// Blocco: le variabili restano locali e non si scontrano con altri script.
{
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  document.querySelectorAll('[data-screen-gallery]').forEach((gallery) => {
    const track = gallery.querySelector('.cs-screen-gallery__items');
    const dots = gallery.querySelector('.cs-screen-gallery__dots');
    const screens = Array.from(track.children);
    let positions = [];
    let active = -1;

    function reachablePositions() {
      const max = track.scrollWidth - track.clientWidth;
      if (max <= 1) return [];
      const start = screens[0].offsetLeft;
      const list = [];
      screens.forEach((screen) => {
        const left = Math.min(screen.offsetLeft - start, max);
        if (!list.length || left - list[list.length - 1] > 1) list.push(left);
      });
      return list;
    }

    function setActive(index) {
      if (index === active) return;
      active = index;
      dots.querySelectorAll('button').forEach((dot, i) => {
        if (i === index) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
    }

    function nearest() {
      const x = track.scrollLeft;
      let best = 0;
      positions.forEach((left, i) => {
        if (Math.abs(left - x) < Math.abs(positions[best] - x)) best = i;
      });
      return best;
    }

    function build() {
      const next = reachablePositions();
      const same = next.length === positions.length
        && next.every((left, i) => Math.abs(left - positions[i]) <= 1);
      positions = next;
      if (!same) {
        dots.replaceChildren(...positions.map((left, i) => {
          const dot = document.createElement('button');
          dot.type = 'button';
          dot.className = 'cs-screen-gallery__dot';
          const label = document.documentElement.lang.startsWith('en')
            ? `Go to position ${i + 1} of ${positions.length}`
            : `Vai alla posizione ${i + 1} di ${positions.length}`;
          dot.setAttribute('aria-label', label);
          dot.addEventListener('click', () => {
            track.scrollTo({
              left: positions[i],
              behavior: reducedMotion.matches ? 'instant' : 'smooth',
            });
          });
          return dot;
        }));
        active = -1;
      }
      dots.hidden = positions.length < 2;
      setActive(nearest());
    }

    track.addEventListener('scroll', () => setActive(nearest()), { passive: true });
    new ResizeObserver(build).observe(track);
    screens.forEach((screen) => screen.addEventListener('load', build));
    build();
  });
}
