/*
 * BOM KRACKABRAHAM — Sirius’Maat
 * Agent autonome de Krakabraham.
 *
 * Installation : import "./Bomkrackabraham.js";
 * Le module se lance seul. Aucun framework, aucune dépendance.
 *
 * Optimisation :
 * - effets légers, limités en nombre d'éléments ;
 * - aucun balayage permanent de la page ;
 * - aucune animation de layout en boucle ;
 * - facéties automatiques et visibles, espacées dans le temps ;
 * - effets temporaires restaurés ou supprimés proprement.
 */
(() => {
  "use strict";

  if (window.__BOM_KRACKABRAHAM__) return;
  window.__BOM_KRACKABRAHAM__ = true;

  const CONFIG = {
    crystalSize: 46,
    moveMin: 6500,
    moveMax: 10500,
    trickMin: 6500,
    trickMax: 10500,
    clickExplosionChance: 0.10,
    explosionDuration: 4300,
    reducedMotion: window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false
  };

  const rand = (min, max) => Math.random() * (max - min) + min;
  const pick = array => array[Math.floor(Math.random() * array.length)];
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const $ = (tag, className) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    return element;
  };

  const style = $("style");
  style.id = "bomk-agent-style";
  style.textContent = `
    #bomk-crystal {
      position:fixed; left:18px; top:42vh; z-index:9990;
      width:${CONFIG.crystalSize}px; height:${Math.round(CONFIG.crystalSize * 1.25)}px;
      padding:0; border:0; outline:0; background:transparent;
      cursor:pointer; opacity:.96; touch-action:manipulation;
      filter:drop-shadow(0 0 7px #ff342d) drop-shadow(0 0 17px #b80c27);
      transition:left .48s ease,top .48s ease,filter .2s,opacity .2s;
      animation:bomk-float 3.8s ease-in-out infinite;
      -webkit-tap-highlight-color:transparent;
    }
    #bomk-crystal:hover { filter:drop-shadow(0 0 12px #ff9b54) drop-shadow(0 0 24px #ff241c); }
    #bomk-crystal:focus,#bomk-crystal:focus-visible { outline:none; }
    #bomk-crystal svg { width:100%;height:100%;display:block; }
    #bomk-crystal.bomk-gone { opacity:0;pointer-events:none; }
    #bomk-crystal.bomk-sleep { opacity:.35; }
    #bomk-stage {
      position:fixed;inset:0;z-index:9988;pointer-events:none;overflow:hidden;
      visibility:hidden;opacity:0;isolation:isolate;
    }
    #bomk-stage.bomk-active { visibility:visible;opacity:1; }
    .bomk-word {
      position:absolute;left:50%;top:45%;width:min(96vw,1150px);
      transform:translate(-50%,-50%) scale(.55) rotate(-5deg);opacity:0;
      display:flex;flex-direction:column;align-items:center;gap:.04em;
      color:#fff5d9;text-align:center;white-space:normal;
      font-family:Impact,"Arial Black",system-ui,sans-serif;
      font-size:clamp(34px,9vw,116px);font-weight:1000;line-height:.9;
      letter-spacing:.025em;
      -webkit-text-stroke:2px #702019;
      text-shadow:0 3px 0 #65151a,0 0 8px #fff,0 0 24px #ffe6a0,0 0 54px #ff7b22,0 0 90px #ef281d;
    }
    .bomk-active .bomk-word { animation:bomk-title 3.7s ease-out forwards; }
    .bomk-subtitle {
      position:absolute;left:50%;top:calc(45% + clamp(82px,13vw,142px));
      width:min(90vw,760px);transform:translate(-50%,10px);opacity:0;
      color:#fff0d0;text-align:center;font:700 clamp(11px,1.6vw,15px)/1.5 system-ui,sans-serif;
      letter-spacing:.13em;text-shadow:0 2px 8px #000;
    }
    .bomk-active .bomk-subtitle { animation:bomk-caption 3.8s ease-out forwards; }
    .bomk-flash { position:absolute;inset:0;background:#fff0c2;opacity:0; }
    .bomk-active .bomk-flash { animation:bomk-flash .8s ease-out forwards; }
    .bomk-glow {
      position:absolute;left:50%;top:46%;width:18px;height:18px;border-radius:50%;
      background:#fff8d9;opacity:0;transform:translate(-50%,-50%);
      box-shadow:0 0 35px 18px #fff0a8,0 0 100px 60px #ff7a1d,0 0 190px 100px #e52317;
    }
    .bomk-active .bomk-glow { animation:bomk-glow 2.5s ease-out forwards; }
    .bomk-particle {
      position:absolute;left:50%;top:46%;width:var(--size);height:var(--size);
      border-radius:var(--shape,50%);background:var(--color);opacity:0;
      transform:translate(-50%,-50%);
      box-shadow:0 0 9px var(--color);
      animation:bomk-particle var(--duration) ease-out var(--delay) forwards;
    }
    .bomk-ring {
      position:absolute;left:50%;top:46%;width:20px;height:20px;
      border:3px solid var(--color);border-radius:50%;
      transform:translate(-50%,-50%) scale(.1);opacity:0;
      animation:bomk-ring 2.7s ease-out var(--delay) forwards;
    }
    .bomk-ray {
      position:absolute;left:50%;top:46%;height:3px;width:var(--length);
      transform-origin:0 50%;transform:rotate(var(--angle)) scaleX(0);
      background:linear-gradient(90deg,#fffbd7,#ffb02c,#f52c1d00);
      opacity:0;animation:bomk-ray 2.1s ease-out var(--delay) forwards;
    }
    .bomk-pop {
      position:fixed;z-index:9987;pointer-events:none;
      color:#fff2cf;font:900 clamp(14px,2vw,22px)/1.2 Impact,"Arial Black",sans-serif;
      letter-spacing:.04em;text-shadow:0 2px 4px #41101a,0 0 12px #ff6a24;
      animation:bomk-pop 1.35s ease-out forwards;
    }
    .bomk-message {
      position:fixed;z-index:9987;left:50%;top:18%;
      transform:translateX(-50%);max-width:min(88vw,620px);
      padding:10px 16px;border:0;border-radius:8px;
      background:#15101eeF;color:#fff0cf;
      font:700 13px/1.45 system-ui,sans-serif;text-align:center;
      box-shadow:0 6px 24px #0007;pointer-events:none;
      animation:bomk-message 2.7s ease both;
    }
    .bomk-spark {
      position:fixed;z-index:9986;width:7px;height:7px;border-radius:50%;
      pointer-events:none;background:var(--color);box-shadow:0 0 12px var(--color);
      animation:bomk-spark .9s ease-out forwards;
    }
    .bomk-shake { animation:bomk-shake .32s ease; }
    .bomk-wiggle { animation:bomk-wiggle .55s ease; }
    .bomk-tint { animation:bomk-tint .9s ease; }
    @keyframes bomk-float { 0%,100%{translate:0 0}50%{translate:0 -8px} }
    @keyframes bomk-title {
      0%{opacity:0;transform:translate(-50%,-50%) scale(.35) rotate(-9deg)}
      13%{opacity:1;transform:translate(-50%,-50%) scale(1.08) rotate(2deg)}
      24%{transform:translate(-50%,-50%) scale(.98) rotate(-1deg)}
      72%{opacity:1;transform:translate(-50%,-50%) scale(1)}
      100%{opacity:0;transform:translate(-50%,-56%) scale(1.08)}
    }
    @keyframes bomk-caption { 0%,18%{opacity:0;transform:translate(-50%,10px)}30%,78%{opacity:1;transform:translate(-50%,0)}100%{opacity:0} }
    @keyframes bomk-flash { 0%{opacity:0}10%{opacity:.8}28%{opacity:.12}100%{opacity:0} }
    @keyframes bomk-glow { 0%{opacity:0;transform:translate(-50%,-50%) scale(.1)}15%{opacity:1;transform:translate(-50%,-50%) scale(3.4)}100%{opacity:0;transform:translate(-50%,-50%) scale(.05)} }
    @keyframes bomk-particle {
      0%{opacity:0;transform:translate(-50%,-50%) scale(.2)}
      12%{opacity:1}
      100%{opacity:0;transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) rotate(var(--rotate)) scale(.08)}
    }
    @keyframes bomk-ring { 0%{opacity:.9;transform:translate(-50%,-50%) scale(.1);border-width:8px}100%{opacity:0;transform:translate(-50%,-50%) scale(25);border-width:1px} }
    @keyframes bomk-ray { 0%{opacity:0;transform:rotate(var(--angle)) scaleX(0)}20%{opacity:1}100%{opacity:0;transform:rotate(var(--angle)) scaleX(1)} }
    @keyframes bomk-pop { 0%{opacity:0;transform:translate(-50%,0) scale(.5)}20%{opacity:1;transform:translate(-50%,-10px) scale(1.2)}100%{opacity:0;transform:translate(-50%,-65px) scale(.85)} }
    @keyframes bomk-message { 0%,100%{opacity:0;translate:0 -8px}12%,78%{opacity:1;translate:0 0} }
    @keyframes bomk-spark { 0%{opacity:1;transform:translate(0,0) scale(1)}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.1)} }
    @keyframes bomk-shake { 0%,100%{translate:0 0}25%{translate:-3px 1px}50%{translate:3px -1px}75%{translate:-2px -1px} }
    @keyframes bomk-wiggle { 0%,100%{rotate:0}25%{rotate:-2deg}75%{rotate:2deg} }
    @keyframes bomk-tint { 0%,100%{filter:none}50%{filter:hue-rotate(35deg) saturate(1.4)} }
    @media(max-width:600px) {
      #bomk-crystal{width:40px;height:50px}
      .bomk-word{width:98vw;font-size:clamp(29px,9vw,56px);-webkit-text-stroke:1.2px #702019}
    }
    @media(prefers-reduced-motion:reduce) {
      #bomk-crystal{animation:none;transition:none}
      .bomk-active .bomk-word{animation-duration:2.6s}
      .bomk-particle{animation-duration:1.2s}
    }
  `;
  document.head.appendChild(style);

  const crystal = $("button");
  crystal.id = "bomk-crystal";
  crystal.type = "button";
  crystal.setAttribute("aria-label", "Cristal rouge de Krakabraham");
  crystal.title = "Il a l'air innocent. C'est mauvais signe.";
  crystal.innerHTML = `
    <svg viewBox="0 0 64 80" aria-hidden="true">
      <defs><linearGradient id="bomk-gem" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#ffe0bd"/><stop offset=".2" stop-color="#ff6550"/>
        <stop offset=".58" stop-color="#bd1022"/><stop offset="1" stop-color="#390615"/>
      </linearGradient></defs>
      <path d="M32 3 53 17 60 44 43 74 19 70 4 43 11 17Z" fill="url(#bomk-gem)" stroke="#ff9a79" stroke-width="1.7"/>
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

  const stage = $("div");
  stage.id = "bomk-stage";
  stage.setAttribute("aria-hidden", "true");
  stage.innerHTML = `<div class="bomk-flash"></div><div class="bomk-glow"></div>
    <div class="bomk-word"><span>BOM</span><span>KRACKABRAHAM</span></div>
    <div class="bomk-subtitle"></div>`;
  document.body.appendChild(stage);

  const captions = [
    "Une démonstration parfaitement raisonnable.",
    "Krakabraham décline toute responsabilité.",
    "La matière avait besoin d'un encouragement.",
    "Ceci était décoratif. Était.",
    "Résultat maîtrisé à 3,7 % près.",
    "Quelqu'un avait demandé un peu d'animation."
  ];

  let x = 18;
  let y = Math.round(innerHeight * .42);
  let used = false;
  let blastLock = false;
  let lastClickPrank = 0;
  let moveTimer = 0;
  let trickTimer = 0;
  let pointerX = innerWidth / 2;
  let pointerY = innerHeight / 2;
  let trickIndex = -1;

  const timers = new Set();
  const temporaryClasses = new Map();

  function later(callback, delay) {
    const id = window.setTimeout(() => {
      timers.delete(id);
      callback();
    }, delay);
    timers.add(id);
    return id;
  }

  function clearTimers() {
    for (const id of timers) clearTimeout(id);
    timers.clear();
  }

  function place(nextX, nextY, rotation = rand(-15, 15)) {
    x = clamp(nextX, 8, Math.max(8, innerWidth - CONFIG.crystalSize - 8));
    y = clamp(nextY, 75, Math.max(75, innerHeight - 75));
    crystal.style.left = `${x}px`;
    crystal.style.top = `${y}px`;
    crystal.style.rotate = `${rotation}deg`;
  }

  function crystalCenter() {
    return { x: x + 22, y: y + 27 };
  }

  function scheduleMove(delay = rand(CONFIG.moveMin, CONFIG.moveMax)) {
    clearTimeout(moveTimer);
    if (!used && !document.hidden) {
      moveTimer = window.setTimeout(roam, delay);
    }
  }

  function roam() {
    if (used || document.hidden) return;
    const side = Math.random() < .5 ? 0 : 1;
    const nextX = side ? innerWidth - rand(65, 115) : rand(12, 90);
    const nextY = rand(95, Math.max(110, innerHeight - 100));
    place(nextX, nextY);
    scheduleMove();
  }

  function message(text) {
    const element = $("div", "bomk-message");
    element.textContent = text;
    document.body.appendChild(element);
    later(() => element.remove(), 2850);
  }

  function pop(text, px = x + 22, py = y + 12) {
    const element = $("div", "bomk-pop");
    element.textContent = text;
    element.style.left = `${clamp(px, 18, innerWidth - 18)}px`;
    element.style.top = `${clamp(py, 65, innerHeight - 35)}px`;
    document.body.appendChild(element);
    later(() => element.remove(), 1450);
  }

  function sparkBurst(px = x + 22, py = y + 25, count = 7) {
    const colors = ["#fff0bd", "#ffb32f", "#ff5a20", "#ed3440"];
    const amount = CONFIG.reducedMotion ? Math.min(3, count) : Math.min(8, count);
    for (let i = 0; i < amount; i++) {
      const dot = $("i", "bomk-spark");
      dot.style.left = `${px}px`;
      dot.style.top = `${py}px`;
      dot.style.setProperty("--color", pick(colors));
      dot.style.setProperty("--dx", `${rand(-65, 65)}px`);
      dot.style.setProperty("--dy", `${rand(-65, 65)}px`);
      document.body.appendChild(dot);
      later(() => dot.remove(), 1000);
    }
  }

  function miniExplosion(px = x + 22, py = y + 25) {
    sparkBurst(px, py, 8);
    pop(pick(["PFT !", "TCHAK !", "POK !", "C'était volontaire."]), px, py - 10);
  }

  function tempClass(element, className, duration = 850) {
    if (!element) return;
    element.classList.remove(className);
    void element.offsetWidth;
    element.classList.add(className);
    later(() => element.classList.remove(className), duration);
  }

  function visibleTextElements() {
    return [...document.querySelectorAll("h1,h2,h3,p,button,a,[role='button']")]
      .filter(element =>
        !element.closest("#bomk-stage,#bomk-crystal") &&
        element.getClientRects().length &&
        element.textContent.trim().length > 1
      );
  }

  function visibleControls() {
    return [...document.querySelectorAll("button,a[href],[role='button']")]
      .filter(element =>
        !element.closest("#bomk-stage,#bomk-crystal") &&
        element.getClientRects().length &&
        getComputedStyle(element).visibility !== "hidden"
      );
  }

  // 20 facéties distinctes. Elles sont lancées automatiquement, pas uniquement
  // lorsque le curseur frôle le cristal. Elles n'altèrent jamais durablement la page.
  const tricks = [
    () => { // 1 — petit bond du cristal
      place(x + rand(-150, 150), y + rand(-100, 100), rand(-35, 35));
      pop("HOP !"); sparkBurst();
    },
    () => { // 2 — message signé Krakabraham
      message(pick(["Krakabraham vous observe.", "Tout est parfaitement normal.", "Ne cherchez pas. C'est mieux.", "La matière a pris une initiative."]));
    },
    () => { // 3 — mot remplacé temporairement
      const candidates = visibleTextElements().filter(el => el.children.length === 0 && el.textContent.length < 180);
      if (!candidates.length) return message("BOM KRACKABRAHAM !");
      const el = pick(candidates), original = el.textContent;
      el.textContent = pick(["BOM !", "Krakabraham est passé ici.", "La gravité est vexée.", "Ceci n'était pas prévu."]);
      later(() => { if (el.isConnected) el.textContent = original; }, 1250);
    },
    () => { // 4 — un bouton fait un petit pas de côté
      const candidates = visibleControls().filter(el => !el.dataset.bomkTrick);
      if (!candidates.length) return message("J'aurais déplacé un bouton, mais il n'y en a pas.");
      const el = pick(candidates), old = el.style.translate;
      el.dataset.bomkTrick = "1";
      el.style.transition = "translate .22s ease";
      el.style.translate = `${rand(-26, 26)}px ${rand(-16, 16)}px`;
      later(() => { el.style.translate = old; delete el.dataset.bomkTrick; }, 1000);
      pop("PAR LÀ !", el.getBoundingClientRect().left, el.getBoundingClientRect().top);
    },
    () => { // 5 — faux doublon décoratif d'un bouton
      const candidates = visibleControls().filter(el => el.tagName === "BUTTON");
      if (!candidates.length) return message("Un bouton ? J'en voulais deux.");
      const rect = pick(candidates).getBoundingClientRect();
      const ghost = $("div", "bomk-message");
      ghost.textContent = "…";
      Object.assign(ghost.style, {
        left: `${rect.left}px`, top: `${rect.top}px`, transform: "none",
        width: `${Math.min(rect.width, 220)}px`, opacity: ".65"
      });
      document.body.appendChild(ghost);
      later(() => ghost.remove(), 700);
    },
    () => { // 6 — tremblement très bref du contenu
      tempClass(document.querySelector("main") || document.body, "bomk-shake", 380);
    },
    () => { // 7 — pluie d'étincelles locale
      sparkBurst(rand(80, innerWidth - 80), rand(100, innerHeight - 100), 8);
      pop("TCHIK !");
    },
    () => { // 8 — petit effet de teinte sur le contenu
      tempClass(document.querySelector("main") || document.body, "bomk-tint", 950);
    },
    () => { // 9 — un titre frétille
      const candidates = [...document.querySelectorAll("h1,h2,h3")].filter(el => el.getClientRects().length);
      if (!candidates.length) return pop("HÉ HÉ !");
      tempClass(pick(candidates), "bomk-wiggle", 650);
    },
    () => { // 10 — le cristal se cache brièvement
      crystal.classList.add("bomk-sleep");
      later(() => crystal.classList.remove("bomk-sleep"), 1200);
      pop("…zzZ…");
    },
    () => { // 11 — petite explosion sans faire disparaître le cristal
      miniExplosion(pointerX, pointerY);
    },
    () => { // 12 — un contrôle se retourne brièvement
      const candidates = visibleControls();
      if (!candidates.length) return pop("FLIP !");
      const el = pick(candidates), old = el.style.rotate;
      el.style.transition = "rotate .2s ease";
      el.style.rotate = "8deg";
      later(() => { el.style.rotate = old; }, 850);
    },
    () => { // 13 — une phrase flottante traverse l'écran
      const words = ["À MOI !", "ÇA BRILLE !", "BOM !", "OUPS !"];
      const el = $("div", "bomk-pop");
      el.textContent = pick(words);
      el.style.left = `${rand(20, innerWidth - 20)}px`;
      el.style.top = `${rand(100, innerHeight - 100)}px`;
      document.body.appendChild(el);
      later(() => el.remove(), 1450);
    },
    () => { // 14 — un lien attire brièvement l'œil
      const links = [...document.querySelectorAll("a[href]")].filter(el => el.getClientRects().length);
      if (!links.length) return message("Il me fallait un lien. Tant pis.");
      const el = pick(links), old = el.style.textShadow;
      el.style.textShadow = "0 0 10px #ff6b2b,0 0 20px #ff2e25";
      later(() => { el.style.textShadow = old; }, 1100);
    },
    () => { // 15 — petite rotation du cristal
      crystal.animate(
        [{ transform: "rotate(0deg)" }, { transform: "rotate(180deg) scale(1.2)" }, { transform: "rotate(360deg)" }],
        { duration: 650, easing: "ease-in-out" }
      );
      pop("TOURNE !");
    },
    () => { // 16 — clin d'œil lumineux
      crystal.animate(
        [{ filter: "brightness(1)" }, { filter: "brightness(2.8)" }, { filter: "brightness(1)" }],
        { duration: 700 }
      );
      sparkBurst(x + 22, y + 25, 6);
    },
    () => { // 17 — faux chargement
      message("Krakabraham réorganise la matière…");
      later(() => message("Matière réorganisée. Enfin, presque."), 1050);
    },
    () => { // 18 — mini pluie de confettis
      const colors = ["#fff0bd", "#ffb32f", "#ff5a20", "#a66cff"];
      for (let i = 0; i < 9; i++) {
        const piece = $("i", "bomk-spark");
        piece.style.left = `${rand(10, innerWidth - 10)}px`;
        piece.style.top = `${rand(20, innerHeight * .45)}px`;
        piece.style.setProperty("--color", pick(colors));
        piece.style.setProperty("--dx", `${rand(-25, 25)}px`);
        piece.style.setProperty("--dy", `${rand(55, 140)}px`);
        document.body.appendChild(piece);
        later(() => piece.remove(), 1000);
      }
      pop("CONFETTIS !");
    },
    () => { // 19 — le curseur reçoit un commentaire
      pop(pick(["Je t'ai vu.", "Trop lent !", "Presque !", "Par ici !"]), pointerX, pointerY);
    },
    () => { // 20 — le cristal fait une esquive franche
      const center = crystalCenter();
      const angle = Math.atan2(center.y - pointerY, center.x - pointerX) + rand(-.5, .5);
      place(x + Math.cos(angle) * rand(120, 210), y + Math.sin(angle) * rand(90, 170), rand(-45, 45));
      pop("RATÉ !");
    }
  ];

  function mischief() {
    let index = Math.floor(Math.random() * tricks.length);
    if (index === trickIndex) index = (index + 1) % tricks.length;
    trickIndex = index;
    try { tricks[index](); } catch (error) {
      console.warn("[Krakabraham] Facétie interrompue :", error);
      message("BOM KRACKABRAHAM !");
    }
  }

  function scheduleTrick(delay = rand(CONFIG.trickMin, CONFIG.trickMax)) {
    clearTimeout(trickTimer);
    if (!used && !document.hidden) {
      trickTimer = window.setTimeout(() => {
        if (!used && !document.hidden) mischief();
        scheduleTrick();
      }, delay);
    }
  }

  const explosionPalette = {
    fire: ["#fff5c8", "#ffd04c", "#ff7828", "#ed2d22"],
    prism: ["#fff2c8", "#ffcb53", "#ff743f", "#f13a70", "#9d5bff", "#66d9ff"],
    ember: ["#fff1bd", "#ff9c32", "#e52d25"]
  };

  function addParticles(count, mode, colors) {
    const amount = CONFIG.reducedMotion ? Math.min(count, 14) : Math.min(count, 30);
    for (let i = 0; i < amount; i++) {
      const angle = mode === "spiral" ? i * .48 : rand(0, Math.PI * 2);
      const distance = rand(100, Math.min(620, Math.max(innerWidth, innerHeight) * .65));
      const particle = $("i", "bomk-particle");
      particle.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
      particle.style.setProperty("--dy", `${Math.sin(angle) * distance}px`);
      particle.style.setProperty("--size", `${rand(5, 12)}px`);
      particle.style.setProperty("--color", pick(colors));
      particle.style.setProperty("--duration", `${rand(1.8, 2.7)}s`);
      particle.style.setProperty("--delay", `${rand(0, .18)}s`);
      particle.style.setProperty("--rotate", `${rand(-500, 500)}deg`);
      if (mode === "confetti") particle.style.setProperty("--shape", "2px");
      stage.appendChild(particle);
    }
  }

  function addRings(count, colors) {
    const amount = CONFIG.reducedMotion ? Math.min(count, 2) : Math.min(count, 5);
    for (let i = 0; i < amount; i++) {
      const ring = $("i", "bomk-ring");
      ring.style.setProperty("--color", colors[i % colors.length]);
      ring.style.setProperty("--delay", `${i * .13}s`);
      stage.appendChild(ring);
    }
  }

  function addRays(count) {
    const amount = CONFIG.reducedMotion ? Math.min(count, 8) : Math.min(count, 20);
    for (let i = 0; i < amount; i++) {
      const ray = $("i", "bomk-ray");
      ray.style.setProperty("--angle", `${i / amount * 360}deg`);
      ray.style.setProperty("--length", `${rand(100, Math.max(innerWidth, innerHeight) * .65)}px`);
      ray.style.setProperty("--delay", `${rand(0, .2)}s`);
      stage.appendChild(ray);
    }
  }

  const explosions = [
    { name: "Supernova", run() { addRings(5, explosionPalette.fire); addRays(20); addParticles(30, "burst", explosionPalette.fire); } },
    { name: "Phénix", run() { addRings(3, explosionPalette.fire); addParticles(28, "fountain", explosionPalette.fire); } },
    { name: "Spirale", run() { addRings(3, explosionPalette.prism); addParticles(30, "spiral", explosionPalette.prism); } },
    { name: "Pluie de météores", run() { addRays(20); addParticles(30, "rain", explosionPalette.fire); } },
    { name: "Éclipse", run() { addRings(5, explosionPalette.ember); addParticles(24, "orbit", explosionPalette.ember); } },
    { name: "Prisme", run() { addRings(5, explosionPalette.prism); addParticles(30, "burst", explosionPalette.prism); } },
    { name: "Anneaux sismiques", run() { addRings(5, explosionPalette.fire); addParticles(22, "orbit", explosionPalette.fire); } },
    { name: "Chaos confetti", run() { addParticles(30, "confetti", explosionPalette.prism); addRings(2, explosionPalette.prism); } },
    { name: "Rayonnement solaire", run() { addRays(20); addRings(4, explosionPalette.fire); addParticles(26, "burst", explosionPalette.fire); } },
    { name: "Implosion", run() { addRings(5, explosionPalette.prism); addParticles(28, "orbit", explosionPalette.prism); } }
  ];

  function clearStage() {
    stage.classList.remove("bomk-active");
    stage.replaceChildren(
      $("div", "bomk-flash"),
      $("div", "bomk-glow"),
      $("div", "bomk-word"),
      $("div", "bomk-subtitle")
    );
    const word = stage.querySelector(".bomk-word");
    word.innerHTML = "<span>BOM</span><span>KRACKABRAHAM</span>";
  }

  function explode() {
    if (blastLock) return;
    blastLock = true;
    used = true;
    clearTimeout(moveTimer);
    clearTimeout(trickTimer);
    crystal.classList.add("bomk-gone");
    crystal.disabled = true;

    clearStage();
    const chosen = pick(explosions);
    stage.querySelector(".bomk-subtitle").textContent = `${pick(captions)} · ${chosen.name}`;
    stage.classList.add("bomk-active");
    chosen.run();

    later(() => {
      stage.classList.remove("bomk-active");
      stage.replaceChildren();
      crystal.classList.remove("bomk-gone");
      crystal.disabled = false;
      place(rand(15, innerWidth - 60), rand(90, innerHeight - 90));
      used = false;
      blastLock = false;
      scheduleMove();
      scheduleTrick();
    }, CONFIG.explosionDuration);
  }

  crystal.addEventListener("click", explode);

  // Une petite chance de déclencher l'explosion lorsqu'un visiteur clique
  // sur un contrôle du site. Le comportement normal du contrôle est conservé.
  document.addEventListener("pointerdown", event => {
    if (event.button !== 0 || !event.target.closest("button,a[href],[role='button'],summary")) return;
    if (used || blastLock || Date.now() - lastClickPrank < 14000) return;
    if (Math.random() > CONFIG.clickExplosionChance) return;
    lastClickPrank = Date.now();
    later(() => { if (!used && !blastLock) explode(); }, 180);
  }, true);

  document.addEventListener("pointermove", event => {
    pointerX = event.clientX;
    pointerY = event.clientY;
  }, { passive: true });

  window.addEventListener("resize", () => {
    if (!used) place(Math.min(x, innerWidth - 55), Math.min(y, innerHeight - 80), 0);
  }, { passive: true });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      clearTimeout(moveTimer);
      clearTimeout(trickTimer);
    } else if (!used) {
      scheduleMove(1500);
      scheduleTrick(1800);
    }
  });

  place(x, y, 0);
  scheduleMove(2200);
  scheduleTrick(3200);

  window.Bomkrackabraham = Object.freeze({
    explode,
    mischief,
    miniExplosion,
    reappear() {
      used = false;
      blastLock = false;
      crystal.disabled = false;
      crystal.classList.remove("bomk-gone");
      place(rand(15, innerWidth - 60), rand(90, innerHeight - 90));
      scheduleMove();
      scheduleTrick();
    },
    getTrickCount() { return tricks.length; },
    getExplosionNames() { return explosions.map(explosion => explosion.name); }
  });
})();
