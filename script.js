const bookingForm = document.getElementById('bookingForm');
const bookingMessage = document.getElementById('bookingMessage');

bookingForm.addEventListener('submit', (event) => {
  event.preventDefault();
  bookingMessage.textContent =
    'Отлично! Мы проверяем доступность и свяжемся с вами в течение 10 минут.';
});
