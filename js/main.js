// AESTHÉ — small progressive enhancements (menu, testimonials slider, demo forms).
(() => {
  // Mobile menu
  const burger = document.querySelector('.topbar__burger');
  const menu = document.getElementById('mobile-menu');
  if (burger && menu) {
    const close = menu.querySelector('.mobile-menu__close');
    const setOpen = (open) => {
      menu.hidden = !open;
      burger.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
      (open ? close : burger).focus();
    };
    burger.addEventListener('click', () => setOpen(true));
    close.addEventListener('click', () => setOpen(false));
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) setOpen(false); });
    matchMedia('(min-width: 1201px)').addEventListener('change', (e) => { if (e.matches && !menu.hidden) setOpen(false); });
  }

  // Testimonials slider
  document.querySelectorAll('[data-slider]').forEach((slider) => {
    const track = slider.querySelector('.slider__track');
    const prev = slider.querySelector('.slider__arrow--prev');
    const next = slider.querySelector('.slider__arrow--next');
    const step = () => {
      const card = track.querySelector('.review');
      return card ? card.getBoundingClientRect().width + 24 : track.clientWidth;
    };
    const update = () => {
      const max = track.scrollWidth - track.clientWidth - 2;
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max;
    };
    prev.addEventListener('click', () => track.scrollBy({ left: -step() }));
    next.addEventListener('click', () => track.scrollBy({ left: step() }));
    track.addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    update();
  });

  // Demo forms (no backend): validate and confirm.
  document.querySelectorAll('[data-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = form.querySelector('.form-status');
      if (!form.checkValidity()) { form.reportValidity(); return; }
      if (status) status.textContent = 'Thank you! We will get back to you soon.';
      form.reset();
    });
  });
})();
