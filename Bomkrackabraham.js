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
 * - Plus de 30 tours, dont 20 nouvelles facéties surprenantes.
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
    if (document.hidden) return;
    movementTimer = later(() => {
      moveCrystal();
      scheduleMovement();
    }, delay);
  }

  // ------------------------------------------------------------
  // DIALOGUE
  // ------------------------------------------------------------

  const greetings = [
    "Oh ! Bonjour ! Je ne faisais absolument rien de suspect.",
    "Vous tombez bien. J'avais justement besoin d'un témoin.",
    "J'ai une idée. Elle est probablement excellente. Probablement.",
    "Psst. Vous savez garder un secret ? Moi non plus.",
    "Bienvenue ! Attention, j'ai peut-être déplacé la gravité.",
    "Je suis très occupé. Enfin... j'étais occupé. Maintenant je vous parle.",
    "J'ai quelque chose dans ma poche. Enfin, je crois.",
    "Tout est sous contrôle. À peu près.",
    "Vous avez vu quelque chose briller ? C'était sûrement moi.",
    "Je connais un tour formidable. Il me manque juste la fin."
  ];

  const idleLines = [
    "Hmm... et si je faisais ça ? Non. Trop spectaculaire.",
    "Je pourrais vous montrer un tour. Mais je vais attendre.",
    "Un petit cristal, de grandes ambitions.",
    "Je me demande si les cailloux ont le sens de l'humour.",
    "Je suis certain d'avoir rangé cette idée quelque part.",
    "Une étincelle par-ci, une étincelle par-là...",
    "Je ne suis pas distrait. Je réfléchis dans plusieurs directions.",
    "Vous croyez que la gravité a déjà pris des vacances ?",
    "Je pourrais faire une démonstration. Mais le suspense !"
  ];

  const jokes = [
    "Pourquoi les montagnes ne racontent-elles jamais de secrets ? Parce qu'elles ont toujours quelque chose à cacher.",
    "J'ai essayé de compter les étincelles. J'ai perdu le compte à la première.",
    "Savez-vous ce qu'un cristal dit à un autre ? Rien. Ils sont plutôt facettés.",
    "J'ai demandé à une pierre si elle allait bien. Elle m'a répondu : « Je tiens le roc. »",
    "Mon meilleur tour ? Faire croire que je savais ce que je faisais.",
    "J'ai une excellente mémoire. Elle est juste parfois rangée ailleurs.",
    "La matière et moi, on s'entend très bien. Sauf quand elle ne coopère pas.",
    "Si tu es au volant, tu es un cerf... un cerveau lent !"
  ];

  const trickLines = [
    "TADAA ! Vous avez vu ? Moi non plus, mais c'était joli.",
    "Un tour de cristal. Garantie approximative.",
    "Et hop ! Un peu de magie pour la route.",
    "Regardez bien... Trop tard !",
    "Je l'avais dans ma poche depuis le début.",
    "C'est un tour très ancien. Je viens de l'inventer.",
    "Une petite étincelle ne fait jamais de mal.",
    "Vous n'avez rien vu. Mais vous avez tout vu."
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
      source === "automatic"
        ? "BOM KRACKABRAHAM !!! ... Oups. C'était le bouton rouge. Je crois."
        : "BOM KRACKABRAHAM !!! HÉHÉ ! Vous vouliez du spectacle ?",
      4600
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

  const tricks = [
    {
      name: "Petit bond",
      run() {
        animateCrystal("bomk-excited");
        sparkBurst(6);
        say("Hop ! Vous avez vu ce bond ? J'ai presque touché le plafond.");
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
        say("Une explosion miniature ! Je travaille sur le modèle géant.");
      }
    },
    {
      name: "Étincelles",
      run() {
        sparkBurst(10);
        say("J'ai trouvé des étincelles dans ma poche. Elles étaient froissées.");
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
        say("Un tour sur moi-même. C'est important pour l'équilibre.");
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
        say("Et maintenant... je disparais ! Ah. Non. Je suis encore là.");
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
        say("Je l'appelle le tour du prisme. Original, n'est-ce pas ?");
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
        say("Je n'ai rien fait. Et si j'ai fait quelque chose, c'était prévu.");
      }
    },
    {
      name: "Tour de poche",
      run() {
        sparkBurst(8);
        pop("ABRACADABOM !");
        say("Un tour sorti tout droit de ma poche. Ne demandez pas laquelle.");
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
        say("Je maîtrise parfaitement cette figure. Enfin, presque.");
      }
    },
    {
      name: "Déplacement éclair",
      run() {
        moveCrystal();
        sparkBurst(4);
        say("Vous m'avez vu bouger ? Non ? Parfait.");
      }
    },
    {
      name: "Détective",
      run() {
        say(`Je vous ai démasqué ! Vous utilisez ${browser.name} sur ${platform}. Je suis très observateur.`, 4800);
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
        say(`Je lis dans vos pensées... Vous pensez à « ${title.slice(0, 75)} ». Avouez !`, 4800);
        animateCrystal("bomk-wink");
      }
    },
    {
      name: "Clairvoyance verticale",
      run() {
        const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
        const percent = Math.round((scrollY / max) * 100);
        say(`Je prédis votre position : vous êtes à environ ${percent} % de la page. Mes facettes ne mentent jamais.`, 4700);
        sparkBurst(7);
      }
    },
    {
      name: "Détecteur de langue",
      run() {
        const lang = document.documentElement.lang || "une langue mystérieuse";
        say(`Cette page parle en « ${lang} ». Je parle couramment... explosion.`, 4200);
        animateCrystal("bomk-excited");
      }
    },
    {
      name: "Oracle du calendrier",
      run() {
        const now = new Date();
        const day = now.toLocaleDateString("fr-FR", { weekday: "long" });
        const date = now.toLocaleDateString("fr-FR", { day: "numeric", month: "long" });
        say(`L'oracle annonce : nous sommes ${day} ${date}. Une journée parfaite pour les expériences douteuses.`, 4700);
        sparkBurst(5);
      }
    },
    {
      name: "Vision des titres",
      run() {
        const count = document.querySelectorAll("h1,h2,h3,h4,h5,h6").length;
        say(`Je vois ${count} titre${count > 1 ? "s" : ""} sur cette page. Ils ont tous l'air très sérieux.`, 4200);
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
        say(`Inventaire terminé : ${count} image${count > 1 ? "s" : ""} repérée${count > 1 ? "s" : ""}. Je n'en ai volé aucune. Pour l'instant.`, 4400);
        sparkBurst(6);
      }
    },
    {
      name: "Compteur de paragraphes",
      run() {
        const count = document.querySelectorAll("p").length;
        say(`J'ai compté ${count} paragraphes. Oui, un cristal peut faire des mathématiques.`, 4200);
        animateCrystal("bomk-wink");
      }
    },
    {
      name: "Le grand recensement",
      run() {
        const words = (document.body.innerText || "").trim().split(/\s+/).filter(Boolean).length;
        say(`Il y a environ ${words} mots visibles ici. J'ai tout lu. Enfin... j'ai survolé avec beaucoup de talent.`, 4700);
        pop("LECTURE EXPRESS !");
      }
    },
    {
      name: "Radar à liens",
      run() {
        const count = document.querySelectorAll("a[href]").length;
        say(`Mon radar détecte ${count} liens. Aucun ne m'échappera. Enfin, sauf ceux qui sont cachés.`, 4300);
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
        say(`Votre fenêtre mesure ${innerWidth} × ${innerHeight} pixels. J'ai sorti ma règle microscopique.`, 4300);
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
        say(count ? "J'ai déplacé quelques objets par la pensée. Regardez bien... et hop, tout revient !" : "Je voulais déplacer quelque chose, mais cette page est déjà parfaitement rangée.", 4500);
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
        say(count ? "Tous les titres viennent de s'incliner devant moi. C'est normal." : "Même les titres se cachent quand j'arrive.");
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
        say(count ? "DOMINOOOO ! ... Bon, personne n'est tombé. Je manque encore de pratique." : "J'avais préparé un domino. Il n'y avait rien à faire tomber.");
      }
    },
    {
      name: "Clignement collectif",
      run() {
        const count = animatePageElements("img, figure", [
          { opacity: 1 }, { opacity: .35 }, { opacity: 1 },
          { opacity: .55 }, { opacity: 1 }
        ], { duration: 950, limit: 8, stagger: 45 });
        say(count ? "La page vient de cligner des yeux. Vous l'avez vu aussi ?" : "J'ai essayé de faire cligner les images. Il n'y en a pas !");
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
        say("Je révèle les objets importants de cette page... Voilà. Enfin, je crois.", 4200);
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
        say(count ? "J'ai attiré les images vers moi. Elles sont revenues, elles ont du caractère." : "La gravité fonctionne. Dommage, il n'y a rien à attirer.");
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
        say("J'ai dessiné six runes dans l'air. Ne me demandez pas ce qu'elles signifient.");
      }
    },
    {
      name: "Écho du titre",
      run() {
        const title = document.querySelector("h1")?.innerText?.trim() || document.title || "Sirius’Maat";
        pop(title.slice(0, 34).toUpperCase());
        say(`Je répète le nom de cette page : ${title.slice(0, 90)}. Ça sonne bien, non ?`, 4500);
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
        say("Je viens de repérer quelque chose que vous n'aviez pas remarqué. ...Non, je ne vous le dirai pas.", 4400);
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
        say("Je viens de me déplacer sans bouger. Essayez de comprendre ça.");
      }
    }
  ];

  function mischief() {
    let index = Math.floor(Math.random() * tricks.length);
    if (index === lastTrick) index = (index + 1) % tricks.length;
    lastTrick = index;
    try {
      tricks[index].run();
    } catch (error) {
      console.warn("[Krakabraham] Une facétie a échoué :", error);
      say("Oups. Ce tour était encore en cours de perfectionnement.");
    }
    return tricks[index].name;
  }

  // ------------------------------------------------------------
  // SURPRISES AUTOMATIQUES
  // ------------------------------------------------------------

  const surprises = [
    () => {
      say(`HÉ ! Petite inspection technique : ${browser.name}, ${platform}. Beau choix !`, 4600);
      animateCrystal("bomk-wink");
    },
    () => {
      moveCrystal();
      sparkBurst(9);
      say("Je viens de me téléporter. Enfin, techniquement, j'ai juste changé de place.");
    },
    () => {
      pop("PLOP !");
      sparkBurst(8);
      say("Une livraison spéciale : huit étincelles. Il en manque peut-être une.");
    },
    () => {
      crystal.animate?.(
        [{ transform: "rotate(0) scale(1)" },
         { transform: "rotate(360deg) scale(1.3)" },
         { transform: "rotate(720deg) scale(1)" }],
        { duration: 1300, easing: "ease-in-out" }
      );
      say("Je vérifie que mes facettes sont bien vissées.");
    },
    () => {
      say(pick(idleLines), 3900);
      sparkBurst(4);
    },
    () => {
      say("J'ai une annonce importante : vous êtes officiellement témoin de ma prochaine bêtise.", 4200);
      animateCrystal("bomk-excited");
    },
    () => {
      say("Pssst... le secret de la magie ? Faire ça avec beaucoup d'assurance.", 4200);
      pop("CHUT !");
    }
  ];

  function scheduleSurprise(delay = rand(CONFIG.firstSurpriseDelayMin, CONFIG.firstSurpriseDelayMax)) {
    clearTimeout(surpriseTimer);
    if (document.hidden) return;
    surpriseTimer = later(() => {
      if (!document.hidden && !bubbleVisible && !explosionInProgress) {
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
    if (document.hidden) return;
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

    reappear() {
      crystal.classList.remove("bomk-gone");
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
      say("Au fait... je sais quel navigateur vous utilisez. Je vous le dirai si vous êtes sage.", 4300);
    }
  }, 9000);

})();
