import { menuCategories, menuItems } from '../data/siteData.js';

const categoryLabelById = new Map(menuCategories.map((category) => [category.id, category.label]));

const categoryDetails = {
  coffee: {
    serving: 'Ideal para acompañar con panadería dulce o tomar después del almuerzo.',
    ingredients: ['Café de especialidad', 'Preparación calibrada', 'Leche o base según receta'],
    note: 'Puedes pedirlo caliente o consultar disponibilidad en versión fría.',
  },
  drinks: {
    serving: 'Perfecta para tardes cálidas, brunch o acompañar platos ligeros.',
    ingredients: ['Fruta natural', 'Hielo', 'Endulzante balanceado', 'Hierbas aromáticas'],
    note: 'Disponible con bajo azúcar bajo solicitud.',
  },
  breakfast: {
    serving: 'Recomendado para comenzar el día con una opción completa y fresca.',
    ingredients: ['Ingredientes frescos', 'Panadería de la casa', 'Proteína al gusto'],
    note: 'Puedes consultar opciones vegetarianas o ajustes de ingredientes.',
  },
  brunch: {
    serving: 'Pensado para comer sin afán entre desayuno y almuerzo.',
    ingredients: ['Pan artesanal', 'Huevos o base dulce', 'Acompañamientos frescos'],
    note: 'Disponible durante el día según inventario de panadería.',
  },
  main: {
    serving: 'Una opción completa para almuerzo, cena temprana o comida de trabajo.',
    ingredients: ['Proteína o base vegetal', 'Guarnición', 'Salsa de la casa'],
    note: 'Pregunta por maridaje recomendado con bebidas frías o café.',
  },
  bakery: {
    serving: 'Ideal para acompañar café, llevar o compartir en mesa.',
    ingredients: ['Masa artesanal', 'Horneado diario', 'Ingredientes seleccionados'],
    note: 'Las unidades pueden agotarse por producción limitada diaria.',
  },
  dessert: {
    serving: 'Perfecto para cerrar una comida o acompañar un café filtrado.',
    ingredients: ['Base dulce artesanal', 'Crema o chocolate', 'Decoración de temporada'],
    note: 'Pregunta por disponibilidad para celebraciones o porciones grandes.',
  },
};

const buildModalMarkup = () => `
  <div class="product-modal" data-product-modal aria-hidden="true">
    <div class="product-modal__backdrop" data-modal-close></div>
    <section class="product-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="product-modal-title" tabindex="-1">
      <button class="product-modal__close" type="button" aria-label="Cerrar detalle del producto" data-modal-close>×</button>
      <div class="product-modal__image" data-modal-image role="img"></div>
      <div class="product-modal__content">
        <span class="product-modal__badge" data-modal-badge></span>
        <p class="eyebrow" data-modal-category></p>
        <h2 id="product-modal-title" data-modal-title></h2>
        <p class="product-modal__description" data-modal-description></p>
        <div class="product-modal__price" data-modal-price></div>
        <div class="product-modal__section">
          <h3>Ingredientes destacados</h3>
          <ul class="product-modal__ingredients" data-modal-ingredients></ul>
        </div>
        <div class="product-modal__section">
          <h3>Recomendación</h3>
          <p data-modal-serving></p>
        </div>
        <p class="product-modal__note" data-modal-note></p>
        <a class="btn btn--primary" href="reservas.html">Reservar y preguntar por este producto</a>
      </div>
    </section>
  </div>
`;

const getProductDetails = (product) => categoryDetails[product.category] ?? {
  serving: 'Una opción destacada de nuestra carta artesanal.',
  ingredients: ['Ingredientes seleccionados', 'Preparación de la casa'],
  note: 'Consulta disponibilidad con nuestro equipo.',
};

export const initProductModal = () => {
  if (!document.querySelector('.menu-card')) {
    return;
  }

  document.body.insertAdjacentHTML('beforeend', buildModalMarkup());

  const modal = document.querySelector('[data-product-modal]');
  const dialog = modal.querySelector('.product-modal__dialog');
  const image = modal.querySelector('[data-modal-image]');
  const badge = modal.querySelector('[data-modal-badge]');
  const category = modal.querySelector('[data-modal-category]');
  const title = modal.querySelector('[data-modal-title]');
  const description = modal.querySelector('[data-modal-description]');
  const price = modal.querySelector('[data-modal-price]');
  const ingredients = modal.querySelector('[data-modal-ingredients]');
  const serving = modal.querySelector('[data-modal-serving]');
  const note = modal.querySelector('[data-modal-note]');
  let lastFocusedElement = null;

  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');

    if (lastFocusedElement) {
      lastFocusedElement.focus();
    }
  };

  const openModal = (productId) => {
    const product = menuItems[Number(productId)];

    if (!product) {
      return;
    }

    const details = getProductDetails(product);
    lastFocusedElement = document.activeElement;

    image.style.backgroundImage = `url('${product.image}')`;
    image.setAttribute('aria-label', product.name);
    badge.textContent = product.badge;
    category.textContent = categoryLabelById.get(product.category) ?? 'Producto';
    title.textContent = product.name;
    description.textContent = product.description;
    price.textContent = product.price;
    serving.textContent = details.serving;
    note.textContent = details.note;
    ingredients.innerHTML = details.ingredients.map((ingredient) => `<li>${ingredient}</li>`).join('');

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    dialog.focus();
  };

  document.addEventListener('click', (event) => {
    const menuCard = event.target.closest('.menu-card');

    if (menuCard) {
      openModal(menuCard.dataset.menuId);
      return;
    }

    if (event.target.closest('[data-modal-close]')) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
      return;
    }

    if ((event.key === 'Enter' || event.key === ' ') && document.activeElement?.classList.contains('menu-card')) {
      event.preventDefault();
      openModal(document.activeElement.dataset.menuId);
    }
  });
};
