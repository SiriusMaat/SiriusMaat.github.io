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
                    "Les Bénie’La sont de GIGANTESQUE créatures semblables à des baleines célestes, capables de traverser le vide entre les mondes. Leur corps peut abriter des écosystèmes entiers : végétation, organismes, colonies, voyageurs et peuples. Elles semblent relier Sirius’Maat, Nu’Reyu et Irodeus, transportant avec elles des espèces endémiques, des histoires et parfois des civilisations entières."
            },
            en: {
                title: "Benie’La",
                category: "Celestial Creatures",
                description:
                    "The Benie’La are GARGANTUAN creatures resembling celestial whales, capable of crossing the void between worlds. Their bodies can shelter entire ecosystems: vegetation, organisms, colonies, travelers and peoples. They appear to connect Sirius’Maat, Nu’Reyu and Irodeus, carrying endemic species, histories and sometimes entire civilizations."
            }
        },

        "aluine-de-peluqe": {
            fr: {
                title: "Aluine de Pêluqê",
                category: "Créatures",
                description:
                    "Les Aluines de Pêluqê sont de gigantesques oiseaux blancs, puissants et adaptés aux vents des hautes altitudes. Leur envergure et leur force leur permettent de transporter des cavaliers. Les gnomes du ciel les apprivoisent et les montent pour parcourir les hauteurs."
            },
            en: {
                title: "Aluine of Pêluqê",
                category: "Species",
                description:
                    "The Aluines of Pêluqê are enormous white birds, powerful and adapted to the winds of great heights. Their wingspan and strength allow them to carry riders. The sky gnomes tame and ride them to travel across the upper reaches."
            }
        },

        "doc-rogar": {
            fr: {
                title: "Doc’Rogar",
                category: "Gag'Némon (Divinitée)",
                description:
                    "Doc’Rogar est une figure importante parmi les gnomes des hauteurs. Connu sous le nom de Frère du Ciel, il est également le 5ème Frère Gag'Némon. Les Gag'Némons sont de sorte de dieux profondément liées à leur Montagne d'Origine, qui porte le même nom. Il en existe 6 primordiaux.",
                url: "http://siriusmaat.github.io/DocRogar",
                linkLabel: "Consulter la page"
            },
            en: {
                title: "Doc’Rogar",
                category: "Gag'Nemon (Deity)",
                description:
                    "Doc’Rogar is an important figure among the gnomes of the heights. Known as the Brother of the Sky, he is also referred to as "the 5th Brother of the Gag'Nemons". Gag'Nemons are some sort of gods deeply linked to their Origin Mountain, which bares the Gag'Nemon's name. Only 6 primordial Gag'Nemons exist.",
                url: "http://siriusmaat.github.io/DocRogar",
                linkLabel: "Visit the page"
            }
        },

        "grail": {
            fr: {
                title: "Grail",
                category: "Divinitée",
                description:
                    "Grail est l'Ancien Créateur, associé à la vie et à la nature. Son éveil est à l'origine de la mise en mouvement de la matière sur Sirius’Maat. Les Granians le considèrent comme celui qui leur a donné conscience et existence. Oshycawe suppose que les Bénie’La pourraient être attirées par son esprit, ou par la présence qu'il a laissée dans le monde.",
                url: "http://siriusmaat.github.io/Grail",
                linkLabel: "Consulter la page"
            },
            en: {
                title: "Grail",
                category: "Deity",
                description:
                    "Grail is the Ancient Creator, associated with life and nature. His awakening brought matter into motion on Sirius’Maat. The Granians regard him as the one who granted them consciousness and existence. Oshycawe suspects that the Bénie’La may be drawn to his spirit, or to the presence he left within the world.",
                url: "http://siriusmaat.github.io/Grail",
                linkLabel: "Visit the page"
            }
        },

        "onace": {
            fr: {
                title: "O’Nacé",
                category: "Divinité supposée",
                description:
                    "O’Nacé est le nom donné par Oshycawe à la divinité qu'il soupçonne d'être liée aux rites des Bénie’La. Il ignore si ces créatures la nomment ainsi, ou même si elles lui donnent un nom. Certains théoriciens envisagent un lien ancien entre O’Nacé et Maat, mais cette idée demeure une hypothèse.",
                url: "http://siriusmaat.github.io/ONace",
                linkLabel: "Consulter la page"
            },
            en: {
                title: "O’Nace",
                category: "Suspected Deity",
                description:
                    "O’Nace is the name Oshycawe gives to the deity he suspects may be connected to the rites of the Bénie’La. He does not know whether these creatures call it by that name, or even whether they give it a name at all. Some theorists suggest an ancient connection between O’Nacé and Maat, but this remains a hypothesis.",
                url: "http://siriusmaat.github.io/ONace",
                linkLabel: "Visit the page"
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
                    "Les Granians sont des êtres de matière dont l'éveil est associé à Grail. Ils considèrent celui-ci comme une figure fondatrice de leur existence.",
                url: "http://siriusmaat.github.io/Granians",
                linkLabel: "Consulter la page"
            },
            en: {
                title: "Granians",
                category: "People",
                description:
                    "The Granians are beings of matter whose awakening is associated with Grail. They regard him as a foundational figure in their existence.",
                url: "http://siriusmaat.github.io/Granians",
                linkLabel: "Visit the page"
            }
        },

        "manarier": {
            fr: {
                title: "Manarier",
                category: "Citée (Granians)",
                description:
                    "Le Manarier est la plus grande citée Granienne de Sirius'Maat et également une des plus puissantes forces militaires du continent. Certains l'envisage même comme étant la Capitale des Granians, même si au sein de leur culture, la notion de capitale est très étrangère. Construite en surface avec de la pierre et de la terre rouge, elle présente une architecture volontairement sobre, massive et stable. Mais sous la titanesque pierre qui lui sert de "toit", le Manarier s'étend profondément sous-terre: c'est le Bunker Manarien.",
                url: "http://siriusmaat.github.io/Manarier",
                linkLabel: "Consulter la page"
            },
            en: {
                title: "Manarier",
                category: "City (Granians)",
                description:
                    "The Manarier is the most populated Granian city of Sirius'Maat, as well as one of the most powerfull military forces of the continent. Some even consider it as the Capital of Granians, even if within their culture, the true meaning of "Capital" is unkown. Built on the ground with rocks and red dirt, it shows an architecture that feels volontarily dark, massif and stable. But under the titanic boulder that serves the purpous of "Ceiling", the Manarier continues deeply, very deeply underground: its the Manarian Bunker.",
                url: "http://siriusmaat.github.io/Manarier",
                linkLabel: "Visit the page"
            }
        },

        "bhenlac": {
            fr: {
                title: "Bhenlac",
                category: "Gag'Némon (Divinitée)",
                description:
                    "Le Gag'Nemon Bhenlac se fait souvent désigné comme un Archidruide, protecteur du Manarier, centre Militaire avant tout, mais également culturel et spirituel de la région. Sa Montagne abrite à la fois des civils et des retraités du Manarier, vivant dans les profondeurs comme à la surface. Connu sous le nom de Frère Gardien, il est également le 3ème Frère Gag'Némon. Les Gag'Némons sont de sorte de dieux profondément liées à leur Montagne d'Origine, qui porte le même nom. Il en existe 6 primordiaux.",
                url: "http://siriusmaat.github.io/Bhenlac",
                linkLabel: "Consulter la page"
            },
            en: {
                title: "Bhenlac",
                category: "Gag'Nemon (Deity)",
                description:
                    "The Gag'Nemon Bhenlac is often called an Archdruid, protector of the Manarier, one of Sirius'Maat's strongest Military power, but also home to the Culture and Spirituality of the region. His Mountain, Bhenlac, shelters civils, endangered species (flaura), harmed soldiers, old Manarians who are done with the war, and plenty others. Known as the Guardian Brother, he is also referred to as "the 3rd Brother of the Gag'Nemons". Gag'Nemons are some sort of gods deeply linked to their Origin Mountain, which bares the Gag'Nemon's name. Only 6 primordial Gag'Nemons exist.",
                url: "http://siriusmaat.github.io/Bhenlac",
                linkLabel: "Visit the page"
            }
        },

        "cirepupe": {
            fr: {
                title: "Cire'Pupe",
                category: "Citée (Géants)",
                description:
                    "Cire-Pupe est une cité géante située au centre de Sirius’Maat, bâtie sur un territoire saturé de nappes de Pet-Troll et de Dhiarresel profondes. Le sol y est noir, épais, instable, traversé de fissures suintantes et de geysers bitumineux pouvant atteindre plusieurs kilomètres de hauteur. Les Géants de Cire-Pupe ont une aversion réputée pour le Manarier. (Honnêtement, tous les Géants ont une aversion naturelle pour le Manarier. Pour en savoir plus, consultez la page sur les Géants).",
                url: "http://siriusmaat.github.io/CirePupe,
                linkLabel: "Consulter la page"
            },
            en: {
                title: "Cire'Pupe",
                category: "City (Giants)",
                description:
                    "Cire-Pupe is a Giant's city located in the center of Sirius'Maat, built on a territory saturated in multiple veins of Fart-Troll and Shartiesel. The ground there is obsidian dark, thick, unstable, slithered by deep crevasses and powerfull geysers capable of propulsing earthen susbtances kilometers high. Giants of Cire-Pupe REALLY hate the Manarier. (But honestly, most of the Giants naturally HATE the Manarier. To know more about this, visit the page about Giants).",
                url: "http://siriusmaat.github.io/CirePupe",
                linkLabel: "Visit the page"
            }
        },

        "palaisdegrail": {
            fr: {
                title: "Palais de Grail",
                category: "Artefact",
                description:
                    "Le Palais de Grail est une forteresse volante colossale de 300 mètres de long, 100 mètres de large et 500 mètres de haut. Conçu comme une arme de guerre et un bastion mobile, il fut créé par L'Ancien Gaïan pour le Manarier afin de mener des campagnes militaires au-dessus des terres ennemies, hors de portée des géants terrestres.",
                url: "http://siriusmaat.github.io/,
                linkLabel: "Consulter la page"
            },
            en: {
                title: "Grail's Palace",
                category: "Artefact",
                description:
                    "Grail's Palace is a colossal flying fortress, 300 meters long, 100 meters large and 500 meters of height. Built like a siege weapon and a mobile bastion, it was made by the Ancien Gaïan for the Manarier so they could launch their Military campaigns over the ennemie's territory (Giants), out of reach of most Giants.",
                url: "http://siriusmaat.github.io/",
                linkLabel: "Visit the page"
            }
        },

        "glandeslacrymalesdashararna": {
            fr: {
                title: "Glandes Lacrymales d'Ashararna",
                category: "Artefact",
                description:
                    "Ces deux organes divins, encore tièdes et parcourus de flux aqueux internes, sont les glandes lacrymales arrachées à Ashararna lors d’un cataclysme oublié. Chacune contient une masse liquide en perpétuel mouvement, semblable à une mer miniature agitée de tempêtes internes.
",
                url: "http://siriusmaat.github.io/,
                linkLabel: "Consulter la page"
            },
            en: {
                title: "Lacrymal Organs of Ashararna",
                category: "Artefact",
                description:
                    "These two divine organs, still hot and gooey, are the lacrymal organs snatched off Ashararna (Deity), during a forgotten cataclysm. Each possess a liquid in perpetual movement, similar to a miniature ocean and its small cyclones.",
                url: "http://siriusmaat.github.io/",
                linkLabel: "Visit the page"
            }
        },

        "alirahalilo": {
            fr: {
                title: "Ali-Rahalilo",
                category: "Divinitée (primordiale)",
                description:
                    "Ali-Rahalilo ne désigne pas un dieu, mais une infinité. Présence diffuse et insaisissable, Ali-Rahalilo est le souffle du changement, la promesse qu’aucune forme n’est définitive. Ils incarnent la transition et la métamorphose, qu’elle soit physique, spirituelle ou identitaire. Ali-Rahalilo est également couramment appelé Aliha Rahilo.",
                url: "http://siriusmaat.github.io/AliRahalilo,
                linkLabel: "Consulter la page"
            },
            en: {
                title: "Ali-Rahilo",
                category: "Deity (primordial)",
                description:
                    "Ali-Rahalilo isn't just a god, but multiple gods. In fact, they are an infinity of gods. Its impossible to put a finger on what they really are, but they describe themselves as the "gust of something new", the idea that no material body, form, appearance is definitive. They embody (HA, GET KRACKABRAHAMED!! YOU EMBODY ? BODY ? Got the joke Ali ? HAHA) transition, metamorphosis (physic, spiritual or even the transformation identity itself). Ali-Rahalilo is also commonly nicknamed Aliha Rahilo.",
                url: "http://siriusmaat.github.io/AliRahalilo",
                linkLabel: "Visit the page"
            }
        },

        "ashararna": {
            fr: {
                title: "Ashararna",
                category: "Divinitée (primordiale)",
                description:
                    "Ashararna est la déesse native de Sirius’Maat, incarnation de l’océan destructeur et de la force inévitable de la nature. Paradoxalement, elle possède une personnalité douce et mélancolique : elle semble regretter les destructions qu’elle inflige, contemplant le chaos avec un cœur tendre, et ses interminables lamentations. Sa présence évoque à la fois la beauté et la terreur des océans titanesques de Sirius’Maat. Ashararna est également couramment appelée Asharana.",
                url: "http://siriusmaat.github.io/Ashararna,
                linkLabel: "Consulter la page"
            },
            en: {
                title: "Ashararna",
                category: "Deity (primordial)",
                description:
                    "Ashararna is the native god of Sirius'Maat, incarnation of it's destructive ocean and the inevitable force of nature. Paradoxaly, she has a soft and melancolic personality : she seems to regret the destruction she inflicts, contemplating the chaos with a pure heart, and her unending lamentations. The beauty and the fear of the immense oceans of Sirius'Maat. Ashararna is also commonly nicknamed Asharana.",
                url: "http://siriusmaat.github.io/Ashararna",
                linkLabel: "Visit the page"
            }
        },

        "krackabraham": {
            fr: {
                title: "Krackabraham",
                category: "Divinitée (primordiale)",
                description:
                    "Krakabraham est le dieu du feu et des explosions, incarnation de l’étincelle de génie et de la réalisation soudaine. Il symbolise autant la clarté d’une idée brillante que la violence de sa manifestation. Chez lui, comprendre et détruire sont souvent deux étapes du même processus.",
                url: "http://siriusmaat.github.io/Krackabraham,
                linkLabel: "Consulter la page"
            },
            en: {
                title: "Krackabraham",
                category: "Deity (primordial)",
                description:
                    "Krackabraham is the god of fire and EXPLOSIONS!, the incarnation of "genius sparks" and the "sudden realization". He symbolizes as much the lucidity of a brilliant idea and the violence of it's manifestation. For him, understand and destroy are usually two steps of the same processus.",
                url: "http://siriusmaat.github.io/Krackabraham",
                linkLabel: "Visit the page"
            }
        },

        "freres-du-ciel": {
            fr: {
                title: "Frères du Ciel",
                category: "Peuple",
                description:
                    "Les Frères du Ciel sont des gnomes vivant dans les hauteurs. Ils sont notamment connus pour leur maîtrise des Aluines de Pêluqê et leur adoration envers le Gag'Némon Doc'Rogar."
            },
            en: {
                title: "Sky Brothers",
                category: "People",
                description:
                    "The Sky Brothers are gnomes who dwell in the heights. They are particularly known for their mastery of the Aluines de Pêluqê and their devotion towards the Gag'Nemon Doc'Rogar."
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
