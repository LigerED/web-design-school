document.addEventListener('DOMContentLoaded', () => {
  const burgerOpen = document.getElementById('burgerOpen');
  const burgerClose = document.getElementById('burgerClose');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  const langButtons = document.querySelectorAll('.lang-btn');
  const enrollForm = document.getElementById('enrollForm');
  const phoneInput = document.getElementById('phoneInput');
  const courseSelect = document.getElementById('courseSelect');
  const formStatus = document.getElementById('formStatus');

  function setMenuState(isOpen) {
    if (!mobileMenu || !burgerOpen) return;
    mobileMenu.classList.toggle('is-open', isOpen);
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    burgerOpen.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  burgerOpen?.addEventListener('click', () => setMenuState(true));
  burgerClose?.addEventListener('click', () => setMenuState(false));

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => setMenuState(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileMenu?.classList.contains('is-open')) {
      setMenuState(false);
    }
  });

  // Переключатель языка ENG | RU
  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedLang = btn.dataset.lang;
      langButtons.forEach((item) => {
        item.classList.toggle('is-active', item.dataset.lang === selectedLang);
      });
      document.documentElement.lang = selectedLang === 'eng' ? 'en' : 'ru';
    });
  });

  // Обработка формы записи на курс
  enrollForm?.addEventListener('submit', (event) => {
    event.preventDefault();

    const phone = phoneInput?.value.trim() || '';
    const course = courseSelect?.value || '';

    if (phone.length < 6) {
      formStatus.textContent = 'Введите корректный номер телефона.';
      phoneInput?.focus();
      return;
    }

    if (!course) {
      formStatus.textContent = 'Выберите курс из списка.';
      courseSelect?.focus();
      return;
    }

    formStatus.textContent = 'Заявка отправлена! Мы свяжемся с вами в ближайшее время.';
    enrollForm.reset();
  });
});