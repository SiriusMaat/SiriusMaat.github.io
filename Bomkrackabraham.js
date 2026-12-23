/*
 * BOM KRACKABRAHAM — Sirius’Maat
 * Compagnon facétieux de Krakabraham.
 *
 * Installation dans SiriusMaat.js :
 *   import "./Bomkrackabraham.js";
 *
 * Aucun framework, aucune dépendance.
 *
 * Nouveautés :
 * - Reconnaît le navigateur et peut le commenter.
 * - Événements surprises automatiques, espacés et non intrusifs.
 * - Grande explosion visuelle « BOM KRACKABRAHAM ! » :
 *   flash coloré, onde de choc, pluie de particules, anneaux,
 *   étincelles et grand titre animé.
 * - L'explosion ne bloque pas la page : aucun clic intercepté,
 *   aucun défilement désactivé, aucun contenu du site modifié.
 * - Plus de 60 tours, dont des interactions directes avec le visiteur.
 * - Cristal déplaçable à la souris ; collision contre les bords = explosion.
 * - Menu contextuel au clic droit : poursuite, explosion, suivi, œil.
 * - Course-poursuite multi-pages avec secret à débloquer.
 * - Grande explosion déclenchée par une probabilité à chaque clic.
 * - Le cristal reste dans la partie supérieure de l'écran.
 *
 * Note : la détection du navigateur repose sur les informations
 * que le navigateur communique lui-même. Certains navigateurs
 * peuvent masquer ou simplifier leur identité.
 */
