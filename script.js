/* MUSALA BANGO — navegação móvel e ano automático. */
(() => {
  'use strict';

  const button = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.nav');
  const year = document.querySelector('#year');
  const mobile = window.matchMedia('(max-width: 650px)');

  if (year) year.textContent = String(new Date().getFullYear());
  if (!button || !navigation) return;

  const closeMenu = () => {
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', 'Abrir menu');
    navigation.hidden = mobile.matches;
    navigation.style.display = mobile.matches ? 'none' : '';
  };

  const openMenu = () => {
    button.setAttribute('aria-expanded', 'true');
    button.setAttribute('aria-label', 'Fechar menu');
    navigation.hidden = false;

    if (mobile.matches) {
      Object.assign(navigation.style, {
        display: 'flex',
        flexDirection: 'column',
        position: 'absolute',
        top: '100%',
        left: '0',
        right: '0',
        zIndex: '20',
        padding: '1.25rem 6vw',
        background: '#17101f'
      });
    }
  };

  closeMenu();

  button.addEventListener('click', () => {
    if (button.getAttribute('aria-expanded') === 'true') closeMenu();
    else openMenu();
  });

  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a') && mobile.matches) closeMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      button.focus();
    }
  });

  const onViewportChange = () => {
    navigation.removeAttribute('style');
    closeMenu();
  };

  if (mobile.addEventListener) mobile.addEventListener('change', onViewportChange);
  else mobile.addListener(onViewportChange);
})();
