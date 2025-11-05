// Configuración de la fecha del evento
// IMPORTANTE: Ajusta esta fecha a la fecha de tu cena de graduación
// Formato: Año, Mes (0-11, donde 0=Enero, 11=Diciembre), Día, Hora, Minutos
const eventDate = new Date(2025, 10, 20, 18, 30, 0); // 20 de Noviembre 2025, 18:30 hrs

// Opciones de formato para la fecha
const dateFormatOptions = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
};

const timeFormatOptions = {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
};

// Actualizar la fecha mostrada en las secciones
function updateDisplayedDates() {
  const eventDateDisplay = document.getElementById("event-date-display");
  const venueDate = document.getElementById("venue-date");
  const venueTime = document.getElementById("venue-time");

  if (eventDateDisplay) {
    eventDateDisplay.textContent = eventDate.toLocaleDateString(
      "es-ES",
      dateFormatOptions,
    );
  }

  if (venueDate) {
    venueDate.textContent = eventDate.toLocaleDateString(
      "es-ES",
      dateFormatOptions,
    );
  }

  if (venueTime) {
    venueTime.textContent =
      eventDate.toLocaleTimeString("es-ES", timeFormatOptions) + " hrs";
  }
}

// Función para actualizar el contador
function updateCountdown() {
  const now = new Date().getTime();
  const distance = eventDate.getTime() - now;

  // Calcular días, horas, minutos y segundos
  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
  );
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  // Actualizar los elementos del DOM
  const daysElement = document.getElementById("days");
  const hoursElement = document.getElementById("hours");
  const minutesElement = document.getElementById("minutes");
  const secondsElement = document.getElementById("seconds");

  if (distance > 0) {
    // El evento aún no ha ocurrido
    if (daysElement) daysElement.textContent = days;
    if (hoursElement) hoursElement.textContent = hours;
    if (minutesElement) minutesElement.textContent = minutes;
    if (secondsElement) secondsElement.textContent = seconds;
  } else {
    // El evento ya pasó
    if (daysElement) daysElement.textContent = "0";
    if (hoursElement) hoursElement.textContent = "0";
    if (minutesElement) minutesElement.textContent = "0";
    if (secondsElement) secondsElement.textContent = "0";

    // Opcional: Mostrar un mensaje cuando el evento haya pasado
    const countdownSection = document.querySelector(".countdown h2");
    if (
      countdownSection &&
      !countdownSection.classList.contains("event-passed")
    ) {
      countdownSection.textContent = "¡El evento ha comenzado!";
      countdownSection.classList.add("event-passed");
    }
  }
}

// Inicializar cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", function () {
  // Actualizar las fechas mostradas
  updateDisplayedDates();

  // Actualizar el contador inmediatamente
  updateCountdown();

  // Actualizar el contador cada segundo
  setInterval(updateCountdown, 1000);
});