(() => {
  "use strict";

  if (window.__BOM_KRACKABRAHAM__) return;
  window.__BOM_KRACKABRAHAM__ = true;

  const CONFIG = {
    crystalSize: 44,

    idleTrickMin: 38000,
    idleTrickMax: 78000,

    surpriseMin: 95000,
    surpriseMax: 175000,

    messageDuration: 3600,
    reservedBottom: 150,
    maxVerticalRatio: 0.55,

    movementMin: 6500,
    movementMax: 11500,

    // Chaque clic a sa propre chance de déclencher la grande explosion.
    // Pas de combo ni de nombre de clics à atteindre.
    clickExplosionChance: 0.04,

    // Une explosion automatique peut arriver de temps en temps,
    // mais jamais juste après le chargement de la page.
    automaticExplosionChance: 0.28,
    firstSurpriseDelayMin: 45000,
    firstSurpriseDelayMax: 85000,

    reducedMotion:
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false
  };

  const rand = (min, max) => Math.random() * (max - min) + min;
  const pick = array => array[Math.floor(Math.random() * array.length)];
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

  const make = (tag, className) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    return element;
  };

  const later = (fn, delay) => window.setTimeout(fn, delay);

  // ------------------------------------------------------------
  // DÉTECTION DU NAVIGATEUR
  // ------------------------------------------------------------

  function detectBrowser() {
    const ua = navigator.userAgent || "";
    const brands = navigator.userAgentData?.brands || [];
    const brandText = brands.map(item => item.brand).join(" ");

    // L'ordre est important : Edge et Opera utilisent aussi Chromium.
    if (/EdgA?\/|EdgiOS\//i.test(ua) || /Microsoft Edge/i.test(brandText)) {
      return { name: "Microsoft Edge", short: "Edge", family: "Chromium" };
    }
    if (/OPR\/|Opera/i.test(ua) || /Opera/i.test(brandText)) {
      return { name: "Opera", short: "Opera", family: "Chromium" };
    }
    if (/SamsungBrowser/i.test(ua)) {
      return { name: "Samsung Internet", short: "Samsung Internet", family: "Chromium" };
    }
    if (/Firefox\/|FxiOS\//i.test(ua)) {
      return { name: "Mozilla Firefox", short: "Firefox", family: "Gecko" };
    }
    if (/CriOS\//i.test(ua)) {
      return { name: "Google Chrome", short: "Chrome", family: "Chromium" };
    }
    if (/Chrome\/|Chromium\//i.test(ua) || /Google Chrome|Chromium/i.test(brandText)) {
      return { name: "Google Chrome", short: "Chrome", family: "Chromium" };
    }
    if (/Safari\//i.test(ua) && !/Chrome|Chromium|CriOS|Edg|OPR/i.test(ua)) {
      return { name: "Apple Safari", short: "Safari", family: "WebKit" };
    }

    return { name: "un navigateur mystérieux", short: "Mystère", family: "Inconnu" };
  }

  function detectPlatform() {
    const ua = navigator.userAgent || "";
    const platform = navigator.userAgentData?.platform || navigator.platform || "";

    if (/Android/i.test(ua)) return "Android";
    if (/iPhone|iPad|iPod/i.test(ua)) return "iOS";
    if (/Win/i.test(platform) || /Windows/i.test(ua)) return "Windows";
    if (/Mac/i.test(platform) || /Mac OS/i.test(ua)) return "macOS";
    if (/Linux/i.test(platform) || /Linux/i.test(ua)) return "Linux";
    return "un système que je n'arrive pas à identifier";
  }

  const browser = detectBrowser();
  const platform = detectPlatform();

  // ------------------------------------------------------------
  // STYLE
  // ------------------------------------------------------------

  const style = make("style");
  style.id = "bomk-agent-style";
  style.textContent = `
    #bomk-crystal {
      position: fixed;
      left: 22px;
      top: 22px;
      right: auto !important;
      bottom: auto !important;
      z-index: 80;
      width: ${CONFIG.crystalSize}px;
      height: ${Math.round(CONFIG.crystalSize * 1.25)}px;
      padding: 0;
      margin: 0;
      border: 0;
      outline: 0;
      background: transparent;
      cursor: pointer;
      opacity: .88;
      touch-action: manipulation;
      -webkit-tap-highlight-color: transparent;
      filter: drop-shadow(0 0 6px #ff342d) drop-shadow(0 0 14px #b80c27);
      transition: left 1.1s cubic-bezier(.2,.75,.25,1),
                  top 1.1s cubic-bezier(.2,.75,.25,1),
                  opacity .25s ease, filter .25s ease;
      animation: bomk-float 4.5s ease-in-out infinite;
    }
    #bomk-crystal:hover {
      opacity: 1;
      filter: drop-shadow(0 0 10px #ffb15c) drop-shadow(0 0 22px #ff241c);
    }
    #bomk-crystal:focus-visible {
      outline: 2px solid #ffb15c;
      outline-offset: 5px;
      border-radius: 5px;
    }
    #bomk-crystal svg {
      display: block;
      width: 100%;
      height: 100%;
      overflow: visible;
      pointer-events: none;
    }
    #bomk-crystal.bomk-excited { animation: bomk-excited .7s ease; }
    #bomk-crystal.bomk-wink { animation: bomk-wink .9s ease; }
    #bomk-crystal.bomk-sleep { opacity: .4; }
    #bomk-crystal.bomk-gone { opacity: 0; pointer-events: none; }

    #bomk-bubble {
      position: fixed;
      left: 0;
      top: 0;
      z-index: 81;
      width: max-content;
      max-width: min(300px, calc(100vw - 32px));
      padding: 12px 15px;
      border: 1px solid #b65a42;
      border-radius: 13px;
      background: rgba(20, 14, 27, .97);
      color: #fff0cf;
      font: 600 13px/1.5 system-ui, sans-serif;
      box-shadow: 0 6px 24px rgba(0,0,0,.36), 0 0 16px rgba(255,90,40,.16);
      pointer-events: none;
      opacity: 0;
      translate: 0 5px;
      transition: opacity .22s ease, translate .22s ease;
    }
    #bomk-bubble.bomk-visible { opacity: 1; translate: 0 0; }
    #bomk-bubble::after {
      content: "";
      position: absolute;
      left: 24px;
      bottom: -6px;
      width: 10px;
      height: 10px;
      background: rgba(20, 14, 27, .97);
      border-right: 1px solid #b65a42;
      border-bottom: 1px solid #b65a42;
      transform: rotate(45deg);
    }

    .bomk-spark {
      position: fixed;
      z-index: 82;
      width: 7px;
      height: 7px;
      border-radius: 50%;
      pointer-events: none;
      background: var(--color);
      box-shadow: 0 0 12px var(--color), 0 0 24px var(--color);
      animation: bomk-spark 1s ease-out forwards;
    }
    .bomk-pop {
      position: fixed;
      z-index: 83;
      pointer-events: none;
      color: #fff2cf;
      font: 900 18px/1.2 Impact, "Arial Black", sans-serif;
      letter-spacing: .05em;
      white-space: nowrap;
      text-shadow: 0 2px 4px #41101a, 0 0 14px #ff6a24;
      animation: bomk-pop 1.2s ease-out forwards;
    }

    /* Grande scène d'explosion : visuelle uniquement, transparente
       aux clics et au défilement. Elle ne touche pas au contenu. */
    #bomk-blast {
      position: fixed;
      inset: 0;
      z-index: 79;
      overflow: hidden;
      pointer-events: none;
      opacity: 0;
      contain: strict;
    }
    #bomk-blast.bomk-blast-active {
      animation: bomk-blast-fade 2.25s ease-out forwards;
    }
    #bomk-blast .bomk-flash {
      position: absolute;
      inset: 0;
      background:
        radial-gradient(ellipse at 50% 48%,
          rgba(255,250,215,.96) 0%,
          rgba(255,190,85,.68) 13%,
          rgba(255,75,35,.34) 34%,
          rgba(90,10,30,0) 72%);
      animation: bomk-flash 1.05s ease-out forwards;
    }
    #bomk-blast .bomk-shockwave {
      position: absolute;
      left: 50%;
      top: 48%;
      width: 22vmin;
      height: 22vmin;
      border: max(3px, .55vmin) solid rgba(255,230,170,.95);
      border-radius: 50%;
      box-shadow: 0 0 30px rgba(255,110,35,.9),
                  inset 0 0 24px rgba(255,220,150,.6);
      transform: translate(-50%,-50%) scale(.1);
      animation: bomk-shockwave 1.25s cubic-bezier(.1,.7,.2,1) forwards;
    }
    #bomk-blast .bomk-shockwave.bomk-second {
      border-color: rgba(255,85,55,.8);
      animation-delay: .12s;
    }
    #bomk-blast .bomk-blast-title {
      position: absolute;
      left: 50%;
      top: 48%;
      width: 100%;
      padding: 0 12px;
      box-sizing: border-box;
      text-align: center;
      color: #fff6d8;
      font: 1000 clamp(28px, 7vw, 86px)/.98 Impact, "Arial Black", sans-serif;
      letter-spacing: .035em;
      text-shadow:
        0 4px 0 #8f1722,
        0 8px 0 #4d0b19,
        0 0 12px #ffb13d,
        0 0 36px #ff4b1f;
      transform: translate(-50%,-50%) scale(.2) rotate(-7deg);
      opacity: 0;
      animation: bomk-blast-title 1.7s cubic-bezier(.15,.8,.2,1) .08s forwards;
    }
    #bomk-blast .bomk-debris {
      position: absolute;
      left: 50%;
      top: 48%;
      width: var(--size);
      height: var(--size);
      border-radius: var(--shape);
      background: var(--tone);
      box-shadow: 0 0 12px var(--tone);
      transform: translate(-50%,-50%);
      animation: bomk-debris var(--duration) cubic-bezier(.12,.65,.18,1) forwards;
    }
    #bomk-blast .bomk-ray {
      position: absolute;
      left: 50%;
      top: 48%;
      width: 2px;
      height: 42vmin;
      transform-origin: 50% 0;
      transform: rotate(var(--angle)) scaleY(.05);
      background: linear-gradient(to bottom, rgba(255,247,205,.95), rgba(255,89,36,0));
      filter: drop-shadow(0 0 5px #ff9b39);
      animation: bomk-ray .9s ease-out forwards;
    }

    @keyframes bomk-float {
      0%,100% { transform: translateY(0); }
      50% { transform: translateY(-6px); }
    }
    @keyframes bomk-excited {
      0% { transform: rotate(0) scale(1); }
      20% { transform: rotate(-18deg) scale(1.2); }
      45% { transform: rotate(18deg) scale(1.16); }
      70% { transform: rotate(-8deg) scale(1.08); }
      100% { transform: rotate(0) scale(1); }
    }
    @keyframes bomk-wink {
      0%,100% { transform: scale(1) rotate(0); }
      35% { transform: scale(.78) rotate(-12deg); }
      70% { transform: scale(1.12) rotate(10deg); }
    }
    @keyframes bomk-spark {
      0% { opacity: 1; transform: translate(0,0) scale(1); }
      100% { opacity: 0; transform: translate(var(--dx),var(--dy)) scale(.08); }
    }
    @keyframes bomk-pop {
      0% { opacity: 0; transform: translate(-50%,0) scale(.5); }
      20% { opacity: 1; transform: translate(-50%,-8px) scale(1.2); }
      100% { opacity: 0; transform: translate(-50%,-48px) scale(.85); }
    }
    @keyframes bomk-blast-fade {
      0% { opacity: 1; }
      12% { opacity: 1; }
      100% { opacity: 0; }
    }
    @keyframes bomk-flash {
      0% { opacity: 0; }
      8% { opacity: 1; }
      35% { opacity: .75; }
      100% { opacity: 0; }
    }
    @keyframes bomk-shockwave {
      0% { transform: translate(-50%,-50%) scale(.1); opacity: 1; }
      75% { opacity: .75; }
      100% { transform: translate(-50%,-50%) scale(10); opacity: 0; }
    }
    @keyframes bomk-blast-title {
      0% { opacity: 0; transform: translate(-50%,-50%) scale(.2) rotate(-7deg); }
      18% { opacity: 1; transform: translate(-50%,-50%) scale(1.12) rotate(2deg); }
      30% { transform: translate(-50%,-50%) scale(.96) rotate(-1deg); }
      45% { transform: translate(-50%,-50%) scale(1) rotate(0); }
      100% { opacity: 0; transform: translate(-50%,-62%) scale(1.16) rotate(0); }
    }
    @keyframes bomk-debris {
      0% { opacity: 1; transform: translate(-50%,-50%) rotate(0) scale(.3); }
      12% { opacity: 1; }
      100% {
        opacity: 0;
        transform: translate(calc(-50% + var(--dx)),calc(-50% + var(--dy)))
                   rotate(var(--spin)) scale(.1);
      }
    }
    @keyframes bomk-ray {
      0% { opacity: 0; transform: rotate(var(--angle)) scaleY(.05); }
      15% { opacity: 1; }
      100% { opacity: 0; transform: rotate(var(--angle)) scaleY(1); }
    }


    #bomk-context-menu {
      position: fixed;
      z-index: 120;
      min-width: 205px;
      padding: 7px;
      border: 1px solid rgba(255,174,103,.72);
      border-radius: 13px;
      background: rgba(18,12,23,.98);
      box-shadow: 0 12px 36px rgba(0,0,0,.48), 0 0 24px rgba(255,78,35,.2);
      color: #fff0d2;
      font: 600 13px/1.35 system-ui,sans-serif;
      backdrop-filter: blur(12px);
    }
    #bomk-context-menu button {
      display: block; width: 100%; border: 0; border-radius: 8px;
      padding: 10px 11px; background: transparent; color: inherit;
      text-align: left; font: inherit; cursor: pointer;
    }
    #bomk-context-menu button:hover, #bomk-context-menu button:focus-visible {
      outline: 0; background: rgba(255,113,58,.2); color: #ffd18a;
    }
    #bomk-context-menu .bomk-menu-title {
      padding: 7px 10px 9px; color: #ffb36b; font: 800 11px/1.2 system-ui,sans-serif;
      letter-spacing: .12em; text-transform: uppercase;
    }
    #bomk-eye {
      position: fixed; z-index: 86; width: 62px; height: 42px;
      pointer-events: none; opacity: 0; transform: translate(-50%,-50%) scale(.2);
      filter: drop-shadow(0 0 10px #ff633a);
    }
    #bomk-eye svg { width:100%; height:100%; overflow:visible; }
    #bomk-eye.bomk-eye-active { opacity:1; transform:translate(-50%,-50%) scale(1); transition:transform .25s ease,opacity .25s ease; }
    #bomk-crystal.bomk-dragging { cursor: grabbing; animation: none; transition: none !important; }
    #bomk-crystal { cursor: grab; touch-action: none; }
    .bomk-cursor-shard {
      position: fixed; z-index: 84; width: 10px; height: 15px;
      pointer-events:none; clip-path:polygon(50% 0,100% 30%,72% 100%,12% 83%,0 28%);
      background:linear-gradient(135deg,#fff1c5,#ff6841 55%,#810c24);
      filter:drop-shadow(0 0 7px #ff4c31);
      animation:bomk-cursor-shard .7s ease-out forwards;
    }
    @keyframes bomk-cursor-shard {
      to { opacity:0; transform:translate(var(--dx),var(--dy)) rotate(var(--spin)) scale(.1); }
    }

    @media(max-width:600px) {
      #bomk-crystal { width: 37px; height: 47px; }
      #bomk-bubble { max-width: min(250px, calc(100vw - 32px)); font-size: 12px; }
      .bomk-pop { font-size: 15px; }
    }
    @media(prefers-reduced-motion:reduce) {
      #bomk-crystal { animation: none; transition: left .25s ease, top .25s ease, opacity .2s ease; }
      #bomk-crystal.bomk-excited, #bomk-crystal.bomk-wink { animation: none; }
      #bomk-blast .bomk-debris, #bomk-blast .bomk-ray,
      #bomk-blast .bomk-shockwave, #bomk-blast .bomk-blast-title {
        animation-duration: .45s;
      }
    }
  `;
  document.head.appendChild(style);

  // ------------------------------------------------------------
  // CRISTAL ET ÉLÉMENTS VISUELS
  // ------------------------------------------------------------

  const crystal = make("button");
  crystal.id = "bomk-crystal";
  crystal.type = "button";
  crystal.setAttribute("aria-label", "Parler à Krakabraham");
  crystal.title = "Krakabraham — Clique sur moi pour découvrir une surprise.";
  crystal.innerHTML = `
    <svg viewBox="0 0 64 80" aria-hidden="true">
      <defs>
        <linearGradient id="bomk-gem" x1="0" y1="0" x2="1" y2="1">
          <stop stop-color="#ffe0bd"/>
          <stop offset=".2" stop-color="#ff6550"/>
          <stop offset=".58" stop-color="#bd1022"/>
          <stop offset="1" stop-color="#390615"/>
        </linearGradient>
      </defs>
      <path d="M32 3 53 17 60 44 43 74 19 70 4 43 11 17Z"
        fill="url(#bomk-gem)" stroke="#ff9a79" stroke-width="1.7"/>
      <path d="M32 3 32 40 11 17Z" fill="#fff0d1" opacity=".8"/>
      <path d="M32 3 53 17 32 40Z" fill="#ff8a68" opacity=".66"/>
      <path d="M11 17 32 40 4 43Z" fill="#740b1b" opacity=".7"/>
      <path d="M53 17 60 44 32 40Z" fill="#ef2932" opacity=".8"/>
      <path d="M4 43 32 40 19 70Z" fill="#5c0a18" opacity=".82"/>
      <path d="M32 40 60 44 43 74Z" fill="#991124" opacity=".88"/>
      <path d="M32 40 43 74 19 70Z" fill="#e02a31" opacity=".72"/>
      <path d="M17 20 27 10" stroke="#fff1d9" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`;
  document.body.appendChild(crystal);

  const bubble = make("div");
  bubble.id = "bomk-bubble";
  bubble.setAttribute("role", "status");
  bubble.setAttribute("aria-live", "polite");
  document.body.appendChild(bubble);

  const blast = make("div");
  blast.id = "bomk-blast";
  blast.setAttribute("aria-hidden", "true");
  document.body.appendChild(blast);

  const contextMenu = make("div");
  contextMenu.id = "bomk-context-menu";
  contextMenu.hidden = true;
  contextMenu.setAttribute("role", "menu");
  contextMenu.innerHTML = `
    <div class="bomk-menu-title">KRACKABRAHAM — COMMANDES</div>
    <button type="button" data-action="chase" role="menuitem">🏃 Course-poursuite</button>
    <button type="button" data-action="explode" role="menuitem">💥 BOM KRACKABRAHAM</button>
    <button type="button" data-action="follow" role="menuitem">🧲 Suivre le curseur</button>
    <button type="button" data-action="eye" role="menuitem">👁 Œil de Krakabraham</button>`;
  document.body.appendChild(contextMenu);

  const eye = make("div");
  eye.id = "bomk-eye";
  eye.setAttribute("aria-hidden", "true");
  eye.innerHTML = `<svg viewBox="0 0 100 64"><path d="M4 32Q50 -8 96 32Q50 72 4 32Z" fill="#fff0cf" stroke="#ff713d" stroke-width="5"/><circle cx="50" cy="32" r="19" fill="#9e1029"/><circle id="bomk-eye-pupil" cx="50" cy="32" r="9" fill="#190b17"/><circle cx="46" cy="27" r="4" fill="#fff8df"/></svg>`;
  document.body.appendChild(eye);

  // ------------------------------------------------------------
  // POSITIONNEMENT : TOUJOURS DANS LA PARTIE SUPÉRIEURE
  // ------------------------------------------------------------

  let movementTimer = 0;
  let idleTimer = 0;
  let surpriseTimer = 0;
  let bubbleTimer = 0;
  let bubbleVisible = false;

  function crystalBounds() {
    const margin = 16;
    const width = crystal.offsetWidth || CONFIG.crystalSize;
    const height = crystal.offsetHeight || 55;
    const maxX = Math.max(margin, innerWidth - width - margin);
    const proportional = innerHeight * CONFIG.maxVerticalRatio;
    const reserved = innerHeight - height - CONFIG.reservedBottom;
    const maxY = Math.max(margin, Math.min(proportional, reserved));
    return { minX: margin, maxX, minY: margin, maxY };
  }

  function positionBubble() {
    if (!bubbleVisible) return;
    const c = crystal.getBoundingClientRect();
    const b = bubble.getBoundingClientRect();
    const margin = 12;
    let left = c.left + c.width / 2 - b.width / 2;
    let top = c.top - b.height - 15;
    if (top < margin) top = c.bottom + 14;
    const maxTop = Math.max(margin, innerHeight - b.height - CONFIG.reservedBottom);
    bubble.style.left = `${clamp(left, margin, innerWidth - b.width - margin)}px`;
    bubble.style.top = `${clamp(top, margin, maxTop)}px`;
  }

  function placeCrystal(x, y) {
    const b = crystalBounds();
    crystal.style.left = `${clamp(x, b.minX, b.maxX)}px`;
    crystal.style.top = `${clamp(y, b.minY, b.maxY)}px`;
    if (bubbleVisible) requestAnimationFrame(positionBubble);
  }

  function placeCrystalAnywhere(x, y) {
    const margin = 3;
    const maxX = Math.max(margin, innerWidth - crystal.offsetWidth - margin);
    const maxY = Math.max(margin, innerHeight - crystal.offsetHeight - margin);
    crystal.style.left = `${clamp(x, margin, maxX)}px`;
    crystal.style.top = `${clamp(y, margin, maxY)}px`;
    if (bubbleVisible) requestAnimationFrame(positionBubble);
  }

  function moveCrystal() {
    if (document.hidden) return;
    const b = crystalBounds();
    const destinations = [
      { x: b.minX, y: b.minY },
      { x: b.maxX, y: b.minY },
      { x: b.minX, y: b.minY + (b.maxY - b.minY) * .35 },
      { x: b.maxX, y: b.minY + (b.maxY - b.minY) * .35 },
      { x: rand(b.minX, b.maxX), y: rand(b.minY, b.maxY) }
    ];
    const currentX = parseFloat(crystal.style.left) || b.minX;
    const currentY = parseFloat(crystal.style.top) || b.minY;
    let target = pick(destinations);
    for (let i = 0; i < 5 &&
      Math.abs(target.x - currentX) < 90 &&
      Math.abs(target.y - currentY) < 55; i++) {
      target = pick(destinations);
    }
    placeCrystal(target.x, target.y);
  }

  function scheduleMovement(delay = rand(CONFIG.movementMin, CONFIG.movementMax)) {
    clearTimeout(movementTimer);
    if (document.hidden || chaseWaiting) return;
    movementTimer = later(() => {
      moveCrystal();
      scheduleMovement();
    }, delay);
  }


  // ------------------------------------------------------------
  // INTERACTIONS : DRAG, ŒIL, CURSEUR ET COURSE-POURSUITE
  // ------------------------------------------------------------

  let dragging = false;
  let dragDidMove = false;
  let dragPointerId = null;
  let dragOffsetX = 0;
  let dragOffsetY = 0;
  let dragLastX = 0;
  let dragLastY = 0;
  let dragLastAt = 0;
  let wallHit = false;
  let followMode = false;
  let followTimer = 0;
  let followFrame = 0;
  let eyeTimer = 0;
  let eyeActive = false;
  let vanishTimer = 0;
  let cursorMode = "";
  let cursorFrame = 0;
  let lastPointer = { x: innerWidth / 2, y: innerHeight / 2 };

  const CHASE_KEY = "bomk-chase-route-v1";
  const CHASE_REWARD_KEY = "bomk-chase-secret-v1";

  function stopAutomaticMovement() {
    clearTimeout(movementTimer);
    clearTimeout(idleTimer);
  }

  function startFollowCursor(duration = 12000) {
    clearTimeout(followTimer);
    followMode = true;
    stopAutomaticMovement();
    say("Très bien. Je vous suis. Mais si vous m'emmenez dans un endroit stupide, je vous le ferai payer.", 4300);
    const track = () => {
      if (!followMode || document.hidden || dragging) return;
      const b = crystalBounds();
      placeCrystalAnywhere(lastPointer.x - crystal.offsetWidth/2, lastPointer.y - crystal.offsetHeight/2);
      if (bubbleVisible) requestAnimationFrame(positionBubble);
      followFrame = requestAnimationFrame(track);
    };
    cancelAnimationFrame(followFrame);
    followFrame = requestAnimationFrame(track);
    followTimer = later(() => {
      followMode = false;
      cancelAnimationFrame(followFrame);
      say("Contrat terminé. Vous avez réussi à me faire suivre votre curseur. C'est votre accomplissement du jour.", 4300);
      scheduleMovement();
      scheduleIdleTrick();
    }, duration);
  }

  function vanishForTenSeconds() {
    clearTimeout(vanishTimer);
    followMode = false;
    cancelAnimationFrame(followFrame);
    crystal.classList.add("bomk-gone");
    crystal.setAttribute("aria-hidden", "true");
    crystal.disabled = true;
    hideBubble();
    say("Je disparais dix secondes. Ne touchez à rien. Enfin, vous allez probablement le faire.", 4200);
    vanishTimer = later(() => {
      crystal.classList.remove("bomk-gone");
      crystal.removeAttribute("aria-hidden");
      crystal.disabled = false;
      moveCrystal();
      sparkBurst(12);
      pop("SURPRISE.");
      say("Dix secondes. Vous avez survécu sans moi ? Je suis presque déçu.", 4300);
    }, 10000);
  }

  function activateEye(duration = 9000) {
    clearTimeout(eyeTimer);
    eyeActive = true;
    eye.classList.add("bomk-eye-active");
    eye.style.left = `${lastPointer.x}px`;
    eye.style.top = `${lastPointer.y}px`;
    say("L'ŒIL DE KRA CKABRAHAM EST OUVERT. Je vous vois. Oui, même quand vous faites semblant de travailler.", 4700);
    eyeTimer = later(() => {
      eyeActive = false;
      eye.classList.remove("bomk-eye-active");
      say("L'œil se referme. J'ai vu assez de choses pour aujourd'hui.", 3500);
    }, duration);
  }

  function startCursorHunt(mode = "hunt", duration = 9000) {
    clearTimeout(followTimer);
    cursorMode = mode;
    stopAutomaticMovement();
    say(mode === "hunt"
      ? "COUREZ. Je vous ai choisi comme cible. C'est un honneur, normalement."
      : "Je vous repousse avec mon champ cristallin. Essayez de garder le contrôle, pour une fois.", 4300);
    const run = () => {
      if (!cursorMode || document.hidden || dragging) return;
      const b = crystalBounds();
      const cx = (parseFloat(crystal.style.left)||b.minX) + crystal.offsetWidth/2;
      const cy = (parseFloat(crystal.style.top)||b.minY) + crystal.offsetHeight/2;
      const dx = lastPointer.x-cx;
      const dy = lastPointer.y-cy;
      const distance = Math.max(1, Math.hypot(dx,dy));
      const direction = mode === "hunt" ? 1 : -1;
      const step = mode === "hunt" ? 9 : 13;
      placeCrystalAnywhere(cx + dx/distance*step - crystal.offsetWidth/2,
                              cy + dy/distance*step - crystal.offsetHeight/2);
      cursorFrame = requestAnimationFrame(run);
    };
    cancelAnimationFrame(cursorFrame);
    cursorFrame = requestAnimationFrame(run);
    followTimer = later(() => {
      cursorMode = "";
      cancelAnimationFrame(cursorFrame);
      say("Fin de la chasse. Vous avez eu de la chance : j'avais promis de ne pas utiliser toute ma puissance.", 4300);
      scheduleMovement();
    }, duration);
  }

  function cursorShardTrail() {
    let count = 0;
    const onMove = event => {
      if (count++ % 3 !== 0) return;
      const shard = make("i", "bomk-cursor-shard");
      shard.style.left = `${event.clientX}px`;
      shard.style.top = `${event.clientY}px`;
      shard.style.setProperty("--dx", `${rand(-24,24)}px`);
      shard.style.setProperty("--dy", `${rand(18,50)}px`);
      shard.style.setProperty("--spin", `${rand(-180,180)}deg`);
      document.body.appendChild(shard);
      later(() => shard.remove(), 750);
    };
    document.addEventListener("pointermove", onMove);
    say("Votre curseur laisse maintenant des éclats de mon énergie. Essayez de ne pas les perdre, ce serait gênant.", 4300);
    later(() => {
      document.removeEventListener("pointermove", onMove);
      say("Fin de la traînée. J'ai nettoyé derrière vous. Comme d'habitude.", 3500);
    }, 8500);
  }

  function teleportToCursor() {
    placeCrystalAnywhere(lastPointer.x-crystal.offsetWidth/2, lastPointer.y-crystal.offsetHeight/2);
    sparkBurst(12);
    animateCrystal("bomk-excited");
    say("Vous m'avez cherché ? J'étais déjà là. Suivez un peu.", 3600);
  }

  function createCursorEcho() {
    const echo = crystal.cloneNode(true);
    echo.id = "bomk-cursor-echo";
    echo.disabled = true;
    echo.setAttribute("aria-hidden","true");
    Object.assign(echo.style, {
      position:"fixed", zIndex:"79", width:"32px", height:"40px",
      pointerEvents:"none", opacity:".48", filter:"grayscale(1) brightness(1.7) drop-shadow(0 0 8px #fff)",
      transition:"left .12s linear,top .12s linear"
    });
    document.body.appendChild(echo);
    const onMove = event => {
      echo.style.left = `${event.clientX-16}px`;
      echo.style.top = `${event.clientY-20}px`;
    };
    document.addEventListener("pointermove",onMove);
    say("Un écho de moi vous accompagne. Il est silencieux. Profitez-en, ça ne durera pas.",4000);
    later(() => {
      document.removeEventListener("pointermove",onMove);
      echo.remove();
      say("L'écho est reparti. Il avait lui aussi des choses plus intéressantes à faire.",3500);
    },10000);
  }

  function clickCreatesRift(event) {
    const x = event.clientX, y = event.clientY;
    const ring = make("div");
    Object.assign(ring.style,{
      position:"fixed",left:`${x}px`,top:`${y}px`,width:"12px",height:"12px",
      border:"3px solid #ffb85d",borderRadius:"50%",zIndex:"88",
      pointerEvents:"none",transform:"translate(-50%,-50%)",
      boxShadow:"0 0 16px #ff4b2e, inset 0 0 12px #ff4b2e"
    });
    document.body.appendChild(ring);
    ring.animate?.([{width:"12px",height:"12px",opacity:1,transform:"translate(-50%,-50%) rotate(0)"},
      {width:"170px",height:"170px",opacity:0,transform:"translate(-50%,-50%) rotate(180deg)"}],
      {duration:950,easing:"ease-out"});
    later(()=>ring.remove(),1000);
  }

  function beginDrag(event) {
    if (event.button !== 0 || crystal.disabled || followMode || cursorMode) return;
    dragging = true;
    dragDidMove = false;
    wallHit = false;
    dragPointerId = event.pointerId;
    const rect = crystal.getBoundingClientRect();
    dragOffsetX = event.clientX-rect.left;
    dragOffsetY = event.clientY-rect.top;
    dragLastX = event.clientX;
    dragLastY = event.clientY;
    dragLastAt = performance.now();
    crystal.classList.add("bomk-dragging");
    crystal.style.transition = "none";
    crystal.setPointerCapture?.(event.pointerId);
    stopAutomaticMovement();
    hideBubble();
    event.preventDefault();
  }

  function moveDrag(event) {
    lastPointer = {x:event.clientX,y:event.clientY};
    if (!dragging || event.pointerId !== dragPointerId || wallHit) return;
    const maxX = innerWidth-crystal.offsetWidth-2;
    const maxY = innerHeight-crystal.offsetHeight-2;
    const x = event.clientX-dragOffsetX;
    const y = event.clientY-dragOffsetY;
    const now = performance.now();
    const speed = Math.hypot(event.clientX-dragLastX,event.clientY-dragLastY) /
      Math.max(1,now-dragLastAt);
    dragLastX=event.clientX; dragLastY=event.clientY; dragLastAt=now;
    dragDidMove = true;
    const hit = x <= 1 || y <= 1 || x >= maxX || y >= maxY;
    placeCrystalAnywhere(x,y);
    if (hit && speed > .035) {
      wallHit = true;
      dragging = false;
      crystal.classList.remove("bomk-dragging");
      crystal.style.transition = "";
      try { crystal.releasePointerCapture?.(event.pointerId); } catch {}
      dragPointerId = null;
      signatureExplosion("wall");
      later(()=>say("POSE-MOI ! J'AI DIT POSE-MOI ! Tu viens littéralement de me fracasser contre le mur !",5000),250);
      return;
    }
  }

  function endDrag(event) {
    if (!dragging || (dragPointerId !== null && event.pointerId !== dragPointerId)) return;
    dragging=false;
    dragPointerId=null;
    crystal.classList.remove("bomk-dragging");
    crystal.style.transition="";
    if (dragDidMove) {
      sparkBurst(4);
      say("Bon. Maintenant, lâche-moi. Je ne suis pas une poignée de porte.",3600);
      later(()=>{scheduleMovement();scheduleIdleTrick();},1200);
      later(()=>{dragDidMove=false;},450);
    }
  }

  crystal.addEventListener("pointerdown",beginDrag);
  crystal.addEventListener("pointermove",moveDrag);
  crystal.addEventListener("pointerup",endDrag);
  crystal.addEventListener("pointercancel",endDrag);
  document.addEventListener("pointermove",event=>{
    lastPointer={x:event.clientX,y:event.clientY};
    if (eyeActive) {
      eye.style.left=`${event.clientX}px`;
      eye.style.top=`${event.clientY}px`;
      const pupil=document.getElementById("bomk-eye-pupil");
      if(pupil) {
        const dx=event.clientX-innerWidth/2, dy=event.clientY-innerHeight/2;
        pupil.setAttribute("cx",String(50+clamp(dx/innerWidth*10,-8,8)));
        pupil.setAttribute("cy",String(32+clamp(dy/innerHeight*8,-6,6)));
      }
    }
  },{passive:true});

  function closeContextMenu() { contextMenu.hidden=true; }
  function openContextMenu(x,y) {
    contextMenu.hidden=false;
    const w=contextMenu.offsetWidth||220, h=contextMenu.offsetHeight||210;
    contextMenu.style.left=`${clamp(x,8,innerWidth-w-8)}px`;
    contextMenu.style.top=`${clamp(y,8,innerHeight-h-8)}px`;
  }
  crystal.addEventListener("contextmenu",event=>{
    event.preventDefault();
    openContextMenu(event.clientX,event.clientY);
  });
  document.addEventListener("pointerdown",event=>{
    if(!contextMenu.hidden && !contextMenu.contains(event.target) && event.target!==crystal) closeContextMenu();
  });
  contextMenu.addEventListener("click",event=>{
    const button=event.target.closest("button[data-action]");
    if(!button) return;
    const action=button.dataset.action;
    closeContextMenu();
    if(action==="chase") startChase();
    if(action==="explode") signatureExplosion("manual");
    if(action==="follow") startFollowCursor(12000);
    if(action==="eye") activateEye(10000);
  });

  // ------------------------------------------------------------
  // COURSE-POURSUITE ENTRE LES PAGES DU SITE
  // ------------------------------------------------------------

  function cleanPageUrl(href) {
    try {
      const url=new URL(href,location.href);
      if(url.origin!==location.origin || !/^https?:$/.test(url.protocol)) return null;
      url.hash="";
      if(url.pathname===location.pathname && url.search===location.search) return null;
      return url.href;
    } catch { return null; }
  }

  function findMenuUrl() {
    const links=[...document.querySelectorAll("a[href]")];
    const menu=links.find(a=>/^(menu|accueil|home)$/i.test(a.textContent.trim()) ||
      /menu|accueil|home/i.test(a.getAttribute("aria-label")||""));
    if(menu) {
      const menuUrl=cleanPageUrl(menu.href);
      if(menuUrl) return menuUrl;
    }
    const root=new URL("/",location.href).href;
    const index=new URL("index.html",location.href).href;
    return root!==location.href ? root : index;
  }

  function chooseNextPage(visited) {
    const candidates=[...document.querySelectorAll("a[href]")]
      .map(a=>cleanPageUrl(a.href))
      .filter(Boolean)
      .filter(url=>!visited.includes(url));
    const unique=[...new Set(candidates)];
    if(!unique.length) return null;
    // Favorise les liens de navigation du site, puis les autres pages internes.
    const navCandidates=[...document.querySelectorAll("nav a[href],header a[href],.menu a[href],.navbar a[href]")]
      .map(a=>cleanPageUrl(a.href)).filter(url=>url&&!visited.includes(url));
    return pick([...new Set(navCandidates.length?navCandidates:unique)]);
  }

  function getChaseState() {
    try { return JSON.parse(sessionStorage.getItem(CHASE_KEY)||"null"); } catch { return null; }
  }
  function setChaseState(state) {
    try { sessionStorage.setItem(CHASE_KEY,JSON.stringify(state)); } catch {}
  }
  function startChase() {
    stopAutomaticMovement();
    clearTimeout(surpriseTimer);
    chaseWaiting=false;
    const menuUrl=findMenuUrl();
    const total=Math.floor(rand(4,8));
    const state={active:true,target:menuUrl,visited:[location.href],step:0,total,startedAt:Date.now()};
    setChaseState(state);
    say("COURSE-POURSUITE ACTIVÉE. Passe d'abord par le menu. Si tu arrives à me suivre, je te montrerai quelque chose que je réserve aux rares personnes capables de suivre une consigne.",6000);
    later(()=>location.assign(menuUrl),1100);
  }

  function resumeChase() {
    const state=getChaseState();
    if(!state?.active) return;
    const current=new URL(location.href); current.hash="";
    const target=new URL(state.target,location.href); target.hash="";
    if(current.href!==target.href) return;
    stopAutomaticMovement();
    clearTimeout(surpriseTimer);
    placeCrystal(crystalBounds().maxX-12,crystalBounds().minY+20);
    animateCrystal("bomk-excited",1200);
    say(`TU M'AS SUIVI ! Étape ${state.step+1}. Clique-moi pour continuer. Et ne prends pas cet air fier, tu n'as encore rien gagné.`,6000);
    chaseWaiting=true;
  }

  let chaseWaiting=false;
  function continueChase() {
    if(!chaseWaiting) return false;
    chaseWaiting=false;
    const state=getChaseState();
    if(!state?.active) return false;
    const visited=[...(state.visited||[]),location.href];
    if(state.step>=state.total) {
      state.active=false;
      try { sessionStorage.removeItem(CHASE_KEY); localStorage.setItem(CHASE_REWARD_KEY,"1"); } catch {}
      signatureExplosion("chase");
      later(()=>{
        pop("SECRET DÉBLOQUÉ !");
        say("IMPOSSIBLE. Tu m'as suivi à travers toutes ces pages. Bon... tu as gagné. Je vais te montrer le secret de Krakabraham.",7000);
        showChaseReward();
      },700);
      return true;
    }
    const next=chooseNextPage(visited);
    if(!next) {
      state.active=false;
      try { sessionStorage.removeItem(CHASE_KEY); } catch {}
      say("Plus aucune page à visiter. Ton site est trop petit pour mon talent. Je t'accorde quand même un demi-point.",5000);
      return true;
    }
    state.visited=visited;
    state.step++;
    state.target=next;
    setChaseState(state);
    say("Trop lent ! La prochaine page. VITE !",2200);
    later(()=>location.assign(next),650);
    return true;
  }

  function showChaseReward() {
    const reward=make("div");
    Object.assign(reward.style,{
      position:"fixed",inset:"0",zIndex:"130",display:"grid",placeItems:"center",
      padding:"24px",background:"rgba(8,5,15,.9)",backdropFilter:"blur(9px)"
    });
    const panel=make("div");
    Object.assign(panel.style,{
      maxWidth:"460px",padding:"30px",border:"1px solid #ffb35f",borderRadius:"20px",
      background:"linear-gradient(145deg,#30101c,#100c1c)",color:"#fff0d2",
      textAlign:"center",boxShadow:"0 0 50px rgba(255,82,42,.35)",
      font:"600 15px/1.6 system-ui,sans-serif"
    });
    panel.innerHTML=`<div style="font:900 12px system-ui;letter-spacing:.2em;color:#ffb35f">SECRET DE KRAKABRAHAM</div><h2 style="font:900 30px/1.1 Georgia,serif;margin:14px 0;color:#fff0cf">Le Cœur de la Fournaise</h2><p>Tu as réussi à suivre un cristal capricieux à travers le site entier. C'est statistiquement improbable. Je déteste devoir le reconnaître.</p><p style="color:#ffb35f">Une facette secrète vient d'être éveillée.</p><button type="button" style="margin-top:12px;padding:10px 18px;border:1px solid #ffb35f;border-radius:9px;background:#571729;color:#fff0d2;cursor:pointer">J'ai compris, génie</button>`;
    panel.querySelector("button").addEventListener("click",()=>reward.remove());
    reward.appendChild(panel);
    document.body.appendChild(reward);
    later(()=>reward.remove(),18000);
  }


  // ------------------------------------------------------------
  // DIALOGUE
  // ------------------------------------------------------------

  const greetings = [
    "Oh, vous voilà. J'avais justement besoin de quelqu'un qui a l'air moins intelligent que moi. C'était difficile à trouver.",
    "Salut ! Vous avez une tête à cliquer sur tout ce qui brille. Nous allons bien nous entendre.",
    "Bienvenue. Ne touchez à rien. Enfin, touchez. J'adore voir les conséquences.",
    "Ah, un visiteur ! Faites comme chez vous, mais avec moins d'assurance.",
    "Vous êtes venu chercher la connaissance ? Mauvaise adresse. Ici, on fait exploser les problèmes.",
    "J'étais en pleine réflexion. Puis vous êtes arrivé. J'ai perdu le fil, merci beaucoup.",
    "Ne vous inquiétez pas, je suis un professionnel. Enfin, personne ne m'a encore interdit de pratiquer.",
    "Oh ! Un humain. J'en avais justement besoin pour tester une théorie très peu rassurante.",
    "Vous avez l'air malin. C'est mignon, cette confiance.",
    "Entrez, entrez ! Le niveau intellectuel était déjà bas, mais on peut creuser."
  ];

  const idleLines = [
    "Je pourrais vous expliquer ce que je fais. Mais j'ai peur que ça vous donne mal à la tête.",
    "Vous réfléchissez ? Courage. Ça a l'air nouveau pour vous.",
    "J'ai compté vos neurones. Ils étaient en réunion. Aucun n'a répondu.",
    "Je m'ennuie. Vous aussi ? Parfait, on a déjà un point commun.",
    "Vous savez ce qui est fascinant chez vous ? Votre capacité à rester perplexe devant une page web.",
    "J'allais faire une bêtise, mais vous avez déjà commencé.",
    "Ne bougez pas. Je cherche le bouton qui augmente votre QI. Il doit être quelque part.",
    "Je viens d'avoir une idée brillante. Ça change de l'ambiance générale ici.",
    "Vous pouvez cliquer. C'est probablement la décision la plus réfléchie de votre journée."
  ];

  const jokes = [
    "Si tu es au volant, tu es un cerf... un cerveau lent !",
    "J'ai voulu vous expliquer une blague. Mais j'ai vu votre regard et j'ai préféré faire un dessin.",
    "Vous savez pourquoi je ne joue jamais aux échecs avec vous ? Je n'aime pas les parties à sens unique.",
    "J'ai demandé à votre cerveau s'il était disponible. Il a répondu : « Veuillez laisser un message après le bip. »",
    "Vous avez deux qualités : vous êtes unique, et vous me donnez beaucoup de travail.",
    "Je ne dis pas que vous êtes lent... mais une tortue vient de vous doubler en marche arrière.",
    "J'ai essayé de vous prendre au sérieux. L'expérience a duré trois secondes. Nouveau record !",
    "Vous êtes la preuve vivante qu'on peut ouvrir une page sans forcément comprendre ce qu'on y fait.",
    "Même une pierre a plus de répartie. Et pourtant, elle ne parle pas.",
    "Je voulais faire une blague sur votre intelligence, mais je ne frappe pas les choses déjà au sol.",
    "Votre esprit est comme un navigateur avec 47 onglets : beaucoup de bruit, et on ne sait pas d'où ça vient.",
    "Vous avez un talent rare : rendre le silence intéressant.",
    "J'ai vu des idées plus rapides dans une file d'attente.",
    "Ne le prenez pas mal. Enfin si, prenez-le un peu mal, c'est plus drôle.",
    "Vous êtes peut-être un génie incompris. Surtout incompris, pour l'instant."
  ];

  const trickLines = [
    "TADAA ! Vous avez cligné des yeux ? Dommage, c'était le meilleur moment de votre journée.",
    "Voilà. La magie existe. Votre capacité à comprendre, beaucoup moins.",
    "Et hop ! J'ai encore réussi. Vous, en revanche, vous regardez.",
    "Regardez bien... Ah, trop tard. Il fallait suivre.",
    "C'était un tour difficile. Pour vous, apparemment, même le regarder était compliqué.",
    "Je l'avais prévu depuis le début. Contrairement à votre dernière décision.",
    "Une petite démonstration de talent. Je sais, ça fait beaucoup d'un coup.",
    "Vous n'avez rien compris ? Parfait, le spectacle est réussi."
  ];

  function say(message, duration = CONFIG.messageDuration) {
    clearTimeout(bubbleTimer);
    bubble.textContent = message;
    bubble.classList.add("bomk-visible");
    bubbleVisible = true;
    requestAnimationFrame(positionBubble);
    bubbleTimer = later(() => {
      bubble.classList.remove("bomk-visible");
      bubbleVisible = false;
    }, duration);
  }

  function hideBubble() {
    clearTimeout(bubbleTimer);
    bubble.classList.remove("bomk-visible");
    bubbleVisible = false;
  }

  // ------------------------------------------------------------
  // EFFETS VISUELS
  // ------------------------------------------------------------

  function crystalPosition() {
    const r = crystal.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }

  function sparkBurst(count = 7) {
    const p = crystalPosition();
    const colors = ["#fff0bd", "#ffb32f", "#ff5a20", "#ed3440"];
    const amount = CONFIG.reducedMotion ? Math.min(3, count) : Math.min(12, count);
    for (let i = 0; i < amount; i++) {
      const spark = make("i", "bomk-spark");
      spark.style.left = `${p.x}px`;
      spark.style.top = `${p.y}px`;
      spark.style.setProperty("--color", pick(colors));
      spark.style.setProperty("--dx", `${rand(-60, 60)}px`);
      spark.style.setProperty("--dy", `${rand(-60, 60)}px`);
      document.body.appendChild(spark);
      later(() => spark.remove(), 1100);
    }
  }

  function pop(text) {
    const p = crystalPosition();
    const element = make("div", "bomk-pop");
    element.textContent = text;
    element.style.left = `${p.x}px`;
    element.style.top = `${p.y - 25}px`;
    document.body.appendChild(element);
    later(() => element.remove(), 1300);
  }

  function animateCrystal(className, duration = 900) {
    crystal.classList.remove(className);
    void crystal.offsetWidth;
    crystal.classList.add(className);
    later(() => crystal.classList.remove(className), duration);
  }

  function miniExplosion() {
    sparkBurst(10);
    animateCrystal("bomk-excited", 800);
    pop(pick(["PFT !", "TCHAK !", "POK !", "TADAA !"]));
  }

  // ------------------------------------------------------------
  // GRANDE EXPLOSION SIGNATURE
  // ------------------------------------------------------------

  let explosionInProgress = false;

  function signatureExplosion(source = "manual") {
    if (explosionInProgress || document.hidden) return;
    explosionInProgress = true;

    blast.replaceChildren();
    blast.classList.remove("bomk-blast-active");
    void blast.offsetWidth;

    const flash = make("div", "bomk-flash");
    const wave1 = make("div", "bomk-shockwave");
    const wave2 = make("div", "bomk-shockwave bomk-second");
    const title = make("div", "bomk-blast-title");
    title.textContent = "BOM KRACKABRAHAM !";

    blast.append(flash, wave1, wave2);

    // Rayons lumineux.
    const rayCount = CONFIG.reducedMotion ? 8 : 22;
    for (let i = 0; i < rayCount; i++) {
      const ray = make("div", "bomk-ray");
      ray.style.setProperty("--angle", `${(360 / rayCount) * i}deg`);
      ray.style.animationDelay = `${rand(0, .16)}s`;
      blast.appendChild(ray);
    }

    // Éclats colorés projetés depuis le centre de l'écran.
    const debrisCount = CONFIG.reducedMotion ? 10 : 54;
    const palette = ["#fff2c6", "#ffca55", "#ff762e", "#ef3344", "#a91e4c"];
    for (let i = 0; i < debrisCount; i++) {
      const bit = make("i", "bomk-debris");
      const angle = rand(0, Math.PI * 2);
      const distance = rand(Math.min(innerWidth, innerHeight) * .22,
                            Math.max(innerWidth, innerHeight) * .72);
      bit.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
      bit.style.setProperty("--dy", `${Math.sin(angle) * distance}px`);
      bit.style.setProperty("--size", `${rand(3, 13)}px`);
      bit.style.setProperty("--shape", Math.random() > .5 ? "50%" : "2px");
      bit.style.setProperty("--tone", pick(palette));
      bit.style.setProperty("--spin", `${rand(-540, 540)}deg`);
      bit.style.setProperty("--duration", `${rand(.8, 1.55)}s`);
      bit.style.animationDelay = `${rand(0, .12)}s`;
      blast.appendChild(bit);
    }

    blast.appendChild(title);
    document.body.appendChild(blast);
    blast.classList.add("bomk-blast-active");

    // Le cristal fait son propre petit bond au même moment.
    animateCrystal("bomk-excited", 950);
    crystal.animate?.(
      [
        { transform: "scale(1) rotate(0)" },
        { transform: "scale(1.65) rotate(-20deg)" },
        { transform: "scale(.72) rotate(22deg)" },
        { transform: "scale(1.2) rotate(-8deg)" },
        { transform: "scale(1) rotate(0)" }
      ],
      { duration: 1000, easing: "cubic-bezier(.2,.8,.2,1)" }
    );

    say(
      source === "wall"
        ? "AAAAH ! TU M'AS COGNÉ CONTRE LE MUR ! LÂCHE-MOI ! JE SUIS UN CRISTAL ANCIEN, PAS UN PALLET DE HOCKEY !"
        : source === "automatic"
          ? "BOM KRACKABRAHAM !!! ... Oups. C'était le bouton rouge. Je crois."
          : source === "chase"
            ? "BOM KRACKABRAHAM !!! TU AS GAGNÉ. JE N'AVAIS PAS PRÉVU ÇA."
            : "BOM KRACKABRAHAM !!! HÉHÉ ! Vous vouliez du spectacle ?",
      5000
    );

    later(() => {
      blast.replaceChildren();
      explosionInProgress = false;
    }, 2450);

    later(() => moveCrystal(), 650);
  }

  // ------------------------------------------------------------
  // TOURS ET MINI-JEUX
  // ------------------------------------------------------------

  let lastTrick = -1;

  // Petites facéties sur le contenu : on évite toujours les contrôles
  // et les liens pour ne pas gêner la navigation.
  function safePageElements(selector, limit = 8) {
    return [...document.querySelectorAll(selector)]
      .filter(element =>
        !element.closest("a, button, input, select, textarea, [contenteditable='true']") &&
        !element.closest("#bomk-crystal, #bomk-bubble, #bomk-blast") &&
        element.getClientRects().length
      )
      .slice(0, limit);
  }

  function animatePageElements(selector, keyframes, options = {}) {
    const elements = safePageElements(selector, options.limit || 8);
    elements.forEach((element, index) => {
      element.animate?.(keyframes, {
        duration: options.duration || 900,
        delay: index * (options.stagger || 65),
        easing: options.easing || "ease-in-out"
      });
    });
    return elements.length;
  }


  // ------------------------------------------------------------
  // GROSSE CRISTALCHIMIE : effets spectaculaires, temporaires
  // ------------------------------------------------------------

  function fxLayer() {
    let layer = document.getElementById("bomk-fx-layer");
    if (!layer) {
      layer = make("div");
      layer.id = "bomk-fx-layer";
      layer.setAttribute("aria-hidden", "true");
      Object.assign(layer.style, {
        position: "fixed", inset: "0", zIndex: "78",
        pointerEvents: "none", overflow: "hidden"
      });
      document.body.appendChild(layer);
    }
    return layer;
  }

  function addFxStyle(element, styles) {
    Object.assign(element.style, styles);
    fxLayer().appendChild(element);
    return element;
  }

  function crystalShard(x, y, size = 18, color = "#ff573b") {
    const shard = make("div");
    Object.assign(shard.style, {
      position: "fixed", left: `${x}px`, top: `${y}px`,
      width: `${size}px`, height: `${size * 1.45}px`,
      background: `linear-gradient(135deg,#fff4cf 0%,${color} 38%,#4a0615 100%)`,
      clipPath: "polygon(50% 0,100% 28%,78% 100%,18% 88%,0 30%)",
      border: "1px solid rgba(255,230,180,.8)",
      filter: `drop-shadow(0 0 9px ${color})`,
      opacity: "0"
    });
    fxLayer().appendChild(shard);
    return shard;
  }

  function crystalRain() {
    const layer = fxLayer();
    const count = CONFIG.reducedMotion ? 9 : 30;
    for (let i = 0; i < count; i++) {
      const shard = crystalShard(rand(0, innerWidth), -40, rand(8, 22),
        pick(["#ff563d", "#ffb13b", "#d91e48", "#ffe2a1"]));
      shard.animate?.([
        { transform: `translateY(0) rotate(0deg) scale(.4)`, opacity: 0 },
        { opacity: 1, offset: .12 },
        { transform: `translateY(${innerHeight + 100}px) rotate(${rand(-360,360)}deg) scale(1)`, opacity: 0 }
      ], { duration: rand(1700, 3300), delay: rand(0, 900), easing: "cubic-bezier(.2,.7,.3,1)" });
      later(() => shard.remove(), 4500);
    }
    say("J’ai fait pleuvoir des cristaux. La météo vient de prendre une décision très discutable.", 4800);
    animateCrystal("bomk-excited");
  }

  function summonOrbitingShards() {
    const p = crystalPosition();
    const count = CONFIG.reducedMotion ? 3 : 7;
    const shards = [];
    for (let i = 0; i < count; i++) {
      const shard = crystalShard(p.x, p.y, rand(10, 18), "#ff9a42");
      shards.push(shard);
      const angle = (Math.PI * 2 * i) / count;
      const radius = rand(65, 115);
      shard.animate?.([
        { transform: "translate(-50%,-50%) rotate(0) scale(.2)", opacity: 0 },
        { transform: `translate(calc(-50% + ${Math.cos(angle)*radius}px),calc(-50% + ${Math.sin(angle)*radius}px)) rotate(180deg) scale(1)`, opacity: 1, offset: .45 },
        { transform: `translate(calc(-50% + ${Math.cos(angle)*radius*1.35}px),calc(-50% + ${Math.sin(angle)*radius*1.35}px)) rotate(540deg) scale(.1)`, opacity: 0 }
      ], { duration: 1700, easing: "ease-in-out" });
      later(() => shard.remove(), 1900);
    }
    say("Sept facettes viennent de se mettre en orbite. Oui, je contrôle aussi la gravité. Vous contrôlez à peine votre souris.", 5000);
  }

  function constellation() {
    const targets = safePageElements("h1,h2,h3,figure,img", 10);
    if (targets.length < 2) {
      say("Il me faut au moins deux points dans cet univers. Même pour faire une constellation, cette page manque de contenu.");
      return;
    }
    const layer = fxLayer();
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    Object.assign(svg.style, { position: "absolute", inset: "0", width: "100%", height: "100%", overflow: "visible" });
    const points = targets.map(el => {
      const r = el.getBoundingClientRect();
      return { x: r.left + r.width/2, y: r.top + r.height/2 };
    });
    for (let i = 0; i < points.length - 1; i++) {
      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("x1", points[i].x); line.setAttribute("y1", points[i].y);
      line.setAttribute("x2", points[i+1].x); line.setAttribute("y2", points[i+1].y);
      line.setAttribute("stroke", "#ffb45b"); line.setAttribute("stroke-width", "2");
      line.setAttribute("stroke-linecap", "round"); line.setAttribute("filter", "drop-shadow(0 0 5px #ff5b36)");
      line.style.strokeDasharray = "1000"; line.style.strokeDashoffset = "1000";
      svg.appendChild(line);
      line.animate?.([{ strokeDashoffset: 1000, opacity: 0 }, { strokeDashoffset: 0, opacity: 1 }, { opacity: 0 }],
        { duration: 2400, delay: i * 90, easing: "ease-out" });
    }
    points.forEach((pt, i) => {
      const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      dot.setAttribute("cx", pt.x); dot.setAttribute("cy", pt.y); dot.setAttribute("r", "4");
      dot.setAttribute("fill", "#fff0bd"); dot.setAttribute("filter", "drop-shadow(0 0 7px #ff7b32)");
      svg.appendChild(dot);
      dot.animate?.([{ opacity: 0, r: 1 }, { opacity: 1, r: 6 }, { opacity: 0, r: 2 }],
        { duration: 1500, delay: i * 100 });
    });
    layer.appendChild(svg);
    later(() => svg.remove(), 2900);
    say("J’ai relié les points importants de cette page. Voilà. Même le hasard a plus de méthode que vous.", 4700);
  }

  function dimensionalRift() {
    const layer = fxLayer();
    const portal = make("div");
    Object.assign(portal.style, {
      position: "absolute", left: "50%", top: "50%",
      width: "min(65vmin,440px)", aspectRatio: "1",
      border: "3px solid #ffd18a", borderRadius: "50%",
      boxShadow: "0 0 25px #ff3d29, inset 0 0 35px #ff6b32, 0 0 90px #b80d2c",
      background: "radial-gradient(ellipse,rgba(255,220,150,.38),rgba(115,0,28,.16) 42%,transparent 70%)",
      transform: "translate(-50%,-50%) scale(.02) rotate(0deg)",
      opacity: "0"
    });
    layer.appendChild(portal);
    portal.animate?.([
      { transform: "translate(-50%,-50%) scale(.02) rotate(0deg)", opacity: 0 },
      { transform: "translate(-50%,-50%) scale(1) rotate(180deg)", opacity: 1, offset: .28 },
      { transform: "translate(-50%,-50%) scale(1.25) rotate(540deg)", opacity: .85, offset: .72 },
      { transform: "translate(-50%,-50%) scale(1.8) rotate(720deg)", opacity: 0 }
    ], { duration: 2200, easing: "cubic-bezier(.2,.8,.2,1)" });
    for (let i = 0; i < 3; i++) {
      const ring = make("div");
      Object.assign(ring.style, {
        position: "absolute", left: "50%", top: "50%",
        width: `${25 + i*18}vmin`, aspectRatio: "1",
        border: "1px solid rgba(255,190,100,.9)", borderRadius: "50%",
        transform: "translate(-50%,-50%)", boxShadow: "0 0 16px #ff5b35"
      });
      layer.appendChild(ring);
      ring.animate?.([{ transform: "translate(-50%,-50%) scale(.2) rotate(0)", opacity: 0 },
        { transform: `translate(-50%,-50%) scale(${1.4+i*.25}) rotate(${360+i*120}deg)`, opacity: 0 }],
        { duration: 2100, delay: i*100 });
      later(() => ring.remove(), 2400);
    }
    later(() => portal.remove(), 2400);
    say("J’ouvre une faille dimensionnelle. Si quelque chose en sort, dites-lui que je ne suis pas là.", 5000);
  }

  function pageInversion() {
    const root = document.documentElement;
    const old = root.style.filter;
    root.animate?.([
      { filter: "invert(0) hue-rotate(0deg)" },
      { filter: "invert(1) hue-rotate(180deg)" },
      { filter: "invert(1) hue-rotate(260deg)" },
      { filter: "invert(0) hue-rotate(360deg)" }
    ], { duration: 1500, easing: "steps(1,end)" });
    say("J’ai retourné les lois de la réalité. Ne paniquez pas : votre niveau reste le même dans les deux dimensions.", 4700);
  }

  function magneticField() {
    const elements = safePageElements("h1,h2,h3,figure,img,p", 12);
    const p = crystalPosition();
    elements.forEach((el, i) => {
      const r = el.getBoundingClientRect();
      const dx = p.x - (r.left + r.width/2);
      const dy = p.y - (r.top + r.height/2);
      const scale = Math.min(1, 75 / Math.max(75, Math.hypot(dx,dy)));
      el.animate?.([
        { transform: "translate(0,0) rotate(0deg)" },
        { transform: `translate(${dx*scale*.22}px,${dy*scale*.22}px) rotate(${dx > 0 ? 1.5 : -1.5}deg)`, offset: .55 },
        { transform: "translate(0,0) rotate(0deg)" }
      ], { duration: 1250, delay: i*45, easing: "cubic-bezier(.2,.8,.2,1)" });
    });
    say("Champ magnétique activé. La page entière répond à mes facettes. Vous, vous répondez toujours à côté.", 4700);
  }

  function crystalLightning() {
    const target = safePageElements("h1,h2,figure,img", 1)[0];
    const start = crystalPosition();
    const endRect = target?.getBoundingClientRect();
    const end = endRect
      ? { x: endRect.left + endRect.width/2, y: endRect.top + endRect.height/2 }
      : { x: innerWidth/2, y: innerHeight/2 };
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    Object.assign(svg.style, { position: "fixed", inset: "0", width: "100%", height: "100%", zIndex: "84", pointerEvents: "none" });
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    const midX = (start.x + end.x)/2;
    const d = `M ${start.x} ${start.y} L ${midX+rand(-55,55)} ${(start.y+end.y)/2+rand(-45,45)} L ${end.x} ${end.y}`;
    path.setAttribute("d", d); path.setAttribute("fill", "none");
    path.setAttribute("stroke", "#fff1b9"); path.setAttribute("stroke-width", "4");
    path.setAttribute("stroke-linejoin", "round"); path.setAttribute("filter", "drop-shadow(0 0 8px #ff4b27)");
    path.style.strokeDasharray = "1000"; path.style.strokeDashoffset = "1000";
    svg.appendChild(path); document.body.appendChild(svg);
    path.animate?.([{ strokeDashoffset: 1000, opacity: 0 }, { strokeDashoffset: 0, opacity: 1 }, { opacity: 0 }],
      { duration: 850, easing: "ease-out" });
    later(() => svg.remove(), 1000);
    say("ÉCLAIR CRISTALLIN ! Je viens de connecter deux points de l’espace. Vous, essayez déjà de connecter deux idées.", 4700);
  }

  function pageLevitation() {
    const elements = safePageElements("figure,img,h1,h2,h3,blockquote", 10);
    elements.forEach((el, i) => {
      const distance = rand(24, 75);
      el.animate?.([
        { transform: "translate3d(0,0,0) rotateX(0deg)", filter: "drop-shadow(0 0 0 transparent)" },
        { transform: `translate3d(${rand(-12,12)}px,${-distance}px,35px) rotateX(${rand(-8,8)}deg)`, filter: "drop-shadow(0 18px 10px rgba(0,0,0,.22))", offset: .45 },
        { transform: "translate3d(0,0,0) rotateX(0deg)", filter: "drop-shadow(0 0 0 transparent)" }
      ], { duration: 1900, delay: i*85, easing: "ease-in-out" });
    });
    say("J’ai désactivé la gravité. Profitez du spectacle : c’est la seule fois où votre attention va décoller.", 4700);
  }

  function cloneCrystalSwarm() {
    const p = crystalPosition();
    const count = CONFIG.reducedMotion ? 3 : 9;
    for (let i = 0; i < count; i++) {
      const clone = crystal.cloneNode(true);
      clone.removeAttribute("id");
      clone.removeAttribute("aria-label");
      clone.removeAttribute("title");
      clone.disabled = true;
      Object.assign(clone.style, {
        position: "fixed", left: `${p.x}px`, top: `${p.y}px`,
        width: `${rand(16,34)}px`, height: `${rand(22,43)}px`,
        zIndex: "85", pointerEvents: "none", opacity: "0",
        filter: "drop-shadow(0 0 9px #ff462f)"
      });
      document.body.appendChild(clone);
      const angle = Math.PI*2*i/count;
      const radius = rand(100, Math.min(260, Math.max(110, innerWidth*.35)));
      clone.animate?.([
        { transform: "translate(-50%,-50%) scale(.1) rotate(0)", opacity: 0 },
        { transform: `translate(calc(-50% + ${Math.cos(angle)*radius}px),calc(-50% + ${Math.sin(angle)*radius}px)) scale(1) rotate(${rand(-180,180)}deg)`, opacity: 1, offset: .4 },
        { transform: "translate(-50%,-50%) scale(.05) rotate(720deg)", opacity: 0 }
      ], { duration: 1900, delay: i*55, easing: "cubic-bezier(.2,.8,.2,1)" });
      later(() => clone.remove(), 2200);
    }
    say("Je viens de me démultiplier. Ne cherchez pas à compter : les chiffres vous ont déjà abandonné.", 4700);
  }

  function realityGlitch() {
    const layer = fxLayer();
    const bands = CONFIG.reducedMotion ? 3 : 9;
    for (let i = 0; i < bands; i++) {
      const band = make("div");
      Object.assign(band.style, {
        position: "absolute", left: "0", top: `${rand(0,95)}%`,
        width: "100%", height: `${rand(3,18)}px`,
        background: i%2 ? "rgba(255,40,45,.28)" : "rgba(255,190,95,.32)",
        mixBlendMode: "screen", opacity: "0"
      });
      layer.appendChild(band);
      band.animate?.([
        { transform: "translateX(-100%)", opacity: 0 },
        { transform: `translateX(${rand(-12,12)}px)`, opacity: 1, offset: .25 },
        { transform: "translateX(100%)", opacity: 0 }
      ], { duration: rand(350,700), delay: i*55 });
      later(() => band.remove(), 1100);
    }
    crystal.animate?.([
      { transform: "translateX(0)" }, { transform: "translateX(9px)" },
      { transform: "translateX(-7px)" }, { transform: "translateX(0)" }
    ], { duration: 650 });
    say("La réalité vient de buguer. Je crois que j’ai trouvé votre dimension d’origine.", 4300);
  }

  function pageGetsPulledApart() {
    const elements = safePageElements("h1,h2,h3,figure,img,blockquote", 12);
    elements.forEach((el, i) => {
      const x = rand(-1,1)*Math.min(130, innerWidth*.18);
      const y = rand(-1,1)*Math.min(100, innerHeight*.14);
      el.animate?.([
        { transform: "translate(0,0) scale(1)", opacity: 1 },
        { transform: `translate(${x}px,${y}px) scale(.94) rotate(${rand(-5,5)}deg)`, opacity: .72, offset: .45 },
        { transform: "translate(0,0) scale(1)", opacity: 1 }
      ], { duration: 1350, delay: i*45, easing: "cubic-bezier(.2,.8,.2,1)" });
    });
    say("J’ai séparé les fragments de cette réalité, puis je les ai recollés. Vous auriez fait tomber la moitié.", 4700);
  }

  function summonFireflies() {
    const layer = fxLayer();
    const count = CONFIG.reducedMotion ? 8 : 24;
    for (let i = 0; i < count; i++) {
      const mote = make("div");
      const size = rand(3,8);
      Object.assign(mote.style, {
        position: "absolute", left: `${rand(0,innerWidth)}px`, top: `${rand(0,innerHeight)}px`,
        width: `${size}px`, height: `${size}px`, borderRadius: "50%",
        background: pick(["#fff1bd","#ffb24c","#ff573b"]),
        boxShadow: "0 0 10px 4px rgba(255,130,50,.6)", opacity: "0"
      });
      layer.appendChild(mote);
      mote.animate?.([
        { transform: "translate(0,0) scale(.3)", opacity: 0 },
        { transform: `translate(${rand(-100,100)}px,${rand(-120,120)}px) scale(1.5)`, opacity: 1, offset: .45 },
        { transform: `translate(${rand(-180,180)}px,${rand(-180,180)}px) scale(.1)`, opacity: 0 }
      ], { duration: rand(1400,2600), delay: rand(0,500), easing: "ease-in-out" });
      later(() => mote.remove(), 3300);
    }
    say("J’ai réveillé les petites lumières cachées dans les facettes. Elles vous trouvent un peu terne, mais elles sont polies.", 4700);
  }

  function pageSpotlight() {
    const layer = fxLayer();
    const p = crystalPosition();
    const spotlight = make("div");
    Object.assign(spotlight.style, {
      position: "absolute", inset: "0",
      background: `radial-gradient(circle 115px at ${p.x}px ${p.y}px, transparent 0 70px, rgba(4,5,14,.88) 145px)`,
      opacity: "0"
    });
    layer.appendChild(spotlight);
    spotlight.animate?.([{ opacity: 0 }, { opacity: 1, offset: .15 }, { opacity: 1, offset: .78 }, { opacity: 0 }],
      { duration: 1900, easing: "ease-in-out" });
    later(() => spotlight.remove(), 2100);
    say("Extinction générale. Une seule chose mérite la lumière ici. Indice : ce n’est pas vous.", 4300);
  }

  function crystalPulseWave() {
    const p = crystalPosition();
    const layer = fxLayer();
    for (let i = 0; i < 4; i++) {
      const ring = make("div");
      Object.assign(ring.style, {
        position: "absolute", left: `${p.x}px`, top: `${p.y}px`,
        width: "20px", height: "20px", border: "2px solid #ffb75d",
        borderRadius: "50%", boxShadow: "0 0 18px #ff4b32",
        transform: "translate(-50%,-50%)", opacity: "0"
      });
      layer.appendChild(ring);
      ring.animate?.([
        { width: "20px", height: "20px", opacity: 1, borderWidth: "4px" },
        { width: `${Math.max(innerWidth,innerHeight)*1.7}px`, height: `${Math.max(innerWidth,innerHeight)*1.7}px`, opacity: 0, borderWidth: "1px" }
      ], { duration: 1700, delay: i*230, easing: "ease-out" });
      later(() => ring.remove(), 2800);
    }
    say("Onde de choc cristalline. J’ai fait vibrer tout l’écran. Vous pouvez applaudir, ça changera.", 4300);
  }

  const tricks = [
    {
      name: "Petit bond",
      run() {
        animateCrystal("bomk-excited");
        sparkBurst(6);
        say("Joli bond, hein ? Essayez de faire pareil. Ah non, vous risqueriez de réfléchir avant d’agir.");
      }
    },
    {
      name: "Clin d'œil",
      run() {
        animateCrystal("bomk-wink");
        say("Je vous ai à l'œil. Enfin... façon de parler.");
      }
    },
    {
      name: "Petite explosion",
      run() {
        miniExplosion();
        say("Une mini-explosion. Je garde la vraie pour le jour où vous aurez enfin compris quelque chose.");
      }
    },
    {
      name: "Étincelles",
      run() {
        sparkBurst(10);
        say("J’ai trouvé des étincelles dans ma poche. Elles avaient l’air plus brillantes que vous.");
      }
    },
    {
      name: "Rotation",
      run() {
        crystal.animate?.(
          [{ transform: "rotate(0) scale(1)" },
           { transform: "rotate(180deg) scale(1.2)" },
           { transform: "rotate(360deg) scale(1)" }],
          { duration: 900, easing: "ease-in-out" }
        );
        say("Un tour sur moi-même. Je vérifie que je suis toujours plus équilibré que vous.");
      }
    },
    {
      name: "Disparition ratée",
      run() {
        crystal.classList.add("bomk-sleep");
        later(() => {
          crystal.classList.remove("bomk-sleep");
          sparkBurst(5);
        }, 1100);
        say("Et maintenant, je disparais ! ...Raté. Même moi je n’arrive pas à vous oublier.");
      }
    },
    {
      name: "Prisme",
      run() {
        crystal.animate?.(
          [{ filter: "hue-rotate(0) brightness(1)" },
           { filter: "hue-rotate(140deg) brightness(1.8)" },
           { filter: "hue-rotate(280deg) brightness(1.5)" },
           { filter: "hue-rotate(360deg) brightness(1)" }],
          { duration: 1200, easing: "ease-in-out" }
        );
        sparkBurst(6);
        say("Je l’appelle le tour du prisme. J’aurais pu l’appeler « le truc que vous ne saurez jamais faire », mais c’était trop long.");
      }
    },
    {
      name: "Blague",
      run() { say(pick(jokes), 4400); }
    },
    {
      name: "Mauvaise foi",
      run() {
        animateCrystal("bomk-wink");
        say("Je n’ai rien fait. Vous avez juste cligné des yeux au mauvais moment. Comme d’habitude.");
      }
    },
    {
      name: "Tour de poche",
      run() {
        sparkBurst(8);
        pop("ABRACADABOM !");
        say("Un tour sorti tout droit de ma poche. Vous, gardez vos mains loin de vos idées, elles sont déjà dangereuses.");
      }
    },
    {
      name: "Pirouette",
      run() {
        crystal.animate?.(
          [{ transform: "rotate(0)" },
           { transform: "rotate(-25deg) scale(1.15)" },
           { transform: "rotate(20deg) scale(1.1)" },
           { transform: "rotate(0)" }],
          { duration: 850, easing: "ease-in-out" }
        );
        say("Je maîtrise parfaitement cette figure. C’est fou ce qu’on peut faire quand on sait réfléchir.");
      }
    },
    {
      name: "Déplacement éclair",
      run() {
        moveCrystal();
        sparkBurst(4);
        say("Vous m’avez vu bouger ? Non ? Évidemment. Votre sens de l’observation est en vacances.");
      }
    },
    {
      name: "Détective",
      run() {
        say(`Je vous ai démasqué ! ${browser.name} sur ${platform}. Vous pensiez vraiment passer inaperçu ? Audacieux. Pas malin, mais audacieux.`, 4800);
        animateCrystal("bomk-wink");
      }
    },
    {
      name: "Météorologie",
      run() {
        const hour = new Date().getHours();
        const mood = hour < 6 ? "La nuit est parfaite pour les expériences douteuses."
          : hour < 12 ? "Le matin sent la poudre magique."
          : hour < 18 ? "L'après-midi est idéale pour un peu de chaos."
          : "La soirée est parfaite pour faire scintiller les choses.";
        say(mood, 4300);
        sparkBurst(5);
      }
    },
    {
      name: "Le faux départ",
      run() {
        say("Attention... 3... 2... 1... Ah non, pas encore.", 3600);
        animateCrystal("bomk-excited");
      }
    },

    // 20 nouvelles facéties : observations de la page et petits tours visuels.
    {
      name: "Lecture de pensée",
      run() {
        const title = document.querySelector("h1")?.innerText?.trim() || document.title || "cette page";
        say(`Je lis dans vos pensées... Vous pensez à « ${title.slice(0, 75)} ». C’est donc ça, le grand mystère de votre esprit ?`, 4800);
        animateCrystal("bomk-wink");
      }
    },
    {
      name: "Clairvoyance verticale",
      run() {
        const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
        const percent = Math.round((scrollY / max) * 100);
        say(`Vous êtes à ${percent} % de la page. Même votre progression est prévisible. Impressionnant.`, 4700);
        sparkBurst(7);
      }
    },
    {
      name: "Détecteur de langue",
      run() {
        const lang = document.documentElement.lang || "une langue mystérieuse";
        say(`Cette page parle en « ${lang} ». Moi, je parle toutes les langues. Vous, vous avez parfois du mal avec les boutons.`, 4200);
        animateCrystal("bomk-excited");
      }
    },
    {
      name: "Oracle du calendrier",
      run() {
        const now = new Date();
        const day = now.toLocaleDateString("fr-FR", { weekday: "long" });
        const date = now.toLocaleDateString("fr-FR", { day: "numeric", month: "long" });
        say(`L’oracle annonce : nous sommes ${day} ${date}. Une nouvelle journée pour tenter de vous rendre un peu plus intéressant.`, 4700);
        sparkBurst(5);
      }
    },
    {
      name: "Vision des titres",
      run() {
        const count = document.querySelectorAll("h1,h2,h3,h4,h5,h6").length;
        say(`Je vois ${count} titre${count > 1 ? "s" : ""}. Enfin quelque chose ici qui a l’air d’avoir un objectif.`, 4200);
        animatePageElements("h1,h2,h3", [
          { transform: "translateY(0) scale(1)" },
          { transform: "translateY(-5px) scale(1.025)" },
          { transform: "translateY(0) scale(1)" }
        ], { duration: 850, limit: 6 });
      }
    },
    {
      name: "Inventaire des images",
      run() {
        const count = document.images.length;
        say(`${count} image${count > 1 ? "s" : ""} repérée${count > 1 ? "s" : ""}. J’ai trouvé de quoi regarder. C’est déjà plus que ce que vous faites avec le texte.`, 4400);
        sparkBurst(6);
      }
    },
    {
      name: "Compteur de paragraphes",
      run() {
        const count = document.querySelectorAll("p").length;
        say(`${count} paragraphes. J’ai tout compté. Vous, vous avez probablement sauté jusqu’à cette phrase.`, 4200);
        animateCrystal("bomk-wink");
      }
    },
    {
      name: "Le grand recensement",
      run() {
        const words = (document.body.innerText || "").trim().split(/\s+/).filter(Boolean).length;
        say(`Environ ${words} mots. J’ai tout lu. Vous aussi ? Non ? Quelle surprise.`, 4700);
        pop("LECTURE EXPRESS !");
      }
    },
    {
      name: "Radar à liens",
      run() {
        const count = document.querySelectorAll("a[href]").length;
        say(`${count} liens détectés. Vous allez cliquer au hasard, je le sens. J’appelle ça de l’intuition.`, 4300);
        animatePageElements("a[href]", [
          { filter: "brightness(1)" },
          { filter: "brightness(1.8)" },
          { filter: "brightness(1)" }
        ], { duration: 700, limit: 7, stagger: 55 });
      }
    },
    {
      name: "Mesure dimensionnelle",
      run() {
        say(`${innerWidth} × ${innerHeight} pixels. Voilà une mesure précise. Ça vous changera des décisions prises au hasard.`, 4300);
        crystal.animate?.(
          [{ transform: "scale(1)" }, { transform: "scale(1.5)" }, { transform: "scale(1)" }],
          { duration: 700 }
        );
      }
    },
    {
      name: "Télékinésie de cristal",
      run() {
        const count = animatePageElements("img, figure, .card, .calendar-card", [
          { transform: "translate(0,0) rotate(0deg)" },
          { transform: "translate(7px,-5px) rotate(1.5deg)" },
          { transform: "translate(-5px,3px) rotate(-1deg)" },
          { transform: "translate(0,0) rotate(0deg)" }
        ], { duration: 1100, limit: 5, stagger: 75 });
        say(count ? "J’ai déplacé quelques objets par la pensée. Oui, je sais, c’est impressionnant. Essayez déjà de déplacer vos idées." : "Je voulais déplacer quelque chose, mais cette page est déjà parfaitement rangée.", 4500);
      }
    },
    {
      name: "Vague de révérence",
      run() {
        const count = animatePageElements("h1,h2,h3", [
          { transform: "translateX(0)" },
          { transform: "translateX(9px)" },
          { transform: "translateX(-7px)" },
          { transform: "translateX(0)" }
        ], { duration: 900, limit: 8, stagger: 85 });
        say(count ? "Tous les titres s’inclinent devant moi. Enfin un peu de respect sur cette page." : "Même les titres se cachent quand j'arrive.");
      }
    },
    {
      name: "Dominos",
      run() {
        const count = animatePageElements("img, figure, blockquote", [
          { transform: "translateY(0) rotate(0)" },
          { transform: "translateY(-12px) rotate(2deg)" },
          { transform: "translateY(0) rotate(0)" }
        ], { duration: 650, limit: 7, stagger: 110 });
        say(count ? "DOMINOOOO ! Personne n’est tombé ? Même les objets ont plus de stabilité que vous." : "J'avais préparé un domino. Il n'y avait rien à faire tomber.");
      }
    },
    {
      name: "Clignement collectif",
      run() {
        const count = animatePageElements("img, figure", [
          { opacity: 1 }, { opacity: .35 }, { opacity: 1 },
          { opacity: .55 }, { opacity: 1 }
        ], { duration: 950, limit: 8, stagger: 45 });
        say(count ? "La page vient de cligner des yeux. Vous aussi ? Ah non, c’est juste votre concentration qui a disparu." : "J'ai essayé de faire cligner les images. Il n'y en a pas !");
      }
    },
    {
      name: "Aura de détection",
      run() {
        const elements = safePageElements("h1,h2,h3,p,figure", 8);
        elements.forEach((element, index) => {
          element.animate?.(
            [{ outline: "0 solid rgba(255,120,45,0)", outlineOffset: "0px" },
             { outline: "2px solid rgba(255,120,45,.85)", outlineOffset: "4px" },
             { outline: "0 solid rgba(255,120,45,0)", outlineOffset: "8px" }],
            { duration: 1050, delay: index * 65 }
          );
        });
        say("Je révèle les objets importants de cette page. Ne vous inquiétez pas, je vais faire le tri à votre place.", 4200);
      }
    },
    {
      name: "Attraction étrange",
      run() {
        const count = animatePageElements("img, figure", [
          { transform: "scale(1)" },
          { transform: "scale(1.045)" },
          { transform: "scale(.985)" },
          { transform: "scale(1)" }
        ], { duration: 1000, limit: 6, stagger: 70 });
        say(count ? "J’ai attiré les images vers moi. Elles ont résisté moins longtemps que votre attention." : "La gravité fonctionne. Dommage, il n'y a rien à attirer.");
      }
    },
    {
      name: "Rune passagère",
      run() {
        const p = crystalPosition();
        for (let i = 0; i < 6; i++) {
          const rune = make("div", "bomk-pop");
          rune.textContent = pick(["✦", "◇", "✧", "ᛟ", "ᚱ"]);
          rune.style.left = `${clamp(p.x + rand(-100, 100), 20, innerWidth - 20)}px`;
          rune.style.top = `${clamp(p.y + rand(-70, 70), 20, innerHeight - 40)}px`;
          document.body.appendChild(rune);
          later(() => rune.remove(), 1400);
        }
        say("Six runes ! Elles signifient probablement quelque chose. Contrairement à votre dernière explication.");
      }
    },
    {
      name: "Écho du titre",
      run() {
        const title = document.querySelector("h1")?.innerText?.trim() || document.title || "Sirius’Maat";
        pop(title.slice(0, 34).toUpperCase());
        say(`Je répète le nom de cette page : ${title.slice(0, 90)}. Au moins, ce titre a une personnalité.`, 4500);
      }
    },
    {
      name: "Prédiction de navigation",
      run() {
        const hasScroll = document.documentElement.scrollHeight > innerHeight + 80;
        const prediction = hasScroll
          ? "Vous allez probablement faire défiler la page. Je le sens dans mes facettes."
          : "Vous n'aurez presque pas besoin de faire défiler cette page. J'avais tout prévu.";
        say(prediction, 4400);
        moveCrystal();
      }
    },
    {
      name: "Mini-séisme",
      run() {
        const count = animatePageElements("img, figure, blockquote, h2", [
          { transform: "translate(0,0)" },
          { transform: "translate(2px,-2px)" },
          { transform: "translate(-2px,1px)" },
          { transform: "translate(1px,2px)" },
          { transform: "translate(0,0)" }
        ], { duration: 600, limit: 8, stagger: 35 });
        say(count ? "Un mini-séisme ! Magnitude : absolument ridicule. Mais quelle classe." : "J'ai provoqué un séisme microscopique. Vous n'avez rien senti ?");
      }
    },
    {
      name: "Le regard du cristal",
      run() {
        const p = crystalPosition();
        const spark = make("i", "bomk-spark");
        spark.style.left = `${p.x}px`;
        spark.style.top = `${p.y}px`;
        spark.style.setProperty("--color", "#fff0bd");
        spark.style.setProperty("--dx", `${rand(-18, 18)}px`);
        spark.style.setProperty("--dy", `${rand(-95, -45)}px`);
        document.body.appendChild(spark);
        later(() => spark.remove(), 1100);
        say("J’ai repéré quelque chose que vous n’aviez pas remarqué. Ça ne devrait étonner personne.", 4400);
      }
    },
    {
      name: "Déplacement des facettes",
      run() {
        moveCrystal();
        crystal.animate?.(
          [{ transform: "rotate(0) scale(1)" },
           { transform: "rotate(25deg) scale(1.35)" },
           { transform: "rotate(-18deg) scale(.9)" },
           { transform: "rotate(0) scale(1)" }],
          { duration: 850, easing: "ease-in-out" }
        );
        say("Je viens de me déplacer sans bouger. Prenez votre temps pour comprendre, je sais que ça peut être long.");
      }
    }
,

    {
      name: "Pluie de cristaux",
      run() { crystalRain(); }
    },
    {
      name: "Orbite des facettes",
      run() { summonOrbitingShards(); }
    },
    {
      name: "Constellation vivante",
      run() { constellation(); }
    },
    {
      name: "Faille dimensionnelle",
      run() { dimensionalRift(); }
    },
    {
      name: "Inversion de réalité",
      run() { pageInversion(); }
    },
    {
      name: "Champ magnétique",
      run() { magneticField(); }
    },
    {
      name: "Éclair cristallin",
      run() { crystalLightning(); }
    },
    {
      name: "Gravité annulée",
      run() { pageLevitation(); }
    },
    {
      name: "Démultiplication",
      run() { cloneCrystalSwarm(); }
    },
    {
      name: "Glitch de réalité",
      run() { realityGlitch(); }
    },
    {
      name: "Fragmentation dimensionnelle",
      run() { pageGetsPulledApart(); }
    },
    {
      name: "Essaim de lucioles",
      run() { summonFireflies(); }
    },
    {
      name: "Extinction",
      run() { pageSpotlight(); }
    },
    {
      name: "Onde de choc",
      run() { crystalPulseWave(); }
    },
    {
      name: "Œil de Krakabraham",
      run() { activateEye(10000); }
    },
    {
      name: "Je te suis",
      run() { startFollowCursor(12000); }
    },
    {
      name: "Disparition totale",
      run() { vanishForTenSeconds(); }
    },
    {
      name: "Chasse au visiteur",
      run() { startCursorHunt("hunt", 9000); }
    },
    {
      name: "Champ répulsif",
      run() { startCursorHunt("repel", 9000); }
    },
    {
      name: "Traînée de facettes",
      run() { cursorShardTrail(); }
    },
    {
      name: "Téléportation sur commande",
      run() { teleportToCursor(); }
    },
    {
      name: "Écho du cristal",
      run() { createCursorEcho(); }
    },
    {
      name: "Portails sous le curseur",
      run() {
        const handler = event => {
          if(event.target.closest("#bomk-crystal,#bomk-context-menu")) return;
          clickCreatesRift(event);
        };
        document.addEventListener("click",handler);
        say("Cliquez n'importe où. Je vais ouvrir des mini-failles sous vos doigts. Évitez de cliquer sur vous-même, ce serait gênant.",5000);
        later(()=>document.removeEventListener("click",handler),9000);
      }
    },
    {
      name: "Course-poursuite secrète",
      run() { startChase(); }
    },
  ];

  function mischief() {
    let index = Math.floor(Math.random() * tricks.length);
    if (index === lastTrick) index = (index + 1) % tricks.length;
    lastTrick = index;
    try {
      tricks[index].run();
    } catch (error) {
      console.warn("[Krakabraham] Une facétie a échoué :", error);
      say("Oups. Petit défaut technique. Même les génies ont leurs limites. Les vôtres sont juste plus faciles à trouver.");
    }
    return tricks[index].name;
  }

  // ------------------------------------------------------------
  // SURPRISES AUTOMATIQUES
  // ------------------------------------------------------------

  const surprises = [
    () => {
      say(`Inspection technique : ${browser.name}, ${platform}. Beau choix. Vous avez au moins réussi ça.`, 4600);
      animateCrystal("bomk-wink");
    },
    () => {
      moveCrystal();
      sparkBurst(9);
      say("Téléportation réussie. Vous voyez ? Il suffit de savoir où on va. Essayez un jour.");
    },
    () => {
      pop("PLOP !");
      sparkBurst(8);
      say("Huit étincelles livrées. J’en ai peut-être perdu une. Ça reste un meilleur bilan que vos dernières tentatives.");
    },
    () => {
      crystal.animate?.(
        [{ transform: "rotate(0) scale(1)" },
         { transform: "rotate(360deg) scale(1.3)" },
         { transform: "rotate(720deg) scale(1)" }],
        { duration: 1300, easing: "ease-in-out" }
      );
      say("Je vérifie mes facettes. Vous devriez faire pareil avec vos neurones, ils ont l’air de se balader.");
    },
    () => {
      say(pick(idleLines), 3900);
      sparkBurst(4);
    },
    () => {
      say("Annonce officielle : vous êtes témoin. Ne touchez à rien, vous avez déjà assez aidé comme ça.", 4200);
      animateCrystal("bomk-excited");
    },
    () => {
      say("Pssst... le secret de la magie ? Avoir du talent. Je sais, ça doit vous sembler exotique.", 4200);
      pop("CHUT !");
    }
  ];

  function scheduleSurprise(delay = rand(CONFIG.firstSurpriseDelayMin, CONFIG.firstSurpriseDelayMax)) {
    clearTimeout(surpriseTimer);
    if (document.hidden || chaseWaiting) return;
    surpriseTimer = later(() => {
      if (!document.hidden && !chaseWaiting && !bubbleVisible && !explosionInProgress) {
        if (Math.random() < CONFIG.automaticExplosionChance) {
          signatureExplosion("automatic");
        } else {
          pick(surprises)();
        }
      }
      scheduleSurprise(rand(CONFIG.surpriseMin, CONFIG.surpriseMax));
    }, delay);
  }

  function scheduleIdleTrick(delay = rand(CONFIG.idleTrickMin, CONFIG.idleTrickMax)) {
    clearTimeout(idleTimer);
    if (document.hidden || chaseWaiting) return;
    idleTimer = later(() => {
      if (!document.hidden && !bubbleVisible && Math.random() < .58) {
        pick([
          () => animateCrystal("bomk-wink"),
          () => sparkBurst(4),
          () => {
            crystal.animate?.(
              [{ transform: "rotate(0)" },
               { transform: "rotate(12deg)" },
               { transform: "rotate(-12deg)" },
               { transform: "rotate(0)" }],
              { duration: 750, easing: "ease-in-out" }
            );
          }
        ])();
      }
      scheduleIdleTrick();
    }, delay);
  }

  // ------------------------------------------------------------
  // CLICS : CHAQUE CLIC TIRE SA PROPRE PROBABILITÉ
  // ------------------------------------------------------------

  let clickCount = 0;

  function onCrystalClick(event) {
    event.preventDefault();

    if (dragDidMove) {
      dragDidMove = false;
      return;
    }

    if (continueChase()) return;

    clickCount++;

    // 4 % à chaque clic, indépendamment des clics précédents.
    if (Math.random() < CONFIG.clickExplosionChance) {
      signatureExplosion("manual");
      return;
    }

    if (clickCount === 1) {
      say(pick(greetings), 4300);
      animateCrystal("bomk-wink");
      sparkBurst(5);
      return;
    }

    if (clickCount % 5 === 0) {
      say(pick(jokes), 4400);
      animateCrystal("bomk-excited");
      return;
    }

    mischief();
  }

  crystal.addEventListener("click", onCrystalClick);

  // ------------------------------------------------------------
  // REDIMENSIONNEMENT ET VISIBILITÉ
  // ------------------------------------------------------------

  window.addEventListener("resize", () => {
    const x = parseFloat(crystal.style.left) || 16;
    const y = parseFloat(crystal.style.top) || 16;
    placeCrystal(x, y);
    if (bubbleVisible) requestAnimationFrame(positionBubble);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      clearTimeout(idleTimer);
      clearTimeout(movementTimer);
      clearTimeout(surpriseTimer);
      clearTimeout(bubbleTimer);
    } else {
      scheduleIdleTrick(rand(16000, 30000));
      scheduleMovement(rand(2500, 5000));
      scheduleSurprise(rand(30000, 55000));
    }
  });

  // ------------------------------------------------------------
  // INITIALISATION
  // ------------------------------------------------------------

  const initialBounds = crystalBounds();
  placeCrystal(initialBounds.maxX, initialBounds.minY + 24);
  resumeChase();

  scheduleIdleTrick(rand(18000, 32000));
  scheduleMovement(rand(3500, 6500));
  scheduleSurprise();

  // ------------------------------------------------------------
  // API PUBLIQUE
  // ------------------------------------------------------------

  window.Bomkrackabraham = Object.freeze({
    mischief,

    explode() {
      signatureExplosion("manual");
    },

    miniExplosion,
    startChase,
    startFollowCursor,
    activateEye,
    vanish: vanishForTenSeconds,

    reappear() {
      clearTimeout(vanishTimer);
      crystal.classList.remove("bomk-gone");
      crystal.removeAttribute("aria-hidden");
      crystal.disabled = false;
      moveCrystal();
      scheduleIdleTrick();
      scheduleMovement();
      scheduleSurprise();
    },

    say,
    hideBubble,
    move: moveCrystal,

    getBrowser() {
      return { ...browser, platform };
    },

    getTrickCount() {
      return tricks.length;
    },

    getTrickNames() {
      return tricks.map(trick => trick.name);
    },

    getJokes() {
      return [...jokes];
    }
  });

  // Une petite présentation, seulement après un délai :
  // Krakabraham ne surgit pas immédiatement devant le visiteur.
  later(() => {
    if (!document.hidden && !bubbleVisible) {
      say("Au fait, je sais quel navigateur vous utilisez. Je pourrais aussi deviner votre mot de passe, mais je préfère ne pas être déçu deux fois.", 4300);
    }
  }, 9000);

})();
