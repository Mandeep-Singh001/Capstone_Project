// assets/js/header.js
(() => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-nav');
  const header = document.querySelector('.site-header');
  if (!toggle || !nav || !header) return;

  // 1) Measure header height and store in a CSS var
  const setHeaderHeightVar = () => {
    const h = header.offsetHeight || 68;
    document.documentElement.style.setProperty('--header-h', h + 'px');
  };
  setHeaderHeightVar();
  window.addEventListener('resize', setHeaderHeightVar);

  const open = () => {
    nav.classList.add('open');
    toggle.classList.add('open');
    document.body.classList.add('no-scroll');
    toggle.setAttribute('aria-expanded', 'true');
  };

  const close = () => {
    nav.classList.remove('open');
    toggle.classList.remove('open');
    document.body.classList.remove('no-scroll');
    toggle.setAttribute('aria-expanded', 'false');
  };

  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    expanded ? close() : open();
  });

  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) close();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });

  document.addEventListener('click', (e) => {
    if (!nav.classList.contains('open')) return;
    if (!e.target.closest('#primary-nav') && !e.target.closest('.nav-toggle')) close();
  });
})();
