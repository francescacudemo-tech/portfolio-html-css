const dialog = document.querySelector('.cs-lightbox');
const viewport = dialog.querySelector('.cs-lightbox__viewport');
const image = viewport.querySelector('img');
const title = dialog.querySelector('h2');
const count = dialog.querySelector('[data-count]');
const previous = dialog.querySelector('[data-previous]');
const next = dialog.querySelector('[data-next]');
const zoom = dialog.querySelector('[data-zoom]');
const close = dialog.querySelector('[data-close]');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const easing = 'cubic-bezier(.22, 1, .36, 1)';

let opener;
let slides;
let index;
let pagePosition;
let closing = false;

function resetZoom() {
  viewport.classList.remove('is-zoomed');
  viewport.removeAttribute('tabindex');
  viewport.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  zoom.setAttribute('aria-pressed', 'false');
  zoom.textContent = 'Zoom +';
}

function updateZoomAvailability() {
  zoom.setAttribute('aria-disabled', String(!image.naturalWidth));
}

function showSlide(position) {
  index = (position + slides.length) % slides.length;
  const thumbnail = slides[index].querySelector('img');
  resetZoom();
  image.alt = thumbnail.alt;
  image.src = slides[index].href;
  updateZoomAvailability();
  count.textContent = `${index + 1} / ${slides.length}`;
}

function closeGallery() {
  if (closing) return;
  closing = true;

  if (reducedMotion.matches) {
    dialog.close();
    return;
  }

  const fade = dialog.animate(
    { opacity: [getComputedStyle(dialog).opacity, 0] },
    { duration: 160, easing, fill: 'forwards' },
  );
  viewport.animate({ transform: ['scale(1)', 'scale(.98)'] }, { duration: 160, easing });
  const finish = () => {
    dialog.close();
    fade.cancel();
  };
  fade.finished.then(finish, finish);
}

for (const gallery of document.querySelectorAll('[data-screen-gallery]')) {
  const links = Array.from(gallery.querySelectorAll('.cs-media__zoom'));

  links.forEach((link, position) => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      slides = links;
      pagePosition = { top: window.scrollY, left: window.scrollX, behavior: 'instant' };
      title.textContent = gallery.querySelector('figcaption').textContent;
      dialog.showModal();
      showSlide(position);

      if (!reducedMotion.matches) {
        dialog.animate({ opacity: [0, 1] }, { duration: 240, easing });
        viewport.animate({ transform: ['scale(.98)', 'scale(1)'] }, { duration: 240, easing });
      }
    });
  });
}

image.addEventListener('load', updateZoomAvailability);
image.addEventListener('error', updateZoomAvailability);
previous.addEventListener('click', () => showSlide(index - 1));
next.addEventListener('click', () => showSlide(index + 1));
close.addEventListener('click', closeGallery);
zoom.addEventListener('click', () => {
  if (!image.naturalWidth || closing) return;
  if (viewport.classList.contains('is-zoomed')) {
    resetZoom();
    return;
  }

  const width = Math.min(image.naturalWidth, Math.max(image.clientWidth * 2, 900));
  viewport.style.setProperty('--zoom-width', `${width}px`);
  viewport.classList.add('is-zoomed');
  viewport.tabIndex = 0;
  zoom.setAttribute('aria-pressed', 'true');
  zoom.textContent = 'Zoom −';
  viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2;
});

dialog.addEventListener('keydown', (event) => {
  if (event.target === viewport && viewport.classList.contains('is-zoomed')) return;
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  showSlide(index + (event.key === 'ArrowRight' ? 1 : -1));
});

dialog.addEventListener('click', (event) => {
  if (event.target === dialog || event.target === viewport) closeGallery();
});

dialog.addEventListener('cancel', (event) => {
  event.preventDefault();
  closeGallery();
});

dialog.addEventListener('close', () => {
  closing = false;
  resetZoom();
  opener.focus({ preventScroll: true });
  window.scrollTo(pagePosition);
});
