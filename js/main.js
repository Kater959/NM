/* ==========================================================================
   НУЖНЫЕ МАШИНЫ — main.js
   ========================================================================== */

const EMAIL = 'necessarymachines@gmail.com';

// --- DOM refs ---
const siteHeader = document.getElementById('siteHeader');
const burger = document.querySelector('.burger');
const mobileNav = document.getElementById('mobileNav');
const machineGrid = document.getElementById('machineGrid');
const filterButtons = document.querySelectorAll('.filter');
const hero = document.getElementById('hero');
const heroVisual = document.getElementById('heroVisual');
const selectionForm = document.getElementById('selectionForm');
const requestForm = document.getElementById('requestForm');

let machines = [];
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = () => window.innerWidth < 768;

// --- Sticky header ---
function initHeader() {
  const onScroll = () => {
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

// --- Mobile menu ---
function initMobileNav() {
  if (!burger || !mobileNav) return;

  burger.addEventListener('click', () => {
    const open = burger.classList.toggle('is-open');
    mobileNav.classList.toggle('is-open', open);
    mobileNav.hidden = !open;
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  });

  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('is-open');
      mobileNav.classList.remove('is-open');
      mobileNav.hidden = true;
      burger.setAttribute('aria-expanded', 'false');
    });
  });
}

// --- Hero parallax ---
function initHeroParallax() {
  if (!hero || prefersReducedMotion || isMobile()) return;

  const layers = {
    concrete: hero.querySelector('.hero-layer--concrete'),
    grid: hero.querySelector('.hero-layer--grid'),
    dust: hero.querySelector('.hero-layer--dust'),
    metal1: hero.querySelector('.hero-layer--metal-line-1'),
    metal2: hero.querySelector('.hero-layer--metal-line-2'),
    red1: hero.querySelector('.hero-layer--red-line-1'),
    red2: hero.querySelector('.hero-layer--red-line-2'),
    red3: hero.querySelector('.hero-layer--red-line-3'),
    machine: hero.querySelector('.hero-layer--machine'),
  };

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  });

  hero.addEventListener('mouseleave', () => {
    targetX = 0;
    targetY = 0;
  });

  function animate() {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;

    const cx = currentX;
    const cy = currentY;

    if (layers.concrete) {
      layers.concrete.style.transform = `translate3d(${cx * 4}px, ${cy * 4}px, 0)`;
    }
    if (layers.grid) {
      layers.grid.style.transform = `translate3d(${cx * 12}px, ${cy * 12}px, 0)`;
    }
    if (layers.dust) {
      layers.dust.style.transform = `translate3d(${cx * 8}px, ${cy * 8}px, 0)`;
    }
    if (layers.metal1) {
      layers.metal1.style.transform = `rotate(-2deg) translate3d(${cx * 18}px, ${cy * 10}px, 0)`;
    }
    if (layers.metal2) {
      layers.metal2.style.transform = `rotate(1.5deg) translate3d(${cx * 14}px, ${cy * 8}px, 0)`;
    }
    if (layers.red1) {
      layers.red1.style.transform = `rotate(-35deg) translate3d(${cx * 28}px, ${cy * 16}px, 0)`;
    }
    if (layers.red2) {
      layers.red2.style.transform = `rotate(25deg) translate3d(${cx * 22}px, ${cy * 12}px, 0)`;
    }
    if (layers.red3) {
      layers.red3.style.transform = `rotate(-20deg) translate3d(${cx * 16}px, ${cy * 10}px, 0)`;
    }
    if (layers.machine) {
      layers.machine.style.transform = `translate3d(${cx * 20}px, ${cy * 14}px, 0) rotateY(${cx * 3}deg) rotateX(${-cy * 2}deg)`;
    }

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
}

// --- Scroll reveal ---
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  reveals.forEach((el) => observer.observe(el));
}

// --- Magnetic buttons ---
function initMagneticButtons() {
  if (prefersReducedMotion || isMobile()) return;

  document.querySelectorAll('.btn--magnetic').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

// --- Smooth anchor scroll offset for fixed header ---
function initAnchorScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  });
}

// --- Catalog ---
function renderMachines(category = 'all') {
  const filtered = category === 'all'
    ? machines
    : machines.filter((m) => m.category === category);

  if (!filtered.length) {
    machineGrid.innerHTML = `
      <article class="machine-card reveal is-visible">
        <div class="machine-card__body">
          <h3>Нет моделей в этой категории</h3>
          <p>Оставьте заявку — подберём технику под задачу.</p>
          <a class="btn btn--primary" href="#request" style="margin-top:16px">Оставить заявку</a>
        </div>
      </article>`;
    return;
  }

  machineGrid.innerHTML = filtered.map((machine) => `
    <article class="machine-card reveal">
      <div class="machine-card__image">
        <span class="machine-card__placeholder">${machine.category}</span>
      </div>
      <div class="machine-card__body">
        <div class="machine-card__top">
          <span class="badge">${machine.category}</span>
          <span class="machine-card__price">${machine.price}</span>
        </div>
        <h3>${machine.title}</h3>
        <p>${machine.description}</p>
        <span class="badge badge--status">${machine.status}</span>
        <ul class="specs">
          ${machine.specs.map((s) => `<li>${s}</li>`).join('')}
          <li>${machine.condition}</li>
          <li>${machine.warranty}</li>
          <li>Характеристики уточняются</li>
        </ul>
        <div class="machine-card__actions">
          <a class="btn btn--primary" href="#request" data-model="${machine.title}" data-action="price">Запросить цену</a>
          <a class="btn btn--secondary" href="#request" data-model="${machine.title}" data-action="analog">Подобрать аналог</a>
        </div>
      </div>
    </article>
  `).join('');

  initScrollReveal();
}

