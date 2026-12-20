/* 
 * BOMKRACKABRAHAM — Sirius’Maat
 * Petit agent chaotique de Krakabraham.
 * Fichier autonome : chargez-le avec
 * <script src="Bomkrackabraham.js" defer></script>
 *
 * IMPORTANT : retirez d'abord l'ancien système Krakabraham d'Index.html
 * (ancien cristal #krakCrystal, #krakBlast et son ancien script).
 * Ce fichier crée ses propres éléments et ne dépend d'aucun HTML existant.
 */
(() => {
  "use strict";

  if (window.__BOM_KRACKABRAHAM__) return;
  window.__BOM_KRACKABRAHAM__ = true;

  const CONFIG = {
    clickChance: 0.10,             // 10 % à l'approche d'un clic sur un contrôle
    prankCooldown: 14000,
    roamMin: 3600,
    roamMax: 7600,
    reducedMotionScale: 0.45,
    sound: true,
    crystalSize: 48
  };

  const rand = (min, max) => Math.random() * (max - min) + min;
  const pick = array => array[Math.floor(Math.random() * array.length)];
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  const motion = prefersReduced ? CONFIG.reducedMotionScale : 1;

  const style = document.createElement("style");
  style.id = "bom-krackabraham-style";
  style.textContent = `
    #bomk-crystal{
      --bomk-red:#ef382d;
      position:fixed;left:0;top:0;z-index:72;
      width:${CONFIG.crystalSize}px;height:${Math.round(CONFIG.crystalSize*1.25)}px;
      padding:0;border:0;background:transparent;cursor:pointer;
      opacity:.91;pointer-events:auto;touch-action:manipulation;
      filter:drop-shadow(0 0 7px #ff342d99) drop-shadow(0 0 17px #b80c2780);
      transform:translate3d(20px,42vh,0) rotate(-8deg);
      transition:left .72s cubic-bezier(.16,.82,.18,1),top .72s cubic-bezier(.16,.82,.18,1),
        filter .2s,opacity .2s;
      animation:bomk-float 3.4s ease-in-out infinite;
      -webkit-tap-highlight-color:transparent;
    }
    #bomk-crystal:hover,#bomk-crystal:focus-visible{
      opacity:1;filter:drop-shadow(0 0 12px #ff5a3d) drop-shadow(0 0 26px #ff241c);
      outline:none;
    }
    #bomk-crystal svg{width:100%;height:100%;display:block;overflow:visible}
    #bomk-crystal.bomk-sneak{filter:drop-shadow(0 0 18px #ffb13b) brightness(1.3)}
    #bomk-crystal.bomk-stun{animation:bomk-stun .5s ease-in-out}
    #bomk-crystal.bomk-taunt:after{
      content:"";position:absolute;inset:-8px;border:1px solid #ffb64a99;
      border-radius:50%;animation:bomk-taunt .8s ease-out forwards;
    }
    #bomk-crystal.bomk-vanish{opacity:0;pointer-events:none;visibility:hidden}
    #bomk-crystal.bomk-launch{animation:bomk-launch .95s cubic-bezier(.2,.8,.2,1) forwards}
    #bomk-stage{
      position:fixed;inset:0;z-index:9998;pointer-events:none;overflow:hidden;
      opacity:0;visibility:hidden;isolation:isolate;
    }
    #bomk-stage.bomk-active{opacity:1;visibility:visible}
    #bomk-stage *{box-sizing:border-box}
    .bomk-flash{position:absolute;inset:0;opacity:0;mix-blend-mode:screen}
    .bomk-active .bomk-flash{animation:bomk-screenflash 1.05s ease-out forwards}
    .bomk-core{
      position:absolute;left:50%;top:47%;width:12px;height:12px;border-radius:50%;
      transform:translate(-50%,-50%);opacity:0;background:#fff4c8;
      box-shadow:0 0 18px 9px #fff0b0,0 0 65px 32px #ff6a1c,0 0 140px 70px #e52317;
    }
    .bomk-active .bomk-core{animation:bomk-core .85s cubic-bezier(.1,.75,.15,1) forwards}
    .bomk-word{
      position:absolute;left:50%;top:47%;z-index:20;white-space:nowrap;
      transform:translate(-50%,-50%) scale(.2) rotate(-8deg);
      color:#fff1c9;font:900 clamp(38px,10vw,112px)/.95 Impact,"Arial Black",sans-serif;
      letter-spacing:.08em;text-align:center;
      -webkit-text-stroke:1px #ffb04b;
      text-shadow:0 0 5px #fff,0 0 18px #ffb52e,0 0 38px #ff4017,0 8px 2px #5c0b13;
      opacity:0;
    }
    .bomk-active .bomk-word{animation:bomk-word 1.6s cubic-bezier(.12,.8,.18,1) forwards}
    .bomk-ring{
      position:absolute;left:50%;top:47%;width:20px;height:20px;border-radius:50%;
      border:3px solid var(--ring,#ffb13b);transform:translate(-50%,-50%) scale(.1);
      opacity:0;box-shadow:0 0 20px var(--ring,#ffb13b),inset 0 0 12px var(--ring,#ffb13b);
    }
    .bomk-active .bomk-ring{animation:bomk-ring 1.35s cubic-bezier(.08,.65,.15,1) forwards}
    .bomk-particle{
      position:absolute;left:50%;top:47%;width:var(--s,9px);height:var(--s,9px);
      opacity:0;background:var(--c,#ff7a24);border-radius:var(--shape,50%);
      box-shadow:0 0 12px var(--c,#ff7a24),0 0 25px #ff401b99;
      transform:translate(-50%,-50%) scale(.2) rotate(0);
    }
    .bomk-active .bomk-particle{animation:bomk-particle var(--t,1.2s) cubic-bezier(.12,.7,.2,1) forwards}
    .bomk-ray{
      position:absolute;left:50%;top:47%;height:2px;width:var(--len,200px);
      transform-origin:0 50%;transform:rotate(var(--a,0deg)) scaleX(0);
      background:linear-gradient(90deg,#fffbd7,#ffb02c,#f52c1d00);
      filter:drop-shadow(0 0 5px #ff8b2c);opacity:0;
    }
    .bomk-active .bomk-ray{animation:bomk-ray .85s ease-out forwards}
    .bomk-ghost{
      position:absolute;left:50%;top:47%;width:var(--w,120px);height:var(--h,120px);
      border:2px solid var(--c,#ff9b36);border-radius:50%;
      transform:translate(-50%,-50%) scale(.1);opacity:0;
      box-shadow:0 0 22px var(--c,#ff9b36),inset 0 0 18px #ff8a2b55;
    }
    .bomk-active .bomk-ghost{animation:bomk-ghost 1.6s ease-out forwards}
    .bomk-caption{
      position:absolute;left:50%;top:calc(47% + 78px);transform:translateX(-50%);
      color:#ffe9bd;font:600 10px/1.4 system-ui,sans-serif;letter-spacing:.24em;
      text-transform:uppercase;text-shadow:0 2px 8px #000;opacity:0;
    }
    .bomk-active .bomk-caption{animation:bomk-caption 2.2s ease-out forwards}
    @keyframes bomk-float{0%,100%{margin-top:0}50%{margin-top:-9px}}
    @keyframes bomk-stun{0%,100%{transform:scale(1)}30%{transform:scale(1.18) rotate(12deg)}65%{transform:scale(.94) rotate(-9deg)}}
    @keyframes bomk-taunt{0%{transform:scale(.3);opacity:.9}100%{transform:scale(1.7);opacity:0}}
    @keyframes bomk-launch{0%{opacity:1;transform:scale(1) rotate(0)}100%{opacity:0;transform:translateY(-45vh) scale(.1) rotate(900deg)}}
    @keyframes bomk-screenflash{0%{opacity:0}8%{opacity:.95}23%{opacity:.28}100%{opacity:0}}
    @keyframes bomk-core{0%{opacity:0;transform:translate(-50%,-50%) scale(.1)}18%{opacity:1;transform:translate(-50%,-50%) scale(3.2)}100%{opacity:0;transform:translate(-50%,-50%) scale(.05)}}
    @keyframes bomk-word{0%{opacity:0;transform:translate(-50%,-50%) scale(.2) rotate(-9deg)}16%{opacity:1;transform:translate(-50%,-50%) scale(1.13) rotate(3deg)}32%{transform:translate(-50%,-50%) scale(.94) rotate(-2deg)}58%{opacity:1;transform:translate(-50%,-50%) scale(1)}100%{opacity:0;transform:translate(-50%,-58%) scale(1.16)}}
    @keyframes bomk-ring{0%{opacity:1;transform:translate(-50%,-50%) scale(.1);border-width:9px}100%{opacity:0;transform:translate(-50%,-50%) scale(24);border-width:1px}}
    @keyframes bomk-particle{0%{opacity:0;transform:translate(-50%,-50%) scale(.2) rotate(0)}12%{opacity:1}100%{opacity:0;transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) scale(var(--end,.08)) rotate(var(--rot,540deg))}}
    @keyframes bomk-ray{0%{opacity:0;transform:rotate(var(--a)) scaleX(0)}18%{opacity:1}100%{opacity:0;transform:rotate(var(--a)) scaleX(1)}}
    @keyframes bomk-ghost{0%{opacity:.9;transform:translate(-50%,-50%) scale(.1) rotate(0)}100%{opacity:0;transform:translate(-50%,-50%) scale(3.8) rotate(100deg)}}
    @keyframes bomk-caption{0%,12%{opacity:0;transform:translate(-50%,8px)}25%,70%{opacity:.9;transform:translate(-50%,0)}100%{opacity:0}}
    @media(max-width:600px){#bomk-crystal{width:40px;height:50px}.bomk-caption{font-size:8px;letter-spacing:.16em}}
    @media(prefers-reduced-motion:reduce){
      #bomk-crystal{animation:none}
      .bomk-active .bomk-particle{animation-duration:.55s}
    }
  `;
  document.head.appendChild(style);

  const crystal = document.createElement("button");
  crystal.id = "bomk-crystal";
  crystal.type = "button";
  crystal.setAttribute("aria-label", "Petit cristal rouge mystérieux — Krakabraham");
  crystal.title = "Il a l'air innocent. C'est mauvais signe.";
  crystal.innerHTML = `
    <svg viewBox="0 0 64 80" aria-hidden="true">
      <defs>
        <linearGradient id="bomk-gem" x1="0" y1="0" x2="1" y2="1">
          <stop stop-color="#ffe0bd"/><stop offset=".2" stop-color="#ff6550"/>
          <stop offset=".58" stop-color="#bd1022"/><stop offset="1" stop-color="#390615"/>
        </linearGradient>
        <linearGradient id="bomk-facet" x1="0" y1="0" x2="1" y2="1">
          <stop stop-color="#fff0d1" stop-opacity=".95"/><stop offset="1" stop-color="#ff4938" stop-opacity=".04"/>
        </linearGradient>
      </defs>
      <path d="M32 3 53 17 60 44 43 74 19 70 4 43 11 17Z" fill="url(#bomk-gem)" stroke="#ff9a79" stroke-width="1.7"/>
      <path d="M32 3 32 40 11 17Z" fill="url(#bomk-facet)"/>
      <path d="M32 3 53 17 32 40Z" fill="#ff8a68" opacity=".66"/>
      <path d="M11 17 32 40 4 43Z" fill="#740b1b" opacity=".7"/>
      <path d="M53 17 60 44 32 40Z" fill="#ef2932" opacity=".8"/>
      <path d="M4 43 32 40 19 70Z" fill="#5c0a18" opacity=".82"/>
      <path d="M32 40 60 44 43 74Z" fill="#991124" opacity=".88"/>
      <path d="M32 40 43 74 19 70Z" fill="#e02a31" opacity=".72"/>
      <path d="M17 20 27 10" stroke="#fff1d9" stroke-width="2.4" stroke-linecap="round" opacity=".9"/>
    </svg>`;
  document.body.appendChild(crystal);

  const stage = document.createElement("div");
  stage.id = "bomk-stage";
  stage.setAttribute("aria-hidden", "true");
  stage.innerHTML = `<div class="bomk-flash"></div><div class="bomk-core"></div><div class="bomk-word">BOM</div><div class="bomk-caption"></div>`;
  document.body.appendChild(stage);

  const captions = [
    "Une petite démonstration de retenue.",
    "Krakabraham décline toute responsabilité.",
    "C'était probablement un bouton important.",
    "La matière avait besoin d'un encouragement.",
    "Ne touchez pas aux étincelles. Enfin… trop tard.",
    "Un résultat parfaitement maîtrisé. À peu près."
  ];

  const explosionNames = [
    "Supernova", "Phénix", "Spirale", "Pluie de météores", "Éclipse",
    "Prisme", "Anneaux sismiques", "Chaos confetti", "Rayonnement solaire", "Implosion"
  ];

  let x = 22, y = Math.round(innerHeight * .42), timer = 0, used = false;
  let lastMove = 0, lastPrank = 0, lastTrick = 0, pausedUntil = 0, dodgeCount = 0;
  let pointerX = -999, pointerY = -999, blastLock = false, lastBlast = 0;

  const crystalRect = () => ({cx:x + 22, cy:y + 27});
  function place(nx, ny, rotate = rand(-18,18)) {
    const maxX = Math.max(8, innerWidth - CONFIG.crystalSize - 10);
    const maxY = Math.max(78, innerHeight - 75);
    x = clamp(nx, 8, maxX); y = clamp(ny, 78, maxY);
    crystal.style.left = `${x}px`; crystal.style.top = `${y}px`;
    crystal.style.transform = `rotate(${rotate}deg)`;
  }
  function distance(px, py) {
    const c = crystalRect();
    return Math.hypot(px-c.cx, py-c.cy);
  }
  function scheduleMove(delay = rand(CONFIG.roamMin, CONFIG.roamMax)) {
    clearTimeout(timer);
    if (!used) timer = setTimeout(roam, delay);
  }
  function roam() {
    if (used || Date.now() < pausedUntil) return scheduleMove(700);
    const side = Math.random();
    let nx = side < .5 ? rand(12,75) : innerWidth - rand(55,105);
    let ny = rand(95, Math.max(120, innerHeight - 95));
    if (distance(pointerX,pointerY) < 200) {
      nx = pointerX < innerWidth/2 ? innerWidth-rand(60,105) : rand(12,75);
      ny = rand(100, Math.max(120,innerHeight-100));
    }
    place(nx,ny);
    scheduleMove();
  }
  function stun(ms = 850) {
    pausedUntil = Date.now()+ms;
    crystal.classList.remove("bomk-stun");
    void crystal.offsetWidth;
    crystal.classList.add("bomk-stun");
    setTimeout(()=>crystal.classList.remove("bomk-stun"),600);
  }
  function dodge(px,py,urgent = false) {
    if (used || Date.now()<pausedUntil) return;
    const angle = Math.atan2(y+27-py,x+22-px)+rand(-.55,.55);
    const leap = urgent ? rand(120,235) : rand(75,165);
    let nx=x+Math.cos(angle)*leap, ny=y+Math.sin(angle)*leap;
    if (nx<18 || nx>innerWidth-65) nx = nx<innerWidth/2 ? innerWidth-rand(55,100) : rand(12,65);
    if (ny<88 || ny>innerHeight-80) ny=rand(95,Math.max(110,innerHeight-100));
    crystal.classList.add("bomk-sneak");
    place(nx,ny,rand(-35,35));
    setTimeout(()=>crystal.classList.remove("bomk-sneak"),500);
    if (++dodgeCount>=4 && Math.random()<.35) { dodgeCount=0; stun(950); }
    scheduleMove(rand(3200,6200));
  }

  // Les petites manigances : chacune est tirée au hasard, sans rendre le cristal impossible à attraper.
  const tricks = [
    () => { // 1 — faux départ
      crystal.classList.add("bomk-taunt"); place(x+rand(-18,18),y+rand(-12,12),rand(-50,50));
      setTimeout(()=>crystal.classList.remove("bomk-taunt"),900);
    },
    () => { // 2 — bond de côté
      dodge(pointerX,pointerY,true);
    },
    () => { // 3 — arrêt théâtral
      stun(1500); crystal.title="…Quoi ? Tu t'attendais à quoi ?";
    },
    () => { // 4 — petit tour sur lui-même
      crystal.style.transition="transform .65s cubic-bezier(.2,.8,.2,1)";
      crystal.style.transform="rotate(720deg) scale(1.12)";
      setTimeout(()=>{crystal.style.transition="";place(x,y,rand(-20,20));},680);
    },
    () => { // 5 — disparition éclair
      crystal.style.opacity="0";
      setTimeout(()=>{place(rand(12,innerWidth-60),rand(90,innerHeight-90));crystal.style.opacity=".92";},420);
    },
    () => { // 6 — approche puis recul
      const tx=pointerX, ty=pointerY;
      place(clamp(tx+rand(-70,70),10,innerWidth-60),clamp(ty+rand(45,90),85,innerHeight-70));
      setTimeout(()=>dodge(tx,ty,true),260);
    },
    () => { // 7 — vibration insolente
      crystal.animate([{translate:"0 0"},{translate:"-5px 2px"},{translate:"5px -2px"},{translate:"0 0"}],{duration:380,iterations:3});
    },
    () => { // 8 — changement de rive
      place(pointerX<innerWidth/2?innerWidth-rand(65,110):rand(12,65),rand(100,innerHeight-90));
    },
    () => { // 9 — pose de star
      stun(1200); crystal.style.filter="drop-shadow(0 0 18px #ffda75) brightness(1.5)";
      setTimeout(()=>crystal.style.filter="",900);
    },
    () => { // 10 — petit saut vertical
      crystal.animate([{transform:"translateY(0) scale(1)"},{transform:"translateY(-42px) scale(1.12)"},{transform:"translateY(0) scale(1)"}],{duration:520,easing:"cubic-bezier(.2,.8,.2,1)"});
    },
    () => { // 11 — feinte de direction
      const oldX=x,oldY=y; place(clamp(x+rand(-110,110),8,innerWidth-60),clamp(y+rand(-75,75),85,innerHeight-75));
      setTimeout(()=>{if(!used)place(oldX,oldY,rand(-30,30));},380);
    },
    () => { // 12 — rebond contre un bord imaginaire
      place(x<innerWidth/2?innerWidth-rand(65,100):rand(12,65),clamp(y+rand(-140,140),90,innerHeight-80),rand(-65,65));
    },
    () => { // 13 — clin d'œil lumineux
      crystal.style.filter="drop-shadow(0 0 28px #ffcf68) brightness(1.8)";
      setTimeout(()=>crystal.style.filter="",360);
    },
    () => { // 14 — mini-ellipse
      crystal.animate([{transform:"rotate(0) scale(1)"},{transform:"rotate(180deg) scale(.65)"},{transform:"rotate(360deg) scale(1)"}],{duration:620,easing:"ease-in-out"});
    },
    () => { // 15 — hésitation
      place(x+rand(-7,7),y+rand(-7,7)); setTimeout(()=>dodge(pointerX,pointerY,true),500);
    },
    () => { // 16 — faux assoupissement
      stun(1800); crystal.style.opacity=".55";
      setTimeout(()=>crystal.style.opacity=".92",1300);
    },
    () => { // 17 — ricochet diagonal
      const sx=x,sy=y; place(clamp(x+(Math.random()<.5?1:-1)*150,8,innerWidth-60),clamp(y+rand(-120,120),85,innerHeight-75));
      setTimeout(()=>{if(!used)place(clamp(sx+rand(-45,45),8,innerWidth-60),clamp(sy+rand(-45,45),85,innerHeight-75));},420);
    },
    () => { // 18 — sursaut
      crystal.animate([{transform:"scale(1)"},{transform:"scale(1.3) rotate(15deg)"},{transform:"scale(.9) rotate(-12deg)"},{transform:"scale(1)"}],{duration:440});
    },
    () => { // 19 — déplacement minuscule mais vexant
      place(x+(pointerX<x?24:-24),y+rand(-10,10),rand(-20,20));
    },
    () => { // 20 — pause de défi
      stun(2100); crystal.title="Allez. Cette fois, tu peux y arriver.";
    }
  ];
  function mischief() { pick(tricks)(); }

  document.addEventListener("pointermove", event => {
    pointerX=event.clientX; pointerY=event.clientY;
    if (used || event.pointerType==="touch") return;
    const now=performance.now();
    if(now-lastMove<70)return;
    lastMove=now;
    const d=distance(pointerX,pointerY);
    if(d<54 && Date.now()>=pausedUntil) { stun(1050); return; }
    if(d<185 && Date.now()-lastTrick>6200 && Math.random()<.16) {
      lastTrick=Date.now(); mischief(); return;
    }
    if(d<132) dodge(pointerX,pointerY);
  },{passive:true});

  // 10 % de chance de faire réapparaître le cristal au moment où le visiteur va cliquer.
  // L'événement est observé en capture, mais jamais annulé : le bouton fonctionne normalement.
  const clickableSelector = [
    "button","a[href]","input[type='button']","input[type='submit']",
    "[role='button']","summary","[data-coming]"
  ].join(",");
  document.addEventListener("pointerdown", event => {
    if (event.button!==0 || !event.target.closest(clickableSelector)) return;
    const now=Date.now();
    if(now-lastPrank<CONFIG.prankCooldown || blastLock || Math.random()>CONFIG.clickChance) return;
    lastPrank=now;
    if(used) {
      used=false;
      crystal.classList.remove("bomk-vanish","bomk-launch");
      crystal.disabled=false;
      crystal.setAttribute("aria-hidden","false");
      crystal.style.visibility="visible";
      crystal.style.opacity=".96";
      place(rand(12,innerWidth-60),rand(90,innerHeight-90),rand(-25,25));
      crystal.classList.add("bomk-taunt");
      setTimeout(()=>crystal.classList.remove("bomk-taunt"),900);
      scheduleMove(rand(4500,7000));
    } else {
      const r=event.target.getBoundingClientRect();
      const nearX=clamp(r.left+rand(-58,Math.max(30,r.width+30)),8,innerWidth-58);
      const nearY=clamp(r.top+rand(-78,-28),82,innerHeight-75);
      place(nearX,nearY,rand(-28,28));
      crystal.classList.add("bomk-taunt");
      setTimeout(()=>crystal.classList.remove("bomk-taunt"),900);
      if(Math.random()<.58) setTimeout(()=>{if(!used)dodge(pointerX,pointerY,true);},220);
      if(Math.random()<.34) setTimeout(()=>{if(!used)mischief();},520);
    }
  },true);

  function addParticles(count, mode="burst", colors=["#fff0bd","#ffb32f","#ff5a20","#d92320"]) {
    const safeCount = prefersReduced ? Math.min(count,24) : count;
    for(let i=0;i<safeCount;i++){
      const p=document.createElement("i"); p.className="bomk-particle";
      let angle, dist, dx, dy, size, shape="50%";
      if(mode==="rain") { angle=rand(-Math.PI*.95,-Math.PI*.05); dist=rand(130,Math.max(innerWidth,innerHeight)*.78); }
      else if(mode==="spiral") { angle=i*.42+rand(-.18,.18); dist=30+i*rand(5,9); }
      else if(mode==="fountain") { angle=rand(-Math.PI*.9,-Math.PI*.1); dist=rand(100,Math.min(560,innerHeight*.8)); }
      else if(mode==="orbit") { angle=i/safeCount*Math.PI*2; dist=rand(100,Math.min(520,innerWidth*.55)); }
      else { angle=rand(0,Math.PI*2); dist=rand(90,Math.min(620,Math.max(innerWidth,innerHeight)*.72)); }
      dx=Math.cos(angle)*dist; dy=Math.sin(angle)*dist;
      if(mode==="rain")dy=Math.abs(dy)+rand(80,260);
      if(mode==="fountain")dy=-Math.abs(dy)+rand(30,160);
      size=rand(4,mode==="confetti"?17:13);
      if(mode==="confetti")shape=pick(["2px","3px","35%","0"]);
      p.style.setProperty("--dx",`${dx}px`);p.style.setProperty("--dy",`${dy}px`);
      p.style.setProperty("--s",`${size}px`);p.style.setProperty("--c",pick(colors));
      p.style.setProperty("--t",`${rand(.75,1.8)/motion}s`);
      p.style.setProperty("--rot",`${rand(-900,900)}deg`);
      p.style.setProperty("--end",`${rand(.02,.22)}`);
      p.style.setProperty("--shape",shape);
      stage.appendChild(p);
    }
  }
  function addRings(count=3, colors=["#ffe9a8","#ff8a2a","#ef3323"]) {
    for(let i=0;i<count;i++){
      const ring=document.createElement("i");ring.className="bomk-ring";
      ring.style.setProperty("--ring",colors[i%colors.length]);
      ring.style.animationDelay=`${i*.12}s`;
      stage.appendChild(ring);
    }
  }
  function addGhosts(count=3,colors=["#ffdb83","#ff7a2b","#ff3c2b"]) {
    for(let i=0;i<count;i++){
      const g=document.createElement("i");g.className="bomk-ghost";
      g.style.setProperty("--c",colors[i%colors.length]);
      g.style.setProperty("--w",`${rand(90,260)}px`);
      g.style.setProperty("--h",`${rand(90,260)}px`);
      g.style.animationDelay=`${i*.16}s`;stage.appendChild(g);
    }
  }
  function addRays(count=24) {
    for(let i=0;i<count;i++){
      const ray=document.createElement("i");ray.className="bomk-ray";
      ray.style.setProperty("--a",`${i/count*360+rand(-4,4)}deg`);
      ray.style.setProperty("--len",`${rand(100,Math.max(innerWidth,innerHeight)*.72)}px`);
      ray.style.animationDelay=`${rand(0,.22)}s`;stage.appendChild(ray);
    }
  }

  // Dix signatures d'explosion. Chaque déclenchement ne joue qu'une seule mise en scène.
  const explosions = [
    {name:"Supernova",run(){addRings(4);addRays(32);addParticles(76);}},
    {name:"Phénix",run(){addGhosts(4,["#fff0a6","#ff9a2e","#ed3826"]);addParticles(64,"fountain",["#fff4c4","#ffd04c","#ff6b24","#e92b20"]);}},
    {name:"Spirale",run(){addGhosts(3);addParticles(72,"spiral",["#fff4c4","#ffcb46","#ff742b","#e52c35"]);}},
    {name:"Pluie de météores",run(){addRays(16);addParticles(84,"rain",["#fff4d1","#ffd06a","#ff812c","#e52b25"]);}},
    {name:"Éclipse",run(){addGhosts(5,["#fff0bb","#ffb03c","#e42d25"]);addRings(2,["#fff1c5","#f04426"]);addParticles(50,"orbit");}},
    {name:"Prisme",run(){addRings(5,["#fff1c5","#ffcb53","#ff743f","#f13a5b","#9d5bff"]);addParticles(82,"burst",["#fff1c5","#ffcb53","#ff743f","#f13a5b","#a66cff","#66d9ff"]);}},
    {name:"Anneaux sismiques",run(){addRings(7,["#fff4d0","#ffc04a","#ff792b"]);addParticles(58,"orbit",["#fff2c7","#ffb32f","#f34a24"]);}},
    {name:"Chaos confetti",run(){addParticles(112,"confetti",["#fff2c4","#ffca4a","#ff7040","#ed3450","#b36cff","#64d9e8"]);addRings(2);}},
    {name:"Rayonnement solaire",run(){addRays(48);addRings(3,["#fffbdc","#ffd35b","#ff762d"]);addParticles(72,"burst",["#fffbdc","#ffe06a","#ff9a2b","#f34220"]);}},
    {name:"Implosion",run(){addGhosts(4,["#fff1c5","#ffad3b","#ff4b2e"]);addRings(2);addParticles(70,"orbit",["#fff5d7","#ffce5b","#ff7933"]);}}
  ];

  function playSound() {
    if(!CONFIG.sound)return;
    try{
      const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
      const ctx=new AC(),now=ctx.currentTime;
      const master=ctx.createGain();master.gain.value=.42;master.connect(ctx.destination);
      const boom=ctx.createOscillator(),boomGain=ctx.createGain();
      boom.type="sawtooth";boom.frequency.setValueAtTime(115,now);
      boom.frequency.exponentialRampToValueAtTime(27,now+.58);
      boomGain.gain.setValueAtTime(.0001,now);boomGain.gain.exponentialRampToValueAtTime(.5,now+.025);
      boomGain.gain.exponentialRampToValueAtTime(.0001,now+.7);
      boom.connect(boomGain);boomGain.connect(master);boom.start(now);boom.stop(now+.72);
      const len=Math.floor(ctx.sampleRate*.42),buffer=ctx.createBuffer(1,len,ctx.sampleRate),data=buffer.getChannelData(0);
      for(let i=0;i<len;i++)data[i]=(Math.random()*2-1)*(1-i/len);
      const noise=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),ng=ctx.createGain();
      noise.buffer=buffer;filter.type="lowpass";filter.frequency.setValueAtTime(680,now);
      ng.gain.setValueAtTime(.0001,now);ng.gain.exponentialRampToValueAtTime(.34,now+.012);
      ng.gain.exponentialRampToValueAtTime(.0001,now+.4);
      noise.connect(filter);filter.connect(ng);ng.connect(master);noise.start(now);noise.stop(now+.42);
      setTimeout(()=>ctx.close(),1200);
    }catch(_){/* Le spectacle reste muet si l'audio est indisponible. */}
  }

  function explode() {
    if(blastLock || Date.now()-lastBlast<900)return;
    blastLock=true;lastBlast=Date.now();used=true;clearTimeout(timer);
    crystal.classList.remove("bomk-sneak","bomk-stun","bomk-taunt");
    crystal.classList.add("bomk-launch");
    crystal.disabled=true;
    setTimeout(()=>{
      crystal.classList.add("bomk-vanish");
      stage.querySelectorAll(".bomk-particle,.bomk-ring,.bomk-ray,.bomk-ghost").forEach(n=>n.remove());
      stage.classList.remove("bomk-active");void stage.offsetWidth;
      const chosen=pick(explosions);
      stage.querySelector(".bomk-word").textContent="BOM";
      stage.querySelector(".bomk-caption").textContent=pick(captions)+`  ·  ${chosen.name}`;
      stage.style.background=pick([
        "radial-gradient(circle at 50% 47%,#ffb43a55,transparent 58%)",
        "radial-gradient(circle at 50% 47%,#ff4b2e66,transparent 62%)",
        "radial-gradient(circle at 50% 47%,#fff0b955,transparent 54%)",
        "radial-gradient(circle at 50% 47%,#a75cff44,transparent 60%)"
      ]);
      void stage.offsetWidth;stage.classList.add("bomk-active");
      chosen.run();playSound();
      setTimeout(()=>{
        stage.classList.remove("bomk-active");stage.style.background="";
        stage.querySelectorAll(".bomk-particle,.bomk-ring,.bomk-ray,.bomk-ghost").forEach(n=>n.remove());
        blastLock=false;
      },2400);
    },780);
  }

  crystal.addEventListener("click",explode);
  crystal.addEventListener("keydown",event=>{
    if(event.key==="Enter"||event.key===" "){event.preventDefault();explode();}
  });
  window.addEventListener("resize",()=>{if(!used)place(Math.min(x,innerWidth-58),Math.min(y,innerHeight-75));});
  document.addEventListener("visibilitychange",()=>{if(document.hidden)clearTimeout(timer);else if(!used)scheduleMove(1200);});

  place(x,y);
  scheduleMove(1900);

  // L'objet public permet, si besoin, de tester une explosion depuis la console.
  window.Bomkrackabraham = Object.freeze({
    explode,
    reappear(){
      used=false;crystal.disabled=false;crystal.classList.remove("bomk-vanish","bomk-launch");
      crystal.style.visibility="visible";crystal.style.opacity=".92";
      place(rand(12,innerWidth-60),rand(90,innerHeight-90));scheduleMove();
    },
    getExplosionNames(){return explosions.map(item=>item.name);}
  });
})();
