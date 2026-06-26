/* MIKE'S PRO KITCHENS — interactions */
(function () {
  'use strict';
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));

  /* ---------- Sticky header ---------- */
  const header = $('.site-header');
  const onScroll = () => header.classList.toggle('is-stuck', window.scrollY > 60);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  const toggle = $('.nav-toggle'), menu = $('.mobile-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => menu.classList.add('open'));
    $('.mm-close', menu)?.addEventListener('click', () => menu.classList.remove('open'));
    $$('.mobile-menu a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));
  }

  /* ---------- Hero slider ---------- */
  const hero = $('.hero');
  if (hero && $$('.hero-slide', hero).length) {
    const slides = $$('.hero-slide', hero);
    const dots = $$('.hero-dots button', hero);
    const cur = $('.hero-count b', hero);
    let i = 0, timer;
    const go = (n) => {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle('active', k === i));
      dots.forEach((d, k) => d.classList.toggle('active', k === i));
      if (cur) cur.textContent = String(i + 1).padStart(2, '0');
    };
    const next = () => go(i + 1), prev = () => go(i - 1);
    const reset = () => { clearInterval(timer); timer = setInterval(next, 6500); };
    $('.hero-next', hero)?.addEventListener('click', () => { next(); reset(); });
    $('.hero-prev', hero)?.addEventListener('click', () => { prev(); reset(); });
    dots.forEach((d, k) => d.addEventListener('click', () => { go(k); reset(); }));
    go(0); reset();
  }

  /* ---------- Category switcher ---------- */
  $$('.cat-item').forEach(item => {
    item.addEventListener('mouseenter', () => activateCat(item));
    item.addEventListener('click', () => activateCat(item));
  });
  function activateCat(item) {
    const id = item.dataset.cat;
    $$('.cat-item').forEach(x => x.classList.toggle('active', x === item));
    $$('.cat-media .pane').forEach(p => p.classList.toggle('active', p.dataset.cat === id));
  }

  /* ---------- Testimonials slider ---------- */
  const q = $('.quotes');
  if (q) {
    const qs = $$('.qslide', q);
    let j = 0, qt;
    const qgo = (n) => { j = (n + qs.length) % qs.length; qs.forEach((s, k) => s.classList.toggle('active', k === j)); };
    const qreset = () => { clearInterval(qt); qt = setInterval(() => qgo(j + 1), 6000); };
    $('.q-next', q)?.addEventListener('click', () => { qgo(j + 1); qreset(); });
    $('.q-prev', q)?.addEventListener('click', () => { qgo(j - 1); qreset(); });
    qgo(0); qreset();
  }

  /* ---------- Scroll reveals ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  $$('.reveal').forEach(el => io.observe(el));

  /* ---------- Count-up stats ---------- */
  const counted = new Set();
  const cio = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting && !counted.has(e.target)) {
        counted.add(e.target);
        const el = e.target, target = parseFloat(el.dataset.count), suf = el.dataset.suffix || '';
        const dur = 1600, t0 = performance.now();
        const tick = (now) => {
          const p = Math.min((now - t0) / dur, 1), ease = 1 - Math.pow(1 - p, 3);
          el.textContent = (Number.isInteger(target) ? Math.round(target * ease) : (target * ease).toFixed(1)) + suf;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    });
  }, { threshold: 0.5 });
  $$('[data-count]').forEach(el => cio.observe(el));

  /* ---------- Forms (demo handling) ---------- */
  $$('form[data-demo]').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const note = $('.form-note', form);
      const btn = $('button[type=submit], .btn', form);
      if (btn) { btn.disabled = true; btn.dataset.label = btn.textContent; btn.textContent = 'Sending…'; }
      setTimeout(() => {
        if (note) { note.classList.add('ok'); note.textContent = form.dataset.success || 'Thank you — we\'ll be in touch within one working day.'; }
        form.reset();
        if (btn) { btn.disabled = false; btn.textContent = btn.dataset.label; }
      }, 900);
    });
  });

  /* ---------- Year ---------- */
  $$('.js-year').forEach(el => { el.textContent = new Date().getFullYear(); });
})();
