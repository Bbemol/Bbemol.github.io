'use strict';
/* Réglages d'essai qui ne touchent qu'à l'apparence (retours client du 14/11) : polices, tailles, fond des pages,
   titre et monogramme, bouteilles de la page des cuvées, libellé du menu mobile ; puis (15/11) encadrés des lieux,
   indications Verzy / Ambonnay, fond de la liste des cuvées. Valeurs par défaut : docs/configuration.md.
   Chacun pose une variable CSS ou un attribut data-* sur <html> ; style.css fait le reste.
   Les réglages qui changent le contenu (illustration de la carte, actualité affichée) sont dans app.js. */
(() => {
  if (!window.REGLAGES) return;
  const R = window.REGLAGES;
  const html = document.documentElement;
  const css = (k, v) => html.style.setProperty(k, v);
  const data = (k, v) => { html.dataset[k] = v; };

  // Les polices d'essai ne se chargent qu'au moment où on les choisit.
  const chargees = new Set(['Alegreya', 'Alegreya Sans']);
  function police(famille, axes) {
    if (!famille || chargees.has(famille)) return;
    chargees.add(famille);
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = `https://fonts.googleapis.com/css2?family=${famille.replace(/ /g, '+')}${axes ? ':' + axes : ''}&display=swap`;
    document.head.appendChild(l);
  }
  const SERIF = 'ital,wght@0,400;0,500;0,600;0,700;1,400;1,500';

  /* ---------- Carte : encadrés des lieux, indications de direction ---------- */
  R.option({
    groupe: 'Carte', id: 'encadres', titre: 'Encadrés des lieux', defaut: 'blancs',
    choix: [{ v: 'transparents', label: 'Transparents (avant)' }, { v: 'blancs', label: 'Blancs' }, { v: 'ombre', label: 'Blancs avec ombre' }],
    appliquer: (v) => data('encadres', v)
  });
  R.option({
    groupe: 'Carte', id: 'directions', titre: '« vers Verzy », « vers Ambonnay »', defaut: 'affichees',
    choix: [{ v: 'affichees', label: 'Affichées' }, { v: 'masquees', label: 'Masquées' }],
    appliquer: (v) => data('directions', v)
  });

  /* ---------- Titre et logo ---------- */
  const NOM = {
    alegreya: { label: 'Alegreya', f: "'Alegreya', Georgia, serif", poids: 700 },
    cormorant: { label: 'Cormorant', f: "'Cormorant Garamond', Georgia, serif", poids: 600, charge: ['Cormorant Garamond', SERIF], k: 1.12 },
    cinzel: { label: 'Cinzel (capitales)', f: "'Cinzel', Georgia, serif", poids: 600, charge: ['Cinzel', 'wght@500;600;700'], k: .9 },
    playfair: { label: 'Playfair', f: "'Playfair Display', Georgia, serif", poids: 700, charge: ['Playfair Display', 'ital,wght@0,600;0,700;1,400'] }
  };
  R.option({
    groupe: 'Titre et logo', id: 'nom', titre: 'Police de « Lejeune »', defaut: 'playfair',
    choix: Object.entries(NOM).map(([v, o]) => ({ v, label: o.label })),
    appliquer: (v) => { const o = NOM[v]; if (o.charge) police(...o.charge); css('--nom-police', o.f); css('--nom-poids', o.poids); css('--nom-k', o.k || 1); }
  });
  const PF = {
    'alegreya-italique': { label: 'Alegreya italique', f: "'Alegreya', Georgia, serif", style: 'italic', poids: 400 },
    'cormorant-italique': { label: 'Cormorant italique', f: "'Cormorant Garamond', Georgia, serif", style: 'italic', poids: 500, charge: ['Cormorant Garamond', SERIF], k: 1.12 },
    'alegreya-sans': { label: 'Alegreya Sans', f: "'Alegreya Sans', sans-serif", style: 'normal', poids: 500, k: .86 },
    jost: { label: 'Jost', f: "'Jost', sans-serif", style: 'normal', poids: 400, charge: ['Jost', 'ital,wght@0,400;0,500;0,700;1,400'], k: .82 }
  };
  R.option({
    groupe: 'Titre et logo', id: 'pf', titre: 'Police de « Père & Fils »', defaut: 'alegreya-italique',
    choix: Object.entries(PF).map(([v, o]) => ({ v, label: o.label })),
    appliquer: (v) => { const o = PF[v]; if (o.charge) police(...o.charge); css('--pf-police', o.f); css('--pf-style', o.style); css('--pf-poids', o.poids); css('--pf-k', o.k || 1); }
  });
  R.option({
    groupe: 'Titre et logo', id: 'titre-taille', titre: 'Taille du titre', defaut: 'm',
    choix: [{ v: 's', label: 'Petit' }, { v: 'm', label: 'Moyen' }, { v: 'l', label: 'Grand' }],
    appliquer: (v) => css('--titre-k', { s: .85, m: 1, l: 1.22 }[v])
  });
  R.option({
    groupe: 'Titre et logo', id: 'titre-cadre', titre: 'Cadre du titre', defaut: 'aucun',
    choix: [{ v: 'double', label: 'Double filet' }, { v: 'simple', label: 'Filet simple' }, { v: 'aucun', label: 'Sans cadre' }],
    appliquer: (v) => data('titreCadre', v)
  });
  R.option({
    groupe: 'Titre et logo', id: 'titre-lignes', titre: 'Disposition', defaut: '1',
    choix: [{ v: '1', label: 'Sur une ligne' }, { v: '2', label: 'Sur deux lignes' }],
    appliquer: (v) => data('titreLignes', v)
  });
  R.option({
    groupe: 'Titre et logo', id: 'monogramme', titre: 'Monogramme', defaut: 'sans',
    choix: [{ v: 'sans', label: 'Sans' }, { v: 'avec', label: 'Avec le L' }],
    appliquer: (v) => data('monogramme', v)
  });
  // Favicon (retours du 16/11) : A est à la racine (favicon.svg), les trois propositions dans docs/favicon/.
  const FAVICONS = { a: 'favicon.svg', b: 'docs/favicon/b-lavis.svg', c: 'docs/favicon/c-pinot.svg' };
  R.option({
    groupe: 'Titre et logo', id: 'favicon', titre: 'Favicon', defaut: 'a',
    choix: [{ v: 'a', label: 'A. Le L seul' }, { v: 'b', label: 'B. Sur un lavis' }, { v: 'c', label: 'C. Sur rouge pinot' }],
    appliquer: (v) => { const l = document.querySelector('link[rel="icon"]'); if (l && FAVICONS[v]) l.href = FAVICONS[v]; }
  });

  /* ---------- Typographie ---------- */
  const TITRES = {
    alegreya: { label: 'Alegreya', f: "'Alegreya', Georgia, serif" },
    cormorant: { label: 'Cormorant Garamond', f: "'Cormorant Garamond', Georgia, serif", charge: ['Cormorant Garamond', SERIF] },
    garamond: { label: 'EB Garamond', f: "'EB Garamond', Georgia, serif", charge: ['EB Garamond', SERIF] },
    baskerville: { label: 'Libre Baskerville', f: "'Libre Baskerville', Georgia, serif", charge: ['Libre Baskerville', 'ital,wght@0,400;0,700;1,400'] }
  };
  R.option({
    groupe: 'Typographie', id: 'police-titres', titre: 'Police des titres', defaut: 'alegreya',
    choix: Object.entries(TITRES).map(([v, o]) => ({ v, label: o.label })),
    appliquer: (v) => { const o = TITRES[v]; if (o.charge) police(...o.charge); css('--titre', o.f); }
  });
  const TEXTES = {
    'alegreya-sans': { label: 'Alegreya Sans', f: "'Alegreya Sans', 'Gill Sans', sans-serif" },
    jost: { label: 'Jost', f: "'Jost', sans-serif", charge: ['Jost', 'ital,wght@0,400;0,500;0,700;1,400'] },
    'source-sans': { label: 'Source Sans', f: "'Source Sans 3', sans-serif", charge: ['Source Sans 3', 'ital,wght@0,400;0,500;0,700;1,400'] },
    lora: { label: 'Lora (serif)', f: "'Lora', Georgia, serif", charge: ['Lora', 'ital,wght@0,400;0,500;0,700;1,400'] }
  };
  R.option({
    groupe: 'Typographie', id: 'police-texte', titre: 'Police du texte', defaut: 'alegreya-sans',
    choix: Object.entries(TEXTES).map(([v, o]) => ({ v, label: o.label })),
    appliquer: (v) => { const o = TEXTES[v]; if (o.charge) police(...o.charge); css('--texte', o.f); }
  });
  const ECHELLE = [{ v: 's', label: 'Petit' }, { v: 'm', label: 'Moyen' }, { v: 'l', label: 'Grand' }, { v: 'xl', label: 'Très grand' }];
  R.option({
    groupe: 'Typographie', id: 'taille-titres', titre: 'Taille des titres', defaut: 'l', choix: ECHELLE,
    appliquer: (v) => css('--k-titre', { s: .88, m: 1, l: 1.14, xl: 1.3 }[v])
  });
  R.option({
    groupe: 'Typographie', id: 'taille-texte', titre: 'Taille du texte', defaut: 'm', choix: ECHELLE,
    appliquer: (v) => css('--k-texte', { s: .94, m: 1, l: 1.08, xl: 1.17 }[v])
  });
  R.option({
    groupe: 'Typographie', id: 'interligne', titre: 'Interlignage', defaut: 'm',
    choix: [{ v: 's', label: 'Serré' }, { v: 'm', label: 'Normal' }, { v: 'l', label: 'Aéré' }],
    appliquer: (v) => css('--interligne', { s: 1.45, m: 1.6, l: 1.78 }[v])
  });

  /* ---------- Pages : le fond uni ---------- */
  const FONDS = {
    ivoire: ['Ivoire', '#FAF6EC'],
    craie: ['Craie', '#F3EEE3'],
    blanc: ['Blanc cassé', '#FFFDF8'],
    lin: ['Lin', '#EDE6D9'],
    sauge: ['Sauge', '#E9ECDF']
  };
  R.option({
    groupe: 'Pages', id: 'fond', titre: 'Couleur du fond', defaut: 'craie',
    choix: Object.entries(FONDS).map(([v, [label, c]]) => ({ v, label, couleur: c })),
    appliquer: (v) => css('--fond-page', FONDS[v][1])
  });

  /* ---------- Les cuvées : bouteilles ---------- */
  R.option({
    groupe: 'Les cuvées', id: 'etagere', titre: 'Disposition des bouteilles', defaut: 'grille',
    choix: [{ v: 'nuancier', label: 'Colonnes (nuancier)' }, { v: 'rangee', label: 'Rangée' }, { v: 'grille', label: 'Grille, plus grandes' }],
    appliquer: (v) => data('etagere', v)
  });
  R.option({
    groupe: 'Les cuvées', id: 'fond-liste', titre: 'Fond de la liste', defaut: 'uni',
    choix: [{ v: 'uni', label: 'Uni' }, { v: 'colore', label: 'Coloré (teinte de chaque cuvée)' }],
    appliquer: (v) => data('fondListe', v)
  });
  R.option({
    groupe: 'Les cuvées', id: 'bouteilles', titre: 'Taille des bouteilles', defaut: 'm',
    choix: [{ v: 's', label: 'Moyennes' }, { v: 'm', label: 'Grandes' }, { v: 'l', label: 'Très grandes' }],
    appliquer: (v) => css('--k-bouteille', { s: .82, m: 1, l: 1.18 }[v])
  });

  /* ---------- Mobile : barre du bas ---------- */
  R.option({
    groupe: 'Mobile', id: 'menu', titre: 'Premier bouton de la barre du bas', defaut: 'menu',
    choix: [{ v: 'menu', label: 'Menu' }, { v: 'explorer', label: 'Explorer' }],
    appliquer: (v) => { const l = document.querySelector('.barre-menu-label'); if (l) l.textContent = v === 'menu' ? 'Menu' : 'Explorer'; }
  });
})();
