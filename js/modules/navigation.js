import { getElement, getElements } from './dom.js';

export const initNavigation = () => {
  const header = getElement('[data-header]');
  const navToggle = getElement('[data-nav-toggle]');
  const navMenu = getElement('[data-nav-menu]');
  const backToTopButton = getElement('[data-back-to-top]');

  if (!header || !navToggle || !navMenu || !backToTopButton) {
    return;
  }

  const closeMenu = () => {
    navMenu.classList.remove('is-open');
    navToggle.classList.remove('is-active');
    navToggle.setAttribute('aria-expanded', 'false');
  };

  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    navToggle.classList.toggle('is-active', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  getElements('a', navMenu).forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  const updateScrollState = () => {
    const isScrolled = window.scrollY > 20;
    header.classList.toggle('is-scrolled', isScrolled);
    backToTopButton.classList.toggle('is-visible', window.scrollY > 620);
  };

  backToTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  updateScrollState();
  window.addEventListener('scroll', updateScrollState, { passive: true });
};
