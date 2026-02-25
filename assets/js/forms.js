/* Form and reservation behaviors with accessible inline validation. */
(function () {
  function setFieldError(field, message) {
    const error = field.parentElement.querySelector('.error-text');
    if (error) {
      error.textContent = message;
      error.hidden = !message;
    }
    field.setAttribute('aria-invalid', String(Boolean(message)));
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function bindContactForm() {
    const form = document.querySelector('[data-contact-form]');
    if (!form) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      let hasError = false;

      const name = form.elements.name;
      const email = form.elements.email;
      const message = form.elements.message;

      setFieldError(name, name.value.trim() ? '' : 'Please enter your full name.');
      setFieldError(email, isValidEmail(email.value.trim()) ? '' : 'Please enter a valid email address.');
      setFieldError(message, message.value.trim().length >= 20 ? '' : 'Please include at least 20 characters.');

      hasError = [name, email, message].some((field) => field.getAttribute('aria-invalid') === 'true');
      const status = form.querySelector('[data-form-status]');
      if (hasError) {
        status.textContent = 'Please correct the highlighted fields.';
        return;
      }

      status.textContent = 'Thank you. Your message has been sent successfully.';
      form.reset();
    });
  }

  function bindReservationFlow() {
    const form = document.querySelector('[data-reservation-form]');
    if (!form) return;

    const stepItems = Array.from(document.querySelectorAll('[data-step]'));
    const nextBtn = form.querySelector('[data-next-step]');
    const prevBtn = form.querySelector('[data-prev-step]');
    const submitBtn = form.querySelector('[data-submit-reservation]');
    const summary = form.querySelector('[data-reservation-summary]');
    let currentStep = 0;

    function updateStepView() {
      stepItems.forEach((step, idx) => {
        step.hidden = idx !== currentStep;
      });
      prevBtn.hidden = currentStep === 0;
      nextBtn.hidden = currentStep === stepItems.length - 1;
      submitBtn.hidden = currentStep !== stepItems.length - 1;
    }

    function updateSummary() {
      const room = form.elements.room.value;
      const guests = form.elements.guests.value;
      const checkIn = form.elements.checkIn.value;
      const checkOut = form.elements.checkOut.value;
      summary.textContent = `Stay: ${checkIn || '-'} to ${checkOut || '-'} · Guests: ${guests || '-'} · Room: ${room || '-'}`;
    }

    function validateDates() {
      const checkIn = form.elements.checkIn.value;
      const checkOut = form.elements.checkOut.value;
      if (!checkIn || !checkOut || checkOut <= checkIn) {
        const status = form.querySelector('[data-reservation-status]');
        status.textContent = 'Check-out date must be after check-in date.';
        return false;
      }
      return true;
    }

    nextBtn.addEventListener('click', () => {
      if (currentStep === 0 && !validateDates()) return;
      currentStep += 1;
      updateSummary();
      updateStepView();
    });

    prevBtn.addEventListener('click', () => {
      currentStep -= 1;
      updateStepView();
    });

    form.addEventListener('change', updateSummary);

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const status = form.querySelector('[data-reservation-status]');
      if (!isValidEmail(form.elements.email.value.trim())) {
        status.textContent = 'Please enter a valid email address.';
        return;
      }
      status.textContent = 'Thank you — your reservation request has been received. We will contact you shortly.';
      form.reset();
      currentStep = 0;
      updateSummary();
      updateStepView();
    });

    updateSummary();
    updateStepView();
  }

  document.addEventListener('DOMContentLoaded', () => {
    bindContactForm();
    bindReservationFlow();
  });
})();
