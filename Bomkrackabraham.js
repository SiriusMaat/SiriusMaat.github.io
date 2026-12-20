/*
 * BOM KRACKABRAHAM — Sirius’Maat
 * Agent autonome de Krakabraham.
 *
 * Installation : import "./Bomkrackabraham.js";
 * Le module se lance seul. Aucun framework, aucune dépendance.
 *
 * Personnalité :
 * - Krakabraham est un compagnon amusant, chaleureux et facétieux.
 * - Il possède toujours un tour ou une astuce dans sa poche.
 * - Il ne cherche jamais à gêner le visiteur.
 * - Il ne modifie jamais le contenu du site.
 *
 * Navigation :
 * - Aucun blocage du défilement.
 * - Aucun écouteur global sur les clics.
 * - Aucun déplacement des boutons, liens ou textes.
 * - Aucun effet appliqué à main, body ou aux sections.
 * - Aucun élément plein écran.
 * - Le cristal reste dans un coin de l'écran.
 *
 * Facéties :
 * - Petites animations personnelles du cristal.
 * - Étincelles et mini-effets localisés.
 * - Répliques humoristiques occasionnelles.
 * - Les interactions automatiques sont rares et discrètes.
 * - Le visiteur peut déclencher une facétie en cliquant sur le cristal.
 */
