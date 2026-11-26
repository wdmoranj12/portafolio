/**
 * ============================================================================
 * ARCHIVO: js/contact.js
 * RESPONSABILIDAD: Lógica de la página de contacto (contact.html) de Walter Moran.
 * Incluye: Copiar correo, validar formulario y enviar a Mailto y WhatsApp.
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // DATOS CONFIGURADOS CON LA INFORMACIÓN REAL DE WALTER MORAN
  const CONTACT_CONFIG = {
    email: 'waltermoran@hotmail.com',
    whatsappNumber: '593993014617' // Guayaquil, Ecuador (+593 99 3014617) sin '+' ni espacios
  };

  // --------------------------------------------------------------------------
  // 1. COPIAR CORREO ELECTRÓNICO AL PORTAPAPELES
  // --------------------------------------------------------------------------
  const copyEmailBtn = document.getElementById('copy-email-btn');

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const emailToCopy = copyEmailBtn.getAttribute('data-email') || CONTACT_CONFIG.email;
      const originalText = copyEmailBtn.innerHTML;

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(emailToCopy);
        } else {
          // Alternativa compatible para entornos locales o navegadores sin HTTPS
          const tempInput = document.createElement('input');
          tempInput.value = emailToCopy;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
        }

        // Feedback visual en el botón
        copyEmailBtn.textContent = '¡Correo copiado!';
        copyEmailBtn.classList.add('btn-primary');
        copyEmailBtn.classList.remove('btn-outline');

        setTimeout(() => {
          copyEmailBtn.innerHTML = originalText;
          copyEmailBtn.classList.remove('btn-primary');
          copyEmailBtn.classList.add('btn-outline');
        }, 2500);
      } catch (err) {
        console.error('Error al copiar correo:', err);
        showFeedback('No se pudo copiar automáticamente. El correo es: ' + emailToCopy, 'error');
      }
    });
  }

  // --------------------------------------------------------------------------
  // 2. VALIDACIÓN DEL FORMULARIO Y RETROALIMENTACIÓN
  // --------------------------------------------------------------------------
  const form = document.getElementById('contact-form');
  const feedbackEl = document.getElementById('form-feedback');
  const sendWhatsAppBtn = document.getElementById('send-whatsapp-btn');

  // Función para mostrar mensajes en #form-feedback
  function showFeedback(message, type) {
    if (!feedbackEl) return;
    feedbackEl.textContent = message;
    feedbackEl.className = type === 'success' ? 'feedback-success' : 'feedback-error';
    feedbackEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  // Función para limpiar mensajes
  function clearFeedback() {
    if (!feedbackEl) return;
    feedbackEl.textContent = '';
    feedbackEl.className = '';
  }

  // Validador de formato de correo con expresión regular
  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // Validador general de campos
  function validateInputs() {
    const name = document.getElementById('name')?.value.trim();
    const email = document.getElementById('email')?.value.trim();
    const subject = document.getElementById('subject')?.value.trim();
    const message = document.getElementById('message')?.value.trim();

    if (!name) {
      showFeedback('Por favor, ingresa tu nombre completo.', 'error');
      document.getElementById('name')?.focus();
      return null;
    }

    if (!email) {
      showFeedback('Por favor, ingresa tu correo electrónico.', 'error');
      document.getElementById('email')?.focus();
      return null;
    }

    if (!isValidEmail(email)) {
      showFeedback('El correo ingresado no tiene un formato válido (ejemplo: usuario@correo.com).', 'error');
      document.getElementById('email')?.focus();
      return null;
    }

    if (!subject) {
      showFeedback('Por favor, especifica un asunto para tu mensaje.', 'error');
      document.getElementById('subject')?.focus();
      return null;
    }

    if (!message || message.length < 10) {
      showFeedback('Por favor, redacta un mensaje de al menos 10 caracteres.', 'error');
      document.getElementById('message')?.focus();
      return null;
    }

    clearFeedback();
    return { name, email, subject, message };
  }

  // --------------------------------------------------------------------------
  // 3. ENVÍO POR CLIENTE DE CORREO (mailto:)
  // --------------------------------------------------------------------------
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault(); // Evita recarga de página

      const data = validateInputs();
      if (!data) return;

      const bodyText = `Hola Ing. Walter Moran,\n\nMi nombre es: ${data.name}\nCorreo de contacto: ${data.email}\n\nMensaje:\n${data.message}`;
      const mailtoUrl = `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(bodyText)}`;

      showFeedback('Abriendo tu cliente de correo predeterminado...', 'success');

      // Abre el cliente de correo del sistema operativo
      window.location.href = mailtoUrl;
    });
  }

  // --------------------------------------------------------------------------
  // 4. ENVÍO POR WHATSAPP (wa.me)
  // --------------------------------------------------------------------------
  if (sendWhatsAppBtn) {
    sendWhatsAppBtn.addEventListener('click', () => {
      const data = validateInputs();
      if (!data) return;

      const text = `Hola *Ing. Walter Moran*,\nMi nombre es: *${data.name}*.\n*Correo:* ${data.email}\n*Asunto:* ${data.subject}\n\n*Mensaje:*\n${data.message}`;
      const waUrl = `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;

      showFeedback('Redirigiendo a WhatsApp...', 'success');

      // Abre WhatsApp Web o la App en una pestaña nueva
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }
});
