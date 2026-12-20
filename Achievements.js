/*
  Sirius’Maat — Registre commun des distinctions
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

  const ACHIEVEMENTS = [
    {
      id: 'first',
      icon: '⌂',
      fr: ['Premier pas', 'Franchir le seuil du portail et commencer son exploration.', 'Toute histoire commence quelque part.'],
      en: ['First Steps', 'Cross the portal threshold and begin exploring.', 'Every story begins somewhere.']
    },
    {
      id: 'calendar',
      icon: '◷',
      fr: ['Gardien du calendrier', 'Le temps conserve ce que les peuples oublient.', 'Le calendrier d’Amarynthe.'],
      en: ['Keeper of the Calendar', 'Time preserves what peoples forget.', 'The Calendar of Amarynthe.']
    },
    {
      id: 'chronology',
      icon: '⌛',
      fr: ['Témoin des âges', 'Les âges ne disparaissent jamais tout à fait.', 'La chronologie de Sirius’Maat.'],
      en: ['Witness of Ages', 'Ages never truly disappear.', 'The chronology of Sirius’Maat.']
    },
    {
      id: 'wanderer',
      icon: '✧',
      fr: ['Voyageur', 'Les chemins relient les fragments épars.', 'Trois pages visitées.'],
      en: ['Wanderer', 'Paths connect scattered fragments.', 'Three pages visited.']
    },
    {
      id: 'bilingual',
      icon: '文',
      fr: ['Deux voix', 'Deux langues, une même mémoire.', 'Les deux langues du portail.'],
      en: ['Two Voices', 'Two languages, one memory.', 'Both languages of the portal.']
    },
    {
      id: 'secret',
      icon: '◇',
      fr: ['Le mot juste', 'L’équilibre se cache parfois dans un mot.', 'Une voix ancienne a répondu.'],
      en: ['The Right Word', 'Balance sometimes hides in a word.', 'An ancient voice has answered.']
    },

    // Dix nouvelles distinctions

    {
      id: 'cartographer',
      icon: '⌖',
      fr: ['Cartographe', 'Peu à peu, les lieux prennent forme sur la carte.', 'Cinq pages distinctes explorées.'],
      en: ['Cartographer', 'Little by little, places take shape on the map.', 'Five distinct pages explored.']
    },
    {
      id: 'archivist',
      icon: '▤',
      fr: ['Archiviste', 'Chaque page conserve une trace de son passage.', 'Huit pages distinctes explorées.'],
      en: ['Archivist', 'Every page preserves a trace of your visit.', 'Eight distinct pages explored.']
    },
    {
      id: 'deep-reader',
      icon: '◈',
      fr: ['Lecteur des profondeurs', 'Certains textes méritent que l’on s’y attarde.', 'Un long moment passé à explorer le portail.'],
      en: ['Deep Reader', 'Some texts deserve a little more time.', 'A long visit to the portal.']
    },
    {
      id: 'summit',
      icon: '△',
      fr: ['Au sommet', 'Il faut parfois aller jusqu’au bout pour voir plus loin.', 'Une page parcourue jusqu’à son extrémité.'],
      en: ['The Summit', 'Sometimes you must reach the end to see further.', 'A page explored all the way down.']
    },
    {
      id: 'patient',
      icon: '⧖',
      fr: ['Patience', 'Le temps révèle parfois ce que la précipitation ignore.', 'Une exploration prolongée.'],
      en: ['Patience', 'Time sometimes reveals what haste overlooks.', 'An extended exploration.']
    },
    {
      id: 'pathfinder',
      icon: '↗',
      fr: ['Traceur de chemins', 'Chaque passage ouvre une nouvelle possibilité.', 'Plusieurs liens du portail suivis.'],
      en: ['Pathfinder', 'Every passage opens a new possibility.', 'Several portal links followed.']
    },
    {
      id: 'bridge',
      icon: '⇄',
      fr: ['Au-delà des frontières', 'Le monde ne s’arrête pas aux limites du portail.', 'Un lien extérieur suivi.'],
      en: ['Beyond the Borders', 'The world does not end at the portal.', 'An external link followed.']
    },
    {
      id: 'returner',
      icon: '⟲',
      fr: ['Le retour', 'Certains chemins méritent d’être retrouvés.', 'Revenir explorer un autre jour.'],
      en: ['The Return', 'Some paths are worth finding again.', 'Returning to explore on another day.']
    },
    {
      id: 'curator',
      icon: '☷',
      fr: ['Curateur', 'Un registre peut lui aussi être organisé.', 'Personnaliser l’ordre des distinctions.'],
      en: ['Curator', 'A register can be arranged too.', 'Customising the order of achievements.']
    },
    {
      id: 'collector',
      icon: '✥',
      fr: ['Collectionneur', 'Chaque découverte enrichit le registre.', 'Accumuler plusieurs distinctions.'],
      en: ['Collector', 'Every discovery enriches the register.', 'Gathering several achievements.']
    }
  ];

  const IDS = ACHIEVEMENTS.map(item => item.id);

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
      secretToast: 'Une archive vient de s’ouvrir.',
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
      count: 'distinctions',
      unknown: 'Distinction inconnue'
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
      secretToast: 'An archive has opened.',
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
      count: 'achievements',
      unknown: 'Unknown achievement'
    }
  };

  const defaults = {
    version: 2,
    pages: [],
    unlocked: [],
    secret: false,
    visits: 0,
    links: 0,
    externalLinks: 0,
    scroll50: [],
    scroll90: [],
    organised: false,
    firstVisit: '',
    lastVisit: ''
  };

  let state = load();
  let language = getLanguage();
  let toastTimer = 0;
  let secretBuffer = '';
  let visitTimer = 0;
  let currentFilter = 'all';
  let currentSort = 'original';
  let sortChanges = 0;

  function today() {
    const d = new Date();
    return [
      d.getFullYear(),
      String(d.getMonth() + 1).padStart(2, '0'),
      String(d.getDate()).padStart(2, '0')
    ].join('-');
  }

  function load() {
    try {
      const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');

      if (!value || typeof value !== 'object') {
        return { ...defaults };
      }

      return {
        ...defaults,
        ...value,
        version: 2,
        pages: Array.isArray(value.pages) ? [...new Set(value.pages)] : [],
        unlocked: Array.isArray(value.unlocked)
          ? [...new Set(value.unlocked.filter(id => IDS.includes(id)))]
          : [],
        scroll50: Array.isArray(value.scroll50) ? value.scroll50 : [],
        scroll90: Array.isArray(value.scroll90) ? value.scroll90 : [],
        secret: value.secret === true
      };
    } catch (_) {
      return { ...defaults };
    }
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

  function unlock(id) {
    if (!IDS.includes(id) || state.unlocked.includes(id)) return;

    state.unlocked.push(id);
    save();
    render();

    const item = achievement(id);
    if (item) toast(copy().toast + item[language][0]);

    if (state.unlocked.length >= 8) {
      unlock('collector');
    }
  }

  function recordPage(id) {
    if (!id || id === 'index' || id === 'home') return;

    id = id.toLowerCase().replace(/\.html?$/, '');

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

  const css = `
    .sma-dock{
      position:fixed;right:20px;bottom:18px;z-index:9998;
      display:flex;flex-direction:column;align-items:flex-end;
      gap:10px;font-family:Montserrat,Arial,sans-serif;
      pointer-events:none
    }
    .sma-toggle{
      position:relative;pointer-events:auto;width:48px;height:48px;
      border:1px solid rgba(201,169,106,.55);border-radius:50%;
      background:rgba(8,15,32,.96);color:#ead7a5;
      display:grid;place-items:center;cursor:pointer;
      box-shadow:0 8px 28px #0007,inset 0 0 18px rgba(201,169,106,.08);
      transition:transform .25s,border-color .25s,background .25s;
      backdrop-filter:blur(12px)
    }
    .sma-toggle:hover{transform:translateY(-3px);border-color:#c9a96a;background:#142541}
    .sma-toggle svg{width:23px;height:23px;display:block}
    .sma-count{
      position:absolute;right:-3px;top:-4px;min-width:17px;height:17px;
      padding:0 4px;border-radius:20px;background:#c9a96a;color:#111827;
      font:700 9px/17px Montserrat,Arial,sans-serif;text-align:center;
      border:1px solid #080f20
    }
    .sma-panel{
      pointer-events:auto;width:min(390px,calc(100vw - 28px));
      max-height:min(690px,calc(100svh - 105px));overflow:auto;
      padding:23px 22px 20px;border:1px solid rgba(201,169,106,.48);
      background:linear-gradient(150deg,rgba(19,35,60,.985),rgba(7,14,28,.99));
      color:#eee9dc;box-shadow:0 22px 75px #0009;
      backdrop-filter:blur(18px);opacity:0;visibility:hidden;
      transform:translateY(12px) scale(.985);transform-origin:bottom right;
      transition:opacity .22s,transform .22s,visibility .22s
    }
    .sma-panel.is-open{opacity:1;visibility:visible;transform:none}
    .sma-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
    .sma-kicker{font:600 8px Montserrat,Arial,sans-serif;letter-spacing:.2em;color:#c9a96a}
    .sma-title{margin:7px 0 4px;font:500 20px Cinzel,Georgia,serif;color:#ead7a5}
    .sma-subtitle{margin:0;color:#aeb8c7;font:14px/1.45 'Crimson Pro',Georgia,serif}
    .sma-close{border:0;background:transparent;color:#aeb8c7;font:23px Montserrat,Arial,sans-serif;cursor:pointer;padding:0 4px}
    .sma-close:hover{color:#ead7a5}
    .sma-progress{height:4px;margin:17px 0 7px;background:#ffffff12;overflow:hidden}
    .sma-progress span{display:block;height:100%;width:0;background:linear-gradient(90deg,#8d6b39,#ead7a5);transition:width .35s}
    .sma-progress-label{display:flex;justify-content:space-between;color:#929eae;font:9px Montserrat,Arial,sans-serif;letter-spacing:.06em}
    .sma-controls{display:flex;gap:7px;margin:17px 0 12px;flex-wrap:wrap}
    .sma-control{
      border:1px solid rgba(201,169,106,.2);background:#ffffff07;color:#aeb8c7;
      padding:7px 9px;font:9px Montserrat,Arial,sans-serif;cursor:pointer;
      transition:background .2s,border-color .2s,color .2s
    }
    .sma-control:hover,.sma-control.is-active{border-color:#c9a96a;color:#ead7a5;background:#c9a96a12}
    .sma-sort-row{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:4px 0 10px}
    .sma-sort-label{color:#8f9aaa;font:8px Montserrat,Arial,sans-serif;letter-spacing:.12em}
    .sma-sort{max-width:190px;border:1px solid rgba(201,169,106,.25);background:#101d32;color:#d9dce2;padding:7px;font:10px Montserrat,Arial,sans-serif}
    .sma-section{margin:17px 0 10px;color:#ead7a5;font:600 9px Montserrat,Arial,sans-serif;letter-spacing:.15em}
    .sma-list{display:grid;gap:7px}
    .sma-item{
      display:grid;grid-template-columns:31px 1fr auto;align-items:center;gap:10px;
      padding:10px;border:1px solid rgba(201,169,106,.12);background:#ffffff04;
      transition:border-color .2s,background .2s
    }
    .sma-item.is-unlocked{border-color:rgba(201,169,106,.3);background:rgba(201,169,106,.055)}
    .sma-icon{
      width:29px;height:29px;display:grid;place-items:center;border:1px solid #777b8420;
      color:#5e6570;font:15px 'Crimson Pro',Georgia,serif;background:#080f2066
    }
    .sma-item.is-unlocked .sma-icon{color:#171b22;background:#ead7a5;border-color:#ead7a5}
    .sma-name{color:#d9dce2;font:500 11px Montserrat,Arial,sans-serif}
    .sma-desc{margin-top:4px;color:#aeb8c7;font:13px/1.35 'Crimson Pro',Georgia,serif}
    .sma-state{color:#747d8b;font:8px Montserrat,Arial,sans-serif;letter-spacing:.04em;text-align:right}
    .sma-item.is-unlocked .sma-state{color:#ead7a5}
    .sma-empty{padding:15px 10px;text-align:center;color:#8e99a9;font:14px 'Crimson Pro',Georgia,serif}
    .sma-fragments{display:grid;gap:7px}
    .sma-fragment{padding:9px 12px;border-left:1px solid rgba(201,169,106,.4);background:#ffffff05;color:#aeb8c7;font:14px/1.4 'Crimson Pro',Georgia,serif}
    .sma-fragment.is-locked{color:#707b8b}
    .sma-archive{display:none;margin-top:16px;padding:13px;border:1px dashed rgba(201,169,106,.5);background:rgba(201,169,106,.06)}
    .sma-archive.is-visible{display:block;animation:smaReveal .5s ease both}
    .sma-archive strong{display:block;margin-bottom:6px;color:#ead7a5;font:500 12px Cinzel,Georgia,serif}
    .sma-archive p{margin:0;color:#b9c2cf;font:14px/1.5 'Crimson Pro',Georgia,serif}
    .sma-hint{margin:16px 0 0;color:#7f8b9c;font:9px/1.5 Montserrat,Arial,sans-serif;letter-spacing:.04em}
    .sma-toast{
      position:fixed;left:50%;bottom:24px;z-index:10000;
      transform:translate(-50%,18px);width:min(390px,calc(100vw - 34px));
      padding:13px 17px;text-align:center;color:#eee4ce;
      background:rgba(12,24,43,.97);border:1px solid rgba(201,169,106,.55);
      box-shadow:0 12px 40px #0008;font:14px/1.4 'Crimson Pro',Georgia,serif;
      opacity:0;visibility:hidden;transition:.25s;pointer-events:none
    }
    .sma-toast.is-visible{opacity:1;visibility:visible;transform:translate(-50%,0)}
    @keyframes smaReveal{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:none}}
    @media(max-width:560px){
      .sma-dock{right:12px;bottom:12px}
      .sma-toggle{width:44px;height:44px}
      .sma-panel{padding:19px 16px 17px}
      .sma-state{max-width:65px}
    }
    @media(prefers-reduced-motion:reduce){
      .sma-panel,.sma-toggle,.sma-progress span,.sma-toast{transition:none}
    }
  `;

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
          <button class="sma-close" id="smaAchievementsClose" type="button" aria-label="Close">×</button>
        </div>

        <div class="sma-progress"><span id="smaAchievementsBar"></span></div>
        <div class="sma-progress-label">
          <span data-sma="progress"></span>
          <span id="smaAchievementsCount">0 / 16</span>
        </div>

        <div class="sma-controls" id="smaAchievementFilters">
          <button class="sma-control is-active" data-filter="all" type="button">All</button>
          <button class="sma-control" data-filter="earned" type="button">Unlocked</button>
          <button class="sma-control" data-filter="hidden" type="button">Undiscovered</button>
        </div>

        <div class="sma-sort-row">
          <span class="sma-sort-label" data-sma="order">ORDER</span>
          <select class="sma-sort" id="smaAchievementSort">
            <option value="original">Original order</option>
            <option value="alphabetical">Alphabetical order</option>
            <option value="recent">Recently unlocked</option>
          </select>
        </div>

        <div class="sma-list" id="smaAchievementsList"></div>

        <h3 class="sma-section" data-sma="fragments"></h3>
        <div class="sma-fragments" id="smaFragmentsList"></div>

        <div class="sma-archive" id="smaArchive" aria-hidden="true">
          <strong data-sma="archiveTitle"></strong>
          <p data-sma="archiveText"></p>
        </div>

        <p class="sma-hint" data-sma="hint"></p>
      </section>

      <button class="sma-toggle" id="smaAchievementsToggle" type="button"
        aria-label="Open achievements" aria-expanded="false" title="Achievements">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
          stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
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

    document.getElementById('smaAchievementsToggle').addEventListener('click', () => {
      const panel = document.getElementById('smaAchievementsPanel');
      setOpen(!panel.classList.contains('is-open'));
    });

    document.getElementById('smaAchievementsClose').addEventListener('click', () => setOpen(false));

    document.getElementById('smaAchievementFilters').addEventListener('click', event => {
      const button = event.target.closest('[data-filter]');
      if (!button) return;
      currentFilter = button.dataset.filter;
      render();
    });

    document.getElementById('smaAchievementSort').addEventListener('change', event => {
      currentSort = event.target.value;
      sortChanges++;
      if (sortChanges >= 2) {
        state.organised = true;
        unlock('curator');
      }
      render();
    });

    render();
  }

  function setOpen(open) {
    const panel = document.getElementById('smaAchievementsPanel');
    const toggle = document.getElementById('smaAchievementsToggle');
    if (!panel || !toggle) return;

    panel.classList.toggle('is-open', open);
    panel.setAttribute('aria-hidden', String(!open));
    toggle.setAttribute('aria-expanded', String(open));
  }

  function render() {
    const panel = document.getElementById('smaAchievementsPanel');
    if (!panel) return;

    const c = copy();

    document.querySelectorAll('[data-sma]').forEach(element => {
      const key = element.dataset.sma;
      if (typeof c[key] === 'string') element.textContent = c[key];
    });

    const filterLabels = {
      all: c.all,
      earned: c.earned,
      hidden: c.hidden
    };

    document.querySelectorAll('#smaAchievementFilters [data-filter]').forEach(button => {
      button.textContent = filterLabels[button.dataset.filter];
      button.classList.toggle('is-active', button.dataset.filter === currentFilter);
    });

    const sort = document.getElementById('smaAchievementSort');
    sort.options[0].textContent = c.original;
    sort.options[1].textContent = c.alphabetical;
    sort.options[2].textContent = c.recent;
    sort.value = currentSort;

    let items = [...ACHIEVEMENTS];

    if (currentFilter === 'earned') {
      items = items.filter(item => state.unlocked.includes(item.id));
    } else if (currentFilter === 'hidden') {
      items = items.filter(item => !state.unlocked.includes(item.id));
    }

    if (currentSort === 'alphabetical') {
      items.sort((a, b) => a[language][0].localeCompare(b[language][0], language));
    } else if (currentSort === 'recent') {
      items.sort((a, b) => {
        const ai = state.unlocked.indexOf(a.id);
        const bi = state.unlocked.indexOf(b.id);
        if (ai < 0 && bi < 0) return IDS.indexOf(a.id) - IDS.indexOf(b.id);
        if (ai < 0) return 1;
        if (bi < 0) return -1;
        return bi - ai;
      });
    }

    const list = document.getElementById('smaAchievementsList');

    if (!items.length) {
      list.innerHTML = `<div class="sma-empty">${c.empty}</div>`;
    } else {
      list.innerHTML = items.map(item => {
        const done = state.unlocked.includes(item.id);
        const details = item[language];

        return `
          <article class="sma-item ${done ? 'is-unlocked' : ''}">
            <span class="sma-icon" aria-hidden="true">${done ? item.icon : '·'}</span>
            <div>
              <div class="sma-name">${done ? details[0] : c.unknown}</div>
              ${done ? `<div class="sma-desc">${details[1]}</div>` : ''}
            </div>
            <span class="sma-state">${done ? c.unlocked : c.locked}</span>
          </article>
        `;
      }).join('');
    }

    document.getElementById('smaFragmentsList').innerHTML = ACHIEVEMENTS.map(item => {
      const done = state.unlocked.includes(item.id);
      return `
        <div class="sma-fragment ${done ? '' : 'is-locked'}">
          ${done ? item[language][2] : c.fragmentLocked}
        </div>
      `;
    }).join('');

    const count = state.unlocked.length;
    document.getElementById('smaAchievementsCount').textContent = `${count} / ${ACHIEVEMENTS.length}`;
    document.getElementById('smaAchievementsBar').style.width =
      `${count / ACHIEVEMENTS.length * 100}%`;
    document.getElementById('smaAchievementsBadge').textContent = String(count);

    // L'archive n'existe visuellement que lorsque le secret est découvert.
    const archive = document.getElementById('smaArchive');
    archive.classList.toggle('is-visible', state.secret);
    archive.setAttribute('aria-hidden', String(!state.secret));

    if (state.secret) {
      archive.querySelector('[data-sma="archiveTitle"]').textContent = c.archiveTitle;
      archive.querySelector('[data-sma="archiveText"]').textContent = c.archiveText;
    }

    const toggle = document.getElementById('smaAchievementsToggle');
    toggle.setAttribute('aria-label', c.open);
    toggle.title = c.open;

    document.getElementById('smaAchievementsClose').setAttribute('aria-label', c.close);
  }

  function currentPageId() {
    const explicit = document.body && document.body.dataset.progressPage;
    if (explicit) return explicit.toLowerCase();

    const file = (location.pathname.split('/').pop() || '').toLowerCase();
    if (!file || file === 'index.html') return 'index';
    return file.replace(/\.html?$/, '');
  }

  function trackLinks() {
    document.querySelectorAll('a[href]').forEach(link => {
      const href = link.getAttribute('href') || '';

      if (!href || href.startsWith('#') || /^(mailto:|tel:|javascript:)/i.test(href)) {
        return;
      }

      link.addEventListener('click', () => {
        if (/^https?:/i.test(href)) {
          try {
            const destination = new URL(href, location.href);
            if (destination.hostname !== location.hostname) {
              state.externalLinks++;
              unlock('bridge');
              save();
            }
          } catch (_) {}
          return;
        }

        const explicit = link.dataset.progressPage;
        const file = href.split(/[?#]/)[0].split('/').pop();

        if (explicit) {
          recordPage(explicit);
        } else if (file && file.toLowerCase() !== 'index.html' && /\.html?$/i.test(file)) {
          recordPage(file.replace(/\.html?$/, ''));
        }

        state.links++;
        if (state.links >= 5) unlock('pathfinder');
        save();
      });
    });
  }

  function trackScroll() {
    let ticking = false;

    function check() {
      ticking = false;

      const page = currentPageId();
      const height = document.documentElement.scrollHeight - window.innerHeight;
      if (height <= 0) return;

      const ratio = window.scrollY / height;

      if (ratio >= 0.5 && !state.scroll50.includes(page)) {
        state.scroll50.push(page);
        save();
        if (state.scroll50.length >= 3) unlock('deep-reader');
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

  function trackTime() {
    visitTimer = window.setTimeout(() => {
      unlock('patient');
    }, 120000);

    window.setTimeout(() => {
      unlock('deep-reader');
    }, 240000);
  }

  function trackVisits() {
    const date = today();

    if (!state.firstVisit) state.firstVisit = date;

    if (state.lastVisit && state.lastVisit !== date) {
      unlock('returner');
    }

    state.lastVisit = date;
    state.visits++;
    save();
  }

  function listenForSecret() {
    document.addEventListener('keydown', event => {
      if (
        event.ctrlKey || event.altKey || event.metaKey ||
        event.key.length !== 1
      ) return;

      const target = event.target;
      if (target && (
        target.isContentEditable ||
        /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)
      )) return;

      secretBuffer = (secretBuffer + event.key.toUpperCase()).slice(-4);

      if (secretBuffer === 'MAAT' && !state.secret) {
        state.secret = true;
        unlock('secret');
        save();
        render();
        setOpen(true);
        toast(copy().secretToast);
        secretBuffer = '';
      }
    });
  }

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

  window.SiriusMaatAchievements = {
    recordPage,
    refreshLanguage: () => {
      language = getLanguage();
      render();
    },
    unlock,
    getState: () => JSON.parse(JSON.stringify(state)),
    open: () => setOpen(true),
    close: () => setOpen(false)
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
