/* ============================================================
   SIRIUS’MAAT — LORE WINDOWS
   Fenêtres flottantes de lore — Français / English
   Fichier : LoreWindows.js
   ============================================================ */

(() => {
    "use strict";

    const LORE = {
        "beniela": {
            fr: {
                title: "Bénie’La",
                category: "Créatures célestes",
                description:
                    "Les Bénie’La sont d'immenses créatures semblables à des baleines célestes, capables de traverser le vide entre les mondes. Leur corps peut abriter des écosystèmes entiers : végétation, organismes, colonies, voyageurs et peuples. Elles semblent relier Sirius’Maat, Nu’Reyu et Irodeus, transportant avec elles des espèces, des histoires et parfois des civilisations."
            },
            en: {
                title: "Bénie’La",
                category: "Celestial Creatures",
                description:
                    "The Bénie’La are immense creatures resembling celestial whales, capable of crossing the void between worlds. Their bodies can shelter entire ecosystems: vegetation, organisms, colonies, travellers and peoples. They appear to connect Sirius’Maat, Nu’Reyu and Irodeus, carrying species, histories and sometimes entire civilizations."
            }
        },

        "aluine-de-peluqe": {
            fr: {
                title: "Aluine de Pêluqê",
                category: "Créatures des hauteurs",
                description:
                    "Les Aluines de Pêluqê sont de gigantesques oiseaux blancs, puissants et adaptés aux vents des hautes altitudes. Leur envergure et leur force leur permettent de transporter des cavaliers. Les gnomes du ciel les apprivoisent et les montent pour parcourir les hauteurs."
            },
            en: {
                title: "Aluine de Pêluqê",
                category: "Creatures of the Heights",
                description:
                    "The Aluines de Pêluqê are enormous white birds, powerful and adapted to the winds of great heights. Their wingspan and strength allow them to carry riders. The sky gnomes tame and ride them to travel across the upper reaches."
            }
        },

        "doc-rogar": {
            fr: {
                title: "Doc’Rogar",
                category: "Figure des Frères du Ciel",
                description:
                    "Doc’Rogar est une figure importante parmi les gnomes des hauteurs. Connu sous le nom de Frère du Ciel, il est associé aux traditions et aux réflexions de ce peuple.",
                url: "https://aliharahilo.wixsite.com/sirius-maat/blank",
                linkLabel: "Consulter la page"
            },
            en: {
                title: "Doc’Rogar",
                category: "Figure of the Sky Brothers",
                description:
                    "Doc’Rogar is an important figure among the gnomes of the heights. Known as the Brother of the Sky, he is associated with the traditions and reflections of his people.",
                url: "https://aliharahilo.wixsite.com/sirius-maat/blank",
                linkLabel: "Visit the page"
            }
        },

        "grail": {
            fr: {
                title: "Grail",
                category: "Ancien Créateur",
                description:
                    "Grail est l'Ancien Créateur, associé à la vie et à la nature. Son éveil est à l'origine de la mise en mouvement de la matière sur Sirius’Maat. Les Granians le considèrent comme celui qui leur a donné conscience et existence. Oshycawe suppose que les Bénie’La pourraient être attirées par son esprit, ou par la présence qu'il a laissée dans le monde."
            },
            en: {
                title: "Grail",
                category: "Ancient Creator",
                description:
                    "Grail is the Ancient Creator, associated with life and nature. His awakening brought matter into motion on Sirius’Maat. The Granians regard him as the one who granted them consciousness and existence. Oshycawe suspects that the Bénie’La may be drawn to his spirit, or to the presence he left within the world."
            }
        },

        "onace": {
            fr: {
                title: "O’Nacé",
                category: "Divinité supposée",
                description:
                    "O’Nacé est le nom donné par Oshycawe à la divinité qu'il soupçonne d'être liée aux rites des Bénie’La. Il ignore si ces créatures la nomment ainsi, ou même si elles lui donnent un nom. Certains théoriciens envisagent un lien ancien entre O’Nacé et Maat, mais cette idée demeure une hypothèse."
            },
            en: {
                title: "O’Nacé",
                category: "Suspected Deity",
                description:
                    "O’Nacé is the name Oshycawe gives to the deity he suspects may be connected to the rites of the Bénie’La. He does not know whether these creatures call it by that name, or even whether they give it a name at all. Some theorists suggest an ancient connection between O’Nacé and Maat, but this remains a hypothesis."
            }
        },

        "siriusmaat": {
            fr: {
                title: "Sirius’Maat",
                category: "Monde",
                description:
                    "Sirius’Maat est l'un des mondes que les Bénie’La semblent traverser au cours de leurs migrations."
            },
            en: {
                title: "Sirius’Maat",
                category: "World",
                description:
                    "Sirius’Maat is one of the worlds the Bénie’La appear to cross during their migrations."
            }
        },

        "nureyu": {
            fr: {
                title: "Nu’Reyu",
                category: "Monde",
                description:
                    "Nu’Reyu est l'un des mondes associés aux migrations des Bénie’La."
            },
            en: {
                title: "Nu’Reyu",
                category: "World",
                description:
                    "Nu’Reyu is one of the worlds associated with the migrations of the Bénie’La."
            }
        },

        "irodeus": {
            fr: {
                title: "Irodeus",
                category: "Monde",
                description:
                    "Irodeus est l'un des mondes associés aux migrations des Bénie’La."
            },
            en: {
                title: "Irodeus",
                category: "World",
                description:
                    "Irodeus is one of the worlds associated with the migrations of the Bénie’La."
            }
        },

        "granians": {
            fr: {
                title: "Granians",
                category: "Peuple",
                description:
                    "Les Granians sont des êtres de matière dont l'éveil est associé à Grail. Ils considèrent celui-ci comme une figure fondatrice de leur existence."
            },
            en: {
                title: "Granians",
                category: "People",
                description:
                    "The Granians are beings of matter whose awakening is associated with Grail. They regard him as a foundational figure in their existence."
            }
        },

        "freres-du-ciel": {
            fr: {
                title: "Frères du Ciel",
                category: "Peuple",
                description:
                    "Les Frères du Ciel sont des gnomes vivant dans les hauteurs. Ils sont notamment connus pour leur maîtrise des Aluines de Pêluqê."
            },
            en: {
                title: "Sky Brothers",
                category: "People",
                description:
                    "The Sky Brothers are gnomes who dwell in the heights. They are particularly known for their mastery of the Aluines de Pêluqê."
            }
        }
    };

    /* ------------------------------------------------------------
       LANGUE
       ------------------------------------------------------------ */

    function getLanguage() {
        const htmlLanguage = document.documentElement.lang;

        if (htmlLanguage && htmlLanguage.toLowerCase().startsWith("en")) {
            return "en";
        }

        return "fr";
    }

    /* ------------------------------------------------------------
       STYLE DES FENÊTRES
       ------------------------------------------------------------ */

    const STYLE_ID = "sirius-lore-windows-style";

    function injectStyles() {
        if (document.getElementById(STYLE_ID)) return;

        const style = document.createElement("style");
        style.id = STYLE_ID;

        style.textContent = `
            .sirius-lore-link {
                color: inherit;
                text-decoration: underline;
                text-decoration-style: dotted;
                text-decoration-color: #b99b62;
                text-underline-offset: 3px;
                cursor: pointer;
                transition: color .2s ease;
            }

            .sirius-lore-link:hover {
                color: #d9bd80;
            }

            #sirius-lore-window {
                position: fixed;
                z-index: 99999;
                width: min(360px, calc(100vw - 32px));
                max-height: min(420px, calc(100vh - 32px));
                overflow-y: auto;
                padding: 20px 22px;
                box-sizing: border-box;

                color: #e8dfca;
                background:
                    linear-gradient(
                        145deg,
                        rgba(25, 34, 48, .98),
                        rgba(10, 15, 25, .99)
                    );

                border: 1px solid rgba(185, 155, 98, .65);
                border-radius: 7px;

                box-shadow:
                    0 12px 40px rgba(0, 0, 0, .65),
                    inset 0 0 20px rgba(185, 155, 98, .05);

                opacity: 0;
                visibility: hidden;
                transform: translateY(7px);

                transition:
                    opacity .18s ease,
                    transform .18s ease,
                    visibility .18s ease;

                pointer-events: none;
                font-family: inherit;
            }

            #sirius-lore-window.sirius-lore-visible {
                opacity: 1;
                visibility: visible;
                transform: translateY(0);
                pointer-events: auto;
            }

            #sirius-lore-window .lore-category {
                margin-bottom: 7px;
                color: #c4a66c;
                font-size: 10px;
                font-weight: 700;
                letter-spacing: 2px;
                text-transform: uppercase;
            }

            #sirius-lore-window .lore-title {
                margin: 0 0 12px;
                color: #f0dfb9;
                font-size: 21px;
                line-height: 1.25;
                font-weight: 600;
            }

            #sirius-lore-window .lore-description {
                margin: 0;
                color: #d4d0c7;
                font-size: 13px;
                line-height: 1.7;
            }

            #sirius-lore-window .lore-footer {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 12px;
                margin-top: 17px;
                padding-top: 12px;
                border-top: 1px solid rgba(185, 155, 98, .25);
            }

            #sirius-lore-window .lore-link {
                color: #d7b878;
                font-size: 12px;
                text-decoration: none;
            }

            #sirius-lore-window .lore-link:hover {
                color: #f0dfb9;
                text-decoration: underline;
            }

            #sirius-lore-window .lore-close {
                padding: 3px 7px;
                color: #b8ae9a;
                background: transparent;
                border: 0;
                cursor: pointer;
                font-size: 18px;
                line-height: 1;
            }

            #sirius-lore-window .lore-close:hover {
                color: #fff;
            }

            @media (prefers-reduced-motion: reduce) {
                #sirius-lore-window {
                    transition: none;
                }
            }
        `;

        document.head.appendChild(style);
    }

    /* ------------------------------------------------------------
       CRÉATION DE LA FENÊTRE
       ------------------------------------------------------------ */

    let tooltip = null;
    let activeLink = null;
    let hideTimeout = null;

    function createWindow() {
        if (tooltip) return tooltip;

        tooltip = document.createElement("aside");
        tooltip.id = "sirius-lore-window";
        tooltip.setAttribute("role", "dialog");
        tooltip.setAttribute("aria-live", "polite");

        tooltip.innerHTML = `
            <div class="lore-category"></div>
            <h3 class="lore-title"></h3>
            <p class="lore-description"></p>
            <div class="lore-footer">
                <a class="lore-link" hidden></a>
                <button class="lore-close" type="button"
                    aria-label="Close">×</button>
            </div>
        `;

        document.body.appendChild(tooltip);

        tooltip.addEventListener("mouseenter", cancelHide);
        tooltip.addEventListener("mouseleave", scheduleHide);

        tooltip.querySelector(".lore-close").addEventListener("click", hide);

        return tooltip;
    }

    /* ------------------------------------------------------------
       AFFICHAGE
       ------------------------------------------------------------ */

    function show(key, element) {
        const entry = LORE[key];
        if (!entry) return;

        cancelHide();

        const language = getLanguage();
        const data = entry[language] || entry.fr;

        const windowElement = createWindow();

        windowElement.querySelector(".lore-category").textContent =
            data.category || "";

        windowElement.querySelector(".lore-title").textContent =
            data.title || "";

        windowElement.querySelector(".lore-description").textContent =
            data.description || "";

        const link = windowElement.querySelector(".lore-link");

        if (data.url) {
            link.href = data.url;
            link.textContent = data.linkLabel || "En savoir plus";
            link.hidden = false;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
        } else {
            link.hidden = true;
            link.removeAttribute("href");
        }

        activeLink = element || null;

        windowElement.classList.add("sirius-lore-visible");
        positionWindow(element);
    }

    /* ------------------------------------------------------------
       POSITIONNEMENT
       ------------------------------------------------------------ */

    function positionWindow(element) {
        if (!tooltip) return;

        const margin = 12;
        const width = tooltip.offsetWidth;
        const height = tooltip.offsetHeight;

        let x = (window.innerWidth - width) / 2;
        let y = (window.innerHeight - height) / 2;

        if (element) {
            const rect = element.getBoundingClientRect();

            x = rect.left + rect.width / 2 - width / 2;
            y = rect.bottom + 10;

            if (y + height > window.innerHeight - margin) {
                y = rect.top - height - 10;
            }
        }

        x = Math.max(
            margin,
            Math.min(x, window.innerWidth - width - margin)
        );

        y = Math.max(
            margin,
            Math.min(y, window.innerHeight - height - margin)
        );

        tooltip.style.left = `${x}px`;
        tooltip.style.top = `${y}px`;
    }

    /* ------------------------------------------------------------
       FERMETURE
       ------------------------------------------------------------ */

    function hide() {
        if (!tooltip) return;

        tooltip.classList.remove("sirius-lore-visible");
        activeLink = null;
    }

    function scheduleHide() {
        cancelHide();

        hideTimeout = window.setTimeout(() => {
            hide();
        }, 180);
    }

    function cancelHide() {
        if (hideTimeout) {
            window.clearTimeout(hideTimeout);
            hideTimeout = null;
        }
    }

    /* ------------------------------------------------------------
       INITIALISATION DES LIENS
       ------------------------------------------------------------ */

    function init(root = document) {
        injectStyles();
        createWindow();

        const links = root.querySelectorAll("[data-lore]");

        links.forEach(link => {
            if (link.dataset.loreInitialized === "true") return;

            const key = link.dataset.lore;

            if (!LORE[key]) return;

            link.dataset.loreInitialized = "true";
            link.classList.add("sirius-lore-link");

            link.addEventListener("mouseenter", () => {
                show(key, link);
            });

            link.addEventListener("mouseleave", scheduleHide);

            link.addEventListener("focus", () => {
                show(key, link);
            });

            link.addEventListener("blur", scheduleHide);

            link.addEventListener("click", event => {
                event.preventDefault();

                if (
                    tooltip &&
                    tooltip.classList.contains("sirius-lore-visible") &&
                    activeLink === link
                ) {
                    hide();
                } else {
                    show(key, link);
                }
            });
        });
    }

    /* ------------------------------------------------------------
       API PUBLIQUE
       ------------------------------------------------------------ */

    window.SiriusLoreWindows = {
        init,
        show,
        hide,
        refreshLanguage: () => {
            if (activeLink) {
                show(activeLink.dataset.lore, activeLink);
            }
        },
        getEntries: () => Object.keys(LORE),
        data: LORE
    };

    /* ------------------------------------------------------------
       DÉMARRAGE AUTOMATIQUE
       ------------------------------------------------------------ */

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => init());
    } else {
        init();
    }

})();
