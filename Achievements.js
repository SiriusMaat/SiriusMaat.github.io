/*
  SIRIUS'MAAT — DISCOVERY & ACHIEVEMENTS
  À charger sur chaque page :
  <script src="Achievements.js" defer></script>

  Stockage :
  localStorage / siriusmaat-discovery-v1
*/

(() => {
  'use strict';

  if (window.SiriusMaatAchievements) return;

  const STORAGE_KEY = 'siriusmaat-discovery-v1';
  const LANGUAGE_KEY = 'siriusmaat-language';

  // ============================================================
  // ACHIEVEMENTS
  // [Nom, description, fragment, obtenu en...]
  // ============================================================

  const ACHIEVEMENTS = [
    {
      id: 'first',
      icon: '⌂',
      fr: [
        'Premier pas',
        'Franchir le seuil du portail et commencer son exploration.',
        'Toute histoire commence quelque part.',
        'Tu as quitté la page d’accueil pour visiter une autre page du portail.'
      ],
      en: [
        'First Steps',
        'Cross the portal threshold and begin exploring.',
        'Every story begins somewhere.',
        'You left the homepage and visited another page of the portal.'
      ]
    },
    {
      id: 'calendar',
      icon: '◷',
      fr: [
        'Gardien du calendrier',
        'Le temps conserve ce que les peuples oublient.',
        'Le calendrier d’Amarynthe.',
        'Tu as visité le calendrier de Sirius’Maat.'
      ],
      en: [
        'Keeper of the Calendar',
        'Time preserves what peoples forget.',
        'The Calendar of Amarynthe.',
        'You visited the Sirius’Maat calendar.'
      ]
    },
    {
      id: 'chronology',
      icon: '⌛',
      fr: [
        'Témoin des âges',
        'Les âges ne disparaissent jamais tout à fait.',
        'La chronologie de Sirius’Maat.',
        'Tu as consulté la chronologie du monde.'
      ],
      en: [
        'Witness of Ages',
        'Ages never truly disappear.',
        'The chronology of Sirius’Maat.',
        'You explored the world chronology.'
      ]
    },
    {
      id: 'wanderer',
      icon: '✧',
      fr: [
        'Voyageur',
        'Les chemins relient les fragments épars.',
        'Trois pages visitées.',
        'Tu as exploré trois pages différentes du portail.'
      ],
      en: [
        'Wanderer',
        'Paths connect scattered fragments.',
        'Three pages visited.',
        'You explored three different portal pages.'
      ]
    },
    {
      id: 'bilingual',
      icon: '文',
      fr: [
        'Deux voix',
        'Deux langues, une même mémoire.',
        'Les deux langues du portail.',
        'Tu as changé la langue du portail pour consulter son contenu dans les deux langues.'
      ],
      en: [
        'Two Voices',
        'Two languages, one memory.',
        'Both languages of the portal.',
        'You changed the portal language and explored its content in both languages.'
      ]
    },
    {
      id: 'secret',
      icon: '◇',
      fr: [
        'Le mot juste',
        'L’équilibre se cache parfois dans un mot.',
        'Une voix ancienne a répondu.',
        'Tu as découvert le mot secret qui réveille la Voix de Maat.'
      ],
      en: [
        'The Right Word',
        'Balance sometimes hides in a word.',
        'An ancient voice has answered.',
        'You discovered the secret word that awakens the Voice of Maat.'
      ]
    },
    {
      id: 'cartographer',
      icon: '⌖',
      fr: [
        'Cartographe',
        'Peu à peu, les lieux prennent forme sur la carte.',
        'Cinq pages distinctes explorées.',
        'Tu as visité cinq pages différentes du portail.'
      ],
      en: [
        'Cartographer',
        'Little by little, places take shape on the map.',
        'Five distinct pages explored.',
        'You visited five different portal pages.'
      ]
    },
    {
      id: 'archivist',
      icon: '▤',
      fr: [
        'Archiviste',
        'Chaque page conserve une trace de son passage.',
        'Huit pages distinctes explorées.',
        'Tu as visité huit pages différentes du portail.'
      ],
      en: [
        'Archivist',
        'Every page preserves a trace of your visit.',
        'Eight distinct pages explored.',
        'You visited eight different portal pages.'
      ]
    },
    {
      id: 'deep-reader',
      icon: '◈',
      fr: [
        'Lecteur des profondeurs',
        'Certains textes méritent que l’on s’y attarde.',
        'Les pages dévoilent davantage à ceux qui prennent le temps.',
        'Tu as pris le temps d’explorer plusieurs pages en profondeur ou tu es resté quatre minutes sur le portail.'
      ],
      en: [
        'Deep Reader',
        'Some texts deserve a little more time.',
        'Pages reveal more to those who take their time.',
        'You explored several pages in depth or spent four minutes on the portal.'
      ]
    },
    {
      id: 'summit',
      icon: '△',
      fr: [
        'Au sommet',
        'Il faut parfois aller jusqu’au bout pour voir plus loin.',
        'Une page parcourue jusqu’à son extrémité.',
        'Tu as parcouru une page jusqu’à presque son extrémité.'
      ],
      en: [
        'The Summit',
        'Sometimes you must reach the end to see further.',
        'A page explored all the way down.',
        'You scrolled almost to the very bottom of a page.'
      ]
    },
    {
      id: 'patient',
      icon: '⧖',
      fr: [
        'Patience',
        'Le temps révèle parfois ce que la précipitation ignore.',
        'Deux minutes d’exploration.',
        'Tu es resté au moins deux minutes sur le portail.'
      ],
      en: [
        'Patience',
        'Time sometimes reveals what haste overlooks.',
        'Two minutes of exploration.',
        'You spent at least two minutes on the portal.'
      ]
    },
    {
      id: 'pathfinder',
      icon: '↗',
      fr: [
        'Traceur de chemins',
        'Chaque passage ouvre une nouvelle possibilité.',
        'Plusieurs liens du portail suivis.',
        'Tu as suivi cinq liens internes pour naviguer entre les pages.'
      ],
      en: [
        'Pathfinder',
        'Every passage opens a new possibility.',
        'Several portal links followed.',
        'You followed five internal links to navigate between pages.'
      ]
    },
    {
      id: 'bridge',
      icon: '⇄',
      fr: [
        'Au-delà des frontières',
        'Le monde ne s’arrête pas aux limites du portail.',
        'Un lien extérieur suivi.',
        'Tu as ouvert un lien menant vers un site extérieur.'
      ],
      en: [
        'Beyond the Borders',
        'The world does not end at the portal.',
        'An external link followed.',
        'You opened a link leading to an external website.'
      ]
    },
    {
      id: 'returner',
      icon: '⟲',
      fr: [
        'Le retour',
        'Certains chemins méritent d’être retrouvés.',
        'Revenir explorer un autre jour.',
        'Tu es revenu explorer le portail un autre jour.'
      ],
      en: [
        'The Return',
        'Some paths are worth finding again.',
        'Returning to explore on another day.',
        'You returned to explore the portal on a different day.'
      ]
    },
    {
      id: 'curator',
      icon: '☷',
      fr: [
        'Curateur',
        'Un registre peut lui aussi être organisé.',
        'L’ordre des distinctions.',
        'Tu as changé au moins deux fois le classement des distinctions.'
      ],
      en: [
        'Curator',
        'A register can be arranged too.',
        'The order of achievements.',
        'You changed the achievement sorting order at least twice.'
      ]
    },
    {
      id: 'collector',
      icon: '✥',
      fr: [
        'Collectionneur',
        'Chaque découverte enrichit le registre.',
        'Huit distinctions réunies.',
        'Tu as obtenu huit autres distinctions.'
      ],
      en: [
        'Collector',
        'Every discovery enriches the register.',
        'Eight achievements gathered.',
        'You earned eight other achievements.'
      ]
    },
    {
      id: 'convergence',
      icon: '✧',
      fr: [
        'Convergence',
        'Des fragments dispersés peuvent former une seule vérité.',
        'La Cristalchimie révèle ce qui était séparé.',
        'Tu as assemblé quatre fragments dans l’atelier de Cristalchimie.'
      ],
      en: [
        'Convergence',
        'Scattered fragments can form a single truth.',
        'Crystalchemy reveals what was once divided.',
        'You assembled four fragments in the Crystalchemy workshop.'
      ]
    }
  ];

  const IDS = ACHIEVEMENTS.map(item => item.id);

  // ============================================================
  // TRANSLATIONS
  // ============================================================

  const TEXT = {
    fr: {
      kicker: 'REGISTRE PERSONNEL',
      title: 'Distinctions',
      subtitle: 'Sirius’Maat',
      progress: 'DISTINCTIONS OBTENUES',
      unlocked: 'OBTENUE',
      locked: 'NON DÉCOUVERTE',
      close: 'Fermer',
      open: 'Ouvrir les distinctions',
      fragments: 'FRAGMENTS RETROUVÉS',
      fragmentLocked: 'Fragment non découvert',
      hint: 'Progression enregistrée sur ce navigateur.',
      toast: 'Distinction obtenue : ',
      secretToast: 'La Voix de Maat a répondu.',
      archiveTitle: 'Archive scellée — Voix de Maat',
      archiveText: 'La Voix de Maat a reconnu le mot. Une partie de ses archives vous est désormais accessible.',
      all: 'Toutes',
      earned: 'Obtenues',
      hidden: 'Non découvertes',
      order: 'ORDRE',
      original: 'Ordre initial',
      alphabetical: 'Ordre alphabétique',
      recent: 'Dernières obtenues',
      empty: 'Aucune distinction dans cette catégorie.',
      unknown: 'Distinction inconnue',
      obtained: 'Obtenu en : ',
      workshop: 'ATELIER DE CRISTALCHIMIE',
      workshopTitle: 'La convergence des fragments',
      workshopText: 'Les fragments retrouvés peuvent être réunis pour révéler une inscription oubliée.',
      selected: 'sélectionnés',
      assemble: 'Assembler les fragments',
      needFragments: 'Il faut sélectionner quatre fragments découverts.',
      assembledTitle: 'INSCRIPTION RECONSTITUÉE',
      assembledText: 'Ce qui était dispersé ne l’est plus. Quatre fragments, une seule résonance. La mémoire de Maat reconnaît leur convergence.',
      assembledDone: 'Les fragments ont déjà été assemblés.',
      fragmentSelected: 'SÉLECTIONNÉ',
      fragmentAvailable: 'DISPONIBLE',
      fragmentCount: 'Fragments disponibles',
      archiveLocked: 'Archive inaccessible'
    },

    en: {
      kicker: 'PERSONAL REGISTER',
      title: 'Achievements',
      subtitle: 'Sirius’Maat',
      progress: 'ACHIEVEMENTS EARNED',
      unlocked: 'UNLOCKED',
      locked: 'UNDISCOVERED',
      close: 'Close',
      open: 'Open achievements',
      fragments: 'RECOVERED FRAGMENTS',
      fragmentLocked: 'Undiscovered fragment',
      hint: 'Progress is saved in this browser.',
      toast: 'Achievement unlocked: ',
      secretToast: 'The Voice of Maat has answered.',
      archiveTitle: 'Sealed Archive — Voice of Maat',
      archiveText: 'The Voice of Maat has recognised the word. Part of its archives is now accessible.',
      all: 'All',
      earned: 'Unlocked',
      hidden: 'Undiscovered',
      order: 'SORT BY',
      original: 'Original order',
      alphabetical: 'Alphabetical order',
      recent: 'Recently unlocked',
      empty: 'No achievements in this category.',
      unknown: 'Unknown achievement',
      obtained: 'Obtained by: ',
      workshop: 'CRYSTALCHEMY WORKSHOP',
      workshopTitle: 'The Convergence of Fragments',
      workshopText: 'Recovered fragments can be brought together to reveal a forgotten inscription.',
      selected: 'selected',
      assemble: 'Assemble fragments',
      needFragments: 'Select four discovered fragments.',
      assembledTitle: 'INSCRIPTION RECONSTRUCTED',
      assembledText: 'What was scattered is no longer divided. Four fragments, one resonance. The memory of Maat recognises their convergence.',
      assembledDone: 'The fragments have already been assembled.',
      fragmentSelected: 'SELECTED',
      fragmentAvailable: 'AVAILABLE',
      fragmentCount: 'Available fragments',
      archiveLocked: 'Archive inaccessible'
    }
  };

  // ============================================================
  // SAVE DATA
  // ============================================================

  const defaults = {
    version: 3,
    pages: [],
    unlocked: [],
    secret: false,
    assembled: false,
    selectedFragments: [],
    visits: 0,
    links: 0,
    externalLinks: 0,
    scroll50: [],
    scroll90: [],
    organised: false,
    sortChanges: 0,
    firstVisit: '',
    lastVisit: ''
  };

  function load() {
    try {
      const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');

      if (!value || typeof value !== 'object') {
        return { ...defaults };
      }

      const unlocked = Array.isArray(value.unlocked)
        ? [...new Set(value.unlocked.filter(id => IDS.includes(id)))]
        : [];

      // FIX MAAT :
      // L'archive ne peut être active que si la distinction secrète
      // figure réellement dans la liste des distinctions obtenues.
      const secretUnlocked = unlocked.includes('secret');

      return {
        ...defaults,
        ...value,
        version: 3,
        pages: Array.isArray(value.pages) ? [...new Set(value.pages)] : [],
        unlocked,
        scroll50: Array.isArray(value.scroll50) ? [...new Set(value.scroll50)] : [],
        scroll90: Array.isArray(value.scroll90) ? [...new Set(value.scroll90)] : [],
        selectedFragments: Array.isArray(value.selectedFragments)
          ? [...new Set(value.selectedFragments.filter(id => unlocked.includes(id)))]
          : [],
        secret: secretUnlocked,
        assembled: value.assembled === true
      };
    } catch (_) {
      return { ...defaults };
    }
  }

  let state = load();
  let language = getLanguage();

  let toastTimer = 0;
  let secretBuffer = '';
  let currentFilter = 'all';
  let currentSort = 'original';

  // ============================================================
  // GENERAL UTILITIES
  // ============================================================

  function today() {
    const d = new Date();

    return [
      d.getFullYear(),
      String(d.getMonth() + 1).padStart(2, '0'),
      String(d.getDate()).padStart(2, '0')
    ].join('-');
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function getLanguage() {
    try {
      return localStorage.getItem(LANGUAGE_KEY) === 'en' ? 'en' : 'fr';
    } catch (_) {
      return 'fr';
    }
  }

  function copy() {
    return TEXT[language];
  }

  function achievement(id) {
    return ACHIEVEMENTS.find(item => item.id === id);
  }

  function isUnlocked(id) {
    return state.unlocked.includes(id);
  }

  // ============================================================
  // ACHIEVEMENT UNLOCKING
  // ============================================================

  function unlock(id) {
    if (!IDS.includes(id) || isUnlocked(id)) return false;

    state.unlocked.push(id);

    if (id === 'secret') {
      state.secret = true;
    }

    save();
    render();

    const item = achievement(id);

    if (item) {
      toast(copy().toast + item[language][0]);
    }

    // Collectionneur : huit autres distinctions.
    if (
      id !== 'collector' &&
      state.unlocked.filter(value => value !== 'collector').length >= 8
    ) {
      unlock('collector');
    }

    return true;
  }

  // ============================================================
  // PAGE TRACKING
  // ============================================================

  function recordPage(id) {
    if (!id) return;

    id = String(id).toLowerCase().replace(/\.html?$/, '');

    if (id === 'index' || id === 'home') return;

    if (!state.pages.includes(id)) {
      state.pages.push(id);
    }

    unlock('first');

    if (id === 'calendar') unlock('calendar');
    if (id === 'chronology') unlock('chronology');

    if (state.pages.length >= 3) unlock('wanderer');
    if (state.pages.length >= 5) unlock('cartographer');
    if (state.pages.length >= 8) unlock('archivist');

    save();
    render();
  }

  // ============================================================
  // TOAST
  // ============================================================

  function toast(message) {
    const element = document.getElementById('smaAchievementsToast');
    if (!element) return;

    element.textContent = message;
    element.classList.add('is-visible');

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      element.classList.remove('is-visible');
    }, 3500);
  }

  // ============================================================
  // CSS
  // ============================================================

  const css = `
    .sma-dock{
      position:fixed;
      right:20px;
      bottom:18px;
      z-index:9998;
      display:flex;
      flex-direction:column;
      align-items:flex-end;
      gap:10px;
      font-family:Montserrat,Arial,sans-serif;
      pointer-events:none
    }

    .sma-toggle{
      position:relative;
      pointer-events:auto;
      width:48px;
      height:48px;
      border:1px solid rgba(201,169,106,.55);
      border-radius:50%;
      background:rgba(8,15,32,.96);
      color:#ead7a5;
      display:grid;
      place-items:center;
      cursor:pointer;
      box-shadow:0 8px 28px #0007,inset 0 0 18px rgba(201,169,106,.08);
      transition:transform .25s,border-color .25s,background .25s;
      backdrop-filter:blur(12px)
    }

    .sma-toggle:hover{
      transform:translateY(-3px);
      border-color:#c9a96a;
      background:#142541
    }

    .sma-toggle svg{
      width:23px;
      height:23px;
      display:block
    }

    .sma-count{
      position:absolute;
      right:-3px;
      top:-4px;
      min-width:17px;
      height:17px;
      padding:0 4px;
      border-radius:20px;
      background:#c9a96a;
      color:#111827;
      font:700 9px/17px Montserrat,Arial,sans-serif;
      text-align:center;
      border:1px solid #080f20
    }

    .sma-panel{
      pointer-events:auto;
      width:min(410px,calc(100vw - 28px));
      max-height:min(740px,calc(100svh - 105px));
      overflow:auto;
      padding:23px 22px 20px;
      border:1px solid rgba(201,169,106,.48);
      background:linear-gradient(150deg,rgba(19,35,60,.985),rgba(7,14,28,.99));
      color:#eee9dc;
      box-shadow:0 22px 75px #0009;
      backdrop-filter:blur(18px);
      opacity:0;
      visibility:hidden;
      transform:translateY(12px) scale(.985);
      transform-origin:bottom right;
      transition:opacity .22s,transform .22s,visibility .22s
    }

    .sma-panel.is-open{
      opacity:1;
      visibility:visible;
      transform:none
    }

    .sma-head{
      display:flex;
      align-items:flex-start;
      justify-content:space-between;
      gap:12px
    }

    .sma-kicker{
      font:600 8px Montserrat,Arial,sans-serif;
      letter-spacing:.2em;
      color:#c9a96a
    }

    .sma-title{
      margin:7px 0 4px;
      font:500 20px Cinzel,Georgia,serif;
      color:#ead7a5
    }

    .sma-subtitle{
      margin:0;
      color:#aeb8c7;
      font:14px/1.45 'Crimson Pro',Georgia,serif
    }

    .sma-close{
      border:0;
      background:transparent;
      color:#aeb8c7;
      font:23px Montserrat,Arial,sans-serif;
      cursor:pointer;
      padding:0 4px
    }

    .sma-close:hover{
      color:#ead7a5
    }

    .sma-progress{
      height:4px;
      margin:17px 0 7px;
      background:#ffffff12;
      overflow:hidden
    }

    .sma-progress span{
      display:block;
      height:100%;
      width:0;
      background:linear-gradient(90deg,#8d6b39,#ead7a5);
      transition:width .35s
    }

    .sma-progress-label{
      display:flex;
      justify-content:space-between;
      color:#929eae;
      font:9px Montserrat,Arial,sans-serif;
      letter-spacing:.06em
    }

    .sma-controls{
      display:flex;
      gap:7px;
      margin:17px 0 12px;
      flex-wrap:wrap
    }

    .sma-control{
      border:1px solid rgba(201,169,106,.2);
      background:#ffffff07;
      color:#aeb8c7;
      padding:7px 9px;
      font:9px Montserrat,Arial,sans-serif;
      cursor:pointer;
      transition:background .2s,border-color .2s,color .2s
    }

    .sma-control:hover,
    .sma-control.is-active{
      border-color:#c9a96a;
      color:#ead7a5;
      background:#c9a96a12
    }

    .sma-sort-row{
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:8px;
      margin:4px 0 10px
    }

    .sma-sort-label{
      color:#8f9aaa;
      font:8px Montserrat,Arial,sans-serif;
      letter-spacing:.12em
    }

    .sma-sort{
      max-width:190px;
      border:1px solid rgba(201,169,106,.25);
      background:#101d32;
      color:#d9dce2;
      padding:7px;
      font:10px Montserrat,Arial,sans-serif
    }

    .sma-section{
      margin:19px 0 10px;
      color:#ead7a5;
      font:600 9px Montserrat,Arial,sans-serif;
      letter-spacing:.15em
    }

    .sma-list{
      display:grid;
      gap:7px
    }

    .sma-item{
      display:grid;
      grid-template-columns:31px 1fr auto;
      align-items:center;
      gap:10px;
      padding:10px;
      border:1px solid rgba(201,169,106,.12);
      background:#ffffff04;
      transition:border-color .2s,background .2s
    }

    .sma-item.is-unlocked{
      border-color:rgba(201,169,106,.3);
      background:rgba(201,169,106,.055)
    }

    .sma-icon{
      width:29px;
      height:29px;
      display:grid;
      place-items:center;
      border:1px solid #777b8420;
      color:#5e6570;
      font:15px 'Crimson Pro',Georgia,serif;
      background:#080f2066
    }

    .sma-item.is-unlocked .sma-icon{
      color:#171b22;
      background:#ead7a5;
      border-color:#ead7a5
    }

    .sma-name{
      color:#d9dce2;
      font:500 11px Montserrat,Arial,sans-serif
    }

    .sma-desc{
      margin-top:4px;
      color:#aeb8c7;
      font:13px/1.35 'Crimson Pro',Georgia,serif
    }

    .sma-obtained{
      margin-top:7px;
      padding-top:6px;
      border-top:1px solid rgba(201,169,106,.16);
      color:#d9c28f;
      font:12px/1.4 'Crimson Pro',Georgia,serif
    }

    .sma-obtained strong{
      color:#ead7a5;
      font-weight:600
    }

    .sma-state{
      color:#747d8b;
      font:8px Montserrat,Arial,sans-serif;
      letter-spacing:.04em;
      text-align:right
    }

    .sma-item.is-unlocked .sma-state{
      color:#ead7a5
    }

    .sma-empty{
      padding:15px 10px;
      text-align:center;
      color:#8e99a9;
      font:14px 'Crimson Pro',Georgia,serif
    }

    /* FRAGMENTS */

    .sma-fragments{
      display:grid;
      grid-template-columns:repeat(2,minmax(0,1fr));
      gap:8px
    }

    .sma-fragment{
      min-height:66px;
      padding:11px;
      border:1px solid rgba(201,169,106,.32);
      background:linear-gradient(145deg,rgba(201,169,106,.09),rgba(255,255,255,.025));
      color:#e1d3b1;
      text-align:left;
      font:13px/1.35 'Crimson Pro',Georgia,serif;
      cursor:pointer;
      transition:transform .2s,border-color .2s,background .2s;
      position:relative
    }

    .sma-fragment:hover:not(:disabled){
      transform:translateY(-2px);
      border-color:#ead7a5;
      background:rgba(201,169,106,.14)
    }

    .sma-fragment.is-locked{
      cursor:default;
      color:#707b8b;
      border-color:rgba(255,255,255,.07);
      background:#ffffff03
    }

    .sma-fragment.is-selected{
      border-color:#ead7a5;
      background:rgba(201,169,106,.2);
      box-shadow:inset 0 0 18px rgba(201,169,106,.08)
    }

    .sma-fragment small{
      display:block;
      margin-top:7px;
      color:#9d8a61;
      font:8px Montserrat,Arial,sans-serif;
      letter-spacing:.1em
    }

    .sma-workshop{
      margin-top:17px;
      padding:14px;
      border:1px solid rgba(201,169,106,.35);
      background:
        radial-gradient(ellipse at 50% 0%,rgba(201,169,106,.1),transparent 70%),
        rgba(4,10,21,.3)
    }

    .sma-workshop-kicker{
      color:#c9a96a;
      font:600 8px Montserrat,Arial,sans-serif;
      letter-spacing:.17em
    }

    .sma-workshop-title{
      margin:7px 0 5px;
      color:#ead7a5;
      font:500 17px Cinzel,Georgia,serif
    }

    .sma-workshop-text{
      margin:0 0 12px;
      color:#aeb8c7;
      font:14px/1.45 'Crimson Pro',Georgia,serif
    }

    .sma-assemble{
      width:100%;
      padding:10px 12px;
      border:1px solid rgba(201,169,106,.55);
      background:linear-gradient(100deg,rgba(201,169,106,.15),rgba(201,169,106,.06));
      color:#ead7a5;
      font:9px Montserrat,Arial,sans-serif;
      letter-spacing:.1em;
      cursor:pointer;
      transition:background .2s,border-color .2s
    }

    .sma-assemble:hover:not(:disabled){
      background:rgba(201,169,106,.22);
      border-color:#ead7a5
    }

    .sma-assemble:disabled{
      opacity:.4;
      cursor:not-allowed
    }

    .sma-assembly-result{
      display:none;
      margin-top:12px;
      padding:13px;
      border:1px dashed rgba(201,169,106,.55);
      background:rgba(201,169,106,.06);
      animation:smaReveal .6s ease both
    }

    .sma-assembly-result.is-visible{
      display:block
    }

    .sma-assembly-result strong{
      display:block;
      margin-bottom:7px;
      color:#ead7a5;
      font:500 11px Cinzel,Georgia,serif;
      letter-spacing:.08em
    }

    .sma-assembly-result p{
      margin:0;
      color:#c5cbd4;
      font:14px/1.5 'Crimson Pro',Georgia,serif
    }

    /* MAAT ARCHIVE */

    .sma-archive{
      margin-top:16px;
      padding:13px;
      border:1px dashed rgba(201,169,106,.5);
      background:rgba(201,169,106,.06);
      animation:smaReveal .5s ease both
    }

    .sma-archive strong{
      display:block;
      margin-bottom:6px;
      color:#ead7a5;
      font:500 12px Cinzel,Georgia,serif
    }

    .sma-archive p{
      margin:0;
      color:#b9c2cf;
      font:14px/1.5 'Crimson Pro',Georgia,serif
    }

    .sma-hint{
      margin:16px 0 0;
      color:#7f8b9c;
      font:9px/1.5 Montserrat,Arial,sans-serif;
      letter-spacing:.04em
    }

    .sma-toast{
      position:fixed;
      left:50%;
      bottom:24px;
      z-index:10000;
      transform:translate(-50%,18px);
      width:min(390px,calc(100vw - 34px));
      padding:13px 17px;
      text-align:center;
      color:#eee4ce;
      background:rgba(12,24,43,.97);
      border:1px solid rgba(201,169,106,.55);
      box-shadow:0 12px 40px #0008;
      font:14px/1.4 'Crimson Pro',Georgia,serif;
      opacity:0;
      visibility:hidden;
      transition:.25s;
      pointer-events:none
    }

    .sma-toast.is-visible{
      opacity:1;
      visibility:visible;
      transform:translate(-50%,0)
    }

    @keyframes smaReveal{
      from{opacity:0;transform:translateY(7px)}
      to{opacity:1;transform:none}
    }

    @media(max-width:560px){
      .sma-dock{right:12px;bottom:12px}
      .sma-toggle{width:44px;height:44px}
      .sma-panel{padding:19px 16px 17px}
      .sma-state{max-width:65px}
    }

    @media(prefers-reduced-motion:reduce){
      .sma-panel,
      .sma-toggle,
      .sma-progress span,
      .sma-toast,
      .sma-fragment{transition:none}
    }
  `;

  // ============================================================
  // MOUNT
  // ============================================================

  function mount() {
    if (document.getElementById('smaAchievementsDock')) return;

    const style = document.createElement('style');
    style.id = 'smaAchievementsStyles';
    style.textContent = css;
    document.head.appendChild(style);

    const dock = document.createElement('div');
    dock.className = 'sma-dock';
    dock.id = 'smaAchievementsDock';

    dock.innerHTML = `
      <section class="sma-panel" id="smaAchievementsPanel" aria-hidden="true">

        <div class="sma-head">
          <div>
            <div class="sma-kicker" data-sma="kicker"></div>
            <h2 class="sma-title" data-sma="title"></h2>
            <p class="sma-subtitle" data-sma="subtitle"></p>
          </div>

          <button class="sma-close" id="smaAchievementsClose"
            type="button" aria-label="Close">×</button>
        </div>

        <div class="sma-progress">
          <span id="smaAchievementsBar"></span>
        </div>

        <div class="sma-progress-label">
          <span data-sma="progress"></span>
          <span id="smaAchievementsCount">0 / 17</span>
        </div>

        <div class="sma-controls" id="smaAchievementFilters">
          <button class="sma-control is-active" data-filter="all" type="button">All</button>
          <button class="sma-control" data-filter="earned" type="button">Unlocked</button>
          <button class="sma-control" data-filter="hidden" type="button">Undiscovered</button>
        </div>

        <div class="sma-sort-row">
          <span class="sma-sort-label" data-sma="order"></span>

          <select class="sma-sort" id="smaAchievementSort">
            <option value="original">Original order</option>
            <option value="alphabetical">Alphabetical order</option>
            <option value="recent">Recently unlocked</option>
          </select>
        </div>

        <div class="sma-list" id="smaAchievementsList"></div>

        <h3 class="sma-section" data-sma="fragments"></h3>

        <div class="sma-fragments" id="smaFragmentsList"></div>

        <section class="sma-workshop">
          <div class="sma-workshop-kicker" data-sma="workshop"></div>
          <h3 class="sma-workshop-title" data-sma="workshopTitle"></h3>
          <p class="sma-workshop-text" data-sma="workshopText"></p>

          <button class="sma-assemble" id="smaAssemble" type="button">
            Assemble fragments
          </button>

          <div class="sma-assembly-result" id="smaAssemblyResult">
            <strong data-sma="assembledTitle"></strong>
            <p data-sma="assembledText"></p>
          </div>
        </section>

        <p class="sma-hint" data-sma="hint"></p>

      </section>

      <button class="sma-toggle" id="smaAchievementsToggle"
        type="button" aria-label="Open achievements"
        aria-expanded="false" title="Achievements">

        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
          stroke-width="1.5" stroke-linecap="round"
          stroke-linejoin="round" aria-hidden="true">

          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5z"/>
          <path d="M4 5.5v12M8 7h8M8 10h8M8 13h5"/>
        </svg>

        <span class="sma-count" id="smaAchievementsBadge">0</span>
      </button>
    `;

    document.body.appendChild(dock);

    const toastElement = document.createElement('div');
    toastElement.className = 'sma-toast';
    toastElement.id = 'smaAchievementsToast';
    toastElement.setAttribute('role', 'status');
    toastElement.setAttribute('aria-live', 'polite');
    document.body.appendChild(toastElement);

    // Open / close
    document.getElementById('smaAchievementsToggle')
      .addEventListener('click', () => {
        const panel = document.getElementById('smaAchievementsPanel');
        setOpen(!panel.classList.contains('is-open'));
      });

    document.getElementById('smaAchievementsClose')
      .addEventListener('click', () => setOpen(false));

    // Filters
    document.getElementById('smaAchievementFilters')
      .addEventListener('click', event => {
        const button = event.target.closest('[data-filter]');
        if (!button) return;

        currentFilter = button.dataset.filter;
        render();
      });

    // Sorting
    document.getElementById('smaAchievementSort')
      .addEventListener('change', event => {
        currentSort = event.target.value;

        state.sortChanges = (state.sortChanges || 0) + 1;

        if (state.sortChanges >= 2) {
          state.organised = true;
          unlock('curator');
        }

        save();
        render();
      });

    // Fragment selection
    document.getElementById('smaFragmentsList')
      .addEventListener('click', event => {
        const button = event.target.closest('[data-fragment]');
        if (!button) return;

        toggleFragment(button.dataset.fragment);
      });

    // Fragment assembly
    document.getElementById('smaAssemble')
      .addEventListener('click', assembleFragments);

    render();
  }

  // ============================================================
  // OPEN / CLOSE
  // ============================================================

  function setOpen(open) {
    const panel = document.getElementById('smaAchievementsPanel');
    const toggle = document.getElementById('smaAchievementsToggle');

    if (!panel || !toggle) return;

    panel.classList.toggle('is-open', open);
    panel.setAttribute('aria-hidden', String(!open));
    toggle.setAttribute('aria-expanded', String(open));
  }

  // ============================================================
  // FRAGMENT WORKSHOP
  // ============================================================

  function toggleFragment(id) {
    if (!isUnlocked(id)) return;
    if (state.assembled) return;

    const selected = state.selectedFragments || [];
    const index = selected.indexOf(id);

    if (index >= 0) {
      selected.splice(index, 1);
    } else {
      if (selected.length >= 4) {
        toast(copy().needFragments);
        return;
      }

      selected.push(id);
    }

    state.selectedFragments = selected;

    save();
    render();
  }

  function assembleFragments() {
    if (state.assembled) {
      toast(copy().assembledDone);
      return;
    }

    if ((state.selectedFragments || []).length !== 4) {
      toast(copy().needFragments);
      return;
    }

    state.assembled = true;
    save();

    unlock('convergence');
    render();
  }

  // ============================================================
  // RENDER
  // ============================================================

  function render() {
    const panel = document.getElementById('smaAchievementsPanel');
    if (!panel) return;

    const c = copy();

    // Interface labels
    document.querySelectorAll('[data-sma]').forEach(element => {
      const key = element.dataset.sma;

      if (typeof c[key] === 'string') {
        element.textContent = c[key];
      }
    });

    // Filters
    const filterLabels = {
      all: c.all,
      earned: c.earned,
      hidden: c.hidden
    };

    document.querySelectorAll('#smaAchievementFilters [data-filter]')
      .forEach(button => {
        button.textContent = filterLabels[button.dataset.filter];
        button.classList.toggle(
          'is-active',
          button.dataset.filter === currentFilter
        );
      });

    // Sorting
    const sort = document.getElementById('smaAchievementSort');

    sort.options[0].textContent = c.original;
    sort.options[1].textContent = c.alphabetical;
    sort.options[2].textContent = c.recent;
    sort.value = currentSort;

    let items = [...ACHIEVEMENTS];

    if (currentFilter === 'earned') {
      items = items.filter(item => isUnlocked(item.id));
    } else if (currentFilter === 'hidden') {
      items = items.filter(item => !isUnlocked(item.id));
    }

    if (currentSort === 'alphabetical') {
      items.sort((a, b) =>
        a[language][0].localeCompare(b[language][0], language)
      );
    } else if (currentSort === 'recent') {
      items.sort((a, b) => {
        const ai = state.unlocked.indexOf(a.id);
        const bi = state.unlocked.indexOf(b.id);

        if (ai < 0 && bi < 0) {
          return IDS.indexOf(a.id) - IDS.indexOf(b.id);
        }

        if (ai < 0) return 1;
        if (bi < 0) return -1;

        return bi - ai;
      });
    }

    // Achievements
    const list = document.getElementById('smaAchievementsList');

    if (!items.length) {
      list.innerHTML = `<div class="sma-empty">${c.empty}</div>`;
    } else {
      list.innerHTML = items.map(item => {
        const done = isUnlocked(item.id);
        const details = item[language];

        return `
          <article class="sma-item ${done ? 'is-unlocked' : ''}">

            <span class="sma-icon" aria-hidden="true">
              ${done ? item.icon : '·'}
            </span>

            <div>
              <div class="sma-name">
                ${done ? details[0] : c.unknown}
              </div>

              ${
                done
                  ? `
                    <div class="sma-desc">${details[1]}</div>

                    <div class="sma-obtained">
                      <strong>${c.obtained}</strong>${details[3]}
                    </div>
                  `
                  : ''
              }
            </div>

            <span class="sma-state">
              ${done ? c.unlocked : c.locked}
            </span>

          </article>
        `;
      }).join('');
    }

    // Fragments
    const fragments = document.getElementById('smaFragmentsList');

    fragments.innerHTML = ACHIEVEMENTS.map(item => {
      const done = isUnlocked(item.id);
      const selected = (state.selectedFragments || []).includes(item.id);

      return `
        <button
          type="button"
          class="sma-fragment
            ${done ? '' : 'is-locked'}
            ${selected ? 'is-selected' : ''}"
          data-fragment="${item.id}"
          ${done && !state.assembled ? '' : 'disabled'}
        >
          ${
            done
              ? item[language][2]
              : c.fragmentLocked
          }

          <small>
            ${
              !done
                ? '· · ·'
                : state.assembled
                  ? c.fragmentAvailable
                  : selected
                    ? c.fragmentSelected
                    : c.fragmentAvailable
            }
          </small>
        </button>
      `;
    }).join('');

    // Workshop
    const assembleButton = document.getElementById('smaAssemble');

    assembleButton.textContent = state.assembled
      ? c.assembledDone
      : `${c.assemble} (${(state.selectedFragments || []).length}/4)`;

    assembleButton.disabled =
      state.assembled ||
      (state.selectedFragments || []).length !== 4;

    const result = document.getElementById('smaAssemblyResult');
    result.classList.toggle('is-visible', state.assembled);

    // MAAT ARCHIVE FIX
    // Aucun élément d'archive n'est ajouté au DOM avant le déblocage.
    let archive = document.getElementById('smaArchive');

    if (isUnlocked('secret') && state.secret === true) {
      if (!archive) {
        archive = document.createElement('div');
        archive.id = 'smaArchive';
        archive.className = 'sma-archive';

        archive.innerHTML = `
          <strong data-sma="archiveTitle"></strong>
          <p data-sma="archiveText"></p>
        `;

        panel.insertBefore(
          archive,
          panel.querySelector('.sma-hint')
        );
      }

      archive.querySelector('[data-sma="archiveTitle"]').textContent =
        c.archiveTitle;

      archive.querySelector('[data-sma="archiveText"]').textContent =
        c.archiveText;
    } else if (archive) {
      archive.remove();
    }

    // Progress
    const count = state.unlocked.length;

    document.getElementById('smaAchievementsCount').textContent =
      `${count} / ${ACHIEVEMENTS.length}`;

    document.getElementById('smaAchievementsBar').style.width =
      `${count / ACHIEVEMENTS.length * 100}%`;

    document.getElementById('smaAchievementsBadge').textContent =
      String(count);

    // Toggle labels
    const toggle = document.getElementById('smaAchievementsToggle');

    toggle.setAttribute('aria-label', c.open);
    toggle.title = c.open;

    document.getElementById('smaAchievementsClose')
      .setAttribute('aria-label', c.close);
  }

  // ============================================================
  // CURRENT PAGE
  // ============================================================

  function currentPageId() {
    const explicit = document.body && document.body.dataset.progressPage;

    if (explicit) return explicit.toLowerCase();

    const file = (location.pathname.split('/').pop() || '').toLowerCase();

    if (!file || file === 'index.html') return 'index';

    return file.replace(/\.html?$/, '');
  }

  // ============================================================
  // LINK TRACKING
  // ============================================================

  function trackLinks() {
    document.querySelectorAll('a[href]').forEach(link => {
      const href = link.getAttribute('href') || '';

      if (
        !href ||
        href.startsWith('#') ||
        /^(mailto:|tel:|javascript:)/i.test(href)
      ) {
        return;
      }

      link.addEventListener('click', () => {
        if (/^https?:/i.test(href)) {
          try {
            const destination = new URL(href, location.href);

            if (destination.hostname !== location.hostname) {
              state.externalLinks++;
              save();
              unlock('bridge');
            }
          } catch (_) {}

          return;
        }

        const explicit = link.dataset.progressPage;
        const file = href.split(/[?#]/)[0].split('/').pop();

        if (explicit) {
          recordPage(explicit);
        } else if (
          file &&
          file.toLowerCase() !== 'index.html' &&
          /\.html?$/i.test(file)
        ) {
          recordPage(file.replace(/\.html?$/, ''));
        }

        state.links++;

        if (state.links >= 5) {
          unlock('pathfinder');
        }

        save();
      });
    });
  }

  // ============================================================
  // SCROLL TRACKING
  // ============================================================

  function trackScroll() {
    let ticking = false;

    function check() {
      ticking = false;

      const page = currentPageId();

      const height =
        document.documentElement.scrollHeight - window.innerHeight;

      if (height <= 0) return;

      const ratio = window.scrollY / height;

      if (ratio >= 0.5 && !state.scroll50.includes(page)) {
        state.scroll50.push(page);
        save();

        if (state.scroll50.length >= 3) {
          unlock('deep-reader');
        }
      }

      if (ratio >= 0.9 && !state.scroll90.includes(page)) {
        state.scroll90.push(page);
        save();
        unlock('summit');
      }
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(check);
      }
    }, { passive: true });

    check();
  }

  // ============================================================
  // TIME TRACKING
  // ============================================================

  function trackTime() {
    window.setTimeout(() => {
      unlock('patient');
    }, 120000);

    window.setTimeout(() => {
      unlock('deep-reader');
    }, 240000);
  }

  // ============================================================
  // VISIT TRACKING
  // ============================================================

  function trackVisits() {
    const date = today();

    if (!state.firstVisit) {
      state.firstVisit = date;
    }

    if (state.lastVisit && state.lastVisit !== date) {
      unlock('returner');
    }

    state.lastVisit = date;
    state.visits++;

    save();
  }

  // ============================================================
  // SECRET WORD — MAAT
  // ============================================================

  function listenForSecret() {
    document.addEventListener('keydown', event => {
      if (
        event.ctrlKey ||
        event.altKey ||
        event.metaKey ||
        event.key.length !== 1
      ) {
        return;
      }

      const target = event.target;

      if (
        target &&
        (
          target.isContentEditable ||
          /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)
        )
      ) {
        return;
      }

      secretBuffer = (
        secretBuffer + event.key.toUpperCase()
      ).slice(-4);

      if (secretBuffer === 'MAAT' && !isUnlocked('secret')) {
        secretBuffer = '';

        // unlock() synchronise aussi state.secret.
        unlock('secret');

        // Le rendu est maintenant autorisé à créer l'archive.
        render();

        setOpen(true);
        toast(copy().secretToast);
      }
    });
  }

  // ============================================================
  // LANGUAGE TRACKING
  // ============================================================

  function observeLanguageToggle() {
    const button = document.getElementById('langToggle');

    if (button) {
      button.addEventListener('click', () => {
        setTimeout(() => {
          const next = getLanguage();

          if (next !== language) {
            language = next;
            unlock('bilingual');
            render();
          }
        }, 50);
      });
    }

    window.addEventListener('storage', event => {
      if (event.key === LANGUAGE_KEY) {
        const next = getLanguage();

        if (next !== language) {
          language = next;
          unlock('bilingual');
          render();
        }
      }
    });
  }

  // ============================================================
  // INITIALISATION
  // ============================================================

  function init() {
    mount();

    trackVisits();
    recordPage(currentPageId());
    trackLinks();
    trackScroll();
    trackTime();
    listenForSecret();
    observeLanguageToggle();

    window.addEventListener('pageshow', () => {
      state = load();
      language = getLanguage();
      render();
    });
  }

  // ============================================================
  // PUBLIC API
  // ============================================================

  window.SiriusMaatAchievements = {
    recordPage,

    refreshLanguage: () => {
      language = getLanguage();
      render();
    },

    unlock,

    getState: () => JSON.parse(JSON.stringify(state)),

    open: () => setOpen(true),

    close: () => setOpen(false),

    assembleFragments,

    getAchievements: () => ACHIEVEMENTS.map(item => ({
      id: item.id,
      unlocked: isUnlocked(item.id)
    }))
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }

})();
