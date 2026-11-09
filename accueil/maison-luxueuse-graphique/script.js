'use strict';

(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const top = $('#top');
  const affiche = $('.affiche');
  const croquis = $('#croquis');
  let lastY = scrollY;

  /* ---------- Défilement ---------- */

  function onScroll() {
    const vh = innerHeight;
    const y = scrollY;
    affiche.style.setProperty('--s', clamp(y / vh).toFixed(4));

    // Le dessin de la maison se colore de gauche à droite à mesure qu'il traverse l'écran.
    const r = croquis.getBoundingClientRect();
    const p = clamp((vh * .9 - r.top) / (r.height * .55 + vh * .35));
    croquis.style.setProperty('--r', (still ? 1 : p).toFixed(4));

    top.classList.toggle('is-hidden', y > vh * .6 && y > lastY + 2);
    if (y < lastY - 2 || y < vh * .6) top.classList.remove('is-hidden');
    lastY = y;
  }

  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { onScroll(); ticking = false; });
  }, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  // Au survol, une lanterne révèle la photographie sous le trait.
  croquis.addEventListener('pointermove', (e) => {
    const b = croquis.getBoundingClientRect();
    croquis.style.setProperty('--mx', ((e.clientX - b.left) / b.width * 100).toFixed(2) + '%');
    croquis.style.setProperty('--my', ((e.clientY - b.top) / b.height * 100).toFixed(2) + '%');
    croquis.style.setProperty('--lr', Math.round(b.width * .14) + 'px');
  });
  croquis.addEventListener('pointerleave', () => croquis.style.setProperty('--lr', '0px'));

  /* ---------- Apparitions et tracé des dessins ---------- */

  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add(e.target.classList.contains('dessin') ? 'drawn' : 'in');
      io.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -10% 0px' });
  $$('.reveal, .dessin').forEach((el) => io.observe(el));

  /* ---------- La lettre ---------- */

  const form = $('#lettre');
  const demande = $('#l-demande');
  const hint = $('#l-hint');
  const note = $('#l-note');
  const NOTE = note.textContent;
  const HINTS = {
    commande: ['Les cuvées et quantités souhaitées :', 'Commande'],
    visite: ['Vos dates de passage et le nombre de personnes :', 'Visite & dégustation'],
    autre: ['Votre message :', 'Message']
  };

  const syncHint = () => { hint.textContent = HINTS[demande.value][0]; };
  demande.addEventListener('change', syncHint);

  $$('[data-demande]').forEach((a) => a.addEventListener('click', () => {
    demande.value = a.dataset.demande;
    syncHint();
  }));
  $$('a[href="#visite"]:not([data-demande])').forEach((a) => a.addEventListener('click', () => {
    demande.value = 'visite';
    syncHint();
  }));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const { nom, email, message } = form.elements;
    const bad = [nom, email].filter((f) => !f.value.trim() || (f.type === 'email' && !f.checkValidity()));
    [nom, email].forEach((f) => f.classList.toggle('is-error', bad.includes(f)));
    if (bad.length) {
      note.textContent = bad.includes(nom) ? 'Il nous manque votre nom pour vous répondre.' : 'Votre adresse courriel semble incomplète.';
      note.classList.add('is-error');
      bad[0].focus();
      return;
    }
    note.textContent = NOTE;
    note.classList.remove('is-error');
    const subject = `${HINTS[demande.value][1]} · ${nom.value.trim()}`;
    const body = `${message.value.trim()}\n\n${nom.value.trim()}\n${email.value.trim()}`;
    location.href = `mailto:champagne.lejeunepf@orange.fr?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
})();
