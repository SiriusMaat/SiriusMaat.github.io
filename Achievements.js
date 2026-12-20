/* Sirius’Maat — système commun des distinctions
   À charger sur chaque page : <script src="Achievements.js" defer></script>
   Stockage commun : localStorage / siriusmaat-discovery-v1
*/
(() => {
  'use strict';
  if (window.SiriusMaatAchievements) return;

  const STORAGE_KEY = 'siriusmaat-discovery-v1';
  const LANGUAGE_KEY = 'siriusmaat-language';
  const IDS = ['first', 'calendar', 'chronology', 'wanderer', 'bilingual', 'secret'];

  const COPY = {
    fr: {
      kicker: 'REGISTRE PERSONNEL',
      title: 'Distinctions',
      subtitle: 'Sirius’Maat',
      progress: 'DISTINCTIONS OBTENUES',
      unlocked: 'OBTENUE',
      locked: 'NON OBTENUE',
      close: 'Fermer',
      open: 'Ouvrir les distinctions',
      fragments: 'FRAGMENTS',
      fragmentLocked: 'Verrouillé',
      archiveTitle: 'Archive scellée — Voix de Maat',
      archiveText: 'Archive accessible.',
      hint: 'Progression enregistrée sur ce navigateur.',
      toast: 'Distinction obtenue : ',
      secretToast: 'Archive ouverte.',
      data: [
        ['⌂', 'Premier pas', 'Ouvrir une page du portail autre que l’accueil.', 'Premier pas'],
        ['◷', 'Gardien du calendrier', 'Ouvrir le calendrier d’Amarynthe.', 'Gardien du calendrier'],
        ['⌛', 'Témoin des âges', 'Ouvrir la chronologie de Sirius’Maat.', 'Témoin des âges'],
        ['✧', 'Voyageur', 'Visiter trois pages différentes du portail.', 'Voyageur'],
        ['文', 'Deux voix', 'Passer du français à l’anglais, ou inversement.', 'Deux voix'],
        ['◇', 'Le mot juste', 'Trouver le mot caché : MAAT.', 'Le mot juste']
      ],
      fragmentsData: [
        'Un premier passage.',
        'Le calendrier d’Amarynthe.',
        'La chronologie de Sirius’Maat.',
        'Trois pages visitées.',
        'Deux langues utilisées.'
      ]
    },

    en: {
      kicker: 'PERSONAL REGISTER',
      title: 'Achievements',
      subtitle: 'Sirius’Maat',
      progress: 'ACHIEVEMENTS EARNED',
      unlocked: 'UNLOCKED',
      locked: 'LOCKED',
      close: 'Close',
      open: 'Open achievements',
      fragments: 'FRAGMENTS',
      fragmentLocked: 'Locked',
      archiveTitle: 'Sealed archive — Voice of Maat',
      archiveText: 'Archive accessible.',
      hint: 'Progress is saved in this browser.',
      toast: 'Achievement unlocked: ',
      secretToast: 'Archive opened.',
      data: [
        ['⌂', 'First Steps', 'Open a portal page other than the homepage.', 'First Steps'],
        ['◷', 'Keeper of the Calendar', 'Open the Calendar of Amarynthe.', 'Keeper of the Calendar'],
        ['⌛', 'Witness of Ages', 'Open the Sirius’Maat chronology.', 'Witness of Ages'],
        ['✧', 'Wanderer', 'Visit three different portal pages.', 'Wanderer'],
        ['文', 'Two Voices', 'Switch between French and English.', 'Two Voices'],
        ['◇', 'The Right Word', 'Find the hidden word: MAAT.', 'The Right Word']
      ],
      fragmentsData: [
        'A first visit.',
        'The Calendar of Amarynthe.',
        'The Sirius’Maat chronology.',
        'Three pages visited.',
        'Both languages used.'
      ]
    }
  };

  const defaults = {
    version: 1,
    pages: [],
    unlocked: [],
    secret: false
  };

  let state = load();
  let toastTimer = 0;
  let secretBuffer = '';
  let language = getLanguage();

  function load() {
    try {
      const value = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || 'null'
      );

      if (!value || typeof value !== 'object') {
        return structuredClone(defaults);
      }

      return {
        version: 1,
        pages: Array.isArray(value.pages)
          ? [...new Set(value.pages.filter(x => typeof x === 'string'))]
          : [],
        unlocked: Array.isArray(value.unlocked)
          ? [...new Set(value.unlocked.filter(x => IDS.includes(x)))]
          : [],
        secret: value.secret === true
      };

    } catch (_) {
      return {
        version: 1,
        pages: [],
        unlocked: [],
        secret: false
      };
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function getLanguage() {
    const value = localStorage.getItem(LANGUAGE_KEY);
    return value === 'en' ? 'en' : 'fr';
  }

  function copy() {
    return COPY[language];
  }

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
    background:rgba(8,15,32,.94);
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
    width:min(370px,calc(100vw - 28px));
    max-height:min(610px,calc(100svh - 112px));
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
    transform:translateY(0) scale(1)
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

  .sma-section{
    margin:20px 0 10px;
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
    padding:9px 10px;
    border:1px solid rgba(201,169,106,.12);
    background:#ffffff04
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
    margin-top:3px;
    color:#929cad;
    font:13px/1.35 'Crimson Pro',Georgia,serif
  }

  .sma-state{
    color:#747d8b;
    font:8px Montserrat,Arial,sans-serif;
    letter-spacing:.06em
  }

  .sma-item.is-unlocked .sma-state{
    color:#ead7a5
  }

  .sma-fragments{
    display:grid;
    gap:7px
  }

  .sma-fragment{
    padding:9px 12px;
    border-left:1px solid rgba(201,169,106,.4);
    background:#ffffff05;
    color:#aeb8c7;
    font:14px/1.4 'Crimson Pro',Georgia,serif
  }

  .sma-fragment.is-locked{
    color:#707b8b
  }

  .sma-archive{
    display:none;
    margin-top:16px;
    padding:13px;
    border:1px dashed rgba(201,169,106,.5);
    background:rgba(201,169,106,.06)
  }

  .sma-archive.is-visible{
    display:block;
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
    from{
      opacity:0;
      transform:translateY(7px)
    }
    to{
      opacity:1;
      transform:none
    }
  }

  @media(max-width:560px){
    .sma-dock{
      right:12px;
      bottom:12px
    }

    .sma-toggle{
      width:44px;
      height:44px
    }

    .sma-panel{
      padding:19px 16px 17px
    }
  }

  @media(prefers-reduced-motion:reduce){
    .sma-panel,
    .sma-toggle,
    .sma-progress span,
    .sma-toast{
      transition:none
    }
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
      <section
        class="sma-panel"
        id="smaAchievementsPanel"
        aria-hidden="true"
        aria-label="Achievements"
      >
        <div class="sma-head">
          <div>
            <div class="sma-kicker" data-sma="kicker"></div>
            <h2 class="sma-title" data-sma="title"></h2>
            <p class="sma-subtitle" data-sma="subtitle"></p>
          </div>

          <button
            class="sma-close"
            id="smaAchievementsClose"
            type="button"
            aria-label="Close"
          >×</button>
        </div>

        <div class="sma-progress">
          <span id="smaAchievementsBar"></span>
        </div>

        <div class="sma-progress-label">
          <span data-sma="progress"></span>
          <span id="smaAchievementsCount">0 / 6</span>
        </div>

        <h3 class="sma-section" data-sma="progress"></h3>
        <div class="sma-list" id="smaAchievementsList"></div>

        <h3 class="sma-section" data-sma="fragments"></h3>
        <div class="sma-fragments" id="smaFragmentsList"></div>

        <div class="sma-archive" id="smaArchive">
          <strong data-sma="archiveTitle"></strong>
          <p data-sma="archiveText"></p>
        </div>

        <p class="sma-hint" data-sma="hint"></p>
      </section>

      <button
        class="sma-toggle"
        id="smaAchievementsToggle"
        type="button"
        aria-label="Open achievements"
        aria-expanded="false"
        title="Achievements"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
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

    document
      .getElementById('smaAchievementsToggle')
      .addEventListener('click', () => {
        const panel = document.getElementById('smaAchievementsPanel');
        setOpen(!panel.classList.contains('is-open'));
      });

    document
      .getElementById('smaAchievementsClose')
      .addEventListener('click', () => setOpen(false));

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

  function toast(message) {
    const element = document.getElementById('smaAchievementsToast');

    if (!element) return;

    element.textContent = message;
    element.classList.add('is-visible');

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      element.classList.remove('is-visible');
    }, 3200);
  }

  function unlock(id) {
    if (!IDS.includes(id) || state.unlocked.includes(id)) return;

    state.unlocked.push(id);

    save();
    render();

    const index = IDS.indexOf(id);
    toast(copy().toast + copy().data[index][1]);
  }

  function recordPage(id) {
    if (!id || id === 'index' || id === 'home') return;

    if (!state.pages.includes(id)) {
      state.pages.push(id);
    }

    unlock('first');

    if (id === 'calendar' || id === 'calendar.html') {
      unlock('calendar');
    }

    if (id === 'chronology' || id === 'chronology.html') {
      unlock('chronology');
    }

    if (state.pages.length >= 3) {
      unlock('wanderer');
    }

    save();
    render();
  }

  function render() {
    if (!document.getElementById('smaAchievementsPanel')) return;

    const c = copy();

    document.querySelectorAll('[data-sma]').forEach(element => {
      const key = element.dataset.sma;

      if (typeof c[key] === 'string') {
        element.textContent = c[key];
      }
    });

    const list = document.getElementById('smaAchievementsList');

    list.innerHTML = c.data.map((item, index) => {
      const done = state.unlocked.includes(IDS[index]);

      return `
        <div class="sma-item ${done ? 'is-unlocked' : ''}">
          <span class="sma-icon" aria-hidden="true">
            ${done ? item[0] : '·'}
          </span>

          <div>
            <div class="sma-name">${item[1]}</div>
            <div class="sma-desc">${item[2]}</div>
          </div>

          <span class="sma-state">
            ${done ? c.unlocked : c.locked}
          </span>
        </div>
      `;
    }).join('');

    document.getElementById('smaFragmentsList').innerHTML =
      c.fragmentsData.map((item, index) => {
        const unlocked = state.unlocked.includes(IDS[index]);

        return `
          <div class="sma-fragment ${unlocked ? '' : 'is-locked'}">
            ${unlocked ? item : c.fragmentLocked}
          </div>
        `;
      }).join('');

    const count = state.unlocked.length;

    document.getElementById('smaAchievementsCount').textContent =
      `${count} / 6`;

    document.getElementById('smaAchievementsBar').style.width =
      `${count / 6 * 100}%`;

    document.getElementById('smaAchievementsBadge').textContent =
      String(count);

    document
      .getElementById('smaArchive')
      .classList.toggle('is-visible', state.secret);

    const toggle = document.getElementById('smaAchievementsToggle');

    toggle.setAttribute('aria-label', c.open);
    toggle.title = c.open;

    document
      .getElementById('smaAchievementsClose')
      .setAttribute('aria-label', c.close);
  }

  function currentPageId() {
    const explicit = document.body && document.body.dataset.progressPage;

    if (explicit) return explicit.toLowerCase();

    const file = (
      location.pathname.split('/').pop() || ''
    ).toLowerCase();

    if (!file || file === 'index.html') {
      return 'index';
    }

    return file.replace(/\.html?$/, '');
  }

  function trackLinks() {
    document.querySelectorAll('a[href]').forEach(link => {
      const href = link.getAttribute('href') || '';

      if (
        !href ||
        href.startsWith('#') ||
        /^(https?:|mailto:|tel:|javascript:)/i.test(href)
      ) {
        return;
      }

      link.addEventListener('click', () => {
        const explicit = link.dataset.progressPage;
        const file = href.split(/[?#]/)[0].split('/').pop();

        if (explicit) {
          recordPage(explicit.toLowerCase());
        } else if (file && file.toLowerCase() !== 'index.html') {
          recordPage(
            file.toLowerCase().replace(/\.html?$/, '')
          );
        }
      });
    });
  }

  function onLanguageChanged() {
    const next = getLanguage();

    if (next !== language) {
      language = next;
      unlock('bilingual');
      render();
    }
  }

  function observeLanguageToggle() {
    const button = document.getElementById('langToggle');

    if (button) {
      button.addEventListener('click', () => {
        setTimeout(onLanguageChanged, 0);
      });
    }

    window.addEventListener('storage', event => {
      if (event.key === LANGUAGE_KEY) {
        onLanguageChanged();
      }
    });
  }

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

  function init() {
    mount();

    recordPage(currentPageId());

    trackLinks();
    observeLanguageToggle();
    listenForSecret();

    window.addEventListener('pageshow', () => {
      language = getLanguage();
      state = load();
      render();
    });
  }

  window.SiriusMaatAchievements = {
    recordPage,
    refreshLanguage: onLanguageChanged,
    unlock,

    getState: () => JSON.parse(JSON.stringify(state)),

    open: () => setOpen(true),
    close: () => setOpen(false)
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, {
      once: true
    });
  } else {
    init();
  }

})();
