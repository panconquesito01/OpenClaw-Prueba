import { createElement } from './dom.js';
import { features, gallery, menuCategories, menuItems, metrics, schedule, testimonials } from '../data/siteData.js';

export const renderMetrics = (container) => {
  container.innerHTML = metrics
    .map((metric) => `
      <article class="metric-card reveal">
        <strong>${metric.value}</strong>
        <span>${metric.label}</span>
      </article>
    `)
    .join('');
};

export const renderFeatures = (container) => {
  container.innerHTML = features
    .map((feature) => `
      <article class="feature-card reveal">
        <span class="feature-card__icon" aria-hidden="true">${feature.icon}</span>
        <h3>${feature.title}</h3>
        <p>${feature.description}</p>
      </article>
    `)
    .join('');
};

export const renderMenuFilters = (container) => {
  container.innerHTML = menuCategories
    .map((category) => `
      <button class="filter-btn ${category.id === 'all' ? 'is-active' : ''}" type="button" data-filter="${category.id}">
        ${category.label}
      </button>
    `)
    .join('');
};

const createMenuMarkup = (items) => items
  .map((item) => {
    const itemIndex = menuItems.findIndex((menuItem) => menuItem.name === item.name);

    return `
      <article class="menu-card reveal" data-category="${item.category}" data-menu-id="${itemIndex}" role="button" tabindex="0" aria-label="Ver detalles de ${item.name}">
        <div class="menu-card__image" style="background-image: url('${item.image}')" role="img" aria-label="${item.name}"></div>
        <div class="menu-card__content">
          <span class="menu-card__badge">${item.badge}</span>
          <div class="menu-card__top">
            <h3>${item.name}</h3>
            <span class="menu-card__price">${item.price}</span>
          </div>
          <p>${item.description}</p>
          <span class="menu-card__hint">Ver detalles →</span>
        </div>
      </article>
    `;
  })
  .join('');

export const renderMenuItems = (container) => {
  container.innerHTML = createMenuMarkup(menuItems);
};

export const renderMenuPreview = (container) => {
  container.innerHTML = createMenuMarkup(menuItems.slice(0, 6));
};

export const renderGallery = (container) => {
  container.innerHTML = gallery
    .map((item) => `
      <figure class="gallery-card reveal" style="background-image: url('${item.image}')">
        <figcaption>${item.title}</figcaption>
      </figure>
    `)
    .join('');
};

export const renderTestimonials = (container) => {
  container.innerHTML = testimonials
    .map((testimonial) => `
      <article class="testimonial-card reveal">
        <div class="testimonial-card__rating" aria-label="5 estrellas">★★★★★</div>
        <p>“${testimonial.text}”</p>
        <cite>${testimonial.name}</cite>
      </article>
    `)
    .join('');
};

export const renderSchedule = (container) => {
  container.innerHTML = schedule
    .map((item) => `
      <div class="schedule__item">
        <span>${item.day}</span>
        <strong>${item.hours}</strong>
      </div>
    `)
    .join('');
};

export const renderAllSections = () => {
  const renderTargets = [
    ['[data-metrics]', renderMetrics],
    ['[data-features]', renderFeatures],
    ['[data-menu-filters]', renderMenuFilters],
    ['[data-menu-list]', renderMenuItems],
    ['[data-menu-preview]', renderMenuPreview],
    ['[data-gallery]', renderGallery],
    ['[data-testimonials]', renderTestimonials],
    ['[data-schedule]', renderSchedule],
  ];

  renderTargets.forEach(([selector, render]) => {
    const container = document.querySelector(selector);
    if (container) {
      render(container);
    }
  });
};

export const createToast = (message) => {
  const toast = createElement('div', 'toast', message);
  document.body.appendChild(toast);
  window.setTimeout(() => toast.remove(), 3500);
};
