const portfolio = new URL('../../', import.meta.url);
const english = document.documentElement.lang.startsWith('en');
const pages = new URL(english ? 'en/' : './', portfolio);
const home = new URL(english ? './' : 'index.html', pages);
const guide = new URL('case-studies/buddhify-guide.html', pages);
const about = new URL('about.html', pages);
const curriculum = new URL(english
  ? 'assets/docs/Francesca-Cudemo-CV-EN.pdf?v=1'
  : 'assets/docs/Francesca-Cudemo-CV.pdf?v=20261202-3', portfolio);

const copy = english ? {
  open: 'Open navigation',
  close: 'Close navigation',
  navigation: 'Portfolio navigation',
  projects: 'Projects',
  about: 'A peek into my world',
  contacts: 'Contact',
  email: 'Email me',
  linkedin: 'LinkedIn profile (opens in a new tab)',
  phone: 'Call me on +39 347 710 6813',
  cv: 'CV',
  cvLabel: 'CV (PDF, opens in a new tab)',
} : {
  open: 'Apri la navigazione',
  close: 'Chiudi la navigazione',
  navigation: 'Navigazione del portfolio',
  projects: 'Progetti',
  about: 'Sbircia nel mio mondo',
  contacts: 'Contatti',
  email: "Scrivimi un'email",
  linkedin: 'Profilo LinkedIn (si apre in una nuova scheda)',
  phone: 'Chiamami al numero +39 347 710 6813',
  cv: 'Curriculum',
  cvLabel: 'Curriculum (PDF, si apre in una nuova scheda)',
};

const hamburger = '<path d="M3 6h18M3 12h18M3 18h18"/>';
const house = '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>';
const cross = '<path d="m6 6 12 12M18 6 6 18"/>';

