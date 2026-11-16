'use strict';

(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const bar = $('#bar');
  const hero = $('.hero');
  const scenes = $$('[data-scene]');
  const saisons = $('.saisons');
  const frames = $$('.saison');
  const facts = $$('.fact');
  const dots = $$('.saisons-dots li');
  const drifts = $$('[data-drift]');

  /* ---------- Défilement : progression de chaque scène dans --p ---------- */

  function onScroll() {
    const vh = innerHeight;
    for (const s of scenes) {
      const r = s.getBoundingClientRect();
      const run = Math.max(1, r.height - vh);
      const p = s.classList.contains('medaille') ? clamp((vh - r.top) / (vh + r.height)) : clamp(-r.top / run);
      s.style.setProperty('--p', p.toFixed(4));
      if (s === saisons) paintSaisons(p);
    }
    for (const el of drifts) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) continue;
      const c = (r.top + r.height / 2 - vh / 2) / vh;
      const target = el.tagName === 'IMG' ? el : el.firstElementChild;
      target.style.transform = `translateY(${(c * -6).toFixed(2)}%) scale(${el.tagName === 'IMG' ? 1 : 1.12})`;
    }
    bar.classList.toggle('is-solid', hero.getBoundingClientRect().bottom < 80);
  }

  // Trois saisons : chaque image se dévoile par le bas, son chiffre s'affiche au milieu de sa plage.
  function paintSaisons(p) {
    const seg = p * 3;
    frames.forEach((f, i) => {
      if (i) f.style.setProperty('--r', clamp((seg - i + .35) / .5).toFixed(4));
      f.style.setProperty('--z', clamp(seg - i).toFixed(4));
    });
    facts.forEach((f, i) => {
      const d = Math.abs(seg - (i + .5));
      const v = i === 0 && seg < .5 ? 1 : i === 2 && seg > 2.5 ? 1 : clamp(1 - (d - .28) / .2);
      f.style.setProperty('--f', v.toFixed(3));
    });
    const cur = Math.min(2, Math.floor(seg));
    dots.forEach((d, i) => d.classList.toggle('on', i === cur));
  }

  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { onScroll(); ticking = false; });
  }, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  /* ---------- Apparitions ---------- */

  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -12% 0px' });
  $$('.reveal').forEach((el) => io.observe(el));

  /* ---------- Bulles : fines, lentes, seulement quand le canevas est visible ---------- */

  const SETTINGS = { hero: { n: 46, max: 4.2 }, seuil: { n: 26, max: 3 }, medaille: { n: 70, max: 3.4 } };

  function bubbles(canvas) {
    const ctx = canvas.getContext('2d');
    const cfg = SETTINGS[canvas.dataset.bubbles];
    let w = 0, h = 0, dpr = 1, list = [], running = false, last = 0;

    const spawn = (anywhere) => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 10,
      r: .6 + Math.random() ** 2.4 * cfg.max,
      v: 18 + Math.random() * 46,
      a: Math.random() * Math.PI * 2,
      s: .6 + Math.random() * 1.6,
      o: .25 + Math.random() * .5
    });

    function size() {
      dpr = Math.min(2, devicePixelRatio || 1);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(cfg.n * Math.min(1.4, w / 1200 + .3));
      list = Array.from({ length: n }, () => spawn(true));
    }

    function draw(t) {
      if (!running) return;
      const dt = Math.min(.05, (t - last) / 1000 || 0);
      last = t;
      ctx.clearRect(0, 0, w, h);
      for (const b of list) {
        b.y -= b.v * dt * (1 + b.r * .12);
        b.a += dt * b.s;
        const x = b.x + Math.sin(b.a) * (2 + b.r);
        if (b.y < -10) Object.assign(b, spawn(false));
        const fade = clamp(b.y / (h * .35)) * b.o;
        ctx.beginPath();
        ctx.arc(x, b.y, b.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 246, 222, ${fade})`;
        ctx.lineWidth = Math.max(.6, b.r * .22);
        ctx.stroke();
        if (b.r > 1.4) {
          ctx.beginPath();
          ctx.arc(x - b.r * .35, b.y - b.r * .35, b.r * .28, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${fade * .9})`;
          ctx.fill();
        }
      }
      requestAnimationFrame(draw);
    }

    size();
    addEventListener('resize', size);
    if (still) return;
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) { running = true; last = performance.now(); requestAnimationFrame(draw); }
      else if (!e.isIntersecting) running = false;
    }).observe(canvas);
  }
  $$('canvas[data-bubbles]').forEach(bubbles);

  /* ---------- Prise de contact ---------- */

  const form = $('#form');
  const note = $('#form-note');
  const NOTE = note.textContent;

  // Les boutons « Réserver une visite » / « Commander » choisissent l'objet puis mènent au formulaire.
  $$('[data-objet]').forEach((btn) => btn.addEventListener('click', (e) => {
    e.preventDefault();
    const radio = $$('input[name=objet]', form).find((r) => r.value === btn.dataset.objet);
    if (radio) radio.checked = true;
    form.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'center' });
    setTimeout(() => form.elements.nom.focus({ preventScroll: true }), still ? 0 : 700);
  }));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const { nom, email, message } = form.elements;
    const objet = form.elements.objet.value;
    const bad = [nom, email].filter((f) => !f.value.trim() || (f.type === 'email' && !f.checkValidity()));
    [nom, email].forEach((f) => f.classList.toggle('is-error', bad.includes(f)));
    if (bad.length) {
      note.textContent = bad.includes(nom) ? 'Indiquez votre nom pour que nous puissions vous répondre.' : 'Votre adresse courriel semble incomplète.';
      note.classList.add('is-error');
      bad[0].focus();
      return;
    }
    note.textContent = NOTE;
    note.classList.remove('is-error');
    const body = `${message.value.trim()}\n\n${nom.value.trim()}\n${email.value.trim()}`;
    location.href = `mailto:champagne.lejeunepf@orange.fr?subject=${encodeURIComponent(objet + ' · ' + nom.value.trim())}&body=${encodeURIComponent(body)}`;
  });
})();
