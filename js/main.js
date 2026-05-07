import { initRevealAnimations } from './modules/animations.js';
import { initReservationForm } from './modules/forms.js';
import { initMenuFilters } from './modules/menu.js';
import { initNavigation } from './modules/navigation.js';
import { initProductModal } from './modules/productModal.js';
import { renderAllSections } from './modules/render.js';

const initApp = () => {
  renderAllSections();
  initNavigation();
  initMenuFilters();
  initProductModal();
  initReservationForm();
  initRevealAnimations();

  const currentYear = document.querySelector('[data-current-year]');
  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }
};

document.addEventListener('DOMContentLoaded', initApp);