// Smooth scroll para navegación (si se agregan enlaces de navegación)
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// ==================== FUNCIONALIDAD DE AGREGAR A CALENDARIO ====================
document
  .getElementById("add-to-calendar-btn")
  ?.addEventListener("click", function () {
    // Formato de fecha para el archivo .ics (YYYYMMDDTHHMMSS)
    const formatDateForICS = (date) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      const hours = String(date.getHours()).padStart(2, "0");
      const minutes = String(date.getMinutes()).padStart(2, "0");
      const seconds = String(date.getSeconds()).padStart(2, "0");
      return `${year}${month}${day}T${hours}${minutes}${seconds}`;
    };

    // Fecha de inicio del evento
    const startDate = formatDateForICS(eventDate);

    // Fecha de fin (2.5 horas después)
    const endDate = new Date(eventDate.getTime() + 2.5 * 60 * 60 * 1000);
    const endDateFormatted = formatDateForICS(endDate);

    // Contenido del archivo .ics
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Cena de Graduación//ES
CALSCALE:GREGORIAN
METHOD:PUBLISH
BEGIN:VEVENT
DTSTART:${startDate}
DTEND:${endDateFormatted}
SUMMARY:Cena de Graduación - Brian Eduardo Batz Enríquez
DESCRIPTION:Cena de graduación de Brian Eduardo Batz Enríquez\\nIngeniero en Informática y Sistemas
LOCATION:Hotel Pensión Bonifaz - Salón La Terraza
STATUS:CONFIRMED
SEQUENCE:0
BEGIN:VALARM
TRIGGER:-PT24H
ACTION:DISPLAY
DESCRIPTION:Recordatorio: Cena de Graduación mañana
END:VALARM
END:VEVENT
END:VCALENDAR`;

    // Crear archivo .ics y descargarlo
    const blob = new Blob([icsContent], {
      type: "text/calendar;charset=utf-8",
    });
    const link = document.createElement("a");
    link.href = window.URL.createObjectURL(blob);
    link.download = "cena-graduacion.ics";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });

// ==================== FUNCIONALIDAD DE CONFIRMAR ASISTENCIA ====================
document.getElementById("rsvp-form")?.addEventListener("submit", function (e) {
  e.preventDefault();

  // Obtener los valores del formulario
  const name = document.getElementById("guest-name").value.trim();
  const email = document.getElementById("guest-email").value.trim();
  const numGuests = document.getElementById("num-guests").value;
  const submitBtn = document.querySelector(".rsvp-submit-btn");
  const messageDiv = document.getElementById("rsvp-message");

  // Validar que el nombre no esté vacío
  if (!name) {
    showMessage("Por favor ingresa tu nombre completo", "error");
    return;
  }

  // Deshabilitar el botón mientras se procesa
  submitBtn.disabled = true;
  submitBtn.textContent = "Enviando...";

  // Crear objeto con los datos
  const formData = {
    nombre: name,
    email: email || "No proporcionado",
    acompanantes: numGuests,
    fecha: new Date().toISOString(),
  };

  // Enviar datos a Formspree
  sendToFormspree(formData, submitBtn, messageDiv);

  function showMessage(message, type) {
    messageDiv.textContent = message;
    messageDiv.className = `rsvp-message ${type}`;

    // Ocultar el mensaje después de 5 segundos
    setTimeout(() => {
      messageDiv.className = "rsvp-message";
    }, 5000);
  }
});

// ==================== FUNCIONALIDAD DE DESCARGAR INVITACIÓN ====================
document
  .getElementById("download-invitation-btn")
  ?.addEventListener("click", function () {
    // Crear un elemento 'a' temporal para descargar
    const link = document.createElement("a");
    link.href = "img/cena.png"; // Ruta donde estará la imagen
    link.download = "Invitacion-Cena-Graduacion.png"; // Nombre del archivo descargado
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });

// ==================== FUNCIÓN DE CONFETI ====================
function launchConfetti() {
  // Configuración de colores que coinciden con la invitación
  const colors = ["#1e3a5f", "#d4a574", "#f4d19b", "#2d4a6f"];

  // Primer lanzamiento desde la izquierda
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { x: 0.2, y: 0.6 },
    colors: colors,
  });

  // Segundo lanzamiento desde la derecha
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { x: 0.8, y: 0.6 },
    colors: colors,
  });

  // Tercer lanzamiento desde el centro con un poco de retraso
  setTimeout(() => {
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { x: 0.5, y: 0.5 },
      colors: colors,
    });
  }, 200);
}

function sendToFormspree(data, submitBtn, messageDiv) {
  const formspreeURL = "https://formspree.io/f/xqagrprr";

  fetch(formspreeURL, {
    method: "POST",
    body: JSON.stringify(data),
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  })
    .then((response) => {
      if (response.ok) {
        // Éxito
        messageDiv.textContent =
          "¡Gracias por confirmar tu asistencia! Nos vemos en el evento.";
        messageDiv.className = "rsvp-message success";

        // Lanzar confeti
        launchConfetti();

        // Limpiar el formulario
        document.getElementById("rsvp-form").reset();

        // Guardar en localStorage como respaldo
        const responses = JSON.parse(
          localStorage.getItem("rsvpResponses") || "[]",
        );
        responses.push(data);
        localStorage.setItem("rsvpResponses", JSON.stringify(responses));
      } else {
        // Error del servidor
        messageDiv.textContent =
          "Hubo un error al enviar. Por favor intenta nuevamente.";
        messageDiv.className = "rsvp-message error";
      }

      // Restaurar botón
      submitBtn.disabled = false;
      submitBtn.textContent = "✓ Confirmar Asistencia";

      // Ocultar mensaje después de 5 segundos
      setTimeout(() => {
        messageDiv.className = "rsvp-message";
      }, 5000);
    })
    .catch((error) => {
      console.error("Error:", error);
      messageDiv.textContent =
        "Hubo un error de conexión. Por favor intenta nuevamente.";
      messageDiv.className = "rsvp-message error";

      // Restaurar botón
      submitBtn.disabled = false;
      submitBtn.textContent = "✓ Confirmar Asistencia";

      // Ocultar mensaje después de 5 segundos
      setTimeout(() => {
        messageDiv.className = "rsvp-message";
      }, 5000);
    });
}
