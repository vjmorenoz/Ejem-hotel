/* Shared UI logic for navigation, dynamic sections and reveal animations. */
(function () {
  const data = window.NAUTILUS_DATA;

  function setContactLinks() {
    if (!data) return;
    document.querySelectorAll('[data-phone-text]').forEach((el) => (el.textContent = data.contact.phoneDisplay));
    document.querySelectorAll('[data-phone-link]').forEach((el) => (el.href = `tel:${data.contact.phoneLink}`));
    document.querySelectorAll('[data-whatsapp-text]').forEach((el) => (el.textContent = data.contact.whatsappDisplay));
    document.querySelectorAll('[data-whatsapp-link]').forEach((el) => (el.href = `https://wa.me/${data.contact.whatsappLink}`));
    document.querySelectorAll('[data-email]').forEach((el) => {
      el.textContent = data.contact.email;
      el.href = `mailto:${data.contact.email}`;
    });
    document.querySelectorAll('[data-address]').forEach((el) => (el.textContent = data.contact.address));
  }

  function setActiveNav() {
    const page = document.body.dataset.page;
    document.querySelectorAll('[data-nav]').forEach((link) => {
      if (link.dataset.nav === page) link.setAttribute('aria-current', 'page');
    });
  }

  function toggleMobileMenu() {
    const button = document.querySelector('[data-menu-toggle]');
    const menu = document.querySelector('[data-mobile-menu]');
    if (!button || !menu) return;
    button.addEventListener('click', () => {
      const expanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!expanded));
      menu.hidden = expanded;
    });
  }

  function renderCards(containerSelector, items, cardTemplate) {
    const container = document.querySelector(containerSelector);
    if (!container || !items || !items.length) return;
    container.innerHTML = items.map(cardTemplate).join('');
  }

  function renderHomeModules() {
    renderCards('[data-featured-rooms]', data.rooms, (room) => `
      <article class="card reveal">
        <img src="${room.image}" alt="${room.name}" loading="lazy" width="600" height="400">
        <div class="card-body">
          <p class="eyebrow">From $${room.priceFrom}/night</p>
          <h3>${room.name}</h3>
          <p>${room.bed} · ${room.capacity} · ${room.view}</p>
          <p>${room.description}</p>
          <a class="link" href="reservation.html">Book this room</a>
        </div>
      </article>
    `);

    renderCards('[data-services-grid]', data.services, (service) => `
      <article class="tile reveal">
        <h3>${service.title}</h3>
        <p>${service.description}</p>
      </article>
    `);

    renderCards('[data-testimonials]', data.testimonials, (item) => `
      <blockquote class="quote reveal">
        <p>“${item.quote}”</p>
        <cite>${item.author}</cite>
      </blockquote>
    `);

    renderCards('[data-gallery-preview]', data.gallery.slice(0, 6), (image, idx) => `
      <img class="reveal" src="${image}" alt="Nautilus gallery preview ${idx + 1}" loading="lazy" width="400" height="260">
    `);
  }

  function renderRoomsPage() {
    renderCards('[data-rooms-grid]', data.rooms, (room) => `
      <article class="card reveal">
        <img src="${room.image}" alt="${room.name}" loading="lazy" width="600" height="400">
        <div class="card-body">
          <p class="eyebrow">From $${room.priceFrom}/night</p>
          <h2>${room.name}</h2>
          <p>${room.size} · ${room.bed} · ${room.capacity} · ${room.view}</p>
          <p>${room.description}</p>
          <div class="button-row">
            <a class="btn btn-primary" href="reservation.html">Book This Room</a>
            <a class="btn btn-ghost" data-whatsapp-link href="#">Ask on WhatsApp</a>
          </div>
        </div>
      </article>
    `);
  }

  function renderServicesPage() {
    renderCards('[data-services-list]', data.services, (service) => `
      <article class="tile reveal">
        <h2>${service.title}</h2>
        <p>${service.description}</p>
        <a class="link" href="contact.html">Reserve Service</a>
      </article>
    `);
  }

  function renderGalleryPage() {
    renderCards('[data-gallery-grid]', data.gallery, (image, idx) => `
      <img class="reveal" src="${image}" alt="Nautilus gallery image ${idx + 1}" loading="lazy" width="500" height="340">
    `);
  }

  function setupFaq() {
    document.querySelectorAll('.faq-item button').forEach((btn) => {
      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!expanded));
        const panel = document.getElementById(btn.getAttribute('aria-controls'));
        if (panel) panel.hidden = expanded;
      });
    });
  }

  function setupRevealAnimations() {
    const revealItems = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || !revealItems.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((el) => io.observe(el));
  }

  function setupFooterYear() {
    document.querySelectorAll('[data-year]').forEach((el) => {
      el.textContent = String(new Date().getFullYear());
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    setContactLinks();
    setActiveNav();
    toggleMobileMenu();
    renderHomeModules();
    renderRoomsPage();
    renderServicesPage();
    renderGalleryPage();
    setupFaq();
    setupRevealAnimations();
    setupFooterYear();
  });
})();
