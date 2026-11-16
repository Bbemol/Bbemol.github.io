'use strict';

(() => {
  const ITEMS = window.INSPIRATIONS;
  const CATS = window.CATEGORIES;
  const STYLES = window.STYLES || {};
  const THEMES = window.THEMES;
  const LABELS = { ...THEMES, ...STYLES };
  const ASPECTS = window.ASPECTS || {};

  // Filtres d'avis (un seul actif à la fois)
  const AVIS_FILTERS = {
    'coeur': ['Coups de cœur', (a) => a.note === 3],
    'notees': ['Annotées', (a) => !isEmpty(a)],
    'vierges': ['Pas encore vues', (a) => isEmpty(a)]
  };
  const NOTE_LABELS = ['Pas d’avis', 'Intéressant', 'J’aime beaucoup', 'Coup de cœur'];

  const state = { cat: null, themes: new Set(), avisFilter: null, open: null };

  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const detail = $('#detail');
  const synth = $('#synth');

  /* ---------- Avis : stockage ---------- */

  const AVIS_KEY = 'lejeune-inspirations-avis';
  const blank = () => ({ note: 0, aspects: {}, commentaire: '' });
  const isEmpty = (a) => !a.note && !Object.keys(a.aspects).length && !a.commentaire.trim();

  // Normalise une entrée venue du navigateur ou d'un fichier importé.
  function clean(raw) {
    const out = {};
    for (const [id, a] of Object.entries(raw || {})) {
      if (!ITEMS.some((x) => x.id === id) || !a) continue;
      const v = blank();
      v.note = Math.max(0, Math.min(3, Number(a.note) || 0));
      for (const [k, s] of Object.entries(a.aspects || {})) if (ASPECTS[k] && (s === 1 || s === -1)) v.aspects[k] = s;
      v.commentaire = typeof a.commentaire === 'string' ? a.commentaire : '';
      if (!isEmpty(v)) out[id] = v;
    }
    return out;
  }

  function loadAvis() {
    try {
      const stored = localStorage.getItem(AVIS_KEY);
      if (stored) return clean(JSON.parse(stored));
    } catch { /* stockage indisponible : on part du fichier */ }
    return clean(window.AVIS);
  }
  let avis = loadAvis();

  function saveAvis() {
    try { localStorage.setItem(AVIS_KEY, JSON.stringify(avis)); } catch { /* ignoré : l'export reste possible */ }
  }
  const getAvis = (id) => avis[id] || blank();
  function setAvis(id, fn) {
    const a = structuredClone(getAvis(id));
    fn(a);
    if (isEmpty(a)) delete avis[id]; else avis[id] = a;
    saveAvis();
  }

  /* ---------- Rendu ---------- */

  // Une image passe si elle est dans la catégorie choisie, porte tous les thèmes cochés et correspond au filtre d'avis.
  const visible = () => ITEMS.filter((it) =>
    (!state.cat || it.categorie === state.cat) &&
    [...state.themes].every((t) => it.themes.includes(t)) &&
    (!state.avisFilter || AVIS_FILTERS[state.avisFilter][1](getAvis(it.id))));

  function renderFilters() {
    const count = (fn) => ITEMS.filter(fn).length;
    $('#f-cat').innerHTML =
      `<button class="chip" data-action="cat" data-key="" aria-pressed="${!state.cat}">Toutes<span class="chip-n">${ITEMS.length}</span></button>` +
      Object.entries(CATS).map(([k, label]) =>
        `<button class="chip" data-action="cat" data-key="${k}" aria-pressed="${state.cat === k}">${esc(label)}<span class="chip-n">${count((it) => it.categorie === k)}</span></button>`).join('');
    const chips = (map) => Object.entries(map).map(([k, label]) =>
      `<button class="chip" data-action="theme" data-key="${k}" aria-pressed="${state.themes.has(k)}">${esc(label)}<span class="chip-n">${count((it) => it.themes.includes(k))}</span></button>`).join('');
    $('#f-theme').innerHTML = chips(THEMES);
    $('#f-style').innerHTML = chips(STYLES);
    $('#f-avis').innerHTML = Object.entries(AVIS_FILTERS).map(([k, [label, fn]]) =>
      `<button class="chip" data-action="avis-filter" data-key="${k}" aria-pressed="${state.avisFilter === k}">${esc(label)}<span class="chip-n">${count((it) => fn(getAvis(it.id)))}</span></button>`).join('');
  }

  const heartSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>';

  function avisSummary(a) {
    if (isEmpty(a)) return '';
    const liked = Object.keys(a.aspects).filter((k) => a.aspects[k] === 1).map((k) => THEMES[k] || ASPECTS[k]);
    const hearts = a.note ? `<span class="mini-hearts" aria-label="${NOTE_LABELS[a.note]}">${'♥'.repeat(a.note)}</span>` : '';
    const what = liked.length ? esc(liked.join(', ')) : (a.commentaire.trim() ? 'Commentée' : '');
    return `<p class="item-avis">${hearts}${hearts && what ? ' · ' : ''}${what}</p>`;
  }

  function renderGrid() {
    const list = visible();
    $('#grid').innerHTML = list.map((it) => {
      const a = getAvis(it.id);
      return `
      <article class="item${a.note === 3 ? ' is-fav' : ''}">
        <button class="item-media" data-action="open" data-id="${it.id}" aria-label="Voir ${esc(it.titre)} en détail">
          <img src="${it.file}" alt="${esc(it.titre)}, ${esc(it.marque)}" loading="lazy">
        </button>
        <div class="item-info">
          <div>
            <p class="item-brand">${esc(it.marque)}</p>
            <h2 class="item-title">${esc(it.titre)}</h2>
            <p class="item-cat">${esc(CATS[it.categorie])}</p>
            ${avisSummary(a)}
          </div>
          <div class="dots" aria-hidden="true">${it.palette.slice(0, 4).map((c) => `<span style="background:${c}"></span>`).join('')}</div>
        </div>
      </article>`;
    }).join('');
    $('#empty').hidden = list.length > 0;
    $('#count').textContent = list.length === ITEMS.length
      ? `${ITEMS.length} images`
      : `${list.length} image${list.length > 1 ? 's' : ''} sur ${ITEMS.length}`;
  }

  function renderAvis(it) {
    const a = getAvis(it.id);
    $('#d-note').innerHTML = [1, 2, 3].map((n) =>
      `<button class="heart${n <= a.note ? ' is-on' : ''}" data-action="note" data-n="${n}" aria-pressed="${n <= a.note}" aria-label="${NOTE_LABELS[n]}" title="${NOTE_LABELS[n]}">${heartSvg}</button>`).join('');
    $('#d-note-label').textContent = NOTE_LABELS[a.note];
    $('#d-aspects').innerHTML = Object.entries(ASPECTS).map(([k, label]) => {
      const s = a.aspects[k] || 0;
      const st = s === 1 ? 'like' : s === -1 ? 'dislike' : '';
      const sign = s === 1 ? '+' : s === -1 ? '−' : '';
      const say = s === 1 ? ' : j’aime' : s === -1 ? ' : je n’aime pas' : '';
      return `<button class="aspect" data-action="aspect" data-key="${k}" data-state="${st}" aria-label="${esc(label + say)}"><span class="aspect-sign" aria-hidden="true">${sign}</span>${esc(label)}</button>`;
    }).join('');
    const ta = $('#d-comment');
    if (document.activeElement !== ta) ta.value = a.commentaire;
  }

  function renderDetail() {
    const list = visible();
    const it = ITEMS.find((x) => x.id === state.open);
    if (!it) { if (detail.open) detail.close(); return; }
    const pos = list.indexOf(it);
    $('#d-media').innerHTML = `<img src="${it.file}" alt="${esc(it.titre)}, ${esc(it.marque)}">`;
    $('#d-media').scrollTop = 0;
    $('.detail-body').scrollTop = 0;
    $('#d-pos').textContent = pos >= 0 ? `${pos + 1} / ${list.length}` : '';
    $('#d-brand').textContent = it.marque;
    $('#d-title').textContent = it.titre;
    $('#d-tags').textContent = [CATS[it.categorie], ...it.themes.map((t) => LABELS[t])].join(' · ');
    const site = $('#d-site');
    site.hidden = !it.url;
    if (it.url) { site.href = it.url; site.textContent = `Voir le site · ${it.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}`; }
    $('#d-palette').innerHTML = it.palette.map((c) =>
      `<button class="swatch" data-action="copy" data-hex="${c}" title="Copier ${c}"><span style="background:${c}"></span>${c}</button>`).join('');
    $('#d-retenir').innerHTML = it.retenir.map((r) => `<li>${esc(r)}</li>`).join('');
    $('#d-lejeune').textContent = it.lejeune;
    $('#d-eviter').textContent = it.eviter;
    $('#d-open').href = it.file;
    $('#d-comment').value = getAvis(it.id).commentaire;
    renderAvis(it);
    if (!detail.open) detail.showModal();
  }

  function render() {
    renderFilters();
    renderGrid();
    renderDetail();
  }

  /* ---------- Synthèse ---------- */

  function thumbs(ids) {
    return `<div class="synth-thumbs">${ids.map((id) => {
      const it = ITEMS.find((x) => x.id === id);
      return `<button class="synth-thumb" data-action="open" data-id="${id}" title="${esc(it.marque)}"><img src="${it.file}" alt="${esc(it.marque)}" loading="lazy"></button>`;
    }).join('')}</div>`;
  }

  function renderSynth() {
    const ids = ITEMS.map((x) => x.id).filter((id) => avis[id]);
    if (!ids.length) {
      $('#s-body').innerHTML = '<p class="synth-empty">Aucun avis pour l’instant. Ouvrez une image et indiquez ce qui vous plaît dans « Mon avis ».</p>';
      return;
    }
    // Poids d'un « j'aime » = 1 + note de l'image : un aspect aimé sur un coup de cœur compte davantage.
    const rows = Object.entries(ASPECTS).map(([k, label]) => {
      const likes = ids.filter((id) => avis[id].aspects[k] === 1);
      const dislikes = ids.filter((id) => avis[id].aspects[k] === -1);
      const poids = likes.reduce((s, id) => s + 1 + avis[id].note, 0) - dislikes.length;
      return { label, likes, dislikes, poids };
    }).filter((r) => r.likes.length || r.dislikes.length).sort((a, b) => b.poids - a.poids);

    const favs = ids.filter((id) => avis[id].note > 0).sort((a, b) => avis[b].note - avis[a].note);
    const comments = ids.filter((id) => avis[id].commentaire.trim()).sort((a, b) => avis[b].note - avis[a].note);

    $('#s-body').innerHTML = `
      ${favs.length ? `<section class="synth-sec"><h3>Références préférées</h3>${thumbs(favs)}</section>` : ''}
      ${rows.length ? `<section class="synth-sec"><h3>Ce qui compte le plus</h3><ol class="synth-rows">${rows.map((r) => `
        <li>
          <div class="synth-row-head"><span class="synth-aspect">${esc(r.label)}</span>
            <span class="synth-count">${[r.likes.length && `${r.likes.length} j’aime`, r.dislikes.length && `${r.dislikes.length} je n’aime pas`].filter(Boolean).join(' · ')}</span></div>
          ${r.likes.length ? thumbs(r.likes) : ''}
          ${r.dislikes.length ? `<p class="synth-sub">Je n’aime pas :</p>${thumbs(r.dislikes)}` : ''}
        </li>`).join('')}</ol></section>` : ''}
      ${comments.length ? `<section class="synth-sec"><h3>Commentaires</h3><ul class="synth-comments">${comments.map((id) => {
        const it = ITEMS.find((x) => x.id === id);
        return `<li><button class="link" data-action="open" data-id="${id}">${esc(it.marque)}</button>${avis[id].note ? ` <span class="mini-hearts">${'♥'.repeat(avis[id].note)}</span>` : ''}<p>${esc(avis[id].commentaire)}</p></li>`;
      }).join('')}</ul></section>` : ''}`;
  }

  function exportAvis() {
    // Marque et titre ajoutés pour que le fichier se lise seul ; ignorés à l'import.
    const out = {};
    for (const it of ITEMS) if (avis[it.id]) out[it.id] = { marque: it.marque, titre: it.titre, ...avis[it.id] };
    const txt = '// Mes avis sur les inspirations, exportés le ' + new Date().toLocaleDateString('fr-FR') +
      '.\n// note : 0 à 3 · aspects : 1 = j\'aime, -1 = je n\'aime pas\nwindow.AVIS = ' + JSON.stringify(out, null, 2) + ';\n';
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([txt], { type: 'text/javascript' }));
    a.download = 'avis.js';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast('avis.js téléchargé');
  }

  $('#s-file').addEventListener('change', async (e) => {
    const f = e.target.files[0];
    e.target.value = '';
    if (!f) return;
    try {
      const txt = await f.text();
      const json = txt.slice(txt.indexOf('{'), txt.lastIndexOf('}') + 1);
      avis = clean(JSON.parse(json));
      saveAvis();
      render();
      renderSynth();
      toast(`${Object.keys(avis).length} avis importés`);
    } catch { toast('Fichier illisible'); }
  });

  /* ---------- Interactions ---------- */

  function step(dir) {
    const list = visible();
    if (!list.length) return;
    const i = list.findIndex((x) => x.id === state.open);
    state.open = list[(i + dir + list.length) % list.length].id;
    history.replaceState(null, '', '#' + state.open);
    renderDetail();
  }

  let toastTimer = 0;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-on'), 1600);
  }

  // Après un changement d'avis : la grille et les compteurs suivent, le panneau ouvert aussi.
  function afterAvis() {
    renderFilters();
    renderGrid();
    const it = ITEMS.find((x) => x.id === state.open);
    if (it) renderAvis(it);
  }

  const actions = {
    cat: (el) => { state.cat = el.dataset.key || null; render(); },
    theme: (el) => {
      const k = el.dataset.key;
      if (state.themes.has(k)) state.themes.delete(k); else state.themes.add(k);
      render();
    },
    'avis-filter': (el) => { state.avisFilter = state.avisFilter === el.dataset.key ? null : el.dataset.key; render(); },
    reset: () => { state.cat = null; state.themes.clear(); state.avisFilter = null; render(); },
    open: (el) => {
      if (synth.open) synth.close();
      state.open = el.dataset.id;
      history.replaceState(null, '', '#' + state.open);
      renderDetail();
    },
    close: () => detail.close(),
    prev: () => step(-1),
    next: () => step(1),
    note: (el) => {
      const n = Number(el.dataset.n);
      setAvis(state.open, (a) => { a.note = a.note === n ? 0 : n; });
      afterAvis();
    },
    aspect: (el) => {
      const k = el.dataset.key;
      setAvis(state.open, (a) => {
        const next = { 0: 1, 1: -1, '-1': 0 }[a.aspects[k] || 0];
        if (next) a.aspects[k] = next; else delete a.aspects[k];
      });
      afterAvis();
    },
    synth: () => { renderSynth(); synth.showModal(); },
    'close-synth': () => synth.close(),
    export: exportAvis,
    import: () => $('#s-file').click(),
    copy: (el) => {
      const hex = el.dataset.hex;
      const done = () => toast(`${hex} copié`);
      if (navigator.clipboard) navigator.clipboard.writeText(hex).then(done, () => toast(hex));
      else toast(hex);
    }
  };

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (el && actions[el.dataset.action]) actions[el.dataset.action](el);
  });

  // Le commentaire s'enregistre à la frappe, sans redessiner le panneau (le curseur reste en place).
  $('#d-comment').addEventListener('input', (e) => {
    if (!state.open) return;
    setAvis(state.open, (a) => { a.commentaire = e.target.value; });
    renderFilters();
    renderGrid();
  });

  // Clic sur le fond assombri : fermer.
  detail.addEventListener('click', (e) => { if (e.target === detail) detail.close(); });
  synth.addEventListener('click', (e) => { if (e.target === synth) synth.close(); });
  detail.addEventListener('close', () => {
    state.open = null;
    history.replaceState(null, '', location.pathname + location.search);
  });
  document.addEventListener('keydown', (e) => {
    if (!detail.open || e.target.closest('textarea')) return;
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  // Lien direct vers une image : index.html#shafer
  const fromHash = location.hash.slice(1);
  if (ITEMS.some((x) => x.id === fromHash)) state.open = fromHash;
  render();
})();
