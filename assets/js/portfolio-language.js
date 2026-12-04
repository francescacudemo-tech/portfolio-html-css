const languageSwitch = document.querySelector('.language-switch');

languageSwitch?.addEventListener('click', (event) => {
  const link = event.target.closest('a[data-language]');
  if (!link) return;

  try {
    localStorage.setItem('portfolio-language', link.dataset.language);
  } catch {
    // I link funzionano anche quando il browser blocca lo storage.
  }
});