(() => {
  "use strict";

  if (window.__BOM_KRACKABRAHAM__) return;
  window.__BOM_KRACKABRAHAM__ = true;

  // ------------------------------------------------------------
  // CONFIGURATION
  // ------------------------------------------------------------

  const CONFIG = {
    crystalSize: 42,

    // Délai entre deux petites facéties automatiques.
    idleTrickMin: 45000,
    idleTrickMax: 85000,

    // Durée des petites animations.
    messageDuration: 3200,
    sparkDuration: 1000,

    // Probabilité qu'une facétie automatique se produise.
    idleTrickChance: 0.65,

    reducedMotion:
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false
  };

  const rand = (min, max) => Math.random() * (max - min) + min;

  const pick = array =>
    array[Math.floor(Math.random() * array.length)];

  const clamp = (value, min, max) =>
    Math.max(min, Math.min(max, value));

  const $ = (tag, className) => {
    const element = document.createElement(tag);

    if (className) {
      element.className = className;
    }

    return element;
  };

  // ------------------------------------------------------------
  // STYLE
  // ------------------------------------------------------------

  const style = $("style");
  style.id = "bomk-agent-style";

  style.textContent = `
    #bomk-crystal {
      position: fixed;
      right: 22px;
      bottom: 24px;
      z-index: 50;

      width: ${CONFIG.crystalSize}px;
      height: ${Math.round(CONFIG.crystalSize * 1.25)}px;

      padding: 0;
      margin: 0;
      border: 0;
      outline: 0;
      background: transparent;

      cursor: pointer;
      opacity: .82;

      touch-action: manipulation;
      -webkit-tap-highlight-color: transparent;

      filter:
        drop-shadow(0 0 5px #ff342d)
        drop-shadow(0 0 12px #b80c27);

      transition:
        opacity .25s ease,
        filter .25s ease;

      animation: bomk-float 4.5s ease-in-out infinite;
    }

    #bomk-crystal:hover {
      opacity: 1;

      filter:
        drop-shadow(0 0 9px #ff9b54)
        drop-shadow(0 0 19px #ff241c);
    }

    #bomk-crystal:focus,
    #bomk-crystal:focus-visible {
      outline: 2px solid #ff9b54;
      outline-offset: 5px;
      border-radius: 4px;
    }

    #bomk-crystal svg {
      display: block;
      width: 100%;
      height: 100%;
      overflow: visible;
      pointer-events: none;
    }

    #bomk-crystal.bomk-excited {
      animation: bomk-excited .65s ease;
    }

    #bomk-crystal.bomk-wink {
      animation: bomk-wink .9s ease;
    }

    #bomk-crystal.bomk-sleep {
      opacity: .42;
      filter: drop-shadow(0 0 3px #b80c27);
    }

    #bomk-crystal.bomk-gone {
      opacity: 0;
      pointer-events: none;
    }

    /* Petite bulle de dialogue, sans interaction avec la page. */

    #bomk-bubble {
      position: fixed;
      right: 76px;
      bottom: 36px;
      z-index: 51;

      width: max-content;
      max-width: min(280px, calc(100vw - 105px));

      padding: 11px 15px;

      border: 1px solid #a94b3c;
      border-radius: 12px;

      background: rgba(21, 16, 30, .96);
      color: #fff0cf;

      font: 600 13px/1.5 system-ui, sans-serif;
      text-align: left;

      box-shadow:
        0 5px 20px rgba(0,0,0,.32),
        0 0 12px rgba(255,90,40,.12);

      pointer-events: none;

      opacity: 0;
      translate: 8px 4px;

      transition:
        opacity .22s ease,
        translate .22s ease;
    }

    #bomk-bubble.bomk-visible {
      opacity: 1;
      translate: 0 0;
    }

    #bomk-bubble::after {
      content: "";

      position: absolute;
      right: -6px;
      bottom: 13px;

      width: 10px;
      height: 10px;

      background: rgba(21, 16, 30, .96);

      border-right: 1px solid #a94b3c;
      border-top: 1px solid #a94b3c;

      transform: rotate(45deg);
    }

    /* Petites étincelles autour du cristal uniquement. */

    .bomk-spark {
      position: fixed;
      z-index: 49;

      width: 6px;
      height: 6px;

      border-radius: 50%;

      pointer-events: none;

      background: var(--color);
      box-shadow: 0 0 10px var(--color);

      animation: bomk-spark .9s ease-out forwards;
    }

    .bomk-pop {
      position: fixed;
      z-index: 52;

      pointer-events: none;

      color: #fff2cf;

      font:
        900 17px/1.2
        Impact,
        "Arial Black",
        sans-serif;

      letter-spacing: .04em;

      text-shadow:
        0 2px 4px #41101a,
        0 0 12px #ff6a24;

      animation: bomk-pop 1.1s ease-out forwards;
    }

    @keyframes bomk-float {
      0%, 100% {
        transform: translateY(0);
      }

      50% {
        transform: translateY(-6px);
      }
    }

    @keyframes bomk-excited {
      0% {
        transform: rotate(0) scale(1);
      }

      20% {
        transform: rotate(-18deg) scale(1.18);
      }

      45% {
        transform: rotate(18deg) scale(1.15);
      }

      70% {
        transform: rotate(-9deg) scale(1.08);
      }

      100% {
        transform: rotate(0) scale(1);
      }
    }

    @keyframes bomk-wink {
      0%, 100% {
        transform: scale(1) rotate(0);
      }

      35% {
        transform: scale(.8) rotate(-12deg);
      }

      70% {
        transform: scale(1.12) rotate(10deg);
      }
    }

    @keyframes bomk-spark {
      0% {
        opacity: 1;
        transform: translate(0, 0) scale(1);
      }

      100% {
        opacity: 0;
        transform:
          translate(var(--dx), var(--dy))
          scale(.1);
      }
    }

    @keyframes bomk-pop {
      0% {
        opacity: 0;
        transform: translate(-50%, 0) scale(.5);
      }

      20% {
        opacity: 1;
        transform: translate(-50%, -8px) scale(1.2);
      }

      100% {
        opacity: 0;
        transform: translate(-50%, -42px) scale(.85);
      }
    }

    @media(max-width: 600px) {
      #bomk-crystal {
        right: 14px;
        bottom: 18px;
        width: 36px;
        height: 45px;
      }

      #bomk-bubble {
        right: 60px;
        bottom: 25px;
        max-width: min(245px, calc(100vw - 85px));
        font-size: 12px;
      }

      .bomk-pop {
        font-size: 15px;
      }
    }

    @media(prefers-reduced-motion: reduce) {
      #bomk-crystal {
        animation: none;
        transition: opacity .2s ease;
      }

      #bomk-crystal.bomk-excited,
      #bomk-crystal.bomk-wink {
        animation: none;
      }

      .bomk-spark,
      .bomk-pop {
        animation-duration: .4s;
      }
    }
  `;

  document.head.appendChild(style);

  // ------------------------------------------------------------
  // CRISTAL
  // ------------------------------------------------------------

  const crystal = $("button");

  crystal.id = "bomk-crystal";
  crystal.type = "button";

  crystal.setAttribute(
    "aria-label",
    "Parler à Krakabraham"
  );

  crystal.title =
    "Krakabraham — Il a probablement un tour dans sa poche.";

  crystal.innerHTML = `
    <svg viewBox="0 0 64 80" aria-hidden="true">
      <defs>
        <linearGradient
          id="bomk-gem"
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >
          <stop stop-color="#ffe0bd"/>
          <stop offset=".2" stop-color="#ff6550"/>
          <stop offset=".58" stop-color="#bd1022"/>
          <stop offset="1" stop-color="#390615"/>
        </linearGradient>
      </defs>

      <path
        d="M32 3 53 17 60 44 43 74 19 70 4 43 11 17Z"
        fill="url(#bomk-gem)"
        stroke="#ff9a79"
        stroke-width="1.7"
      />

      <path
        d="M32 3 32 40 11 17Z"
        fill="#fff0d1"
        opacity=".8"
      />

      <path
        d="M32 3 53 17 32 40Z"
        fill="#ff8a68"
        opacity=".66"
      />

      <path
        d="M11 17 32 40 4 43Z"
        fill="#740b1b"
        opacity=".7"
      />

      <path
        d="M53 17 60 44 32 40Z"
        fill="#ef2932"
        opacity=".8"
      />

      <path
        d="M4 43 32 40 19 70Z"
        fill="#5c0a18"
        opacity=".82"
      />

      <path
        d="M32 40 60 44 43 74Z"
        fill="#991124"
        opacity=".88"
      />

      <path
        d="M32 40 43 74 19 70Z"
        fill="#e02a31"
        opacity=".72"
      />

      <path
        d="M17 20 27 10"
        stroke="#fff1d9"
        stroke-width="2.4"
        stroke-linecap="round"
      />
    </svg>
  `;

  document.body.appendChild(crystal);

  // ------------------------------------------------------------
  // BULLE DE DIALOGUE
  // ------------------------------------------------------------

  const bubble = $("div");
  bubble.id = "bomk-bubble";

  bubble.setAttribute("role", "status");
  bubble.setAttribute("aria-live", "polite");

  document.body.appendChild(bubble);

  let bubbleTimer = 0;
  let idleTimer = 0;
  let bubbleVisible = false;
  let lastTrick = -1;
  let lastIdleTrick = 0;

  const activeTimers = new Set();

  function later(callback, delay) {
    const id = window.setTimeout(() => {
      activeTimers.delete(id);
      callback();
    }, delay);

    activeTimers.add(id);

    return id;
  }

  function clearLater(id) {
    if (!id) return;

    clearTimeout(id);
    activeTimers.delete(id);
  }

  // ------------------------------------------------------------
  // RÉPLIQUES DE KRAKABRAHAM
  // ------------------------------------------------------------

  const greetings = [
    "Oh ! Bonjour ! Je ne faisais absolument rien de suspect.",
    "Vous tombez bien. J'avais justement besoin d'un témoin.",
    "Ah, vous voilà ! J'ai une idée. Elle est probablement excellente.",
    "Psst. Vous savez garder un secret ? Moi non plus.",
    "Bienvenue ! Attention à la marche. Je l'ai peut-être déplacée. Non, je plaisante.",
    "Je suis très occupé. Enfin... j'étais occupé. Maintenant je vous parle.",
    "J'ai quelque chose dans ma poche. Enfin, je crois.",
    "Ne vous inquiétez pas. Tout est sous contrôle. À peu près.",
    "Vous avez vu quelque chose briller ? C'était sûrement moi.",
    "Je connais un tour formidable. Il me manque juste la fin."
  ];

  const idleLines = [
    "Hmm... et si je faisais ça ? Non. Trop spectaculaire.",
    "Je pourrais vous montrer un tour. Mais je vais attendre qu'on me le demande.",
    "Un petit cristal, de grandes ambitions.",
    "Je me demande si les cailloux ont le sens de l'humour.",
    "Je suis certain d'avoir rangé cette idée quelque part.",
    "Une étincelle par-ci, une étincelle par-là...",
    "Je ne suis pas distrait. Je réfléchis dans plusieurs directions.",
    "J'ai une poche sans fond. C'est très pratique pour les goûters.",
    "Vous croyez que la gravité a déjà pris des vacances ?",
    "Je pourrais faire une démonstration. Mais je préfère garder le suspense."
  ];

  const trickLines = [
    "TADAA ! Vous avez vu ? Moi non plus, mais c'était joli.",
    "Un tour de cristal. Garantie approximative.",
    "Et hop ! Un peu de magie pour la route.",
    "Regardez bien... Trop tard !",
    "Je l'avais dans ma poche depuis le début.",
    "C'est un tour très ancien. Je viens de l'inventer.",
    "Une petite étincelle ne fait jamais de mal.",
    "Vous n'avez rien vu. Mais vous avez tout vu.",
    "Voilà. C'était la version d'essai.",
    "Je vous avais promis un tour. Je tiens mes promesses !"
  ];

  const jokes = [
    "Pourquoi les montagnes ne racontent-elles jamais de secrets ? Parce qu'elles ont toujours quelque chose à cacher.",
    "J'ai essayé de compter les étincelles. J'ai perdu le compte à la première.",
    "Je voulais faire une explosion spectaculaire. Puis j'ai pensé à la vaisselle.",
    "Savez-vous ce qu'un cristal dit à un autre ? Rien. Ils sont plutôt facettés.",
    "J'ai demandé à une pierre si elle allait bien. Elle m'a répondu : « Je tiens le roc. »",
    "Mon meilleur tour ? Faire croire que je savais ce que je faisais.",
    "J'ai une excellente mémoire. Elle est juste parfois rangée ailleurs.",
    "La matière et moi, on s'entend très bien. Sauf quand elle ne veut pas coopérer."
  ];

  function say(text, duration = CONFIG.messageDuration) {
    clearLater(bubbleTimer);

    bubble.textContent = text;
    bubble.classList.add("bomk-visible");

    bubbleVisible = true;

    bubbleTimer = later(() => {
      bubble.classList.remove("bomk-visible");
      bubbleVisible = false;
    }, duration);
  }

  function hideBubble() {
    clearLater(bubbleTimer);

    bubble.classList.remove("bomk-visible");
    bubbleVisible = false;
  }

  // ------------------------------------------------------------
  // PETITS EFFETS LOCAUX
  // ------------------------------------------------------------

  function crystalPosition() {
    const rect = crystal.getBoundingClientRect();

    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2
    };
  }

  function sparkBurst(count = 6) {
    const position = crystalPosition();

    const colors = [
      "#fff0bd",
      "#ffb32f",
      "#ff5a20",
      "#ed3440"
    ];

    const amount = CONFIG.reducedMotion
      ? Math.min(3, count)
      : Math.min(9, count);

    for (let i = 0; i < amount; i++) {
      const spark = $("i", "bomk-spark");

      spark.style.left = `${position.x}px`;
      spark.style.top = `${position.y}px`;

      spark.style.setProperty(
        "--color",
        pick(colors)
      );

      spark.style.setProperty(
        "--dx",
        `${rand(-48, 48)}px`
      );

      spark.style.setProperty(
        "--dy",
        `${rand(-48, 48)}px`
      );

      document.body.appendChild(spark);

      later(() => spark.remove(), CONFIG.sparkDuration);
    }
  }

  function pop(text) {
    const position = crystalPosition();

    const element = $("div", "bomk-pop");

    element.textContent = text;

    element.style.left = `${position.x}px`;
    element.style.top = `${position.y - 25}px`;

    document.body.appendChild(element);

    later(() => element.remove(), 1200);
  }

  function animateCrystal(className, duration = 900) {
    crystal.classList.remove(className);

    // Relance uniquement l'animation du cristal.
    void crystal.offsetWidth;

    crystal.classList.add(className);

    later(() => {
      crystal.classList.remove(className);
    }, duration);
  }

  function miniExplosion() {
    sparkBurst(8);
    animateCrystal("bomk-excited", 700);
    pop(pick(["PFT !", "TCHAK !", "POK !", "TADAA !"]));
  }

  // ------------------------------------------------------------
  // FACÉTIES
  //
  // Toutes les facéties sont limitées au cristal et à ses effets.
  // Aucun élément de la page n'est modifié.
  // ------------------------------------------------------------

  const tricks = [
    {
      name: "Petit bond",
      run() {
        animateCrystal("bomk-excited");
        sparkBurst(5);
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
        sparkBurst(8);
        say("J'ai trouvé des étincelles dans ma poche. Elles étaient un peu froissées.");
      }
    },

    {
      name: "Rotation",
      run() {
        crystal.animate(
          [
            { transform: "rotate(0deg) scale(1)" },
            { transform: "rotate(180deg) scale(1.2)" },
            { transform: "rotate(360deg) scale(1)" }
          ],
          {
            duration: 850,
            easing: "ease-in-out"
          }
        );

        say("Un tour sur moi-même. C'est très important pour l'équilibre.");
      }
    },

    {
      name: "Disparition ratée",
      run() {
        crystal.classList.add("bomk-sleep");

        later(() => {
          crystal.classList.remove("bomk-sleep");
          sparkBurst(4);
        }, 1100);

        say("Et maintenant... je disparais ! Ah. Non. Je suis encore là.");
      }
    },

    {
      name: "Prisme",
      run() {
        crystal.animate(
          [
            { filter: "hue-rotate(0deg) brightness(1)" },
            { filter: "hue-rotate(100deg) brightness(1.8)" },
            { filter: "hue-rotate(220deg) brightness(1.5)" },
            { filter: "hue-rotate(360deg) brightness(1)" }
          ],
          {
            duration: 1100,
            easing: "ease-in-out"
          }
        );

        sparkBurst(5);
        say("Je l'appelle le tour du prisme. Original, n'est-ce pas ?");
      }
    },

    {
      name: "Le grand final",
      run() {
        miniExplosion();
        say("TADAAAA ! ... C'était le grand final. Il était court.", 3800);
      }
    },

    {
      name: "Blague",
      run() {
        say(pick(jokes), 4200);
      }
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
        sparkBurst(7);
        pop("ABRACADABOM !");

        say("Un tour sorti tout droit de ma poche. Ne me demandez pas laquelle.");
      }
    },

    {
      name: "Petite pirouette",
      run() {
        crystal.animate(
          [
            { transform: "rotate(0deg)" },
            { transform: "rotate(-25deg) scale(1.15)" },
            { transform: "rotate(20deg) scale(1.1)" },
            { transform: "rotate(0deg)" }
          ],
          {
            duration: 750,
            easing: "ease-in-out"
          }
        );

        say("Je maîtrise parfaitement cette figure. Enfin, presque.");
      }
    }
  ];

  function mischief() {
    let index = Math.floor(Math.random() * tricks.length);

    // Évite de répéter immédiatement le même tour.
    if (index === lastTrick) {
      index = (index + 1) % tricks.length;
    }

    lastTrick = index;

    try {
      tricks[index].run();
    } catch (error) {
      console.warn(
        "[Krakabraham] Une facétie a échoué :",
        error
      );

      say("Oups. Ce tour était encore en cours de perfectionnement.");
    }

    return tricks[index].name;
  }

  // ------------------------------------------------------------
  // INTERACTION DU VISITEUR
  // ------------------------------------------------------------

  let clickCount = 0;

  function onCrystalClick(event) {
    event.preventDefault();

    clickCount++;

    // Premier contact : Krakabraham se présente.
    if (clickCount === 1) {
      say(pick(greetings), 4200);
      animateCrystal("bomk-wink");
      sparkBurst(4);
      return;
    }

    // Quelques clics permettent de découvrir ses blagues.
    if (clickCount % 5 === 0) {
      say(pick(jokes), 4200);
      animateCrystal("bomk-excited");
      return;
    }

    // Les autres clics déclenchent un tour.
    mischief();
  }

  crystal.addEventListener("click", onCrystalClick);

  // ------------------------------------------------------------
  // FACÉTIES AUTOMATIQUES
  //
  // Krakabraham peut s'amuser tout seul de temps en temps.
  // Il ne touche jamais au contenu et ne déclenche jamais de
  // message sans fin ou de grande animation sur la page.
  // ------------------------------------------------------------

  function scheduleIdleTrick(delay = rand(
    CONFIG.idleTrickMin,
    CONFIG.idleTrickMax
  )) {
    clearTimeout(idleTimer);

    if (document.hidden) return;

    idleTimer = window.setTimeout(() => {
      if (document.hidden) return;

      const chance = Math.random();

      if (
        chance < CONFIG.idleTrickChance &&
        !bubbleVisible
      ) {
        // Une petite animation visuelle, sans message imposé.
        const idleAnimations = [
          () => animateCrystal("bomk-wink"),
          () => {
            sparkBurst(3);
          },
          () => {
            crystal.animate(
              [
                { transform: "rotate(0deg)" },
                { transform: "rotate(12deg)" },
                { transform: "rotate(-12deg)" },
                { transform: "rotate(0deg)" }
              ],
              {
                duration: 700,
                easing: "ease-in-out"
              }
            );
          }
        ];

        pick(idleAnimations)();

        lastIdleTrick = Date.now();
      }

      scheduleIdleTrick();
    }, delay);
  }

  // ------------------------------------------------------------
  // VISIBILITÉ DE LA PAGE
  // ------------------------------------------------------------

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      clearTimeout(idleTimer);
      clearLater(bubbleTimer);
    } else {
      scheduleIdleTrick(rand(18000, 35000));
    }
  });

  // ------------------------------------------------------------
  // INITIALISATION
  // ------------------------------------------------------------

  scheduleIdleTrick(rand(18000, 35000));

  // ------------------------------------------------------------
  // API PUBLIQUE
  //
  // Conservée pour permettre à d'autres modules du site
  // de déclencher volontairement une facétie.
  // ------------------------------------------------------------

  window.Bomkrackabraham = Object.freeze({

    // Déclenche une petite facétie.
    mischief,

    // Déclenche une mini-explosion locale.
    // Aucun effet plein écran.
    explode() {
      miniExplosion();
      say("BOM ! Une petite explosion de poche.", 3000);
    },

    // Effet local autour du cristal.
    miniExplosion,

    // Fait réapparaître le cristal s'il a été masqué.
    reappear() {
      crystal.classList.remove("bomk-gone");
      crystal.disabled = false;

      scheduleIdleTrick();
    },

    // Nombre de tours disponibles.
    getTrickCount() {
      return tricks.length;
    },

    // Noms des tours disponibles.
    getTrickNames() {
      return tricks.map(trick => trick.name);
    },

    // Liste des blagues.
    getJokes() {
      return [...jokes];
    },

    // Permet de lui parler directement.
    say,

    // Cache sa bulle de dialogue.
    hideBubble
  });

})();
