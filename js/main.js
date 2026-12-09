/* ============================================================
   QUICKMATCH — Interactions: nav, reveal, counters, form, modal
   ============================================================ */
(function () {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  /* ---------- Sticky nav state ---------- */
  const nav = $('#nav');
  const hero = $('#home');
  function onScroll() {
    const threshold = hero ? Math.min(hero.offsetHeight - 120, 160) : 120;
    nav.classList.toggle('scrolled', window.scrollY > threshold);
    $('#toTop').classList.toggle('show', window.scrollY > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  const toggle = $('#navToggle');
  const menu = $('#navMenu');
  const backdrop = $('#navBackdrop');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    toggle.classList.toggle('active', open);
    backdrop.classList.toggle('show', open);
    toggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
  }
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  backdrop.addEventListener('click', () => setMenu(false));
  $$('.nav__link').forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* ---------- Active link on scroll (scrollspy) ---------- */
  const sections = ['home', 'about', 'services', 'solutions', 'payments', 'insights', 'contact']
    .map(id => document.getElementById(id)).filter(Boolean);
  const linkFor = id => $(`.nav__link[href="#${id}"]`);
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((ents) => {
      ents.forEach(e => {
        if (e.isIntersecting) {
          $$('.nav__link').forEach(l => l.classList.remove('is-active'));
          const link = linkFor(e.target.id);
          if (link) link.classList.add('is-active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => spy.observe(s));
  }

  /* ---------- Reveal on scroll ---------- */
  const reveals = $$('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const ro = new IntersectionObserver((ents, obs) => {
      ents.forEach((e, i) => {
        if (e.isIntersecting) {
          const sibs = Array.from(e.target.parentElement.querySelectorAll(':scope > [data-reveal]'));
          const idx = sibs.indexOf(e.target);
          e.target.style.transitionDelay = (Math.max(0, idx) * 90) + 'ms';
          e.target.classList.add('in');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(r => ro.observe(r));
  } else {
    reveals.forEach(r => r.classList.add('in'));
  }

  /* ---------- Animated counters ---------- */
  function animateCount(node) {
    const target = parseFloat(node.dataset.count);
    const decimals = parseInt(node.dataset.decimals || '0', 10);
    const suffix = node.dataset.suffix || '';
    const dur = 1600;
    const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = target * eased;
      node.textContent = val.toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
      if (p < 1) requestAnimationFrame(tick);
      else node.textContent = target.toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
    }
    requestAnimationFrame(tick);
  }
  const counters = $$('[data-count]');
  if ('IntersectionObserver' in window) {
    const co = new IntersectionObserver((ents, obs) => {
      ents.forEach(e => { if (e.isIntersecting) { animateCount(e.target); obs.unobserve(e.target); } });
    }, { threshold: 0.5 });
    counters.forEach(c => co.observe(c));
  } else counters.forEach(animateCount);

  /* ---------- Contact form validation ---------- */
  const form = $('#contactForm');
  if (form) {
    const success = $('#formSuccess');
    const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    const isPhone = v => v.replace(/[^\d]/g, '').length >= 7;

    function validateField(field) {
      const input = field.querySelector('input, textarea');
      let ok = input.value.trim().length > 0;
      if (ok && input.type === 'email') ok = isEmail(input.value.trim());
      if (ok && input.type === 'tel') ok = isPhone(input.value.trim());
      field.classList.toggle('invalid', !ok);
      return ok;
    }
    $$('.field', form).forEach(field => {
      const input = field.querySelector('input, textarea');
      if (input) input.addEventListener('input', () => { if (field.classList.contains('invalid')) validateField(field); });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      $$('.field', form).forEach(field => { if (!validateField(field)) valid = false; });
      if (!valid) { success.hidden = true; return; }
      success.hidden = false;
      form.querySelectorAll('input, textarea').forEach(i => i.value = '');
      $$('.field', form).forEach(f => f.classList.remove('invalid'));
      success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => { success.hidden = true; }, 8000);
    });
  }

  /* ---------- Back to top ---------- */
  $('#toTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- Legal modal ---------- */
  const modal = $('#legalModal');
  const modalTitle = $('#modalTitle');
  const modalBody = $('#modalBody');
  const content = {
    privacy: {
      title: 'Privacy Policy',
      html: `<p><em>This is a sample privacy policy and should be reviewed and customised with your legal advisor before publishing.</em></p>
        <h4>1. Information We Collect</h4><p>Quickmatch may collect information you provide directly, such as your name, email, phone number and message, when you contact us through this website.</p>
        <h4>2. How We Use Information</h4><p>We use the information to respond to enquiries, provide our services, and improve your experience with Quickmatch.</p>
        <h4>3. Data Protection</h4><p>We apply reasonable measures to protect the information shared with us against unauthorised access or disclosure.</p>
        <h4>4. Contact</h4><p>For any privacy-related questions, please contact us at quickmatch09@gmail.com.</p>`
    },
    terms: {
      title: 'Terms & Conditions',
      html: `<p><em>This is a sample terms document and should be reviewed and customised with your legal advisor before publishing.</em></p>
        <h4>1. Use of Website</h4><p>By accessing this website you agree to use it for lawful purposes and in a manner that does not infringe the rights of others.</p>
        <h4>2. Services</h4><p>Information presented on this site is for general purposes. Service capabilities and availability may vary and are subject to confirmation.</p>
        <h4>3. Intellectual Property</h4><p>The Quickmatch name, logo and content are the property of Quickmatch and may not be reproduced without permission.</p>
        <h4>4. Contact</h4><p>For questions regarding these terms, please contact quickmatch09@gmail.com.</p>`
    }
  };
  $$('[data-modal]').forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const c = content[a.dataset.modal];
      if (!c) return;
      modalTitle.textContent = c.title;
      modalBody.innerHTML = c.html;
      modal.hidden = false;
      document.body.classList.add('menu-open');
    });
  });
  $$('[data-close]', modal).forEach(b => b.addEventListener('click', () => { modal.hidden = true; document.body.classList.remove('menu-open'); }));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) { modal.hidden = true; document.body.classList.remove('menu-open'); } });

  /* ---------- Year in footer (keep 2026 per brand) ---------- */
})();
