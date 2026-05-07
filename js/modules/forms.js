import { getElement } from './dom.js';

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const getToday = () => {
  const today = new Date();
  const offset = today.getTimezoneOffset();
  const localDate = new Date(today.getTime() - offset * 60_000);
  return localDate.toISOString().split('T')[0];
};

export const initReservationForm = () => {
  const form = getElement('[data-reservation-form]');

  if (!form) {
    return;
  }

  const feedback = getElement('[data-form-feedback]');
  const dateInput = getElement('input[name="date"]', form);

  dateInput.min = getToday();

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const name = formData.get('name')?.trim();
    const email = formData.get('email')?.trim();
    const date = formData.get('date');
    const people = Number(formData.get('people'));
    const message = formData.get('message')?.trim();

    if (!name || !email || !date || !people || !message) {
      feedback.textContent = 'Por favor completa todos los campos para enviar tu solicitud.';
      return;
    }

    if (!isValidEmail(email)) {
      feedback.textContent = 'Ingresa un correo electrónico válido.';
      return;
    }

    if (people < 1 || people > 28) {
      feedback.textContent = 'Las reservas en línea están disponibles para grupos entre 1 y 28 personas.';
      return;
    }

    feedback.textContent = `Gracias, ${name}. Recibimos tu solicitud para ${people} persona(s) el ${date}. Te contactaremos pronto.`;
    form.reset();
    dateInput.min = getToday();
  });
};
