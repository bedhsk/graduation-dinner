// Configuración de la fecha del evento
// IMPORTANTE: Ajusta esta fecha a la fecha de tu cena de graduación
// Formato: Año, Mes (0-11, donde 0=Enero, 11=Diciembre), Día, Hora, Minutos
const eventDate = new Date(2025, 10, 20, 18, 30, 0); // 20 de Noviembre 2025, 18:30 hrs

// Opciones de formato para la fecha
const dateFormatOptions = {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric'
};

const timeFormatOptions = {
  hour: '2-digit',
  minute: '2-digit',
  hour12: false
};

// Actualizar la fecha mostrada en las secciones
function updateDisplayedDates() {
  const eventDateDisplay = document.getElementById('event-date-display');
  const venueDate = document.getElementById('venue-date');
  const venueTime = document.getElementById('venue-time');

  if (eventDateDisplay) {
    eventDateDisplay.textContent = eventDate.toLocaleDateString('es-ES', dateFormatOptions);
  }

  if (venueDate) {
    venueDate.textContent = eventDate.toLocaleDateString('es-ES', dateFormatOptions);
  }

  if (venueTime) {
    venueTime.textContent = eventDate.toLocaleTimeString('es-ES', timeFormatOptions) + ' hrs';
  }
}

// Función para actualizar el contador
function updateCountdown() {
  const now = new Date().getTime();
  const distance = eventDate.getTime() - now;

  // Calcular días, horas, minutos y segundos
  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  // Actualizar los elementos del DOM
  const daysElement = document.getElementById('days');
  const hoursElement = document.getElementById('hours');
  const minutesElement = document.getElementById('minutes');
  const secondsElement = document.getElementById('seconds');

  if (distance > 0) {
    // El evento aún no ha ocurrido
    if (daysElement) daysElement.textContent = days;
    if (hoursElement) hoursElement.textContent = hours;
    if (minutesElement) minutesElement.textContent = minutes;
    if (secondsElement) secondsElement.textContent = seconds;
  } else {
    // El evento ya pasó
    if (daysElement) daysElement.textContent = '0';
    if (hoursElement) hoursElement.textContent = '0';
    if (minutesElement) minutesElement.textContent = '0';
    if (secondsElement) secondsElement.textContent = '0';

    // Opcional: Mostrar un mensaje cuando el evento haya pasado
    const countdownSection = document.querySelector('.countdown h2');
    if (countdownSection && !countdownSection.classList.contains('event-passed')) {
      countdownSection.textContent = '¡El evento ha comenzado!';
      countdownSection.classList.add('event-passed');
    }
  }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function () {
  // Actualizar las fechas mostradas
  updateDisplayedDates();

  // Actualizar el contador inmediatamente
  updateCountdown();

  // Actualizar el contador cada segundo
  setInterval(updateCountdown, 1000);
});

// Smooth scroll para navegación (si se agregan enlaces de navegación)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});