async function loadMachines() {
  try {
    const response = await fetch('data/machines.json');
    if (!response.ok) throw new Error('Не удалось загрузить каталог');
    machines = await response.json();
    renderMachines();
  } catch (error) {
    machineGrid.innerHTML = `
      <article class="machine-card reveal is-visible">
        <div class="machine-card__body">
          <h3>Каталог временно не загрузился</h3>
          <p>Откройте сайт через локальный сервер: <code>python3 -m http.server 8000</code></p>
          <a class="btn btn--primary" href="#request" style="margin-top:16px">Оставить заявку</a>
        </div>
      </article>`;
    console.error(error);
  }
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('is-active'));
    button.classList.add('is-active');
    renderMachines(button.dataset.filter);
  });
});

// Category card filter links
document.querySelectorAll('.category-card__link[data-filter]').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const filter = link.dataset.filter;
    filterButtons.forEach((b) => {
      b.classList.toggle('is-active', b.dataset.filter === filter);
    });
    renderMachines(filter);
    document.getElementById('catalog').scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  });
});

// Machine card prefill
document.addEventListener('click', (e) => {
  const link = e.target.closest('[data-model]');
  if (!link) return;

  const form = document.getElementById('requestForm');
  if (!form) return;

  const categorySelect = form.querySelector('[name="category"]');
  const taskTextarea = form.querySelector('[name="task"]');
  const model = link.dataset.model;
  const action = link.dataset.action;

  if (categorySelect) {
    if (model.includes('Мини-экскаватор')) categorySelect.value = 'Мини-экскаватор';
    else if (model.includes('Гусеничный')) categorySelect.value = 'Гусеничный экскаватор';
    else if (model.includes('Мини-погрузчик')) categorySelect.value = 'Мини-погрузчик';
  }

  if (taskTextarea) {
    const prefix = action === 'analog'
      ? `Нужен аналог для: ${model}. `
      : `Интересует: ${model}. `;
    taskTextarea.value = `${prefix}Прошу уточнить цену, наличие и условия поставки.`;
  }
});

// --- Form validation & mailto ---
function validatePhone(value) {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 9;
}

function validateContact(value) {
  if (!value.trim()) return false;
  if (value.includes('@')) return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  return validatePhone(value);
}

function showFieldError(input, message) {
  const label = input.closest('label');
  const errorEl = label?.querySelector('.field-error');
  input.classList.add('is-invalid');
  if (errorEl) errorEl.textContent = message;
}

function clearFieldError(input) {
  const label = input.closest('label');
  const errorEl = label?.querySelector('.field-error');
  input.classList.remove('is-invalid');
  if (errorEl) errorEl.textContent = '';
}

function clearFormErrors(form) {
  form.querySelectorAll('.is-invalid').forEach((el) => el.classList.remove('is-invalid'));
  form.querySelectorAll('.field-error').forEach((el) => { el.textContent = ''; });
}

function sendMailto(subject, body) {
  const url = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = url;
}

function handleFormSubmit(form, buildData) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearFormErrors(form);

    const data = buildData(form);
    let valid = true;

    form.querySelectorAll('[required]').forEach((field) => {
      if (!field.value.trim()) {
        showFieldError(field, 'Заполните это поле');
        valid = false;
      }
    });

    const phoneField = form.querySelector('[name="phone"]');
    if (phoneField && phoneField.value.trim() && !validatePhone(phoneField.value)) {
      showFieldError(phoneField, 'Укажите корректный номер телефона');
      valid = false;
    }

    const contactField = form.querySelector('[name="contact"]');
    if (contactField && contactField.value.trim() && !validateContact(contactField.value)) {
      showFieldError(contactField, 'Укажите телефон или email');
      valid = false;
    }

    if (!valid) {
      const firstInvalid = form.querySelector('.is-invalid');
      firstInvalid?.focus();
      return;
    }

    const { subject, body } = data;
    sendMailto(subject, body);

    const successEl = form.querySelector('.form-success');
    if (successEl) {
      successEl.hidden = false;
      setTimeout(() => { successEl.hidden = true; }, 5000);
    }
  });

  form.querySelectorAll('input, select, textarea').forEach((field) => {
    field.addEventListener('input', () => clearFieldError(field));
    field.addEventListener('change', () => clearFieldError(field));
  });
}

if (selectionForm) {
  handleFormSubmit(selectionForm, (form) => {
    const fd = new FormData(form);
    const body = [
      'Заявка на подбор техники',
      '',
      `Задача: ${fd.get('task_type')}`,
      `Объект: ${fd.get('location')}`,
      `Срок: ${fd.get('urgency')}`,
      `Контакт: ${fd.get('contact')}`,
      `Комментарий: ${fd.get('comment') || '—'}`,
    ].join('\n');
    return { subject: 'Подбор техники — Нужные Машины', body };
  });
}

if (requestForm) {
  handleFormSubmit(requestForm, (form) => {
    const fd = new FormData(form);
    const body = [
      'Заявка на цену и наличие',
      '',
      `Имя: ${fd.get('name')}`,
      `Телефон: ${fd.get('phone')}`,
      `Категория: ${fd.get('category')}`,
      `Задача: ${fd.get('task') || '—'}`,
    ].join('\n');
    return { subject: 'Запрос цены — Нужные Машины', body };
  });
}

// --- Init ---
initHeader();
initMobileNav();
initHeroParallax();
initScrollReveal();
initMagneticButtons();
initAnchorScroll();
loadMachines();
