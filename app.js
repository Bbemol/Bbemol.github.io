'use strict';
/* Concept 2 — Le carnet de la maison (vue cavalière). La carte dessinée du domaine est le site :
   chaque lieu ouvre sa page, la légende sert de menu, la carte garde la trace des lieux visités.
   Version du 15/11 : retours client du 14/11 (docs/retours-client.md) puis retours du 15/11
   (docs/retours-iteration-15-11.md, partie UX/UI) appliqués. */
(() => {
  const L = window.LEJEUNE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const BASE = L.base || ''; // adresse des fichiers du site : vide ici, dossier du thème sous WordPress
  const ILL = L.shared + 'illustrations/';
  const reduit = matchMedia('(prefers-reduced-motion: reduce)');
  const mobileQ = matchMedia('(max-width: 900px)');
  const estMobile = () => mobileQ.matches;

  /* ---------- La carte : dimensions et lieux (en fraction de la carte) ---------- */
  const MAP_W = 2400;
  let MAP_H = Math.round(MAP_W * 2389 / 3200);

  const LIEUX = [
    { id: 'maison', n: 1, nom: 'La maison', sous: 'depuis 1684' },
    { id: 'pressoir', n: 2, nom: 'Le pressoir', sous: '1927', note: 'emplacement indicatif, à confirmer' },
    { id: 'cuvees', n: 3, nom: 'Les cuvées', sous: 'nos cinq champagnes', note: 'emplacement indicatif, à confirmer' },
    { id: 'parcelles', n: 4, nom: 'Les parcelles', sous: 'Chardonnay, Pinot Noir' },
    { id: 'venir', n: 5, nom: 'Venir au domaine', sous: '67, avenue de Champagne', attendus: true },
    { id: 'actualites', n: 0, nom: 'Les actualités', sous: 'les nouvelles du domaine' }
  ];

  /* Deux illustrations de la carte, chacune dessinée d'après une photo aérienne ; on passe de l'une à l'autre
     dans le bandeau de réglages. Tout ce qui est posé sur la carte (lieux, affichette, fenêtre, forêt, taches
     du décor, vignettes mobiles) est placé d'après chaque dessin, en fraction de sa largeur et de sa hauteur.
     « vers Verzy » et « vers Ambonnay » reviennent en simples indications, sans lien (retours du 15/11), placées
     d'après les photos annotées par le client (assets/photos-site/*-avec-indications.jpg) ; `a` = angle de la flèche. */
  const CARTES = {
    a: {
      label: 'A. Domaine et vignes',
      couleur: 'carte-a-domaine', trait: 'carte-a-trait', h: 2389,
      alt: 'Plan dessiné du domaine Lejeune vu d\'en haut : la maison au long toit de tuiles et sa cuverie au toit plat, la cour fermée par un mur courbe et un portail, la route à gauche, le kiosque dans le jardin, les parcelles de vigne tout autour et la forêt de la Montagne de Reims à l\'horizon.',
      accueilMobile: { x: .45, y: .55 }, // bureau : la vue d'ensemble cadre tous les lieux (voir accueil())
      lieux: {
        maison: { x: .44, y: .565, r: .1, forme: 1, cote: 'gauche', vue: { x: .47, f: 1.3 } },
        pressoir: { x: .36, y: .46, r: .07, forme: 2, cote: 'droite' },
        cuvees: { x: .595, y: .665, r: .07, forme: 3, cote: 'droite' },
        parcelles: { x: .8, y: .45, r: .17, forme: 2, cote: 'droite', autres: [{ x: .82, y: .85, r: .16, forme: 1 }, { x: .12, y: .68, r: .13, forme: 3 }] },
        venir: { x: .43, y: .875, r: .06, forme: 3, cote: 'droite' },
        actualites: { x: .115, y: .385, r: .07, forme: 1, cote: 'droite' }
      },
      // La ligne de bois en haut du dessin est la forêt de la Montagne de Reims (confirmé par le client).
      foret: { x: .63, y: .085 },
      fenetre: { x: .585, y: .565 },
      affichettes: { medaille: { x: .72, y: .785 }, recrutement: { x: .19, y: .6 }, 'rene-louis': { x: .3, y: .21 } },
      decor: [{ x: .55, y: .07, r: .16, forme: 2 }, { x: .85, y: .08, r: .12, forme: 3 }, { x: .24, y: .1, r: .15, forme: 1 }],
      directions: [
        { nom: 'Ambonnay', x: .5, y: .2, a: -125, fleche: 'avant' },
        { nom: 'Verzy', x: .275, y: .905, a: 80, fleche: 'apres' }
      ]
    },
    b: {
      label: 'B. Façade',
      couleur: 'carte-b-facade', trait: 'carte-b-trait', h: 2389,
      alt: 'Dessin du domaine Lejeune vu de face et d\'en haut : la maison aux deux lucarnes et ses portes cochères, l\'aile à pignon aux volets bruns, la cour fermée par un long mur courbe et un portail, la route qui la contourne, des rangs de vigne au premier plan et la plaine jusqu\'à l\'horizon.',
      accueilMobile: { x: .5, y: .6 },
      lieux: {
        maison: { x: .5, y: .475, r: .1, forme: 1, cote: 'droite', vue: { x: .58, f: 1 } }, // étiquette à droite : à gauche, elle chevauchait celle des parcelles
        pressoir: { x: .48, y: .6, r: .07, forme: 2, cote: 'droite' },
        cuvees: { x: .705, y: .745, r: .07, forme: 3, cote: 'droite' },
        parcelles: { x: .22, y: .5, r: .15, forme: 2, cote: 'droite', autres: [{ x: .75, y: .95, r: .13, forme: 1 }, { x: .87, y: .45, r: .1, forme: 3 }] },
        venir: { x: .14, y: .82, r: .06, forme: 3, cote: 'droite' },
        actualites: { x: .3, y: .37, r: .07, forme: 1, cote: 'droite' }
      },
      // Sur la façade, la forêt n'est pas dans le cadre : la mention se pose sur l'horizon.
      foret: { x: .4, y: .285 },
      fenetre: { x: .395, y: .575 },
      affichettes: { medaille: { x: .46, y: .86 }, recrutement: { x: .12, y: .43 }, 'rene-louis': { x: .62, y: .86 } },
      decor: [{ x: .3, y: .35, r: .17, forme: 2 }, { x: .68, y: .33, r: .15, forme: 3 }, { x: .93, y: .4, r: .09, forme: 1 }],
      directions: [
        { nom: 'Ambonnay', x: .86, y: .325, a: -60, fleche: 'apres' },
        { nom: 'Verzy', x: .22, y: .895, a: 180, fleche: 'avant' }
      ]
    }
  };
  let carteId = 'a';
  // Au démarrage, le réglage fixe seulement la carte ; ensuite, chaque choix redessine la carte en direct.
  if (window.REGLAGES) {
    REGLAGES.option({
      groupe: 'Carte', id: 'carte', titre: 'Illustration de la carte', defaut: 'a',
      choix: Object.keys(CARTES).map((v) => ({ v, label: CARTES[v].label })),
      appliquer: (v, auDemarrage) => { if (auDemarrage) carteId = v; else changerCarte(v); }
    });
  }
  /* Mode de la carte (retours du 15/11, à tester) :
     - « couleur » : la carte est en couleur dès l'arrivée ; le lieu ouvert s'intensifie, puis revient à la normale ;
     - « devoiler » : la carte est blanche et se colore lieu par lieu ; tous les lieux vus (ou le bouton au-dessus du +),
       elle se révèle entièrement. */
  let carteMode = 'couleur';
  if (window.REGLAGES) {
    REGLAGES.option({
      groupe: 'Carte', id: 'carte-mode', titre: 'La carte', defaut: 'couleur',
      choix: [{ v: 'couleur', label: 'En couleur' }, { v: 'devoiler', label: 'À dévoiler' }],
      appliquer: (v, auDemarrage) => { carteMode = v; document.documentElement.dataset.carteMode = v; if (!auDemarrage) changerMode(); }
    });
  } else document.documentElement.dataset.carteMode = carteMode;
  const carteCourante = () => CARTES[carteId];
  // Copie les positions de la carte choisie sur les lieux.
  function poserLieux() {
    const c = carteCourante();
    MAP_H = Math.round(MAP_W * c.h / 3200);
    LIEUX.forEach((l) => { delete l.vue; delete l.autres; Object.assign(l, c.lieux[l.id]); });
  }
  poserLieux();
  const lieu = (id) => LIEUX.find((l) => l.id === id);
  const ORDRE = ['maison', 'pressoir', 'cuvees', 'parcelles', 'venir', 'actualites'];

  const ICONE_PUNAISE = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="7.5" r="4.5"/><path d="M10 12v6"/></svg>';
  const FLECHE = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"/></svg>';
  const FLECHE_G = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M16 10H4M9 5l-5 5 5 5"/></svg>';
  const FENETRE = '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="4.5" y="3" width="11" height="14" rx=".5"/><path d="M10 3v14M4.5 10h11M2.5 3v14M17.5 3v14"/></svg>';
  const FLECHE_DIR = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3.5 10h12.5M11.5 5.5 16 10l-4.5 4.5"/></svg>';
  const MAPS = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${L.CONTACT.raison}, ${L.CONTACT.adresse.join(', ')}`);
  const lienMaps = (texte, classe = '') => `<a class="lien-maps ${classe}" href="${MAPS}" target="_blank" rel="noopener">${texte}<span class="aide"> (ouvrir dans Google Maps, nouvel onglet)</span></a>`;

  /* ---------- État ---------- */
  const state = { page: null, sub: null, objet: 'Commande', cuveeForm: L.CUVEES[0].id, envoye: false };
  const vus = new Set();
  try { (JSON.parse(localStorage.getItem('lejeune-vue-cavaliere-vus')) || []).forEach((v) => vus.add(v)); } catch (e) { /* stockage indisponible */ }
  // Anciennes adresses (avant le 15/11) : la cave est devenue les cuvées, le kiosque les actualités.
  const ANCIENS = { cave: 'cuvees', kiosque: 'actualites' };
  [...vus].forEach((v) => { if (ANCIENS[v]) { vus.delete(v); vus.add(ANCIENS[v]); } });
  const sauver = () => { try { localStorage.setItem('lejeune-vue-cavaliere-vus', JSON.stringify([...vus])); } catch (e) { /* rien */ } };

  const body = document.body;
  const visionneuse = $('#visionneuse');
  const carte = $('#carte');
  const lavis = $('#lavis');
  const carnet = $('#carnet');
  const page = $('#carnet-page');
  const trait = $('#carte-trait');

  function dessinCarte() {
    const c = carteCourante();
    carte.style.width = MAP_W + 'px';
    carte.style.height = MAP_H + 'px';
    trait.alt = c.alt;
    trait.srcset = `${BASE}${c.trait}-1600.webp 1600w, ${BASE}${c.trait}-2400.webp 2400w, ${BASE}${c.trait}.webp 3200w`;
    trait.src = `${BASE}${c.trait}-1600.webp`;
  }

  // Le calque couleur suit la définition du calque trait (1600, 2400 ou 3200 selon l'écran).
  function calquesSources() {
    const c = carteCourante();
    const lu = (trait.currentSrc || '').match(/-(1600|2400)\.webp/);
    const def = estMobile() ? 1600 : lu ? +lu[1] : trait.currentSrc || devicePixelRatio > 1 ? 3200 : 2400;
    carte.style.setProperty('--trait', `url(${BASE}${c.trait}${def === 3200 ? '' : '-' + def}.webp)`);
    carte.style.setProperty('--couleur', `url(${ILL}${c.couleur}-${def}.webp)`);
  }
  trait.addEventListener('load', calquesSources);
  dessinCarte();
  calquesSources();

  // La carte en couleur : chargée seulement quand on en a besoin (mode « en couleur », ou carte révélée).
  const couleurImg = $('#carte-couleur');
  let revelee = false;
  try { revelee = localStorage.getItem('lejeune-vue-cavaliere-revelee') === '1'; } catch (e) { /* stockage indisponible */ }
  function sourcesCouleur() {
    if (carteMode !== 'couleur' && !revelee) return;
    const c = carteCourante();
    const ss = [1600, 2400, 3200].map((w) => `${ILL}${c.couleur}-${w}.webp ${w}w`).join(', ');
    if (couleurImg.getAttribute('srcset') === ss) return;
    couleurImg.srcset = ss;
    couleurImg.src = `${ILL}${c.couleur}-1600.webp`;
  }
  sourcesCouleur();

  /* ---------- Repères, affichette, mentions ---------- */
  function htmlRepere(l) {
    const n = l.attendus ? '' : (l.n || ICONE_PUNAISE);
    return `<button class="repere${l.attendus ? ' attendus' : ''}" type="button" data-go="${l.id}" data-cote="${l.cote}"
      style="left:${l.x * 100}%;top:${l.y * 100}%" aria-label="${esc((l.n ? l.n + '. ' : '') + l.nom)}">
      <span class="repere-n leg-n-carte">${n}</span>
      <span class="repere-t"><span class="repere-nom">${esc(l.nom)}</span><span class="repere-sous">${esc(l.sous)}</span>${l.note ? `<span class="repere-note">${esc(l.note)}</span>` : ''}</span>
    </button>`;
  }

  // Une seule actualité est punaisée sur la carte ; laquelle se choisit dans le bandeau de réglages.
  const AFFICHETTES = [
    { news: 'medaille', court: "Médaille d'Or", rot: '3deg', titre: "Médaille d'Or pour la Grande Réserve", tag: 'Paris, mars 2026', mot: "Médaille d'Or", go: 'cuvees/grande-reserve' },
    { news: 'recrutement', court: 'Vendangeurs', rot: '-4deg', titre: 'Vendangeurs, nous recrutons', tag: 'pour les vendanges 2026', mot: 'Vendangeurs', go: 'actualites/recrutement' }
  ];
  if (L.enSaison()) AFFICHETTES.push({ news: 'rene-louis', court: 'René Louis', rot: '-2deg', titre: 'La René Louis est de retour', tag: "d'octobre à décembre", mot: 'René Louis', go: 'actualites/rene-louis' });
  let actuId = 'medaille';
  if (window.REGLAGES) {
    REGLAGES.option({
      groupe: 'Carte', id: 'actu', titre: 'Actualité punaisée sur la carte', defaut: 'medaille',
      choix: AFFICHETTES.map((a) => ({ v: a.news, label: a.court })),
      appliquer: (v, auDemarrage) => { actuId = v; if (!auDemarrage) { rendreReperes(); etatReperes(); eviter(); } }
    });
  }
  const pc = (v) => (v * 100).toFixed(2) + '%';

  function rendreReperes() {
    const c = carteCourante();
    const a = AFFICHETTES.find((x) => x.news === actuId) || AFFICHETTES[0];
    const p = c.affichettes[a.news];
    $('#reperes').innerHTML = [
      `<span class="etiquette etiquette-grande" style="left:${pc(c.foret.x)};top:${pc(c.foret.y)}">Forêt de la Montagne de Reims</span>`,
      `<button class="affichette" type="button" data-go="${a.go}" style="left:${pc(p.x)};top:${pc(p.y)};--rot:${a.rot}">
         <span class="affichette-titre">${esc(a.titre)}</span><span class="affichette-tag">${esc(a.tag)}</span><span class="affichette-mot" aria-hidden="true">${esc(a.mot)}</span></button>`,
      ...(c.directions || []).map((d) => {
        const f = `<span class="direction-fleche" style="--a:${d.a}deg">${FLECHE_DIR}</span>`;
        return `<span class="direction" style="left:${pc(d.x)};top:${pc(d.y)}">${d.fleche === 'avant' ? f : ''}<span>vers ${esc(d.nom)}</span>${d.fleche === 'avant' ? '' : f}</span>`;
      }),
      ...LIEUX.map(htmlRepere),
      // Clin d'œil : la fenêtre n'apparaît, discrète, que quand la page de la maison est ouverte.
      `<button class="repere-fenetre" type="button" data-go="maison/fenetre" style="left:${pc(c.fenetre.x)};top:${pc(c.fenetre.y)}" hidden aria-label="Regarder par la fenêtre de la maison" title="Regarder par la fenêtre">${FENETRE}</button>`
    ].join('');
  }
  rendreReperes();
  // Après un nouveau rendu des repères : lieu ouvert, lieux visités, fenêtre.
  function etatReperes() {
    renduVus();
    $$('.repere[data-go]').forEach((b) => b.classList.toggle('is-actif', b.dataset.go === state.page));
    $('.repere-fenetre').hidden = state.page !== 'maison';
  }

  /* ---------- Légende ---------- */
  $('#cartouche-liste').innerHTML = ORDRE.map((id) => {
    const l = lieu(id);
    const n = l.n ? l.n : ICONE_PUNAISE;
    return `<li><button type="button" data-go="${id}" data-leg="${id}">
      <span class="leg-n">${n}</span>
      <span class="leg-t"><span class="leg-nom">${esc(l.nom)}</span><span class="leg-sous">${esc(l.sous)}</span></span>
      <span class="leg-vu" aria-hidden="true"></span>
    </button></li>`;
  }).join('');

  /* ---------- Taches d'aquarelle ---------- */
  const taches = new Map();
  function tache(key, t, anime) {
    if (taches.has(key)) return taches.get(key);
    const el = creerTache(key, t);
    if (!anime || reduit.matches) {
      el.classList.add('is-fixe', 'is-trace', 'is-lavis');
    } else {
      void el.offsetWidth;
      requestAnimationFrame(() => {
        el.classList.add('is-trace');
        el.classList.add('is-lavis');
      });
    }
    return el;
  }
  function creerTache(key, t) {
    const R = t.r * MAP_W;
    const left = t.x * MAP_W - R, top = t.y * MAP_H - R;
    const el = document.createElement('div');
    el.className = 'tache';
    el.style.cssText = `left:${left}px;top:${top}px;width:${2 * R}px;height:${2 * R}px;--forme:url(${BASE}tache-${t.forme}.png)`;
    const pos = `background-size:${MAP_W}px ${MAP_H}px;background-position:${-left}px ${-top}px`;
    el.innerHTML = `<i class="tache-encre" style="${pos}"></i><i class="tache-couleur" style="${pos}"></i>`;
    lavis.appendChild(el);
    taches.set(key, el);
    return el;
  }
  // Mode « en couleur » : le lieu ouvert s'intensifie (même dessin, plus saturé), puis revient à la normale.
  let accentue = null;
  function accentuer(id) {
    if (accentue && accentue !== id) {
      const l = lieu(accentue);
      if (l) [l, ...(l.autres || [])].forEach((t, i) => { const el = taches.get('accent:' + accentue + i); if (el) el.classList.remove('is-lavis'); });
    }
    accentue = id;
    const l = id && lieu(id);
    if (!l || carteMode !== 'couleur') return;
    [l, ...(l.autres || [])].forEach((t, i) => {
      const key = 'accent:' + id + i;
      const el = taches.get(key) || creerTache(key, t);
      el.classList.add('tache-accent');
      if (reduit.matches) { el.classList.add('is-fixe', 'is-lavis'); return; }
      void el.offsetWidth;
      setTimeout(() => requestAnimationFrame(() => { if (accentue === id) el.classList.add('is-lavis'); }), 280 * i);
    });
  }
  // Mode « à dévoiler » : tous les lieux vus, ou le bouton au-dessus du +, et la carte entière passe en couleur.
  function reveler(on, silence) {
    revelee = on;
    try { localStorage.setItem('lejeune-vue-cavaliere-revelee', on ? '1' : '0'); } catch (e) { /* rien */ }
    sourcesCouleur();
    carte.classList.toggle('is-revelee', on);
    const b = $('.zoom-revele');
    b.setAttribute('aria-pressed', String(on));
    b.setAttribute('aria-label', on ? 'Revenir à la carte à dévoiler' : 'Révéler toute la carte en couleur');
    b.title = on ? 'Revenir à la carte à dévoiler' : 'Révéler la carte en couleur';
    if (on && !silence) toast('Toute la carte est révélée.');
  }
  const tousVus = () => LIEUX.every((l) => vus.has(l.id));
  function changerMode() {
    sourcesCouleur();
    if (carteMode === 'couleur') accentuer(state.page);
    else accentuer(null);
    eviter();
  }
  function colorier(id, anime) {
    const l = lieu(id);
    if (!l) return;
    tache(id, l, anime);
    (l.autres || []).forEach((t, i) => setTimeout(() => tache(id + i, t, anime), anime ? 380 * (i + 1) : 0));
  }
  function marquerVu(id) {
    if (!lieu(id)) return;
    const neuf = !vus.has(id);
    vus.add(id); sauver();
    renduVus();
    // Dernier lieu découvert : la carte se révèle tout entière, une fois l'aquarelle du lieu posée.
    if (neuf && tousVus() && !revelee) setTimeout(() => reveler(true, carteMode === 'couleur'), carteMode === 'couleur' ? 0 : 2600);
    return neuf;
  }
  function renduVus() {
    $$('.repere[data-go], [data-leg]').forEach((b) => {
      const vu = vus.has(b.dataset.go);
      b.classList.toggle('is-vu', vu);
      // La tache verte ne suffit pas : « visité » est aussi dit au lecteur d'écran.
      let dit = $('.dit-vu', b);
      if (vu && !dit) { dit = document.createElement('span'); dit.className = 'aide dit-vu'; dit.textContent = ', visité'; b.appendChild(dit); }
      else if (!vu && dit) dit.remove();
    });
  }
  vus.forEach((id) => colorier(id, false));
  renduVus();
  if (tousVus()) revelee = true;
  if (revelee) reveler(true, true);

  // Le lointain (bois, plaine) n'est pas une rubrique : il prend sa couleur dès l'arrivée, et montre le geste de la carte.
  function foret(anime) { carteCourante().decor.forEach((t, i) => setTimeout(() => tache('foret' + i, t, anime), anime ? 420 * i : 0)); }
  function chargerCarte() { if (trait.loading === 'lazy') trait.loading = 'eager'; }
  if (!estMobile()) chargerCarte();

  /* ---------- Vue : pan / zoom ---------- */
  const vue = { x: 0, y: 0, k: 1 };
  let kMin = .3, kMax = 1.6, kAccueil = .6;
  const dims = () => ({ w: visionneuse.clientWidth, h: visionneuse.clientHeight });
  const estLarge = () => body.classList.contains('is-large');
  // Largeur de la page ouverte : étroite sur la carte, large pour les cuvées (jusqu'à la légende).
  function largeurCarnet() {
    const { w } = dims();
    if (!estLarge()) return Math.min(600, w * .46);
    const leg = $('#legende').getBoundingClientRect();
    return Math.min(1180, w - leg.right - 22 - 24);
  }

  function bornes() {
    const { w, h } = dims();
    const cover = Math.max(w / MAP_W, h / MAP_H);
    const contain = Math.min(w / MAP_W, h / MAP_H);
    kMin = Math.max(contain * .98, cover * .62);
    kMax = Math.max(cover * 3, 1.45);
    kAccueil = estMobile() ? cover * .75 : Math.max(contain, cover * .9);
  }
  function borner(v) {
    const { w, h } = dims();
    v.k = Math.min(kMax, Math.max(kMin, v.k));
    const M = 90;
    // Page ouverte (bureau) : la carte peut glisser sous la page et sous la légende, pour qu'un lieu au bord
    // (les parcelles à droite, les actualités à gauche) vienne au centre de l'espace libre au lieu de rester caché.
    const ouvert = !estMobile() && !!state.page && !estLarge();
    const sousPage = ouvert ? largeurCarnet() + 44 : 0;
    const sousLegende = ouvert ? $('#legende').getBoundingClientRect().right : 0;
    const axe = (pos, taille, vu, avant = 0, apres = 0) => {
      const lo = Math.min(vu - taille, 0) - M - apres;
      const hi = Math.max(vu - taille, 0) + M + avant;
      return Math.min(hi, Math.max(lo, pos));
    };
    v.x = axe(v.x, MAP_W * v.k, w, sousLegende, sousPage);
    v.y = axe(v.y, MAP_H * v.k, h);
    return v;
  }
  function appliquer(vol = false) {
    const vole = vol && !reduit.matches;
    const cible = `translate3d(${vue.x}px, ${vue.y}px, 0) scale(${vue.k})`;
    const inv = (1 / vue.k).toFixed(4);
    if (vole) {
      // Le masquage se calcule sur la position d'arrivée, avant le vol : juste dès la première image.
      const avant = carte.style.transform, invAvant = carte.style.getPropertyValue('--inv');
      carte.classList.remove('is-vol');
      carte.style.transform = cible; carte.style.setProperty('--inv', inv);
      eviter();
      carte.style.transform = avant; if (invAvant) carte.style.setProperty('--inv', invAvant);
      void carte.offsetWidth;
    }
    carte.classList.toggle('is-vol', vole);
    carte.style.transform = cible;
    carte.style.setProperty('--inv', inv);
    if (!vole) eviterBientot();
  }

  // Pendant un glissé ou un zoom, une seule mesure par image affichée.
  let eviterPrevu = 0;
  function eviterBientot() {
    if (!eviterPrevu) eviterPrevu = requestAnimationFrame(() => { eviterPrevu = 0; eviter(); });
  }
  function eviter() {
    // La page et la légende se posent sur la carte : les points dessous sont recouverts, on ne les retire pas.
    // Seul un élément coupé par le bord de l'écran se retire : on ne lit pas une demi-affiche.
    const { w, h } = dims();
    const haut = estMobile() ? 60 : 0; // l'en-tête mobile
    const bordPage = state.page && !estMobile() ? w - 22 - largeurCarnet() : Infinity;
    // Toutes les mesures d'abord, les changements ensuite : la mise en page n'est calculée qu'une fois.
    // (`is-masque` ne change que la visibilité, pas la place.)
    const mobile = estMobile();
    const mesures = $$('#reperes > *').filter((el) => !el.hidden).map((el) => [el, el.getBoundingClientRect()]);
    mesures.forEach(([el, r]) => {
      // Entièrement recouvert par la page ouverte : le clavier ne doit pas s'y arrêter sans qu'on le voie.
      el.inert = r.left >= bordPage;
      if (el.classList.contains('is-actif')) { el.classList.remove('is-masque'); return; }
      const coupee = (el.classList.contains('affichette') || mobile) && (r.left < 0 || r.top < haut || r.right > w || r.bottom > h);
      el.classList.toggle('is-masque', coupee);
    });
  }
  function zoneLibre() {
    // Ce que l'interface fixe laisse voir : entre la légende et la page ouverte, sous le titre.
    const { w, h } = dims();
    if (estMobile()) return { l: 0, r: w, t: 120, b: h - 80 };
    const leg = $('#legende').getBoundingClientRect();
    const r = state.page ? w - largeurCarnet() - 22 - 24 : w - 80;
    return { l: leg.right + 24, r, t: 84, b: h - 20 };
  }
  function regarder(fx, fy, k, vol = true, plein = false) {
    const { w, h } = dims();
    const z = plein ? { l: 0, r: w, t: 0, b: h } : zoneLibre();
    vue.k = k;
    vue.x = (z.l + z.r) / 2 - fx * MAP_W * k;
    vue.y = (z.t + z.b) / 2 - fy * MAP_H * k;
    borner(vue);
    appliquer(vol);
  }
  function accueil(vol = true) {
    if (estMobile()) { const p = carteCourante().accueilMobile; regarder(p.x, p.y, kAccueil, vol, true); return; }
    // Bureau : on cadre l'ensemble des lieux dans l'espace libre, à droite de la légende, avec la place des étiquettes.
    const c = carteCourante();
    // En largeur, les lieux d'abord (la légende prend de la place) ; en hauteur, aussi la forêt et les directions.
    const xs = LIEUX.map((l) => l.x), ys = [...LIEUX, c.foret, ...(c.directions || [])].map((l) => l.y);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const z = zoneLibre();
    const g = z.l + 40, d = z.r - 250, h = z.t + 30, b = z.b - 40;
    const k = Math.max(kMin, Math.min(kAccueil, (d - g) / ((x1 - x0) * MAP_W), (b - h) / ((y1 - y0) * MAP_H)));
    vue.k = k;
    vue.x = (g + d) / 2 - (x0 + x1) / 2 * MAP_W * k;
    vue.y = (h + b) / 2 - (y0 + y1) / 2 * MAP_H * k;
    borner(vue);
    appliquer(vol);
  }
  function zoomer(f, cx, cy) {
    const { w, h } = dims();
    cx = cx == null ? w / 2 : cx; cy = cy == null ? h / 2 : cy;
    const k = Math.min(kMax, Math.max(kMin, vue.k * f));
    vue.x = cx - (cx - vue.x) * k / vue.k;
    vue.y = cy - (cy - vue.y) * k / vue.k;
    vue.k = k;
    borner(vue); appliquer(false);
  }

  // Glisser, pincer
  const pointeurs = new Map();
  let glisse = null;
  let aBouge = false;
  visionneuse.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if (e.target.closest('.carte-retour')) return;
    pointeurs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    aBouge = false;
    glisse = { x: e.clientX, y: e.clientY, vx: vue.x, vy: vue.y, k: vue.k, d: 0 };
    if (pointeurs.size === 2) {
      const [a, b] = [...pointeurs.values()];
      glisse.d = Math.hypot(a.x - b.x, a.y - b.y);
      glisse.cx = (a.x + b.x) / 2; glisse.cy = (a.y + b.y) / 2;
    }
    carte.classList.remove('is-vol');
  });
  visionneuse.addEventListener('pointermove', (e) => {
    if (!glisse || !pointeurs.has(e.pointerId)) return;
    pointeurs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointeurs.size === 2 && glisse.d) {
      const [a, b] = [...pointeurs.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      const k = Math.min(kMax, Math.max(kMin, glisse.k * d / glisse.d));
      const cx = (a.x + b.x) / 2, cy = (a.y + b.y) / 2;
      vue.x = cx - (glisse.cx - glisse.vx) * k / glisse.k;
      vue.y = cy - (glisse.cy - glisse.vy) * k / glisse.k;
      vue.k = k; aBouge = true;
      borner(vue); appliquer(false);
      return;
    }
    const dx = e.clientX - glisse.x, dy = e.clientY - glisse.y;
    if (!aBouge && Math.hypot(dx, dy) < 5) return;
    if (!aBouge) { aBouge = true; visionneuse.classList.add('is-glisse'); try { visionneuse.setPointerCapture(e.pointerId); } catch (err) { /* rien */ } }
    vue.x = glisse.vx + dx; vue.y = glisse.vy + dy;
    borner(vue); appliquer(false);
  });
  const finGlisse = (e) => {
    pointeurs.delete(e.pointerId);
    if (pointeurs.size === 1) {
      const [p] = [...pointeurs.values()];
      glisse = { x: p.x, y: p.y, vx: vue.x, vy: vue.y, k: vue.k, d: 0 };
      return;
    }
    if (pointeurs.size === 0) { glisse = null; visionneuse.classList.remove('is-glisse'); }
  };
  visionneuse.addEventListener('pointerup', finGlisse);
  visionneuse.addEventListener('pointercancel', finGlisse);
  // Un glissé ne doit pas déclencher le clic du repère sous le doigt.
  visionneuse.addEventListener('click', (e) => { if (aBouge) { e.stopPropagation(); e.preventDefault(); aBouge = false; } }, true);
  visionneuse.addEventListener('wheel', (e) => {
    e.preventDefault();
    const r = visionneuse.getBoundingClientRect();
    const d = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
    zoomer(Math.exp(-d * .0016), e.clientX - r.left, e.clientY - r.top);
  }, { passive: false });
  // Au clavier, un lieu hors de la vue ou sous la légende vient au centre de l'espace libre.
  visionneuse.addEventListener('focusin', (e) => {
    const el = e.target.closest('#reperes button');
    if (!el || !el.matches(':focus-visible')) return;
    const n = ($('.repere-n', el) || el).getBoundingClientRect();
    const cx = (n.left + n.right) / 2, cy = (n.top + n.bottom) / 2;
    const z = zoneLibre();
    if (z.r <= z.l || (cx > z.l && cx < z.r && cy > z.t && cy < z.b)) return;
    vue.x += (z.l + z.r) / 2 - cx; vue.y += (z.t + z.b) / 2 - cy;
    borner(vue); appliquer(false);
  });
  // Le navigateur ferait défiler le cadre de la carte vers l'élément qui prend le focus : c'est la vue qui bouge, pas lui.
  visionneuse.addEventListener('scroll', () => { visionneuse.scrollLeft = 0; visionneuse.scrollTop = 0; });
  visionneuse.addEventListener('keydown', (e) => {
    if (e.target !== visionneuse) return;
    const pas = 90;
    const t = { ArrowLeft: [pas, 0], ArrowRight: [-pas, 0], ArrowUp: [0, pas], ArrowDown: [0, -pas] }[e.key];
    if (t) { e.preventDefault(); vue.x += t[0]; vue.y += t[1]; borner(vue); appliquer(false); }
    if (e.key === '+' || e.key === '=') { e.preventDefault(); zoomer(1.25); }
    if (e.key === '-' || e.key === '_') { e.preventDefault(); zoomer(.8); }
  });
  $$('[data-zoom]').forEach((b) => b.addEventListener('click', () => {
    const z = b.dataset.zoom;
    if (z === 'in') { carte.classList.add('is-vol'); zoomer(1.35); }
    else if (z === 'out') { carte.classList.add('is-vol'); zoomer(1 / 1.35); }
    else if (z === 'revele') reveler(!revelee);
  }));

  /* ---------- Pages ---------- */
  const evin = `<p class="evin">${esc(L.CONTACT.evin)}</p>`;
  // `auto` : le navigateur prend la largeur affichée (images différées) ; les autres lisent la suite.
  const TAILLES = 'auto, (max-width: 900px) 92vw, 560px';
  const photo = (nom, alt, legende, ratio = '4 / 5') =>
    `<figure class="tirage" style="--ratio:${ratio}"><img src="${L.photo(nom)}" srcset="${L.photoSet(nom)}" sizes="${TAILLES}" alt="${esc(alt)}" loading="lazy" decoding="async"><figcaption>${legende}</figcaption></figure>`;
  const entete = (l, titre) => `<header class="p-entete">${l.annexe ? '' : `<span class="leg-n">${l.n || ICONE_PUNAISE}</span>`}<h2 class="p-titre" tabindex="-1">${titre}</h2></header>`;
  // Message sanitaire, copyright et pages légales : en pied de chaque page et de la légende (logos des labels : page « Les parcelles » seulement).
  const legal = () => `© ${new Date().getFullYear()} SCEV Lejeune · ${esc(L.CONTACT.raison)}<span class="pied-liens">${
    Object.entries(ANNEXES).map(([id, a]) => `<button type="button" data-go="${id}">${esc(a.court)}</button>`).join('')}</span>`;
  // Plus de liens « page précédente / suivante » entre les lieux : la légende et la croix suffisent.
  const pied = () => `<footer class="p-pied">${evin}<p class="pied-legal">${legal()}</p></footer>`;

  // Pages légales : elles s'ouvrent comme les autres, sans lieu sur la carte.
  const ANNEXES = {
    mentions: { nom: 'Mentions légales', court: 'Mentions légales', annexe: true },
    confidentialite: { nom: 'Confidentialité', court: 'Confidentialité', annexe: true },
    cookies: { nom: 'Cookies', court: 'Cookies', annexe: true }
  };
  const aCompleter = (t) => `<span class="a-completer">${t}</span>`;

  const PAGES = {
    maison: () => {
      const M = L.MAISON;
      return `${entete(lieu('maison'), 'La maison')}
      <p class="p-chapo">Au 67, avenue de Champagne, à Villers-Marmery. ${esc(L.CONTACT.mention)} : nous cultivons nos vignes et faisons notre vin.</p>
      <p class="plume">${M.depuis}</p>
      <p class="plume-legende">${esc(M.fondateur)}, né en ${M.depuis} : la première des ${esc(M.generationsTexte)} générations de vignerons.</p>
      <p class="p-texte" style="margin-top:20px">${esc(M.textes.histoire)}</p>
      <section class="p-bloc">
        <h3 class="p-sous">Onze générations</h3>
        <p class="p-texte">${esc(M.textes.heritage)}</p>
        <div class="tirages">
          ${photo('histoire-portrait-ancien-aieul', 'Une main tient une ancienne photographie en noir et blanc : le portrait d\'un aïeul en costume, devant le domaine.', 'Le portrait d\'un aïeul, tenu devant le domaine.', '3 / 4')}
          ${photo('vendanges-trois-generations-enfant', 'Trois générations autour d\'une caisse de raisins dans les vignes ; un enfant porte un chapeau de paille.', 'Trois générations, aux vendanges.', '3 / 4')}
        </div>
      </section>
      ${pied()}`;
    },

    pressoir: () => `${entete(lieu('pressoir'), 'Le pressoir')}
      <p class="p-chapo">Le raisin de nos vignes passe par le pressoir avant de descendre en cave.</p>
      <figure class="dessin"><img src="${ILL}pressoir.webp" alt="Dessin à l'encre et à l'aquarelle : le vieux pressoir en bois vu de dessus, des mains serrent la barre de fer qui fait tourner la vis.">
        <figcaption>Le vieux pressoir, dessiné d'après nos photos.</figcaption></figure>
      <div class="p-bloc">
        ${photo('histoire-pressoir-lejeune-1927', 'Photographie ancienne, sépia : des hommes en tablier dans un pressoir, devant de grands paniers d\'osier remplis de raisin.', 'Le pressoir Lejeune en 1927, photographie d\'archive de la famille.', '733 / 474')}
      </div>
      <div class="tirages">
        ${photo('pressoir-ancien-jus-detail', 'Détail du vieux pressoir en bois cerclé de fer, le jus s\'écoule dans la goulotte rouge.', 'Le jus s\'écoule du vieux pressoir.', '3 / 4')}
        ${photo('pressoir-tri-raisins-noirs-equipe', 'L\'équipe trie des grappes de raisin noir sur une table, dans le pressoir.', 'Le tri du Pinot Noir, à l\'entrée du pressoir.', '3 / 4')}
      </div>
      <section class="p-bloc vendanges">
        <img class="caisse" src="${ILL}caisse.webp" alt="" loading="lazy" decoding="async">
        <h3 class="p-sous">Les vendanges</h3>
        <p class="p-texte">${esc(L.ACTUALITES.find((a) => a.id === 'recrutement').texte)}</p>
        <button class="lien" type="button" data-go="actualites/recrutement">${FLECHE}Lire l'annonce dans les actualités</button>
      </section>
      ${pied()}`,

    // La liste des cuvées : les bouteilles au premier plan, à la manière du nuancier (concept 4).
    cuvees: () => `${entete(lieu('cuvees'), 'Les cuvées')}
      <p class="p-chapo">Cinq champagnes de nos vignes, Premier Cru et Grand Cru, vieillis sur lattes de trois à six ans.</p>
      <ul class="etagere">
        ${L.CUVEES.map((c) => `<li style="--fond-teinte:${c.teinte.fond}">
          <button class="etagere-cuvee" type="button" data-go="cuvees/${c.id}">
            <span class="etagere-scene"><img class="etagere-bouteille" src="${c.bouteille}" alt=""></span>
            <span class="etagere-texte"><span class="etagere-nom">${esc(c.name)}</span><span class="etagere-mots">${esc(c.mots)}</span><span class="etagere-cru">${esc(c.cru)}</span></span>
            ${c.distinction ? `<span class="aide">${esc(c.distinction)}</span><span class="etagere-medaille" aria-hidden="true"><b>Médaille d'Or</b>Paris 2026</span>` : ''}
          </button></li>`).join('')}
      </ul>
      <p class="confirmer">Millésime 2019 : la bouteille montrée porte l'étiquette 2016, visuel provisoire.</p>
      ${pied()}`,

    parcelles: () => {
      const M = L.MAISON;
      return `${entete(lieu('parcelles'), 'Les parcelles')}
      <p class="p-chapo">${esc(M.textes.vignoble)}</p>
      <div class="chiffres">
        <p class="chiffre"><b>${M.parcelles}</b><span>parcelles, ${esc(M.parcellesAres)}</span></p>
        <p class="chiffre"><b>2</b><span>cépages</span></p>
        <p class="chiffre"><b>3</b><span>communes</span></p>
      </div>
      <div class="cepages">
        <div class="cepage" style="--lavis:#C9C46F"><h3>Chardonnay</h3><p>Lavis doré, pour le raisin blanc.</p></div>
        <div class="cepage" style="--lavis:#8E5A78"><h3>Pinot Noir</h3><p>Lavis violine, pour le raisin noir.</p></div>
      </div>
      <p class="a-recueillir"><b>Plan des 35 parcelles à fournir par la famille.</b> Les vignes dessinées sur la carte sont un décor, pas un relevé : leurs emplacements réels y seront hachurés aux deux lavis.</p>
      <section class="p-bloc">
        <h3 class="p-sous">Trois communes</h3>
        <ul class="communes">${M.communes.map((c) => `<li><b>${esc(c.nom)}</b><i>${esc(c.caractere)}</i><span>${esc(c.cru)}</span></li>`).join('')}</ul>
      </section>
      <section class="p-bloc">
        <h3 class="p-sous">Nos labels</h3>
        <ul class="labels">${M.labels.map((l) => `<li class="label">
          <img class="label-logo label-${l.id}" src="${l.logo}" alt="" loading="lazy" decoding="async">
          <p><b>${esc(l.nom)}</b>${esc(l.texte)}</p></li>`).join('')}</ul>
      </section>
      <div class="tirages">
        ${photo('vignes-grappes-chardonnay-dorees', 'Grappes de chardonnay dorées au soleil, entre les feuilles.', 'Le Chardonnay, à maturité.', '3 / 4')}
        ${photo('vignes-grappes-pinot-feuilles-automne', 'Grappes de pinot noir parmi des feuilles qui jaunissent.', 'Le Pinot Noir, à l\'automne.', '3 / 4')}
      </div>
      <div class="p-bloc">${photo('vendanges-panier-raisins-blancs', 'Un panier rempli de raisins blancs posé entre les rangs.', 'Un panier de Chardonnay, entre les rangs.', '4 / 3')}</div>
      ${pied()}`;
    },

    venir: () => {
      const C = L.CONTACT;
      const tel = (t) => `<a href="tel:${t.replace(/\s/g, '')}">${esc(t)}</a>`;
      return `${entete(lieu('venir'), 'Venir au domaine')}
      <p class="adresse">${lienMaps(C.adresse.map(esc).join('<br>'))}<em>${esc(L.MAISON.textes.prevenir)}</em></p>
      <p class="p-texte" style="margin-top:16px">${esc(L.MAISON.textes.accueil)}</p>
      <dl class="coord">
        <dt>Téléphone</dt><dd>${tel(C.tel)}</dd>
        <dt>Portable</dt><dd>${tel(C.portable)}</dd>
        <dt>Courriel</dt><dd><a href="mailto:${esc(C.email)}">${esc(C.email)}</a></dd>
        <dt>Instagram</dt><dd>${esc(C.instagram)}</dd>
      </dl>
      <p class="confirmer">Coordonnées reprises du site actuel, à confirmer par la famille.</p>
      <section class="p-bloc">
        <h3 class="p-sous">Points de retrait</h3>
        <ul class="retraits">${C.retraits.map((r) => `<li><b>${esc(r.lieu)}</b>${esc(r.detail)}</li>`).join('')}</ul>
        <p class="confirmer">D'après le site actuel, à confirmer.</p>
      </section>
      <section class="p-bloc" id="ecrire">
        <h3 class="p-sous">Nous écrire</h3>
        <div id="form-zone"></div>
      </section>
      ${pied()}`;
    },

    actualites: () => {
      return `${entete(lieu('actualites'), 'Les actualités')}
      <p class="p-chapo">Les nouvelles du domaine : distinctions, vendanges, cuvée de saison.</p>
      <ol class="actus">
        ${L.ACTUALITES.map((a) => {
          const cuvee = L.CUVEES.find((c) => c.id === a.cuvee);
          const visuel = a.image
            ? `<img class="actu-image" src="${a.image.src}" srcset="${L.photoSet(a.image.src)}" sizes="200px" alt="${esc(a.image.alt)}" loading="lazy" decoding="async">`
            : cuvee ? `<span class="actu-image actu-bouteille" style="--fond-teinte:${cuvee.teinte.fond}"><img src="${cuvee.bouteille}" alt="" loading="lazy" decoding="async"></span>` : '';
          return `<li class="actu${visuel ? ' a-image' : ''}" id="news-${a.id}">
          <div class="actu-corps">
            <p class="actu-date">${esc(a.date)} · ${esc(a.tag.toLowerCase())}${a.aConfirmer ? ' · à confirmer' : ''}</p>
            <h3 class="actu-titre">${esc(a.titre)}</h3>
            <p class="p-texte">${esc(a.texte)}</p>
            ${a.suite ? `<button class="lien" type="button" data-go="${a.suite[0]}">${FLECHE}${a.suite[1]}</button>` : ''}
          </div>
          ${visuel}
        </li>`;
        }).join('')}
      </ol>
      ${pied()}`;
    },

    mentions: () => {
      const C = L.CONTACT;
      return `${entete(ANNEXES.mentions, 'Mentions légales')}
      <section class="p-bloc legal">
        <h3 class="p-sous">Éditeur du site</h3>
        <dl class="coord">
          <dt>Société</dt><dd>SCEV Lejeune, nom commercial ${esc(C.raison)}</dd>
          <dt>Forme, capital</dt><dd>${aCompleter('Société civile d\'exploitation viticole, capital à compléter')}</dd>
          <dt>Siège</dt><dd>${C.adresse.map(esc).join(', ')}</dd>
          <dt>Téléphone</dt><dd>${esc(C.tel)}</dd>
          <dt>Courriel</dt><dd><a href="mailto:${esc(C.email)}">${esc(C.email)}</a></dd>
          <dt>RCS, SIRET</dt><dd>${aCompleter('À compléter')}</dd>
          <dt>TVA</dt><dd>${aCompleter('Numéro de TVA intracommunautaire à compléter')}</dd>
          <dt>Publication</dt><dd>${aCompleter('Directeur ou directrice de la publication à compléter')}</dd>
        </dl>
      </section>
      <section class="p-bloc legal">
        <h3 class="p-sous">Hébergement</h3>
        <p class="p-texte">${aCompleter('Nom, adresse et téléphone de l\'hébergeur du site, à compléter à la mise en ligne.')}</p>
      </section>
      <section class="p-bloc legal">
        <h3 class="p-sous">Propriété intellectuelle</h3>
        <p class="p-texte">Les textes, photographies et illustrations de ce site appartiennent à la SCEV Lejeune. Toute reproduction demande son accord écrit.</p>
        <p class="p-texte">Photographies : famille Lejeune. Illustrations : dessinées d'après des photographies du domaine. ${aCompleter('Crédits à confirmer.')}</p>
      </section>
      <p class="confirmer">Page à faire relire par un professionnel avant la mise en ligne.</p>
      ${pied()}`;
    },

    confidentialite: () => `${entete(ANNEXES.confidentialite, 'Confidentialité')}
      <p class="p-chapo">Ce que nous faisons des informations que vous nous confiez.</p>
      <section class="p-bloc legal">
        <h3 class="p-sous">Le formulaire de contact</h3>
        <p class="p-texte">Quand vous nous écrivez, nous recevons votre nom, votre adresse électronique, l'objet de votre demande et votre message. Ils servent uniquement à vous répondre et, pour une commande, à la préparer. Seule la famille y a accès ; rien n'est vendu ni transmis.</p>
        <p class="p-texte">Ces informations sont gardées ${aCompleter('trois ans après notre dernier échange (durée à confirmer)')}, puis effacées.</p>
      </section>
      <section class="p-bloc legal">
        <h3 class="p-sous">Vos droits</h3>
        <p class="p-texte">Vous pouvez consulter, corriger ou faire effacer vos informations, ou vous opposer à leur utilisation, en écrivant à <a href="mailto:${esc(L.CONTACT.email)}">${esc(L.CONTACT.email)}</a>. Si la réponse ne vous convient pas, vous pouvez vous adresser à la CNIL (cnil.fr).</p>
      </section>
      <section class="p-bloc legal">
        <h3 class="p-sous">Mesure d'audience</h3>
        <p class="p-texte">${aCompleter('Selon l\'outil retenu (Matomo ou Google Analytics) : à compléter.')}</p>
      </section>
      <p class="confirmer">Page à faire relire par un professionnel avant la mise en ligne.</p>
      ${pied()}`,

    cookies: () => `${entete(ANNEXES.cookies, 'Cookies')}
      <section class="p-bloc legal">
        <p class="p-texte">Ce site ne dépose aucun cookie publicitaire.</p>
        <p class="p-texte">Il garde dans votre navigateur la liste des lieux déjà visités sur la carte, pour les colorier à votre retour. Cette information ne quitte pas votre appareil.</p>
        <p class="p-texte">${aCompleter('Mesure d\'audience : à compléter selon l\'outil retenu. Avec Google Analytics, ajouter ici le lien « Gérer mes cookies ».')}</p>
      </section>
      ${pied()}`
  };

  // Fiche d'une cuvée : l'illustration, les couleurs et les annotations de dégustation autour de la bouteille.
  function fiche(id) {
    const i = L.CUVEES.findIndex((c) => c.id === id);
    const c = L.CUVEES[i];
    const suiv = L.CUVEES[(i + 1) % L.CUVEES.length];
    const T = c.teinte;
    const fl = '<svg viewBox="0 0 70 40" aria-hidden="true"><path d="M2 6C24 4 44 12 62 30M54 30.5l8 .5-1-8"/></svg>';
    return `<nav class="fiche-barre" aria-label="Les cuvées">
        <button class="bouton bouton-trait fiche-retour" type="button" data-go="cuvees">${FLECHE_G}Toutes les cuvées</button>
        <button class="fiche-suivante" type="button" data-go="cuvees/${suiv.id}"><span><small>Cuvée suivante</small>${esc(suiv.name)}</span>${FLECHE}</button>
      </nav>
      <article class="fiche" style="--teinte:${T.lavis};--fond-teinte:${T.fond}">
        <div class="fiche-scene">
          <span class="fiche-lavis"></span>
          <img class="fiche-feuille" src="${ILL}feuille-${c.dessin}.webp" alt="">
          <img class="fiche-bouteille" src="${c.bouteille}" alt="Bouteille de ${esc(c.name)}">
          <img class="fiche-grappe" src="${ILL}grappe-${c.dessin}.webp" alt="">
          ${c.tasting.map(([k, v], j) => `<p class="annot annot-${j + 1}"><b>${esc(k)}</b>${esc(v)}${fl}</p>`).join('')}
          ${c.noteEtiquette ? `<p class="fiche-etiquette">${esc(c.noteEtiquette)}</p>` : ''}
        </div>
        <div class="fiche-texte">
          <h2 class="p-titre fiche-nom" tabindex="-1"><span class="aide">Les cuvées : </span>${esc(c.name)}</h2>
          <p class="fiche-cru">${esc(c.cru)} · ${esc(c.mots.toLowerCase())}</p>
          ${c.distinction ? `<p class="fiche-distinction"><span class="fiche-medaille" aria-hidden="true"></span>${esc(c.distinction)}</p>` : ''}
          <p class="p-texte">${esc(c.desc)}</p>
          <dl class="faits">${c.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><span class="points" aria-hidden="true"></span><dd>${esc(v)}</dd></div>`).join('')}</dl>
          <p class="accords"><b>Accords</b>${esc(c.accords)}</p>
          ${c.aConfirmer ? `<p class="a-confirmer"><b>À confirmer par la famille</b>${esc(c.aConfirmer)}</p>` : ''}
          <div class="fiche-actions">
            <button class="bouton bouton-pinot" type="button" data-go="venir/${c.id}">Commander cette cuvée</button>
          </div>
        </div>
      </article>
      ${pied()}`;
  }

  /* ---------- Formulaire ---------- */
  function rendreFormulaire() {
    const zone = $('#form-zone');
    if (!zone) return;
    const C = L.CONTACT;
    if (state.envoye) {
      zone.innerHTML = `<div class="merci" tabindex="-1"><h3>${esc(C.merci[0])}</h3><p>${esc(C.merci[1])}</p></div>`;
      return;
    }
    const cercle = '<svg viewBox="0 0 100 44" preserveAspectRatio="none" aria-hidden="true"><path d="M8 26C6 12 30 4 54 5c22 1 40 6 39 18-1 13-24 18-48 17C22 39 6 33 9 20 11 12 22 8 34 7"/></svg>';
    zone.innerHTML = `<form class="form" novalidate>
      <fieldset class="objets"><legend>Votre demande</legend>
        ${C.objets.map((o) => `<label class="objet"><input type="radio" name="objet" value="${esc(o)}"${o === state.objet ? ' checked' : ''}><span>${esc(o)}${cercle}</span></label>`).join('')}
      </fieldset>
      <p class="form-aide">Les champs marqués « obligatoire » sont nécessaires pour vous répondre.</p>
      <div class="champ" id="champ-cuvee"${state.objet === 'Commande' ? '' : ' hidden'}><label for="f-cuvee">Cuvée souhaitée</label>
        <select id="f-cuvee" name="cuvee">${L.CUVEES.map((c) => `<option value="${c.id}"${c.id === state.cuveeForm ? ' selected' : ''}>${esc(c.name)}</option>`).join('')}</select></div>
      <div class="champ"><label for="f-nom">Nom <i>(obligatoire)</i></label>
        <input id="f-nom" name="nom" autocomplete="name" required aria-describedby="e-nom"><p class="champ-erreur" id="e-nom" hidden></p></div>
      <div class="champ"><label for="f-email">Courriel <i>(obligatoire)</i></label>
        <input id="f-email" name="email" type="email" autocomplete="email" required aria-describedby="e-email"><p class="champ-erreur" id="e-email" hidden></p></div>
      <div class="champ"><label for="f-message">Message</label>
        <textarea id="f-message" name="message" placeholder="${esc(C.placeholders[state.objet])}"></textarea></div>
      <button class="bouton bouton-pinot" type="submit">Envoyer
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"/></svg></button>
      <p class="form-note">Vos coordonnées servent uniquement à vous répondre. <button type="button" class="lien-texte" data-go="confidentialite">Confidentialité</button></p>
    </form>`;
    const form = $('form', zone);
    form.addEventListener('change', (e) => {
      if (e.target.name === 'objet') {
        state.objet = e.target.value;
        $('#champ-cuvee', zone).hidden = state.objet !== 'Commande';
        $('textarea', zone).placeholder = C.placeholders[state.objet];
      }
      if (e.target.name === 'cuvee') state.cuveeForm = e.target.value;
    });
    // Une erreur s'affiche sous son champ, reliée à lui ; elle s'efface dès que la saisie est bonne.
    const ERREURS = { nom: 'Indiquez votre nom.', email: 'Indiquez votre adresse de courriel.' };
    const controler = (champ) => {
      const vide = !champ.value.trim();
      const texte = vide ? ERREURS[champ.name] : champ.validity.valid ? '' : 'Cette adresse semble incomplète. Exemple : nom@exemple.fr';
      const p = $('#e-' + champ.name, form);
      p.textContent = texte; p.hidden = !texte;
      if (texte) champ.setAttribute('aria-invalid', 'true'); else champ.removeAttribute('aria-invalid');
      return !texte;
    };
    form.addEventListener('input', (e) => { if (e.target.getAttribute('aria-invalid')) controler(e.target); });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fautifs = $$('[required]', form).filter((c) => !controler(c));
      if (fautifs.length) { fautifs[0].focus(); return; }
      state.envoye = true; // aucun envoi pour l'instant
      rendreFormulaire();
      $('.merci', zone).focus();
    });
  }

  /* ---------- Focus : ce qui est recouvert est hors d'atteinte, et on revient d'où l'on vient ---------- */
  let fenetreOuverte = false;
  // La fenêtre rend tout le reste inerte ; sur mobile, une page ouverte aussi, et la carte recouvre l'accueil.
  function rendreInerte() {
    const plein = fenetreOuverte ? fenetre : (estMobile() && state.page ? carnet : null);
    const libres = ['toast', 'reglages'];
    [...body.children].forEach((el) => {
      if (el.tagName === 'SCRIPT' || libres.includes(el.id)) return;
      el.inert = plein ? el !== plein : (el.id === 'itineraire' && body.classList.contains('is-carte'));
    });
  }
  let origine = null; // l'élément qui a ouvert la page
  function retenirOrigine(el) {
    if (el.closest('#carnet') || el.classList.contains('repere-fenetre')) return;
    // Une ligne du menu mobile disparaît avec lui : on reviendra au bouton « Menu ».
    origine = estMobile() && el.closest('.cartouche') ? $('.menu-bouton') : el;
  }
  function rendreFocus(id) {
    const a = document.activeElement;
    if (a && a !== body && !carnet.contains(a) && !fenetre.contains(a)) return; // le visiteur est déjà ailleurs
    const visible = (el) => el && el.isConnected && el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden';
    const cible = [origine, $(`[data-leg="${id}"]`), $('.menu-bouton'), visionneuse].find(visible);
    origine = null;
    if (cible) cible.focus({ preventScroll: true });
  }

  // Au survol ou à l'appui sur une cuvée, ses dessins se chargent : ils sont là quand la fiche apparaît.
  const dessinsPrets = new Map();
  document.addEventListener('pointerover', (e) => {
    const b = e.target.closest && e.target.closest('[data-go^="cuvees/"]');
    const id = b && b.dataset.go.slice(7);
    const c = id && L.CUVEES.find((x) => x.id === id);
    if (!c || dessinsPrets.has(id)) return;
    dessinsPrets.set(id, ['feuille', 'grappe'].map((d) => { const i = new Image(); i.src = `${ILL}${d}-${c.dessin}.webp`; return i; }));
  });

  /* ---------- Ouvrir / fermer ---------- */
  let cleRendue = null;
  /* Sous WordPress, les pages sont écrites par le serveur dans #contenus (masqué) : on déplace leur contenu dans le
     carnet, et on l'y range en changeant de page. Sans serveur, PAGES et fiche() les fabriquent ici. */
  const contenus = $('#contenus');
  let empruntee = null;
  function poserPage(cle, id, sub) {
    if (empruntee) empruntee.append(...page.childNodes);
    empruntee = contenus && $(`[data-page="${cle}"]`, contenus);
    if (!empruntee) { page.innerHTML = cle.indexOf('cuvees/') === 0 ? fiche(sub) : PAGES[id](); return; }
    page.replaceChildren(...empruntee.childNodes);
    // Tout est différé tant que la page est masquée ; une fois posée, ses images principales se chargent d'emblée.
    $$('img[data-direct]', page).forEach((i) => { i.loading = 'eager'; });
  }
  let poseTimer = 0;
  const OBJETS = { vendanges: 'Vendanges', visite: 'Visite & dégustation' };
  const estCuvee = (sub) => L.CUVEES.some((c) => c.id === sub);

  function ouvrir(id, sub, depuisClic) {
    const l = lieu(id) || ANNEXES[id];
    if (!l) return fermer();
    const cle = id === 'cuvees' && estCuvee(sub) ? 'cuvees/' + sub : id;
    const changePage = state.page !== id || (id === 'cuvees' && state.sub !== sub);
    const premier = !state.page;
    state.page = id; state.sub = sub;
    const prefill = id === 'venir' && sub && (estCuvee(sub) || OBJETS[sub]);
    if (prefill) {
      state.objet = estCuvee(sub) ? 'Commande' : OBJETS[sub]; state.envoye = false;
      if (estCuvee(sub)) state.cuveeForm = sub;
    }

    // La page des cuvées s'ouvre en grand, jusqu'à la légende : les bouteilles ont la place.
    body.classList.toggle('is-large', id === 'cuvees' && !estMobile());

    if (cleRendue !== cle || prefill) {
      poserPage(cle, id, sub);
      cleRendue = cle;
      page.scrollTop = 0;
      if (id === 'venir') rendreFormulaire();
      page.classList.remove('is-change'); void page.offsetWidth; page.classList.add('is-change');
    }
    if (id === 'actualites' && sub) {
      const cible = $('#news-' + sub, page);
      $$('.actu.is-cible', page).forEach((a) => a.classList.remove('is-cible'));
      if (cible) { cible.classList.add('is-cible'); requestAnimationFrame(() => cible.scrollIntoView({ block: 'center', behavior: reduit.matches ? 'auto' : 'smooth' })); }
    }
    if (prefill) requestAnimationFrame(() => $('#ecrire', page) && $('#ecrire', page).scrollIntoView({ block: 'start' }));

    body.classList.add('is-carnet');
    carnet.hidden = false;
    rendreInerte();
    // Une page s'ouvre toujours en haut, même rouverte (le navigateur rendait la position gardée pendant qu'elle était masquée).
    if (changePage) page.scrollTop = 0;
    clearTimeout(poseTimer);
    $$('[data-leg]').forEach((b) => { if (b.dataset.leg === id) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
    $$('.repere[data-go]').forEach((b) => b.classList.toggle('is-actif', b.dataset.go === id));
    $('.repere-fenetre').hidden = id !== 'maison';

    const neuf = marquerVu(id);
    const delaiVol = reduit.matches ? 0 : (premier ? 700 : 450);
    if (l.annexe) {
      accentuer(null);
    } else if ((!estMobile() || body.classList.contains('is-carte')) && !estLarge()) {
      regarderLieu(l, true);
      // Le trait se retrace puis l'aquarelle se diffuse, une fois la vue arrivée.
      if (neuf) setTimeout(() => colorier(id, true), delaiVol);
      if (accentue !== id) { accentuer(null); setTimeout(() => { if (state.page === id) accentuer(id); }, delaiVol); }
    } else {
      if (neuf) colorier(id, false);
      accentuer(id);
    }
    const delai = (premier && !estMobile() && !reduit.matches) ? 380 : 0;
    poseTimer = setTimeout(() => {
      requestAnimationFrame(() => carnet.classList.add('is-pose'));
      if (depuisClic) setTimeout(() => { if (state.page !== id) return; const h = $('.p-titre', page); if (h) h.focus({ preventScroll: true }); }, 60);
    }, delai);
    if (state.sub === 'fenetre' && id === 'maison') ouvrirFenetre(); else fermerFenetre(true);
    if (changePage && estMobile()) ouvrirTiroir(false);
    setTimeout(eviter, 60);
  }

  // Cadre la vue sur un lieu ouvert, à droite de la légende et à gauche de la page.
  function regarderLieu(l, vol) {
    const f = l.vue ? l.vue.f : (l.id === 'parcelles' ? 1.05 : 1.55);
    const k = Math.max((estMobile() ? kAccueil * 1.4 : kAccueil) * f, kMin);
    regarder(l.vue ? l.vue.x : l.x, l.y, Math.min(k, kMax), vol);
  }

  function fermer() {
    const quittee = state.page;
    state.page = null; state.sub = null;
    carnet.classList.remove('is-pose');
    body.classList.remove('is-carnet', 'is-large');
    clearTimeout(poseTimer);
    poseTimer = setTimeout(() => { if (!state.page) carnet.hidden = true; }, reduit.matches ? 0 : 450);
    $$('.repere[data-go]').forEach((b) => b.classList.remove('is-actif'));
    $$('[data-leg]').forEach((b) => b.removeAttribute('aria-current'));
    $('.repere-fenetre').hidden = true;
    fermerFenetre(true);
    rendreInerte();
    setTimeout(() => { eviter(); if (quittee && !state.page) rendreFocus(quittee); }, 60);
    accentuer(null);
    // La carte revient doucement dans ses bornes habituelles (elle avait pu glisser sous la page).
    if (!estMobile()) { const avant = vue.x; borner(vue); if (vue.x !== avant) appliquer(true); }
  }

  // L'easter egg : la fenêtre de la maison, ouverte depuis la carte.
  const fenetre = $('#fenetre');
  function ouvrirFenetre() {
    fenetre.hidden = false;
    fenetreOuverte = true;
    rendreInerte();
    requestAnimationFrame(() => requestAnimationFrame(() => fenetre.classList.add('is-ouverte')));
    setTimeout(() => $('.fenetre-fermer').focus({ preventScroll: true }), 50);
  }
  function fermerFenetre(silence) {
    if (!fenetreOuverte) return;
    fenetreOuverte = false;
    rendreInerte();
    // Retour au repère de la fenêtre, ou au titre de la page si le repère n'est pas atteignable.
    if (state.page === 'maison') {
      const r = $('.repere-fenetre');
      r.focus({ preventScroll: true });
      if (document.activeElement !== r) { const h = $('.p-titre', page); if (h) h.focus({ preventScroll: true }); }
    }
    fenetre.classList.remove('is-ouverte');
    setTimeout(() => { if (!fenetre.classList.contains('is-ouverte')) fenetre.hidden = true; }, reduit.matches ? 0 : 400);
    if (!silence) aller('maison');
  }

  /* ---------- Routeur (hash) ---------- */
  function aller(cible) {
    if (cible) {
      if (location.hash === '#' + cible) route(); else location.hash = cible;
    } else {
      if (location.hash) history.pushState(null, '', location.pathname + location.search);
      route();
    }
  }
  let depuisClic = false;
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    const [id, sub] = h.split('/');
    if (ANCIENS[id]) {
      history.replaceState(null, '', location.pathname + location.search + '#' + [ANCIENS[id], sub].filter(Boolean).join('/'));
      return route();
    }
    body.classList.toggle('is-carte', estMobile() && (id === 'carte' || (body.classList.contains('is-carte') && !!lieu(id))));
    if (id === 'carte') { fermer(); if (estMobile()) { chargerCarte(); bornes(); accueil(false); foret(false); } }
    else if (id === 'legende') { fermer(); if (estMobile()) ouvrirTiroir(true, true); else focusDoux($('.cartouche-liste button')); }
    else if (lieu(id) || ANNEXES[id]) ouvrir(id, sub || null, depuisClic);
    else fermer();
    rendreInerte();
    depuisClic = false;
  }
  window.addEventListener('hashchange', route);

  /* ---------- Clics ---------- */
  document.addEventListener('click', (e) => {
    const go = e.target.closest('[data-go]');
    if (go) {
      e.preventDefault();
      depuisClic = true;
      retenirOrigine(go);
      const cible = go.dataset.go;
      if (estMobile() && go.closest('.cartouche')) ouvrirTiroir(false);
      if (location.hash === '#' + cible) route(); else location.hash = cible;
      return;
    }
    const act = e.target.closest('[data-action]');
    if (!act) return;
    const a = act.dataset.action;
    if (a === 'fermer') {
      if (estMobile() && body.classList.contains('is-carte')) location.hash = 'carte';
      else aller('');
    }
    if (a === 'accueil') { ouvrirTiroir(false); aller(''); accueil(true); if (estMobile()) { body.classList.remove('is-carte'); window.scrollTo({ top: 0, behavior: 'smooth' }); } }
    if (a === 'fermer-fenetre') aller('maison');
    if (a === 'tiroir') { parClavier = e.detail === 0; ouvrirTiroir(!body.classList.contains('is-tiroir')); parClavier = false; }
    if (a === 'ouvrir-carte') { ouvrirTiroir(false); location.hash = 'carte'; }
    if (a === 'fermer-carte') { body.classList.remove('is-carte'); aller(''); }
  });

  let parClavier = false;
  function focusDoux(el) {
    // Focus déplacé par le programme (ancre #legende) : pas d'anneau tant qu'on n'utilise pas le clavier.
    if (!el) return;
    el.setAttribute('data-focus-doux', '');
    el.focus({ preventScroll: true });
    const fin = () => { el.removeAttribute('data-focus-doux'); el.removeEventListener('blur', fin); document.removeEventListener('keydown', fin); };
    el.addEventListener('blur', fin); document.addEventListener('keydown', fin);
  }
  function ouvrirTiroir(on, depuisAncre) {
    body.classList.toggle('is-tiroir', on);
    $('.menu-bouton').setAttribute('aria-expanded', String(on));
    const b = $('.cartouche-liste button');
    if (on && parClavier) setTimeout(() => b && b.focus({ preventScroll: true }), 80);
    else if (on && depuisAncre) setTimeout(() => focusDoux(b), 80);
  }

  // Langues : un bouton qui ouvre une courte liste, chaque langue écrite dans sa langue. Traductions pas encore prêtes.
  const NOTES_LANGUE = {
    en: 'English version coming soon.',
    'zh-Hans': '中文版即将推出。',
    ja: '日本語版は準備中です。'
  };
  const languesBouton = $('.langues-bouton');
  const languesListe = $('#langues-liste');
  // Le bouton montre la langue courante en abrégé (la place manque à côté de « Venir au domaine »).
  function listeLangues(on, focus) {
    languesListe.hidden = !on;
    languesBouton.setAttribute('aria-expanded', String(on));
    if (on && focus) $('[aria-current="true"]', languesListe).focus();
  }
  languesBouton.addEventListener('click', (e) => listeLangues(languesListe.hidden, e.detail === 0));
  languesListe.addEventListener('click', (e) => {
    const b = e.target.closest('[data-lang]');
    if (!b) return;
    listeLangues(false);
    languesBouton.focus();
    if (NOTES_LANGUE[b.dataset.lang]) toast('La traduction est en préparation.', NOTES_LANGUE[b.dataset.lang], b.dataset.lang);
  });
  document.addEventListener('click', (e) => { if (!languesListe.hidden && !e.target.closest('.langues')) listeLangues(false); });
  $('.langues').addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !languesListe.hidden) { e.stopPropagation(); listeLangues(false); languesBouton.focus(); }
  });

  // Pied de la légende : copyright, pages légales.
  $('#legende-legal').innerHTML = legal();

  let toastTimer = 0;
  function toast(texte, avant, langue) {
    const t = $('#toast');
    t.textContent = texte;
    if (avant) { const s = document.createElement('span'); s.lang = langue; s.textContent = avant + ' '; t.prepend(s); }
    t.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('is-on'), 3600);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!fenetre.hidden) { aller('maison'); return; }
    if (body.classList.contains('is-tiroir')) { ouvrirTiroir(false); $('.menu-bouton').focus(); return; }
    if (state.page) {
      const retour = state.page === 'cuvees' && state.sub ? 'cuvees' : (estMobile() && body.classList.contains('is-carte') ? 'carte' : '');
      depuisClic = !!retour && retour !== 'carte'; // de la fiche à la liste, le focus va au titre
      aller(retour);
      return;
    }
    if (body.classList.contains('is-carte')) { body.classList.remove('is-carte'); aller(''); }
  });

  /* ---------- Mobile : l'accueil part de la maison, puis le chemin à travers le domaine ---------- */
  function vignette(x, y, z) {
    // Recadre la carte en couleur autour de (x, y) ; z = part de la largeur de carte visible.
    const taille = 100 / z;
    const borne = (v) => Math.max(0, Math.min(100, v));
    const px = borne((0.5 - x * taille / 100) / (1 - taille / 100) * 100);
    const ratioH = (MAP_H / MAP_W) * taille; // hauteur de l'image en % de la largeur du cadre (cadre carré)
    const py = borne((0.5 - y * ratioH / 100) / (1 - ratioH / 100) * 100);
    return `background-image:url(${ILL}${carteCourante().couleur}-1600.webp);background-size:${taille}% auto;background-position:${px}% ${py}%`;
  }
  const chemin = (sens) => `<svg class="chemin" viewBox="0 0 100 110" preserveAspectRatio="none" aria-hidden="true"><path d="${sens ? 'M22 0C22 40 78 46 78 110' : 'M78 0C78 40 22 46 22 110'}"/></svg>`;
  const ETAPES = [
    { id: 'cuvees', texte: 'Nos cinq champagnes, Premier Cru et Grand Cru, vieillis sur lattes de trois à six ans.', lien: 'Voir les cuvées' },
    { id: 'pressoir', texte: 'Le vieux pressoir de bois, et la photographie du pressoir Lejeune en 1927.', z: .26 },
    { id: 'parcelles', texte: L.MAISON.textes.vignoble, z: .42 },
    { id: 'actualites', texte: 'Médaille d\'Or pour la Grande Réserve, vendanges, cuvée de saison : les nouvelles du domaine.', z: .26 },
    { id: 'venir', html: `${lienMaps(esc(L.CONTACT.adresse.join(', ')))}. ${esc(L.MAISON.textes.prevenir)}`, z: .24, lien: 'Préparer votre venue' }
  ];
  function rendreItineraire() {
    const it = $('#itineraire');
    const m = lieu('maison');
    it.innerHTML = `<section class="it-intro">
        <div class="it-vue" style="--forme:url(${BASE}tache-1.png);${vignette(m.vue ? m.vue.x : m.x, m.y, .36)}" role="img" aria-label="La maison Lejeune, dessinée d'après une photo aérienne : longs toits de tuiles, lucarnes et cour fermée."></div>
        <h2 class="p-titre">La maison, depuis 1684</h2>
        <p class="p-chapo">Champagne Lejeune Père &amp; Fils, ${esc(L.CONTACT.mention.toLowerCase())} au 67, avenue de Champagne, à Villers-Marmery. Onze générations de vignerons.</p>
        <div class="it-actions">
          <button class="bouton bouton-trait" type="button" data-go="maison">Entrer dans la maison${FLECHE}</button>
        </div>
      </section>` +
      ETAPES.map((et, i) => {
        const l = lieu(et.id);
        const num = `<span class="leg-n">${l.n || ICONE_PUNAISE}</span>`;
        const visuel = et.id === 'cuvees'
          ? `<div class="etape-bouteilles">${L.CUVEES.map((c) => `<button type="button" data-go="cuvees/${c.id}" aria-label="${esc(c.name)}" style="--fond-teinte:${c.teinte.fond}"><img src="${c.bouteille}" alt="" loading="lazy" decoding="async"></button>`).join('')}</div>`
          : `<div class="etape-vue" style="--forme:url(${BASE}tache-${l.forme || 1}.png);${vignette(l.x, l.y, et.z)}" role="img" aria-label="Détail de la carte dessinée : ${esc(l.nom)}"></div>`;
        return `${chemin(i % 2 === 0)}<section class="etape${et.id === 'cuvees' ? ' etape-cuvees' : ''}">
          ${visuel}
          <div class="etape-tete">${num}<h2><button class="etape-titre" type="button" data-go="${l.id}">${esc(l.nom)}</button></h2></div>
          <p>${et.html || esc(et.texte)}</p>
          ${et.lien ? `<button class="lien" type="button" data-go="${l.id}">${FLECHE}${et.lien}</button>` : ''}
        </section>`;
      }).join('') +
      `<p class="evin it-fin">${esc(L.CONTACT.evin)}</p>`;
  }
  rendreItineraire();

  /* ---------- Démarrage ---------- */
  function mesurer() { bornes(); if (!state.page) accueil(false); else if (!estLarge()) regarderLieu(lieu(state.page), false); }
  window.addEventListener('resize', () => { bornes(); if (!state.page) accueil(false); else { borner(vue); appliquer(false); } });
  carnet.addEventListener('transitionend', (e) => { if (e.target === carnet || e.target.classList.contains('carnet-feuille')) eviter(); });
  carte.addEventListener('transitionend', (e) => { if (e.target === carte) eviter(); });
  mobileQ.addEventListener('change', () => {
    body.classList.remove('is-tiroir', 'is-carte');
    body.classList.toggle('is-large', state.page === 'cuvees' && !estMobile());
    rendreInerte(); mesurer(); calquesSources();
  });

  /* ---------- Bandeau de réglages : bascule entre les deux illustrations ---------- */
  function changerCarte(id) {
    carteId = id;
    poserLieux();
    dessinCarte();
    calquesSources();
    rendreReperes();
    taches.clear(); lavis.innerHTML = '';
    sourcesCouleur();
    const a = accentue; accentue = null; accentuer(a);
    vus.forEach((v) => colorier(v, false));
    foret(false);
    etatReperes();
    rendreItineraire();
    bornes();
    if (!state.page) accueil(false);
    else if ((!estMobile() || body.classList.contains('is-carte')) && !estLarge()) regarderLieu(lieu(state.page), false);
    else eviter();
  }

  mesurer();
  route();
  const premiereFois = vus.size === 0;
  if (!estMobile()) setTimeout(() => foret(premiereFois && !reduit.matches), premiereFois ? 650 : 0);
})();
