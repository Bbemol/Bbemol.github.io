'use strict';

(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Faits repris du site actuel de la maison.
  const CUVEES = [
    { nom: 'Brut Réserve', img: 'bouteille-brut-reserve.webp',
      lignes: [['Assemblage', '85 % Chardonnay, 15 % Pinot Noir'], ['Vins', 'Assemblage de différentes années'], ['En cave', 'Deux à trois ans']] },
    { nom: 'Demi-Sec Réserve', img: 'bouteille-demi-sec.webp',
      lignes: [['Assemblage', 'Le même vin de base que le Brut Réserve'], ['Dosage', 'Davantage dosé en sucre'], ['À table', 'Il accompagne volontiers les desserts']] },
    { nom: 'Brut Rosé', img: 'bouteille-rose.webp',
      lignes: [['Assemblage', '55 % Pinot Noir, 35 % Chardonnay'], ['Couleur', '10 % de vin rouge d\'Ambonnay']] },
    { nom: 'Brut Grande Réserve', img: 'bouteille-grande-reserve.webp',
      lignes: [['Cépage', '100 % Chardonnay'], ['Vinification', 'En fûts de chêne'], ['En cave', 'Quatre années'], ['Distinction', 'Médaille d\'Or, Concours Général Agricole de Paris 2026', 'or']] },
    { nom: 'Millésime 2019', img: 'bouteille-millesime.webp',
      lignes: [['Récolte', 'Les meilleures grappes de l\'année 2019'], ['Vinification', 'En cuve et en fût de chêne']] }
  ];

  const recit = $('#recit');
  const fil = $('#fil');
  const noeuds = $$('[data-noeud]');

  /* ---------- Le fil suit la lecture ---------- */

  function onScroll() {
    const r = recit.getBoundingClientRect();
    const tip = innerHeight * .62 - r.top;
    fil.style.setProperty('--f', still ? 1 : clamp(tip / r.height).toFixed(4));
    for (const n of noeuds) {
      const y = n.getBoundingClientRect().top - r.top + (parseFloat(getComputedStyle(n).getPropertyValue('--noeud-y')) || 0);
      n.classList.toggle('allume', y <= tip);
    }
  }

  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { onScroll(); ticking = false; });
  }, { passive: true });
  addEventListener('resize', onScroll);

  /* ---------- Trente-cinq traits ---------- */

  const NS = 'http://www.w3.org/2000/svg';
  const rangs = $('#rangs');
  for (let i = 0; i < 35; i++) {
    const l = document.createElementNS(NS, 'line');
    const x = 4 + i * 10;
    l.setAttribute('x1', x); l.setAttribute('x2', x);
    l.setAttribute('y1', 120); l.setAttribute('y2', 0);
    l.setAttribute('pathLength', 1);
    l.style.transitionDelay = (i * 0.035).toFixed(3) + 's';
    rangs.appendChild(l);
  }

  /* ---------- Apparitions ---------- */

  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('vu'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -14% 0px' });
  $$('.ouverture, .etape, .phrase, .cuvees, .visite').forEach((el) => io.observe(el));

  onScroll();

  /* ---------- Les cuvées ---------- */

  const img = $('#c-img');
  const details = $('#c-details');
  const tabs = $$('.cuvees-liste button');
  let swap = 0;

  function choisir(i, focus) {
    const c = CUVEES[i];
    tabs.forEach((t, k) => {
      t.setAttribute('aria-selected', String(k === i));
      t.tabIndex = k === i ? 0 : -1;
    });
    if (focus) tabs[i].focus();
    details.innerHTML = c.lignes.map(([k, v, cls]) => `<div${cls ? ` class="${cls}"` : ''}><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    if (img.getAttribute('src').endsWith(c.img)) return;
    clearTimeout(swap);
    img.classList.add('sortie');
    swap = setTimeout(() => {
      img.src = 'img/' + c.img;
      img.alt = c.nom;
      img.classList.remove('sortie');
    }, still ? 0 : 320);
  }

  tabs.forEach((t, i) => {
    t.addEventListener('click', () => choisir(i));
    t.addEventListener('keydown', (e) => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      choisir((i + d + CUVEES.length) % CUVEES.length, true);
    });
  });
  choisir(0);

  /* ---------- Formulaire ---------- */

  const form = $('#formulaire');
  const note = $('#note');
  const NOTE = note.textContent;

  $$('[data-objet]').forEach((a) => a.addEventListener('click', () => {
    const r = $$('input[name=objet]', form).find((x) => x.value === a.dataset.objet);
    if (r) r.checked = true;
    const i = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
    const msg = form.elements.message;
    if (i >= 0 && !msg.value.trim()) msg.value = `${CUVEES[i].nom} : `;
  }));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const { nom, email, message } = form.elements;
    const bad = [nom, email].filter((f) => !f.value.trim() || (f.type === 'email' && !f.checkValidity()));
    [nom, email].forEach((f) => f.closest('.champ').classList.toggle('is-error', bad.includes(f)));
    if (bad.length) {
      note.textContent = bad.includes(nom) ? 'Indiquez votre nom, pour que nous puissions vous répondre.' : 'Votre adresse courriel semble incomplète.';
      note.classList.add('is-error');
      bad[0].focus();
      return;
    }
    note.textContent = NOTE;
    note.classList.remove('is-error');
    const objet = form.elements.objet.value;
    const body = `${message.value.trim()}\n\n${nom.value.trim()}\n${email.value.trim()}`;
    location.href = `mailto:champagne.lejeunepf@orange.fr?subject=${encodeURIComponent(objet + ' · ' + nom.value.trim())}&body=${encodeURIComponent(body)}`;
  });
})();