function icon(path) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${path}</svg>`;
}

const menu = document.querySelector('.mini-bento');
if (menu && typeof window.HTMLDialogElement?.prototype.showModal === 'function') {
  menu.innerHTML = `
    <button class="mini-bento__trigger" type="button" aria-label="${copy.open}"
      aria-haspopup="dialog" aria-expanded="false" aria-controls="mini-bento-dialog">${icon(hamburger)}</button>
    <dialog id="mini-bento-dialog" class="mini-bento__dialog" aria-label="${copy.navigation}">
      <div class="mini-bento__viewport" tabindex="-1">
        <nav class="mini-bento__panel" aria-label="Portfolio">
          <div class="mini-bento__surface" aria-hidden="true"></div>
          <a class="mini-bento__home" href="${home}" aria-label="Home">${icon(house)}</a>
          <section class="mini-bento__projects" aria-labelledby="mini-bento-projects">
            <h2 id="mini-bento-projects">${copy.projects}</h2>
            <ul>
              <li><a href="${guide}" data-page="buddhify-guide"><span>Buddhify Guide</span></a></li>
              <li><a href="${new URL('case-studies/buddhify-redesign.html', pages)}" data-page="buddhify"><span>Buddhify</span></a></li>
              <li><a href="${new URL('case-studies/meditactive.html', pages)}" data-page="meditactive"><span>${english ? 'MeditActive' : 'Meditactive'}</span></a></li>
            </ul>
          </section>
          <a class="mini-bento__about" href="${about}" data-page="about">
            <span>${copy.about}</span>
            <svg class="mini-bento__star" viewBox="0 -12 440 244" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
              <defs>
                <clipPath id="mini-bento-eye-a"><ellipse cx="190" cy="168" rx="25" ry="31" transform="rotate(10 190 168)"/></clipPath>
                <clipPath id="mini-bento-eye-b"><ellipse cx="255" cy="158" rx="25" ry="31" transform="rotate(10 255 158)"/></clipPath>
              </defs>
              <g transform="translate(0,-11)">
                <path d="M-50 285 C-14 239 34 209 103 174 C53 130 17 89 29 74 C42 55 131 80 192 104 C215 42 233 0 248 0 C274 -2 280 66 287 108 C332 76 398 36 412 49 C437 72 388 132 338 177 C410 198 455 224 490 285 Z"/>
                <ellipse cx="190" cy="168" rx="25" ry="31" transform="rotate(10 190 168)" class="mini-bento__eye"/>
                <ellipse cx="255" cy="158" rx="25" ry="31" transform="rotate(10 255 158)" class="mini-bento__eye"/>
                <g clip-path="url(#mini-bento-eye-a)"><ellipse cx="201" cy="149" rx="19" ry="21" class="mini-bento__pupil"/></g>
                <g clip-path="url(#mini-bento-eye-b)"><ellipse cx="266" cy="139" rx="19" ry="21" class="mini-bento__pupil"/></g>
                <path class="mini-bento__smile" d="M216 199 Q229 225 242 197" stroke-width="5.4" stroke-linecap="round"/>
              </g>
            </svg>
          </a>
          <div class="mini-bento__contacts" role="group" aria-label="${copy.contacts}">
            <a href="mailto:francesca.cudemo@icloud.com" aria-label="${copy.email}">
              <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false">
                <rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/>
                <path d="m3 7 7.9 5.4a2 2 0 0 0 2.2 0L21 7"/>
              </svg>
            </a>
            <a href="https://www.linkedin.com/in/francesca-cudemo-a488b8225/" target="_blank" rel="noopener" aria-label="${copy.linkedin}">
              <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false">
                <rect x="2.5" y="2.5" width="19" height="19" rx="4"/>
                <path d="M8 10.5v6M8 7.5v.01M12 16.5v-6M12 13.25a2.75 2.75 0 0 1 5.5 0v3.25"/>
              </svg>
            </a>
            <a href="tel:+393477106813" aria-label="${copy.phone}">
              <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false">
                <path d="M21 16.4v2.8a1.9 1.9 0 0 1-2.07 1.9 18.8 18.8 0 0 1-8.2-2.92 18.5 18.5 0 0 1-5.7-5.7A18.8 18.8 0 0 1 2.1 4.24 1.9 1.9 0 0 1 4 2.17h2.8a1.9 1.9 0 0 1 1.9 1.63c.12.9.34 1.79.66 2.65a1.9 1.9 0 0 1-.43 2L7.73 9.65a15.2 15.2 0 0 0 5.7 5.7l1.2-1.2a1.9 1.9 0 0 1 2-.43c.86.32 1.75.54 2.65.66A1.9 1.9 0 0 1 21 16.4z"/>
              </svg>
            </a>
          </div>
          <a class="mini-bento__cv" href="${curriculum}" target="_blank" rel="noopener noreferrer" aria-label="${copy.cvLabel}"><span>${copy.cv}</span></a>
        </nav>
      </div>
    </dialog>`;

  // Evita hover persistenti sui dispositivi ibridi, senza intercettare i click.
  menu.addEventListener('pointerdown', event => {
    menu.classList.toggle('is-touch-input', event.pointerType !== 'mouse');
  }, { passive: true });
  menu.addEventListener('pointermove', event => {
    if (event.pointerType === 'mouse') menu.classList.remove('is-touch-input');
  }, { passive: true });

  const root = document.documentElement;
  const trigger = menu.querySelector('.mini-bento__trigger');
  const dialog = menu.querySelector('dialog');
  const viewport = menu.querySelector('.mini-bento__viewport');
  const homeLink = menu.querySelector('.mini-bento__home');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const panel = viewport.querySelector('.mini-bento__panel');
  const surface = panel.querySelector('.mini-bento__surface');
  const star = panel.querySelector('.mini-bento__star');
  const tiles = [
    [panel.querySelector('.mini-bento__projects'), -9, -5, -3],
    [panel.querySelector('.mini-bento__about'), 9, 5, -4],
    [panel.querySelector('.mini-bento__contacts'), 6, 5, 5],
    [panel.querySelector('.mini-bento__cv'), -7, -5, 5]
  ];
  const timing = { duration: 540, fill: 'both' };
  let animations = [];
  let transitioning = false;
  const currentPage = [...panel.querySelectorAll('[data-page]')]
    .find(link => link.dataset.page === menu.dataset.currentPage);
  currentPage?.setAttribute('aria-current', 'page');

  // Curious Eyes: spostamento delle pupille di circa 2,2px sullo schermo
  // (circa 1,8px in alto), verso il testo. La stellina è specchiata (scaleX(-1)),
  // quindi nell'SVG lo spostamento verso sinistra è una x positiva.
  function setPupilShift() {
    const scale = Math.abs(star.getScreenCTM()?.d || 0);
    if (!scale) return;
    const units = 2.2 / scale;
    panel.style.setProperty('--pupil-x', `${(units * .6).toFixed(2)}px`);
    panel.style.setProperty('--pupil-y', `${(-units * .8).toFixed(2)}px`);
  }

  function spreadStack() {
    // Il contorno parte dalle dimensioni reali dell’hamburger.
    const center = panel.clientWidth / 2;
    const inlineInset = center - trigger.offsetWidth / 2;
    const blockInset = panel.clientHeight - trigger.offsetHeight;
    const easing = getComputedStyle(menu).getPropertyValue('--menu-stack').trim();
    const origin = trigger.getBoundingClientRect();
    const destination = panel.getBoundingClientRect();
    const x = origin.left + origin.width / 2 - destination.left - destination.width / 2;
    const y = origin.top - destination.top;
    const radius = getComputedStyle(panel).borderRadius;
    const animations = [
      panel.animate([
        { transform: `translate(${x}px, calc(${y}px + var(--menu-scroll-shift, 0px)))`, easing },
        { transform: 'none', offset: .78 },
        { transform: 'none' }
      ], timing),
      surface.animate([
        { clipPath: `inset(0 ${inlineInset}px ${blockInset}px round ${trigger.offsetHeight / 2}px)`, easing },
        { clipPath: `inset(0 round ${radius})`, offset: .81 },
        { clipPath: `inset(0 round ${radius})` }
      ], timing)
    ];

    for (const [index, [tile, angle, offsetX, offsetY]] of tiles.entries()) {
      const x = center - tile.offsetLeft - tile.offsetWidth / 2 + offsetX;
      const y = 24 - tile.offsetTop - tile.offsetHeight / 2 + offsetY;
      const stacked = `translate(${x}px, ${y}px) rotate(${angle}deg) scale(.23)`;
      const start = (76 + index * 40) / timing.duration;
      animations.push(tile.animate([
        { transform: stacked, opacity: 0, offset: 0 },
        { transform: stacked, opacity: 0, offset: .08 },
        { transform: stacked, opacity: 1, offset: start, easing },
        { transform: 'translate(0, 0) rotate(0deg) scale(1)', opacity: 1, offset: start + .57 },
        { transform: 'none', opacity: 1 }
      ], timing));
    }

    animations.push(dialog.animate([
      { backgroundColor: 'transparent', easing },
      { backgroundColor: 'var(--menu-backdrop)' }
    ], timing));
    for (const [element, offset, from, to] of [
      [homeLink, .52, 'translateY(0)', 'translateY(0)'],
      [star, .65, 'translateY(12px) scaleX(-1)', 'translateY(0) scaleX(-1)']
    ]) {
      animations.push(element.animate([
        { opacity: 0, transform: from },
        { opacity: 0, transform: from, offset, easing },
        { opacity: 1, transform: to }
      ], timing));
    }
    return animations;
  }

  function setExpanded(expanded) {
    trigger.setAttribute('aria-expanded', String(expanded));
    trigger.setAttribute('aria-label', expanded ? copy.close : copy.open);
    trigger.querySelector('svg').innerHTML = expanded ? cross : hamburger;
  }

  async function openMenu(fromKeyboard) {
    // Conserva lo spazio della barra classica anche quando il dialog blocca lo scroll.
    root.style.setProperty('--mini-bento-scrollbar', `${window.innerWidth - root.clientWidth}px`);
    // Lo stesso pulsante entra nel dialog per restare interattivo nel livello modale.
    dialog.prepend(trigger);
    dialog.showModal();
    viewport.scrollTop = 0;
    setExpanded(true);
    setPupilShift();
    (fromKeyboard ? homeLink : viewport).focus({ preventScroll: true });

    if (reduceMotion.matches || typeof panel.animate !== 'function') return;
    transitioning = true;
    dialog.setAttribute('aria-busy', 'true');
    animations = spreadStack();
    await Promise.allSettled(animations.map(animation => animation.finished));
    dialog.removeAttribute('aria-busy');
    transitioning = false;
  }

  async function closeMenu() {
    if (!dialog.open || transitioning) return;

    transitioning = true;
    dialog.setAttribute('aria-busy', 'true');
    if (!reduceMotion.matches && animations.length) {
      // Il pannello torna verso la pillola anche dopo averlo fatto scorrere.
      panel.style.setProperty('--menu-scroll-shift', `${viewport.scrollTop}px`);
      animations.forEach(animation => {
        animation.reverse();
        animation.updatePlaybackRate(-1.35);
      });
      await Promise.allSettled(animations.map(animation => animation.finished));
    }

    dialog.close();
    root.style.removeProperty('--mini-bento-scrollbar');
    dialog.before(trigger);
    setExpanded(false);
    animations.forEach(animation => animation.cancel());
    animations = [];
    panel.style.removeProperty('--menu-scroll-shift');
    dialog.removeAttribute('aria-busy');
    transitioning = false;
    trigger.focus({ preventScroll: true });
  }

  trigger.addEventListener('click', event => {
    if (transitioning) return;
    if (dialog.open) closeMenu();
    else openMenu(event.detail === 0);
  });

  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    closeMenu();
  });

  let pressedOutside = false;
  const outsideMenu = target => !panel.contains(target) && !trigger.contains(target);
  dialog.addEventListener('pointerdown', event => {
    pressedOutside = outsideMenu(event.target);
  });
  dialog.addEventListener('pointerup', event => {
    pressedOutside = pressedOutside && outsideMenu(event.target);
  });
  dialog.addEventListener('pointercancel', () => {
    pressedOutside = false;
  });
  dialog.addEventListener('click', event => {
    if (pressedOutside && outsideMenu(event.target)) closeMenu();
    pressedOutside = false;
  });
}
