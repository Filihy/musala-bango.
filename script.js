(() => {
  'use strict';

  const button = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.nav');
  const year = document.querySelector('#year');
  const mobileViewport = window.matchMedia('(max-width: 700px)');

  if (year) year.textContent = String(new Date().getFullYear());
  if (!button || !navigation) return;

  const setMenuOpen = (open) => {
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    navigation.classList.toggle('is-open', open && mobileViewport.matches);
    navigation.hidden = mobileViewport.matches && !open;
  };

  setMenuOpen(false);

  button.addEventListener('click', () => {
    setMenuOpen(button.getAttribute('aria-expanded') !== 'true');
  });

  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a') && mobileViewport.matches) setMenuOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      button.focus();
    }
  });

  const handleViewportChange = () => setMenuOpen(false);
  if (mobileViewport.addEventListener) mobileViewport.addEventListener('change', handleViewportChange);
  else mobileViewport.addListener(handleViewportChange);
})();
