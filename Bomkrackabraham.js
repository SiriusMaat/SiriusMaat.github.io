/*
 * BOMKRACKABRAHAM — Sirius’Maat
 * Agent chaotique autonome de Krakabraham.
 * Chargeur central : import "./Bomkrackabraham.js";
 *
 * Le cristal crée ses propres éléments. Ses facéties sont temporaires :
 * les éléments déplacés ou modifiés sont toujours restaurés.
 */
(() => {
  "use strict";

  if (window.__BOM_KRACKABRAHAM__) return;
  window.__BOM_KRACKABRAHAM__ = true;

  const CONFIG = {
    clickChance: 0.10,
    prankCooldown: 14000,
    roamMin: 4200,
    roamMax: 8500,
    crystalSize: 48,
    explosionDuration: 4800,
    miniExplosionCooldown: 5200,
    sound: true
  };

  const rand = (a, b) => Math.random() * (b - a) + a;
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  const motionScale = reduced ? 0.55 : 1;
  const $ = (tag, cls) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    return el;
  };

  const style = $("style");
  style.id = "bomk-agent-style";
  style.textContent = `
    #bomk-crystal{position:fixed;left:0;top:0;z-index:72;width:${CONFIG.crystalSize}px;height:${Math.round(CONFIG.crystalSize*1.25)}px;padding:0;border:0;background:transparent;cursor:pointer;opacity:.94;touch-action:manipulation;filter:drop-shadow(0 0 8px #ff342d) drop-shadow(0 0 20px #b80c27);transition:left .68s cubic-bezier(.16,.82,.18,1),top .68s cubic-bezier(.16,.82,.18,1),filter .2s,opacity .2s;animation:bomk-float 3.5s ease-in-out infinite;-webkit-tap-highlight-color:transparent}
    #bomk-crystal:hover,#bomk-crystal:focus-visible{opacity:1;filter:drop-shadow(0 0 13px #ff9b54) drop-shadow(0 0 28px #ff241c);outline:2px solid #ffd58a;outline-offset:4px}
    #bomk-crystal svg{width:100%;height:100%;display:block;overflow:visible}
    #bomk-crystal.bomk-sneak{filter:drop-shadow(0 0 18px #ffb13b) brightness(1.35)}
    #bomk-crystal.bomk-hidden{opacity:0;pointer-events:none}
    #bomk-crystal.bomk-launched{animation:bomk-launch .8s ease-in forwards}
    #bomk-stage{position:fixed;inset:0;z-index:9998;pointer-events:none;overflow:hidden;visibility:hidden;opacity:0;isolation:isolate}
    #bomk-stage.bomk-active{visibility:visible;opacity:1}
    #bomk-stage *{box-sizing:border-box}
    .bomk-vignette{position:absolute;inset:0;opacity:0;background:radial-gradient(ellipse at 50% 48%,transparent 15%,#09061199 100%)}
    .bomk-active .bomk-vignette{animation:bomk-vignette 4.8s ease-out forwards}
    .bomk-flash{position:absolute;inset:0;opacity:0;background:#fff0c2;mix-blend-mode:screen}
    .bomk-active .bomk-flash{animation:bomk-flash 1.25s ease-out forwards}
    .bomk-core{position:absolute;left:50%;top:47%;width:18px;height:18px;border-radius:50%;background:#fff7d7;opacity:0;transform:translate(-50%,-50%);box-shadow:0 0 28px 16px #fff0a8,0 0 90px 50px #ff7a1d,0 0 180px 90px #e52317}
    .bomk-active .bomk-core{animation:bomk-core 2.2s ease-out forwards}
    .bomk-word{position:absolute;left:50%;top:46%;z-index:30;white-space:nowrap;transform:translate(-50%,-50%) scale(.25) rotate(-8deg);opacity:0;color:#fff4d2;font:1000 clamp(54px,13vw,150px)/.9 Impact,"Arial Black",sans-serif;letter-spacing:.1em;-webkit-text-stroke:2px #8e241d;text-shadow:0 3px 0 #70141a,0 0 7px #fff,0 0 22px #fff0a6,0 0 48px #ff9a27,0 0 85px #f02e1e}
    .bomk-active .bomk-word{animation:bomk-word 3.8s cubic-bezier(.12,.8,.18,1) forwards}
    .bomk-subtitle{position:absolute;left:50%;top:calc(46% + clamp(55px,10vw,105px));width:min(90vw,700px);transform:translate(-50%,12px);opacity:0;text-align:center;color:#fff0ca;font:700 clamp(10px,1.5vw,14px)/1.5 system-ui,sans-serif;letter-spacing:.24em;text-transform:uppercase;text-shadow:0 2px 8px #000}
    .bomk-active .bomk-subtitle{animation:bomk-subtitle 4.2s ease-out forwards}
    .bomk-ring{position:absolute;left:50%;top:47%;width:20px;height:20px;border:4px solid var(--ring,#ffb13b);border-radius:50%;transform:translate(-50%,-50%) scale(.1);opacity:0;box-shadow:0 0 22px var(--ring),inset 0 0 14px var(--ring)}
    .bomk-active .bomk-ring{animation:bomk-ring 3.1s cubic-bezier(.08,.65,.15,1) forwards}
    .bomk-particle{position:absolute;left:50%;top:47%;width:var(--s,9px);height:var(--s,9px);opacity:0;background:var(--c,#ff7a24);border-radius:var(--shape,50%);box-shadow:0 0 12px var(--c),0 0 25px #ff401b99}
    .bomk-active .bomk-particle{animation:bomk-particle var(--t,2.6s) cubic-bezier(.12,.7,.2,1) forwards}
    .bomk-ray{position:absolute;left:50%;top:47%;height:3px;width:var(--len,200px);transform-origin:0 50%;transform:rotate(var(--a,0deg)) scaleX(0);background:linear-gradient(90deg,#fffbd7,#ffb02c,#f52c1d00);filter:drop-shadow(0 0 6px #ff8b2c);opacity:0}
    .bomk-active .bomk-ray{animation:bomk-ray 2.4s ease-out forwards}
    .bomk-mini{position:fixed;z-index:9997;pointer-events:none;width:12px;height:12px;border-radius:50%;background:#fff1b7;box-shadow:0 0 12px 7px #ffb02f,0 0 35px 20px #f04420;animation:bomk-mini .8s ease-out forwards}
    .bomk-toast{position:fixed;z-index:9996;right:22px;bottom:22px;max-width:min(340px,calc(100vw - 36px));padding:12px 16px;border:1px solid #c9a96a;background:#101d34;color:#f3dfb5;box-shadow:0 8px 30px #0009;font:600 12px/1.5 system-ui,sans-serif;letter-spacing:.04em;animation:bomk-toast 3.2s ease both;pointer-events:none}
    .bomk-floating-note{position:fixed;z-index:9995;padding:8px 13px;border:1px solid #e8b75e;background:#251326;color:#ffe6b2;font:700 12px system-ui,sans-serif;box-shadow:0 5px 24px #0008;pointer-events:none;animation:bomk-note 2.4s ease forwards}
    .bomk-shake{animation:bomk-shake .45s ease}
    .bomk-invert{filter:hue-rotate(28deg) saturate(1.4)!important}
    .bomk-jiggle{animation:bomk-jiggle .55s ease}
    @keyframes bomk-float{0%,100%{translate:0 0}50%{translate:0 -9px}}
    @keyframes bomk-launch{to{opacity:0;transform:translateY(-45vh) scale(.1) rotate(720deg)}}
    @keyframes bomk-flash{0%{opacity:0}7%{opacity:.95}20%{opacity:.22}100%{opacity:0}}
    @keyframes bomk-vignette{0%,100%{opacity:0}12%,72%{opacity:.72}}
    @keyframes bomk-core{0%{opacity:0;transform:translate(-50%,-50%) scale(.1)}12%{opacity:1;transform:translate(-50%,-50%) scale(3.4)}35%{opacity:.9;transform:translate(-50%,-50%) scale(1.5)}100%{opacity:0;transform:translate(-50%,-50%) scale(.03)}}
    @keyframes bomk-word{0%{opacity:0;transform:translate(-50%,-50%) scale(.25) rotate(-9deg)}12%{opacity:1;transform:translate(-50%,-50%) scale(1.12) rotate(3deg)}22%{transform:translate(-50%,-50%) scale(.96) rotate(-2deg)}32%,75%{opacity:1;transform:translate(-50%,-50%) scale(1)}100%{opacity:0;transform:translate(-50%,-58%) scale(1.13)}}
    @keyframes bomk-subtitle{0%,15%{opacity:0;transform:translate(-50%,12px)}28%,78%{opacity:1;transform:translate(-50%,0)}100%{opacity:0}}
    @keyframes bomk-ring{0%{opacity:.95;transform:translate(-50%,-50%) scale(.1);border-width:10px}100%{opacity:0;transform:translate(-50%,-50%) scale(30);border-width:1px}}
    @keyframes bomk-particle{0%{opacity:0;transform:translate(-50%,-50%) scale(.2) rotate(0)}10%{opacity:1}72%{opacity:.9}100%{opacity:0;transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) scale(var(--end,.08)) rotate(var(--rot,540deg))}}
    @keyframes bomk-ray{0%{opacity:0;transform:rotate(var(--a)) scaleX(0)}15%{opacity:1}65%{opacity:.8}100%{opacity:0;transform:rotate(var(--a)) scaleX(1)}}
    @keyframes bomk-mini{0%{opacity:1;transform:translate(-50%,-50%) scale(.2)}30%{opacity:1;transform:translate(-50%,-50%) scale(2.4)}100%{opacity:0;transform:translate(-50%,-50%) scale(.1)}}
    @keyframes bomk-toast{0%{opacity:0;transform:translateY(12px)}12%,78%{opacity:1;transform:translateY(0)}100%{opacity:0;transform:translateY(8px)}}
    @keyframes bomk-note{0%{opacity:0;transform:scale(.5) rotate(-8deg)}15%,70%{opacity:1;transform:scale(1) rotate(2deg)}100%{opacity:0;transform:translateY(-30px) rotate(8deg)}}
    @keyframes bomk-shake{0%,100%{transform:translate(0)}20%{transform:translate(-3px,2px)}40%{transform:translate(3px,-2px)}60%{transform:translate(-2px,-1px)}80%{transform:translate(2px,1px)}}
    @keyframes bomk-jiggle{0%,100%{transform:rotate(0)}25%{transform:rotate(-2deg)}75%{transform:rotate(2deg)}}
    @media(max-width:600px){#bomk-crystal{width:40px;height:50px}.bomk-toast{right:12px;bottom:12px}}
    @media(prefers-reduced-motion:reduce){#bomk-crystal{animation:none}.bomk-active .bomk-particle{animation-duration:1.2s}.bomk-active .bomk-word{animation-duration:2s}}
  `;
  document.head.appendChild(style);

  const crystal = $("button");
  crystal.id = "bomk-crystal";
  crystal.type = "button";
  crystal.setAttribute("aria-label", "Petit cristal rouge mystérieux — Krakabraham");
  crystal.title = "Il a l'air innocent. C'est mauvais signe.";
  crystal.innerHTML = `<svg viewBox="0 0 64 80" aria-hidden="true"><defs><linearGradient id="bomk-gem" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffe0bd"/><stop offset=".2" stop-color="#ff6550"/><stop offset=".58" stop-color="#bd1022"/><stop offset="1" stop-color="#390615"/></linearGradient></defs><path d="M32 3 53 17 60 44 43 74 19 70 4 43 11 17Z" fill="url(#bomk-gem)" stroke="#ff9a79" stroke-width="1.7"/><path d="M32 3 32 40 11 17Z" fill="#fff0d1" opacity=".8"/><path d="M32 3 53 17 32 40Z" fill="#ff8a68" opacity=".66"/><path d="M11 17 32 40 4 43Z" fill="#740b1b" opacity=".7"/><path d="M53 17 60 44 32 40Z" fill="#ef2932" opacity=".8"/><path d="M4 43 32 40 19 70Z" fill="#5c0a18" opacity=".82"/><path d="M32 40 60 44 43 74Z" fill="#991124" opacity=".88"/><path d="M32 40 43 74 19 70Z" fill="#e02a31" opacity=".72"/><path d="M17 20 27 10" stroke="#fff1d9" stroke-width="2.4" stroke-linecap="round"/></svg>`;
  document.body.appendChild(crystal);

  const stage = $("div");
  stage.id = "bomk-stage";
  stage.setAttribute("aria-hidden", "true");
  stage.innerHTML = `<div class="bomk-vignette"></div><div class="bomk-flash"></div><div class="bomk-core"></div><div class="bomk-word">BOM</div><div class="bomk-subtitle"></div>`;
  document.body.appendChild(stage);

  const captions = [
    "Une démonstration parfaitement raisonnable.",
    "Krakabraham décline toute responsabilité.",
    "La matière avait besoin d'un encouragement.",
    "Ceci était un élément décoratif. Était.",
    "Ne touchez pas aux étincelles. Trop tard.",
    "Résultat maîtrisé à 3,7 % près.",
    "Quelqu'un avait demandé un peu d'animation."
  ];
  const explosionNames = ["Supernova", "Phénix", "Spirale", "Pluie de météores", "Éclipse", "Prisme", "Anneaux sismiques", "Chaos confetti", "Rayonnement solaire", "Implosion"];

  let x = 22, y = Math.round(innerHeight * .42), moveTimer = 0;
  let used = false, blastLock = false, lastBlast = 0, lastPrank = 0;
  let lastMove = 0, lastTrick = 0, lastMini = 0, pausedUntil = 0;
  let pointerX = -999, pointerY = -999, trickIndex = -1;
  const cleanups = new Set();

  function later(fn, ms) {
    const id = setTimeout(() => { cleanups.delete(id); fn(); }, ms);
    cleanups.add(id);
    return id;
  }
  function crystalCenter() { return { cx: x + 22, cy: y + 27 }; }
  function place(nx, ny, rotate = rand(-18, 18)) {
    x = clamp(nx, 8, Math.max(8, innerWidth - CONFIG.crystalSize - 10));
    y = clamp(ny, 78, Math.max(78, innerHeight - 75));
    crystal.style.left = `${x}px`;
    crystal.style.top = `${y}px`;
    crystal.style.transform = `rotate(${rotate}deg)`;
  }
  function distance(px, py) {
    const c = crystalCenter();
    return Math.hypot(px - c.cx, py - c.cy);
  }
  function scheduleMove(delay = rand(CONFIG.roamMin, CONFIG.roamMax)) {
    clearTimeout(moveTimer);
    if (!used && !document.hidden) moveTimer = setTimeout(roam, delay);
  }
  function roam() {
    if (used || Date.now() < pausedUntil) return scheduleMove(900);
    let nx = Math.random() < .5 ? rand(12, 90) : innerWidth - rand(65, 115);
    let ny = rand(100, Math.max(120, innerHeight - 100));
    if (distance(pointerX, pointerY) < 200) nx = pointerX < innerWidth / 2 ? innerWidth - rand(65, 115) : rand(12, 90);
    place(nx, ny);
    scheduleMove();
  }
  function toast(message) {
    const el = $("div", "bomk-toast");
    el.textContent = message;
    document.body.appendChild(el);
    later(() => el.remove(), 3400);
  }
  function note(message, px = rand(20, innerWidth - 180), py = rand(90, innerHeight - 100)) {
    const el = $("div", "bomk-floating-note");
    el.textContent = message;
    el.style.left = `${clamp(px, 8, innerWidth - 220)}px`;
    el.style.top = `${clamp(py, 78, innerHeight - 70)}px`;
    document.body.appendChild(el);
    later(() => el.remove(), 2500);
  }
  function miniExplosion(px = x + 22, py = y + 27, scale = 1) {
    if (Date.now() - lastMini < CONFIG.miniExplosionCooldown) return;
    lastMini = Date.now();
    const el = $("div", "bomk-mini");
    el.style.left = `${px}px`;
    el.style.top = `${py}px`;
    el.style.transform = `translate(-50%,-50%) scale(${scale})`;
    document.body.appendChild(el);
    later(() => el.remove(), 900);
    if (Math.random() < .45) note(pick(["PFT !", "TCHAK !", "Petit incident.", "C'était volontaire."]), px + rand(-55, 55), py + rand(-45, 45));
  }
  function stun(ms = 850) {
    pausedUntil = Date.now() + ms;
    crystal.animate([{ transform: "scale(1)" }, { transform: "scale(1.18) rotate(12deg)" }, { transform: "scale(.94) rotate(-9deg)" }, { transform: "scale(1)" }], { duration: 480 });
  }
  function dodge(px, py, urgent = false) {
    if (used || Date.now() < pausedUntil) return;
    const angle = Math.atan2(y + 27 - py, x + 22 - px) + rand(-.65, .65);
    const leap = urgent ? rand(140, 250) : rand(85, 165);
    place(x + Math.cos(angle) * leap, y + Math.sin(angle) * leap, rand(-35, 35));
    crystal.classList.add("bomk-sneak");
    later(() => crystal.classList.remove("bomk-sneak"), 650);
    scheduleMove(rand(3500, 6500));
  }

  // Helpers pour des facéties DOM réversibles.
  function temporaryStyle(el, styles, duration = 1700) {
    if (!el) return;
    const old = {};
    for (const key of Object.keys(styles)) old[key] = el.style[key];
    Object.assign(el.style, styles);
    later(() => { for (const key of Object.keys(old)) el.style[key] = old[key]; }, duration);
  }
  function visibleControls() {
    return [...document.querySelectorAll("button,a[href],[role='button'],input[type='button'],input[type='submit']")]
      .filter(el => !el.closest("#bomk-stage,#bomk-crystal") && el.getClientRects().length && getComputedStyle(el).visibility !== "hidden");
  }
  function trickMoveButton() {
    const candidates = visibleControls().filter(el => !el.dataset.bomkMoving && !el.matches("#maat-prev,#maat-next,#maat-close"));
    if (!candidates.length) return trickToast();
    const el = pick(candidates);
    const oldTransform = el.style.transform;
    const oldTransition = el.style.transition;
    el.dataset.bomkMoving = "1";
    el.style.transition = "transform .28s ease";
    el.style.transform = `${oldTransform} translate(${rand(-22,22)}px,${rand(-14,14)}px) rotate(${rand(-4,4)}deg)`;
    later(() => { el.style.transform = oldTransform; el.style.transition = oldTransition; delete el.dataset.bomkMoving; }, 1250);
    note("Je l'ai juste… réarrangé.", Math.min(innerWidth - 240, el.getBoundingClientRect().left), Math.max(80, el.getBoundingClientRect().top - 34));
  }
  function trickToast() { toast(pick(["Krakabraham vous observe.", "Tout est parfaitement normal.", "Avez-vous essayé de ne pas cliquer ?", "Une petite anomalie de matière. Rien de grave.", "Ce site est désormais 4 % plus explosif."])); }
  function trickText() {
    const candidates = [...document.querySelectorAll("p,h1,h2,h3, .month-number, .calendar-topline-label")]
      .filter(el => el.children.length === 0 && el.textContent.trim() && !el.closest("#bomk-stage"));
    if (!candidates.length) return trickToast();
    const el = pick(candidates), original = el.textContent;
    el.textContent = pick(["BOM.", "Krakabraham est passé par ici.", "Ceci n'était pas dans le plan.", "La gravité est momentanément vexée.", original]);
    later(() => { el.textContent = original; }, 1500);
  }
  function trickHide() {
    const candidates = visibleControls().filter(el => !el.dataset.bomkHidden);
    if (!candidates.length) return trickToast();
    const el = pick(candidates), old = el.style.opacity, oldPointer = el.style.pointerEvents;
    el.dataset.bomkHidden = "1"; el.style.opacity = ".12";
    later(() => { el.style.opacity = old; el.style.pointerEvents = oldPointer; delete el.dataset.bomkHidden; }, 850);
  }
  function trickClone() {
    const candidates = visibleControls().filter(el => el.tagName === "BUTTON" && !el.closest("#bomk-stage"));
    if (!candidates.length) return trickToast();
    const original = pick(candidates), r = original.getBoundingClientRect();
    const clone = original.cloneNode(true);
    clone.removeAttribute("id"); clone.disabled = true; clone.setAttribute("aria-hidden", "true");
    Object.assign(clone.style, { position: "fixed", zIndex: 9995, left: `${r.left + 12}px`, top: `${r.top - 12}px`, opacity: ".55", pointerEvents: "none", transform: "rotate(5deg)", filter: "hue-rotate(100deg)" });
    document.body.appendChild(clone); later(() => clone.remove(), 950);
  }
  function trickPageTint() {
    const old = document.documentElement.style.filter;
    document.documentElement.style.filter = "hue-rotate(18deg) saturate(1.25)";
    later(() => document.documentElement.style.filter = old, 1100);
  }
  function trickShake() {
    const el = document.querySelector("main") || document.body;
    el.classList.add("bomk-shake"); later(() => el.classList.remove("bomk-shake"), 550);
  }
  function trickScroll() {
    const max = Math.max(0, document.documentElement.scrollHeight - innerHeight);
    if (max < 80) return trickToast();
    const old = scrollY;
    window.scrollTo({ top: clamp(old + (Math.random() < .5 ? -1 : 1) * rand(70, 150), 0, max), behavior: reduced ? "auto" : "smooth" });
    later(() => window.scrollTo({ top: old, behavior: reduced ? "auto" : "smooth" }), 850);
  }
  function trickCursorNote() {
    note(pick(["Par ici !", "Non, là !", "Tu m'as vu ?", "Presque !"]), pointerX + 18, pointerY + 18);
  }
  function trickSparkleTrail() {
    for (let i = 0; i < 7; i++) later(() => miniExplosion(x + rand(-55, 55), y + rand(-45, 45), .55), i * 180);
  }
  function trickFakeLoading() {
    const el = $("div", "bomk-toast");
    el.textContent = "Krakabraham réorganise la matière…";
    document.body.appendChild(el);
    later(() => { el.textContent = "Matière réorganisée. Enfin, presque."; }, 900);
    later(() => el.remove(), 2600);
  }
  function trickMirror() {
    const el = document.querySelector("main") || document.body;
    const old = el.style.transform;
    el.style.transformOrigin = "50% 50%";
    el.style.transform = "scaleX(-1)";
    later(() => { el.style.transform = old; }, 520);
  }
  function trickSpotlight() {
    const el = pick(visibleControls());
    if (!el) return trickToast();
    const r = el.getBoundingClientRect();
    const halo = $("div", "bomk-floating-note");
    halo.textContent = "✧";
    Object.assign(halo.style, { left: `${r.left + r.width/2 - 15}px`, top: `${r.top - 32}px`, fontSize: "24px", background: "transparent", border: "0", boxShadow: "none" });
    document.body.appendChild(halo); later(() => halo.remove(), 1400);
  }
  function trickMiniBlast() { miniExplosion(pointerX > 0 ? pointerX : x + 22, pointerY > 0 ? pointerY : y + 27, rand(.8, 1.5)); }
  function trickFakeError() { toast(pick(["Erreur 0xKRAK : trop de matière.", "Alerte : cristal non coopératif.", "Oups. Une étincelle s'est échappée.", "Diagnostic : tout va bien. C'est suspect."])); }
  function trickSwapLabels() {
    const els = visibleControls().filter(el => el.children.length === 0 && el.textContent.trim().length > 1 && el.textContent.trim().length < 24);
    if (els.length < 2) return trickToast();
    const [a,b] = [pick(els), null];
    let other = pick(els); if (other === a) other = els[(els.indexOf(a)+1)%els.length];
    const av = a.textContent, bv = other.textContent;
    a.textContent = bv; other.textContent = av;
    later(() => { a.textContent = av; other.textContent = bv; }, 1250);
  }
  function trickCrystalTeleport() { place(rand(12, innerWidth - 60), rand(90, innerHeight - 90), rand(-70,70)); miniExplosion(x+22,y+27,.7); }
  function trickFakeSleep() {
    const old = crystal.style.opacity;
    crystal.style.opacity = ".22";
    crystal.title = "…zzZ…";
    later(() => { crystal.style.opacity = old || ".94"; crystal.title = "Il a l'air innocent. C'est mauvais signe."; }, 1700);
  }
  function trickConfetti() {
    const colors = ["#fff0bd","#ffb32f","#ff5a20","#d92320","#a66cff"];
    for (let i=0;i<16;i++) {
      const el = $("i");
      Object.assign(el.style, { position:"fixed", zIndex:9994, left:`${rand(0,innerWidth)}px`, top:`${rand(-20,innerHeight*.35)}px`, width:"6px", height:"10px", background:pick(colors), pointerEvents:"none", transform:`rotate(${rand(0,180)}deg)`, transition:`transform 1.4s ease,top 1.4s ease,opacity 1.4s ease` });
      document.body.appendChild(el);
      requestAnimationFrame(() => { el.style.top = `${rand(innerHeight*.5,innerHeight)}px`; el.style.transform = `rotate(${rand(180,900)}deg)`; el.style.opacity = "0"; });
      later(() => el.remove(), 1550);
    }
  }
  function trickReverse() {
    const el = pick(visibleControls());
    if (!el) return trickToast();
    const old = el.style.transform;
    el.style.transform = `${old} rotate(180deg)`;
    later(() => el.style.transform = old, 800);
  }

  // Vingt facéties réellement distinctes, pas vingt variantes d'esquive.
  const tricks = [
    trickMoveButton, trickToast, trickText, trickHide, trickClone,
    trickPageTint, trickShake, trickScroll, trickCursorNote, trickSparkleTrail,
    trickFakeLoading, trickMirror, trickSpotlight, trickMiniBlast, trickFakeError,
    trickSwapLabels, trickCrystalTeleport, trickFakeSleep, trickConfetti, trickReverse
  ];
  function mischief() {
    let next = Math.floor(Math.random() * tricks.length);
    if (tricks.length > 1 && next === trickIndex) next = (next + 1 + Math.floor(Math.random() * (tricks.length - 1))) % tricks.length;
    trickIndex = next;
    try { tricks[next](); } catch (_) { trickToast(); }
  }

  document.addEventListener("pointermove", event => {
    pointerX = event.clientX; pointerY = event.clientY;
    if (used || event.pointerType === "touch") return;
    const now = performance.now();
    if (now - lastMove < 85) return;
    lastMove = now;
    const d = distance(pointerX, pointerY);
    if (d < 52 && Date.now() >= pausedUntil) { stun(900); return; }
    if (d < 190 && Date.now() - lastTrick > 6500 && Math.random() < .13) {
      lastTrick = Date.now(); mischief(); return;
    }
    if (d < 125) dodge(pointerX, pointerY);
  }, { passive: true });

  const clickableSelector = "button,a[href],input[type='button'],input[type='submit'],[role='button'],summary,[data-coming]";
  document.addEventListener("pointerdown", event => {
    if (event.button !== 0 || !event.target.closest(clickableSelector)) return;
    const now = Date.now();
    if (now - lastPrank < CONFIG.prankCooldown || blastLock || Math.random() > CONFIG.clickChance) return;
    lastPrank = now;
    if (used) {
      used = false;
      crystal.classList.remove("bomk-hidden", "bomk-launched");
      crystal.disabled = false;
      crystal.style.visibility = "visible";
      place(rand(12, innerWidth - 60), rand(90, innerHeight - 90));
      scheduleMove(rand(4500, 7000));
    } else {
      const r = event.target.getBoundingClientRect();
      place(clamp(r.left + rand(-55, Math.max(25, r.width + 25)), 8, innerWidth - 58), clamp(r.top - rand(30,75), 82, innerHeight - 75));
      crystal.animate([{filter:"brightness(1)"},{filter:"brightness(2.2)"},{filter:"brightness(1)"}],{duration:500});
      if (Math.random() < .5) later(() => { if (!used) mischief(); }, 300);
    }
  }, true);

  function addParticles(count, mode = "burst", colors = ["#fff0bd","#ffb32f","#ff5a20","#d92320"]) {
    const n = reduced ? Math.min(count, 28) : count;
    for (let i=0;i<n;i++) {
      const p = $("i","bomk-particle");
      let angle, dist;
      if (mode === "rain") { angle = rand(-Math.PI*.95,-Math.PI*.05); dist = rand(150,Math.max(innerWidth,innerHeight)*.8); }
      else if (mode === "spiral") { angle = i*.42 + rand(-.18,.18); dist = 35 + i*rand(5,9); }
      else if (mode === "fountain") { angle = rand(-Math.PI*.9,-Math.PI*.1); dist = rand(110,Math.min(620,innerHeight*.85)); }
      else if (mode === "orbit") { angle = i/n*Math.PI*2; dist = rand(110,Math.min(540,innerWidth*.58)); }
      else { angle = rand(0,Math.PI*2); dist = rand(100,Math.min(700,Math.max(innerWidth,innerHeight)*.75)); }
      let dx = Math.cos(angle)*dist, dy = Math.sin(angle)*dist;
      if (mode === "rain") dy = Math.abs(dy) + rand(100,280);
      if (mode === "fountain") dy = -Math.abs(dy) + rand(25,150);
      p.style.setProperty("--dx",`${dx}px`); p.style.setProperty("--dy",`${dy}px`);
      p.style.setProperty("--s",`${rand(5,mode==="confetti"?18:14)}px`);
      p.style.setProperty("--c",pick(colors));
      p.style.setProperty("--t",`${rand(2.3,3.7)/motionScale}s`);
      p.style.setProperty("--rot",`${rand(-1000,1000)}deg`);
      p.style.setProperty("--end",`${rand(.02,.2)}`);
      p.style.setProperty("--shape",mode==="confetti"?pick(["2px","3px","35%","0"]):"50%");
      p.style.animationDelay = `${rand(0,.22)}s`;
      stage.appendChild(p);
    }
  }
  function addRings(count=3, colors=["#ffe9a8","#ff8a2a","#ef3323"]) {
    for(let i=0;i<count;i++){const r=$("i","bomk-ring");r.style.setProperty("--ring",colors[i%colors.length]);r.style.animationDelay=`${i*.2}s`;stage.appendChild(r);}
  }
  function addRays(count=24) {
    for(let i=0;i<count;i++){const r=$("i","bomk-ray");r.style.setProperty("--a",`${i/count*360+rand(-4,4)}deg`);r.style.setProperty("--len",`${rand(130,Math.max(innerWidth,innerHeight)*.78)}px`);r.style.animationDelay=`${rand(.05,.45)}s`;stage.appendChild(r);}
  }

  const explosions = [
    {name:"Supernova",run(){addRings(5);addRays(36);addParticles(82);}},
    {name:"Phénix",run(){addRings(3,["#fff0a6","#ff9a2e","#ed3826"]);addParticles(76,"fountain",["#fff4c4","#ffd04c","#ff6b24","#e92b20"]);}},
    {name:"Spirale",run(){addRings(3);addParticles(88,"spiral",["#fff4c4","#ffcb46","#ff742b","#e52c35"]);}},
    {name:"Pluie de météores",run(){addRays(22);addParticles(94,"rain",["#fff4d1","#ffd06a","#ff812c","#e52b25"]);}},
    {name:"Éclipse",run(){addRings(6,["#fff0bb","#ffb03c","#e42d25"]);addParticles(68,"orbit");}},
    {name:"Prisme",run(){addRings(6,["#fff1c5","#ffcb53","#ff743f","#f13a5b","#9d5bff"]);addParticles(92,"burst",["#fff1c5","#ffcb53","#ff743f","#f13a5b","#a66cff","#66d9ff"]);}},
    {name:"Anneaux sismiques",run(){addRings(9,["#fff4d0","#ffc04a","#ff792b"]);addParticles(68,"orbit");}},
    {name:"Chaos confetti",run(){addParticles(125,"confetti",["#fff2c4","#ffca4a","#ff7040","#ed3450","#b36cff","#64d9e8"]);addRings(3);}},
    {name:"Rayonnement solaire",run(){addRays(52);addRings(4,["#fffbdc","#ffd35b","#ff762d"]);addParticles(86,"burst",["#fffbdc","#ffe06a","#ff9a2b","#f34220"]);}},
    {name:"Implosion",run(){addRings(5,["#fff1c5","#ffad3b","#ff4b2e"]);addParticles(84,"orbit",["#fff5d7","#ffce5b","#ff7933"]);}}
  ];

  function playSound() {
    if (!CONFIG.sound) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC(), now = ctx.currentTime, master = ctx.createGain();
      master.gain.value = .32; master.connect(ctx.destination);
      const osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = "sawtooth"; osc.frequency.setValueAtTime(105,now); osc.frequency.exponentialRampToValueAtTime(24,now+.75);
      gain.gain.setValueAtTime(.0001,now); gain.gain.exponentialRampToValueAtTime(.42,now+.035); gain.gain.exponentialRampToValueAtTime(.0001,now+1.05);
      osc.connect(gain); gain.connect(master); osc.start(now); osc.stop(now+1.08);
      const len = Math.floor(ctx.sampleRate*.55), buffer = ctx.createBuffer(1,len,ctx.sampleRate), data = buffer.getChannelData(0);
      for(let i=0;i<len;i++) data[i]=(Math.random()*2-1)*(1-i/len);
      const noise=ctx.createBufferSource(), filter=ctx.createBiquadFilter(), ng=ctx.createGain();
      noise.buffer=buffer;filter.type="lowpass";filter.frequency.setValueAtTime(720,now);
      ng.gain.setValueAtTime(.0001,now);ng.gain.exponentialRampToValueAtTime(.27,now+.02);ng.gain.exponentialRampToValueAtTime(.0001,now+.52);
      noise.connect(filter);filter.connect(ng);ng.connect(master);noise.start(now);noise.stop(now+.55);
      later(()=>ctx.close(),1500);
    } catch (_) {}
  }

  function clearStage() {
    stage.classList.remove("bomk-active");
    stage.querySelectorAll(".bomk-particle,.bomk-ring,.bomk-ray").forEach(el=>el.remove());
    stage.style.background = "";
  }
  function explode() {
    if (blastLock || Date.now()-lastBlast<1100) return;
    blastLock = true; lastBlast = Date.now(); used = true; clearTimeout(moveTimer);
    crystal.classList.remove("bomk-sneak");
    crystal.classList.add("bomk-launched");
    crystal.disabled = true;
    later(() => {
      crystal.classList.add("bomk-hidden");
      clearStage(); void stage.offsetWidth;
      const chosen = pick(explosions);
      stage.querySelector(".bomk-word").textContent = "BOM";
      stage.querySelector(".bomk-subtitle").textContent = `${pick(captions)}  ·  ${chosen.name}`;
      stage.style.background = pick([
        "radial-gradient(circle at 50% 47%,#ffb43a66,transparent 62%)",
        "radial-gradient(circle at 50% 47%,#ff4b2e77,transparent 66%)",
        "radial-gradient(circle at 50% 47%,#fff0b966,transparent 58%)",
        "radial-gradient(circle at 50% 47%,#a75cff55,transparent 64%)"
      ]);
      void stage.offsetWidth; stage.classList.add("bomk-active");
      chosen.run(); playSound();
      later(() => { clearStage(); blastLock = false; }, CONFIG.explosionDuration);
    }, 760);
  }

  crystal.addEventListener("click", explode);
  window.addEventListener("resize",()=>{if(!used)place(Math.min(x,innerWidth-58),Math.min(y,innerHeight-75));});
  document.addEventListener("visibilitychange",()=>{if(document.hidden)clearTimeout(moveTimer);else if(!used)scheduleMove(1200);});

  place(x,y);
  scheduleMove(1900);

  window.Bomkrackabraham = Object.freeze({
    explode,
    reappear() {
      used = false; crystal.disabled = false;
      crystal.classList.remove("bomk-hidden","bomk-launched");
      crystal.style.visibility = "visible"; crystal.style.opacity = ".94";
      place(rand(12,innerWidth-60),rand(90,innerHeight-90)); scheduleMove();
    },
    mischief,
    miniExplosion,
    getExplosionNames(){return explosions.map(item=>item.name);},
    getTrickCount(){return tricks.length;}
  });
})();
