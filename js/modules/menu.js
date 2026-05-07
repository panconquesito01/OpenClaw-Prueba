import { getElements } from './dom.js';

export const initMenuFilters = () => {
  const filterButtons = getElements('[data-filter]');
  const menuCards = getElements('.menu-card');

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selectedCategory = button.dataset.filter;

      filterButtons.forEach((item) => item.classList.remove('is-active'));
      button.classList.add('is-active');

      menuCards.forEach((card) => {
        const shouldShow = selectedCategory === 'all' || card.dataset.category === selectedCategory;
        card.classList.toggle('is-hidden', !shouldShow);
      });
    });
  });
};
