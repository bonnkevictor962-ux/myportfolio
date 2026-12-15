/* =========================================================
   Bonnke Adama Victor | Portfolio landing page behaviour
   Plain JavaScript, no libraries.
   ========================================================= */
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Nav: scrolled state + mobile menu ---------- */
  const nav = document.getElementById('nav');
  const navLinks = document.getElementById('navLinks');
  const navToggle = document.getElementById('navToggle');

  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 30);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const closeMenu = () => {
    navLinks.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  };
  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  /* ---------- Highlight the active nav link ---------- */
  const sections = ['home', 'about', 'works', 'process', 'contact']
    .map(id => document.getElementById(id))
    .filter(Boolean);
  const links = [...navLinks.querySelectorAll('a')];

  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === '#' + entry.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => spy.observe(s));

  /* ---------- Reveal on scroll (with small stagger) ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  revealEls.forEach((el, i) => {
    if (!el.style.getPropertyValue('--d')) {
      // stagger only the hero text so it cascades on load
      if (el.closest('.hero')) el.style.setProperty('--d', (0.5 + (i % 8) * 0.12) + 's');
    }
  });

  const revealer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealer.observe(el));

  /* ---------- Animated counters ---------- */
  const counters = document.querySelectorAll('[data-count]');
  const runCounter = el => {
    const target = Number(el.dataset.count);
    if (reduceMotion) { el.textContent = target; return; }
    const duration = 1600;
    const start = performance.now();
    const tick = now => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(target * eased);
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const countObs = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { runCounter(entry.target); obs.unobserve(entry.target); }
    });
  }, { threshold: 0.6 });
  counters.forEach(c => countObs.observe(c));

  /* ---------- Hero parallax (mouse on desktop) ---------- */
  const hero = document.getElementById('home');
  const photo = document.getElementById('heroPhoto');
  const bgText = document.querySelector('.hero__bg span');

  if (!reduceMotion && window.matchMedia('(hover: hover)').matches) {
    hero.addEventListener('mousemove', e => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;   // -1 to 1
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      photo.style.transform = `translate(${x * 14}px, ${y * 8}px)`;
      bgText.style.transform = `translate(${x * -22}px, ${y * -10}px)`;
    });
    hero.addEventListener('mouseleave', () => {
      photo.style.transform = '';
      bgText.style.transform = '';
    });
  }

  /* ---------- Hero scroll parallax (all devices) ---------- */
  if (!reduceMotion) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y > window.innerHeight) return;
      document.querySelector('.hero__bg').style.transform = `translateY(${y * 0.25}px)`;
    }, { passive: true });
  }
})();
