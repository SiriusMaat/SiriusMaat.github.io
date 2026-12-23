/* ============================================================
   SIRIUS’MAAT — FENÊTRES DE LORE
   Notices contextuelles — Français / English

   Les noms présents dans les pages sont repérés automatiquement.
   Une fiche n'affiche un lien que si une page interne est définie.
   Les catégories distinguent les Gag’Némons des Némons-cristaux.
   ============================================================ */

(() => {
    "use strict";

    /* ------------------------------------------------------------
       DONNÉES DU LORE — fusion du lexique et des anciennes fiches
       Les descriptions du lexique remplacent les anciennes quand
       elles sont renseignées. Les fiches absentes/incomplètes restent.
       ------------------------------------------------------------ */

    const LORE = {};

    function add(key, frTitle, frCategory, frDescription,
                 enTitle, enCategory, enDescription,
                 url = null) {
        LORE[key] = {
            fr: { title: frTitle, category: frCategory, description: frDescription, url },
            en: { title: enTitle, category: enCategory, description: enDescription, url }
        };
    }

    /* Monde */
    add(
        "siriusmaat",
        "Sirius’Maat", "Monde",
        "Sirius’Maat désigne la plaque céleste originelle, associée à Maat, au sein du système galactique de Domen. Les plaques célestes Nu’reyu et Irodeus font partie de cette structure. Ses territoires, ses civilisations et ses phénomènes naturels s’inscrivent dans une géographie d’une ampleur exceptionnelle.",
        "Sirius’Maat", "World",
        "Sirius’Maat refers to the original celestial plate, associated with Maat, within the Domen galactic system. The Nu’reyu and Irodeus celestial plates are part of this structure. Its territories, civilizations, and natural phenomena exist within a geography of exceptional scale.",
        null
    );

    add(
        "nureyu",
        "Nu’Reyu", "Monde",
        "Nu’Reyu désigne la plaque céleste liée à l’Esprit de Grail au sein du système galactique de Domen. Les plaques célestes Sirius’Maat et Irodeus font partie de cet ensemble. Nu’Reyu est particulièrement réputé pour ses légendaires Granians de diamant, qui sont dotés d’une puissance incroyable.",
        "Nu’Reyu", "World",
        "Nu’Reyu refers to the celestial plate linked to the Spirit of Grail within the Domen galactic system. The celestial plates Sirius’Maat and Irodeus are part of this group. Nu’Reyu is particularly well-known for its legendary Diamond Granians, which are incredibly powerful.",
        null
    );

    add(
        "irodeus",
        "Irodeus", "Monde",
        "Irodeus désigne la plaque céleste liée à la Déesse mystérieuse O’Nacé au sein du système galactique de Domen. Les plaques célestes Sirius’Maat et Irodeus font partie de cet ensemble. Irodeus est souvent qualifié de port des Bénie’La, car ils y font escale plus fréquemment que sur n’importe quel autre monde.",
        "Irodeus", "World",
        "Irodeus refers to the celestial plate linked to the mysterious Goddess O’Nacé within the Domen galactic system. The celestial plates Sirius’Maat and Irodeus are both part of this complex. Irodeus is often described as the port of the Bénie’La, as they stop there more frequently than on any other world.",
        null
    );

    /* Cosmologie */
    add(
        "maat",
        "Maat", "Cosmologie",
        "",
        "Maat", "Cosmology",
        "",
        null
    );

    add(
        "zone-de-pivotage",
        "Zone de Pivotage", "Cosmologie",
        "",
        "Pivoting Zone", "Cosmology",
        "",
        null
    );

    add(
        "calendrier-gravitationnel",
        "Calendrier Gravitationnel", "Cosmologie",
        "",
        "Gravitational Calendar", "Cosmology",
        "",
        null
    );

    add(
        "champ-accelerateur",
        "Champ Accélérateur ou l’haleine de Sha-Thri", "Cosmologie",
        "Le Champ Accélérateur est une zone de magnification gravitationnelle créée par le noyau central de Shatrium, qui infecte la plaque de Sirius’Mat. Il attire, accélère et fait s’écraser les transports interplanétaires. Le champ accélère ses cibles dans la direction vers laquelle elles se déplacent déjà, éjectant ainsi les vaisseaux quittant la planète à haute vitesse vers les Anneaux d’Ali-Rahalilo et au-delà. La Colonie Auraan des Anneaux maîtrise cette propriété et l’utilise pour catapulter ses vaisseaux à grande vitesse lors de missions d’exploration. Le champ commence à environ 83 kilomètres d’altitude, ce qui explique pourquoi les montagnes de Sirius’Mat ne s’élèvent pas davantage : toute matière qui pénètre dans le champ est catapultée vers l’espace. Sa largeur fluctue, mais il forme toujours une sphère complète autour de la plaque, d’une épaisseur d’environ 20 kilomètres.",
        "Accelerator Field", "Cosmology",
        "The Accelerator Field is an area of gravitational magnification created by the central core of Shatrium, which infects the plate of Sirius’Mat. It attracts, accelerates, and causes interplanetary transports to crash. The field accelerates its targets in the direction they are already travelling, hurling vessels leaving the planet at high speeds towards the Rings and beyond. The Auraan Colony of the Rings of Ali-Rahalilo has mastered this property of the field and uses it to catapult its vessels at high speeds during exploration missions. The field begins at an altitude of approximately 83 kilometres, which explains why the mountains of Sirius’Mat do not rise any higher: any matter entering the field is catapulted into space. Its width fluctuates, but it always forms a complete sphere around the plate, approximately 20 kilometres thick.",
        null
    );

    add(
        "anneaux",
        "Anneaux d’Ali Rahalilo", "Cosmologie",
        "Les Anneaux sont une immense accumulation d’Alium-Rahalium provenant des centaines de milliers de vaisseaux Auraan qui, depuis plus de trois millions d’années, passent par-dessus bord de la plaque de Sirius’Mat. À l’origine, les Anneaux n’existaient pas. Ils se sont formés lorsque les premières centaines de vaisseaux Auraan ont commencé à s’accumuler au rebord de la bulle gravitationnelle de Sirius’Mat. Les habitants du Continent ignorent plus ou moins l’existence de la Colonie Auraan des Anneaux, bien que les scientifiques Roch aient remarqué que leur taille augmente depuis des centaines de millénaires. Les Auraan de la Colonie, fidèles à leur nature, regardent constamment vers ce qui demeure inexploré. Ils ont fini par se lasser de Sirius’Mat, et très peu de colonistes souhaitent y retourner. Cette tendance pourrait être accentuée par la forte concentration d’Alium-Rahalium, qui amplifie encore davantage les inclinations naturelles des Auraan.",
        "Rings of Ali Rahalilo", "Cosmology",
        "The Rings are a massive accumulation of Alium-Rahalium originating from the hundreds of thousands of Auraan vessels that have gone over the edge of the plate of Sirius’Mat for more than three million years. Originally, the Rings did not exist. They came into being when the first few hundred Auraan vessels began accumulating at the edge of Sirius’Mat’s gravitational bubble. The inhabitants of the Continent remain largely unaware of the Auraan Colony of the Rings, although Roch scientists have observed that the Rings have been growing for hundreds of millennia. Being Auraan, the colonists are always looking towards what remains unexplored. They eventually grew bored with Sirius’Mat, and very few colonists wish to return. This tendency may be the result of the high concentration of Alium-Rahalium, which further amplifies the Auraan's natural inclinations.",
        null
    );

    add(
        "couronne-de-rahalilo",
        "Couronne de Rahalilo", "Cosmologie",
        "",
        "Crown of Rahalilo", "Cosmology",
        "",
        null
    );

    add(
        "alium-rahalium",
        "Alium-Rahalium", "Cosmologie",
        "",
        "Alium-Rahalium", "Cosmology",
        "",
        null
    );

    add(
        "shatrium",
        "Shatrium", "Cosmologie",
        "EN :\n\n## CRÉATEURS, DIVINITÉS ET ESPRITS",
        "Shatrium", "Cosmology",
        "## CRÉATEURS, DIVINITÉS ET ESPRITS",
        null
    );

    /* Divinité */
    add(
        "grail",
        "Grail", "Divinité",
        "Grail est l'Ancien Créateur, associé à la vie et à la nature. Son éveil est à l'origine de la mise en mouvement de la matière sur Sirius’Maat. Les Granians le considèrent comme une figure fondatrice de leur existence et de leur conscience.",
        "Grail", "Deity",
        "Grail is the Ancient Creator, associated with life and nature. His awakening set matter into motion on Sirius’Maat. The Granians regard him as a foundational figure in their existence and consciousness.",
        "http://siriusmaat.github.io/Pages/Gods/Grail.html"
    );

    add(
        "sha-thri",
        "Sha-Thri", "Divinité",
        "Sha-Thri est une divinité mineure et un éclaireur des Shrakrull, une civilisation d’insectoïdes parasites ayant conquis un empire Géant. Elle a parasité Maat, provoquant la transformation de nombreux Crabb en Thri-Kreen. Elle est également à l’origine de l’invasion des Géants sur Sirius’Maat.",
        "Sha-Thri", "Deity",
        "Sha-Thri is a minor deity and a scout for the Shrakrull, a civilization of parasitic insectoids that conquered a Giant empire. She parasitized Maat, triggering the transformation of many Crabb into Thri-Kreen. She is also the one responsible for the Giants' invasion of Sirius’Maat.",
        null
    );

    /* Divinité primordiale */
    add(
        "ashararna",
        "Ashararna", "Divinité primordiale",
        "Ashararna est la déesse native de Sirius’Maat, incarnation de l'océan destructeur et de la force inévitable de la nature. Paradoxalement, elle possède une personnalité douce et mélancolique : elle semble regretter les destructions qu'elle inflige, contemplant le chaos avec une profonde tristesse. Ashararna est également couramment appelée Asharana.",
        "Ashararna", "Primordial Deity",
        "Ashararna is the native goddess of Sirius’Maat, embodying the destructive ocean and the inevitable force of nature. Paradoxically, she has a gentle and melancholic personality, seemingly regretting the destruction she brings. She is also commonly known as Asharana.",
        "http://siriusmaat.github.io/Ashararna"
    );

    add(
        "alirahalilo",
        "Ali-Rahalilo", "Divinité primordiale",
        "Ali-Rahalilo ne désigne pas un dieu, mais une infinité. Présence diffuse et insaisissable, Ali-Rahalilo est le souffle du changement et la promesse qu'aucune forme n'est définitive. Ils incarnent la transition et la métamorphose, qu'elle soit physique, spirituelle ou identitaire. Ali-Rahalilo est également couramment appelé Aliha Rahilo.",
        "Ali-Rahalilo", "Primordial Deity",
        "Ali-Rahalilo does not refer to a single god, but to an infinity. A diffuse and elusive presence, Ali-Rahalilo embodies change and the promise that no form is final. They represent transition and metamorphosis, whether physical, spiritual or personal. Ali-Rahalilo is also commonly called Aliha Rahilo.",
        "http://siriusmaat.github.io/AliRahalilo"
    );

    add(
        "krackabraham",
        "Krackabraham", "Divinité primordiale",
        "Krackabraham est le dieu du feu et des explosions, incarnation de l'étincelle de génie et de la réalisation soudaine. Il symbolise autant la clarté d'une idée brillante que la violence de sa manifestation. Chez lui, comprendre et détruire sont parfois deux étapes d'un même processus.",
        "Krackabraham", "Primordial Deity",
        "Krackabraham is the god of fire and explosions, embodying flashes of genius and sudden realization. He represents both the clarity of a brilliant idea and the violence of its manifestation. For him, understanding and destruction can be two stages of the same process.",
        "http://siriusmaat.github.io/Krackabraham"
    );

    /* Divinité supposée */
    add(
        "onace",
        "O’Nacé", "Divinité supposée",
        "O’Nacé est le nom donné par Oshycawe à une divinité qu'il soupçonne être liée aux rites des Bénie’La. Il ignore si ces créatures la nomment ainsi, ou même si elles lui donnent un nom. Certains théoriciens envisagent un lien ancien entre O’Nacé et Maat, mais cette idée demeure une hypothèse.",
        "O’Nace", "Suspected Deity",
        "O’Nace is the name Oshycawe gives to the deity he suspects may be connected to the rites of the Bénie’La. He does not know whether these creatures call it by that name or even whether they give it a name. Some theorists suggest an ancient connection between O’Nacé and Maat, but this remains a hypothesis.",
        "http://siriusmaat.github.io/Pages/Gods/ONace.html"
    );

    /* Phénomène divin */
    add(
        "haleine-de-sha-thri",
        "Haleine de Sha-Thri", "Phénomène divin",
        "",
        "Breath of Sha-Thri", "Divine Phenomenon",
        "",
        null
    );

    /* Artefact divin */
    add(
        "glandeslacrymalesdashararna",
        "Glandes lacrymales d’Ashararna", "Artefact divin",
        "Ces deux organes divins sont les glandes lacrymales arrachées à Ashararna lors d'un cataclysme oublié. Chacune contient une masse liquide en perpétuel mouvement, semblable à une mer miniature agitée de tempêtes internes.",
        "Ashararna’s Lacrimal Glands", "Divine Artifact",
        "These two divine organs are the lacrimal glands torn from Ashararna during a forgotten cataclysm. Each contains a constantly moving mass of liquid, resembling a miniature sea stirred by internal storms.",
        "http://siriusmaat.github.io/"
    );

    /* Gag’Némon (Primordial) */
    add(
        "doc-rogar",
        "Doc’Rogar", "Gag’Némon (Primordial)",
        "Doc’Rogar est une figure importante parmi les gnomes des hauteurs. Connu sous le nom de Frère du Ciel, il est également le cinquième Frère Gag’Némon. Les Gag’Némons sont des êtres profondément liés à leur Montagne d'Origine, qui porte le même nom. Il en existe six primordiaux.",
        "Doc’Rogar", "Gag’Némon (Primordial)",
        "Doc’Rogar is an important figure among the gnomes of the heights. Known as the Brother of the Sky, he is also the fifth Gag’Némon Brother. Gag’Némons are beings deeply connected to their Origin Mountain, which bears the same name. Six primordial Gag’Némons exist.",
        "https://siriusmaat.github.io/Pages/DocRogar.html"
    );

    add(
        "gongue",
        "Gongue", "Gag’Némon (Primordial)",
        "Gongue est le Frère Vengeur. Autrefois le Frère le plus proche de Saint Grail, il a été transformé par une corruption d'origine inconnue en Briseur de l'Équilibre et seigneur de la Non-Mort. Les lacs sulfureux de sa montagne abritent le Gongium, le plus dangereux des Némons connus. Il est également le sixième Frère Gag’Némon Primordial.",
        "Gongue", "Gag’Némon (Primordial)",
        "Gongue is the Vengeful Brother. Once the Brother closest to Saint Grail, he was transformed by an unknown corruption into the Breaker of Equilibrium and lord of Undeath. The sulfurous lakes of his mountain contain Gongium, the most dangerous known Némon. He is also the sixth Primordial Gag’Némon Brother.",
        "https://siriusmaat.github.io/Pages/Gongue.html"
    );

    add(
        "lino",
        "Lino", "Gag’Némon (Primordial)",
        "Lino est un Gag’Némon mystérieux et cryptique. Ces cavernes les plus profondes abritent le Linium. Dans cette montagne, le temps ne s’écoule pas au même rythme qu’à l’extérieur : une heure passée sous terre peut correspondre à une décennie au-dehors. Les profondeurs de Lino sont particulièrement dangereuses à explorer. Lino est le deuxième Frère Gag’Nemon Primordial.",
        "Lino", "Gag’Némon (Primordial)",
        "Lino is a mysterious and cryptic Gag’Nemon. Its deepest caverns house Linium. Within this mountain, time does not flow at the same pace as it does on the outside: one hour spent underground can correspond to a decade in the outside world. The depths of Lino are particularly dangerous to explore. Lino is the second Primordial Gag’Nemon Brother.",
        "http://siriusmaat.github.io/Pages/Lino.html"
    );

    add(
        "bhenlac",
        "Bhenlac", "Gag’Némon (Primordial)",
        "Bhenlac est le Frère Gardien et le troisième des Frères Gag’Némons. Il veille sur le Manarier. Sa montagne abrite des civils, des espèces végétales et animales, ainsi que des soldats blessés, retraités ou incapables de poursuivre le combat.",
        "Bhenlac", "Gag’Némon (Primordial)",
        "Bhenlac is the Guardian Brother and the third of the Gag’Nemon Brothers. He watches over Manarier. His mountain shelters civilians, plant and animal species, as well as wounded, retired and otherwise unfit soldiers.",
        "https://siriusmaat.github.io/Pages/Bhenlac.html"
    );

    add(
        "rabaram",
        "Rabaram", "Gag’Némon (Primordial)",
        "Quatrième des Frères Gag’Némons Primordiaux, Rabaram porte le surnom de Frère Festif. Bon vivant, imprévisible et amateur de désordre, il apprécie les changements et les situations qui échappent aux habitudes. Son goût pour les surprises s’est notamment manifesté lors de l’installation de l’Haleine de Sha’Thri, événement au cours duquel le sommet de sa montagne fut tranché.",
        "Rabaram", "Gag’Némon (Primordial)",
        "The fourth of the Primordial Gag’Némon Brothers, Rabaram is known as the Festive Brother. A jovial and unpredictable soul with a taste for mischief, he delights in change, surprises, and situations that defy convention. His fondness for the unexpected was particularly evident during the installation of Sha’Thri’s Breath, when the summit of his mountain was severed.",
        "https://siriusmaat.github.io/Pages/Rabaram.html"
    );

    add(
        "poth-breter",
        "Poth Breter", "Gag’Némon (Primordial)",
        "Poth Breter est le Frère Sage, le premier Frère Gag’Némon. Sa montagne abrite le Pilier du Savoir, une immense colonne presque indestructible entièrement constituée de Bretium pur. Elle traverse la montagne et renferme la plus ancienne bibliothèque du continent, antérieure aux grandes bibliothèques des Rochs et de Sooraa.",
        "Poth Breter", "Gag’Némon (Primordial)",
        "Poth Breter is the Wise Brother. His mountain houses the Pillar of Knowledge, an immense, almost indestructible column made entirely of pure Bretium. It runs through the mountain and contains the oldest library on the continent, predating the great libraries of the Rochs and Sooraa. Poth Breter connected the Pillar to a nearby fragment of Shatrium, allowing it to absorb some of its properties.",
        "https://siriusmaat.github.io/Pages/PothBreter.html"
    );

    /* Gag’Némons (Ensemble) */
    add(
        "gag-nemons",
        "Gag’Némons", "Gag’Némons (Ensemble)",
        "Les Gag’Némons sont d’immenses montagnes anciennes de Sirius’Maat. Chacune porte également le nom d’une divinité, appelée Frère ou Sœur de la montagne. Le nom désigne donc à la fois la montagne réelle et la divinité qui lui est associée.",
        "Gag’Némons", "Gag’Némons (Overview)",
        "The Gag’Némons are immense ancient mountains of Sirius’Maat. Each also bears the name of a deity, known as the mountain’s Brother or Sister. The name therefore refers both to the real mountain and to its associated deity.",
        null
    );

    /* Minéraux conscients */
    add(
        "nemons",
        "Némons", "Minéraux conscients",
        "Les Némons sont des minéraux conscients présents dans les Gag’Némons. Ils possèdent leur propre personnalité et communiquent par télépathie, au moyen de mots, d’images ou d’émotions. Chaque fragment développe sa propre personnalité lorsqu’il est séparé de sa montagne d’origine.",
        "Némons", "Conscious Minerals",
        "Némons are conscious minerals found within the Gag’Némons. They possess their own personalities and communicate telepathically through words, images or emotions. Each fragment develops its own personality when separated from its mountain of origin.",
        null
    );

    /* Praticiens de la Cristalchimie */
    add(
        "cristalchimistes",
        "Cristalchimistes", "Praticiens de la Cristalchimie",
        "Les Cristalchimistes apprennent à communiquer avec les Némons et à faire appel à leurs pouvoirs. Leur pratique repose sur l’écoute, la compréhension et la confiance : un Némon est un être conscient, et non un simple outil.",
        "Crystal Alchemists", "Practitioners of Crystal Alchemy",
        "Crystal Alchemists learn to communicate with Némons and draw upon their powers. Their practice relies on listening, understanding and trust: a Némon is a conscious being, not a mere tool.",
        null
    );

    /* Némon (Crystal) */
    add(
        "rabarium",
        "Rabarium", "Némon (Crystal)",
        "Le Rabarium se trouve sur les pentes de Gag’Nemon Rabaram. Ce Némon à la silhouette de flamme change lentement de couleur et se déplace librement : il roule dans son environnement et transforme les matières selon ses envies. Attiré par les individus imaginatifs, il communique en inondant leurs pensées d’images et de possibilités. Curieux, joueur et imprévisible, il est très courant chez les Cristalchimistes et particulièrement apprécié des architectes pour construire, entretenir et transformer les grandes cités. À Tar’Ormène, ses fragments s’aventurent parfois dans les rues et modifient les bâtiments. Le service de lutte contre les nuisibles d’Ormène (OPCD) tente de les ramener à la montagne, mais ils s’échappent souvent, d’où son surnom de « Minéral des Imbéciles ».",
        "Rabarium", "Némon (Crystal)",
        "Rabarium is found on the slopes of Gag’Nemon Rabaram. This flame-shaped Némon slowly changes colour and moves freely: it rolls through its surroundings and transforms materials according to its whims. Drawn to imaginative individuals, it communicates by flooding their thoughts with images and possibilities. Curious, playful and unpredictable, it is widely used by Crystal Alchemists and particularly valued by architects for building, maintaining and transforming the great cities. In Tar’Ormène, its fragments sometimes wander into the streets and alter buildings. The Ormène Pest Control Department (OPCD) tries to return them to the mountain, but they often escape, earning it the nickname ‘Mineral of Fools.’",
        null
    );

    add(
        "bretium",
        "Bretium", "Némon (Crystal)",
        "Le Bretium se développe près du Pilier du Savoir de Gag’Nemon Poth Breter. Ce minéral blanc scintillant est parcouru de filaments dorés lumineux. Némon introspectif et généralement coopératif, il remet volontiers en question les pensées de son Cristalchimiste et lui transmet ses propres réflexions. Il est le Némon le plus étroitement lié à Maat et permet de manipuler les forces d’équilibre et de distance.",
        "Bretium", "Némon (Crystal)",
        "Bretium grows near the Pillar of Knowledge of Gag’Nemon Poth Breter. This sparkling white mineral is crossed by luminous golden filaments. An introspective and generally cooperative Némon, it readily questions its Crystal Alchemist’s thoughts and transmits its own reflections to them. It is the Némon most closely connected to Maat and allows the forces of balance and distance to be manipulated.",
        null
    );

    add(
        "gongium",
        "Gongium", "Némon (Crystal)",
        "Le Gongium est le plus dangereux des Némons connus. Immergé dans les lacs sulfureux de Gag’Nemon Gongue, il est noir comme l'obsidienne, visqueux et parcouru d'un faible éclat vert émeraude. Il agit sur les frontières entre la vie et la mort, peut provoquer des mutations monstrueuses, créer des abominations ou ramener certains morts-vivants à la vie. Il semble dépourvu de conscience véritable, se déplace de manière autonome et provoque des mutations aléatoires chez les êtres vivants qui s'en approchent. Son extraction est extrêmement dangereuse. Les Géants semblent également chercher à s'en procurer, pour des raisons inconnues.",
        "Gongium", "Némon (Crystal)",
        "Gongium is the most dangerous known Némon. Submerged in the sulfurous lakes of Gag’Nemon Gongue, it is black as obsidian, viscous and threaded with a faint emerald-green glow. It acts upon the boundaries between life and death, can cause monstrous mutations, create abominations or bring certain undead back to life. It appears to lack true consciousness, moves autonomously and causes random mutations in living beings that approach it. Its extraction is extremely dangerous. The Giants also appear to be seeking it, for unknown reasons.",
        null
    );

    add(
        "linium",
        "Linium", "Némon (Crystal)",
        "Le Linium est un minéral aux reflets violacés, semblable à une goutte de mercure. Il se trouve dans les cavernes les plus profondes de Gag’Nemon Lino et agit sur le temps ainsi que sur les futurs possibles. Il communique rarement directement avec son porteur : il lui transmet plutôt des visions intuitives. Sa maîtrise exige une confiance absolue entre le minéral et son Cristalchimiste. Les seuls ordres connus à en faire usage sont le Stellarium et les Morgguh Lin’Rul.",
        "Linium", "Némon (Crystal)",
        "Linium is a mineral with violet reflections, resembling a drop of mercury. It is found in the deepest caverns of Gag’Nemon Lino and acts upon time and possible futures. It rarely communicates directly with its bearer, instead conveying intuitive visions. Mastering it requires absolute trust between the mineral and its Crystal Alchemist. The only known orders to use it are the Stellarium and the Morgguh Lin’Rul.",
        null
    );

    add(
        "rogarium",
        "Rogarium", "Némon (Crystal)",
        "Le Rogarium est un Némon bleuté aux taches blanches, présent dans les cavernes d’altitude de Doc’Rogar. Naturellement dépourvu de poids, il peut alléger et faire flotter tout ce qu’il touche, voire gonfler soudainement de volume. Doux, curieux et particulièrement docile, il est considéré comme le plus facile à apprivoiser des Némons.",
        "Rogarium", "Némon (Crystal)",
        "Rogarium is a blue-hued Némon dotted with white spots, found in the high-altitude caverns of Doc’Rogar. Naturally weightless, it can lighten anything it touches and make it float, as well as suddenly expand in volume. Gentle, curious, and particularly docile, it is considered the easiest Nemon to tame.",
        null
    );

    add(
        "bhenlium",
        "Bhenlium", "Némon (Crystal)",
        "Le Bhenlium est un minéral semblable au fer, parcouru d’une lumière intense et changeante. Il se trouve dans les cavernes de Gag’Nemon Bhenlac. Autoritaire et obstiné, il cherche à imposer sa volonté à son porteur, qui doit apprendre à lui tenir tête avant de le maîtriser. Les veines de Bhenlium sont surveillées par le Manarier afin de protéger Bhenlac contre une corruption semblable à celle qui a frappé Gongue.",
        "Bhenlium", "Némon (Crystal)",
        "Bhenlium is an iron-like mineral filled with an intense, shifting light. It is found in the caverns of Gag’Nemon Bhenlac. Authoritarian and stubborn, it seeks to impose its will upon its bearer, who must learn to stand their ground before mastering it. The veins of Bhenlium are monitored by Manarier to protect Bhenlac from corruption similar to that which struck Gongue.",
        null
    );

    add(
        "kiverium",
        "Kiverium", "Némon (Crystal)",
        "Némon de Bala’Kivera, le Kiverium est un alliage cristallin d’Asharium et de particules de Shatrium, formé sous la pression de l’Haleine de Sha’Thri. Il ne crée pas la météo, mais permet de diriger les phénomènes existants. Sa présence provoque une concentration intense, pouvant vider les pensées et entraîner une tension physique. Les Sooraa comptent le plus grand nombre de ses Cristalchimistes.",
        "Kiverium", "Némon (Crystal)",
        "Bala’Kivera’s Némon, Kiverium is a crystalline alloy of Asharium and Shatrium particles, formed under the pressure of Sha’Thri’s Breath. It cannot create weather, but allows existing weather phenomena to be directed. Its presence induces intense concentration, capable of emptying thoughts and causing physical tension. The Sooraa have the greatest number of its Crystal Alchemists.",
        "https://siriusmaat.github.io/Pages/BalaKivera.html"
    );

    /* Ville */
    add(
        "tar-ormene",
        "Tar’Ormène", "Ville",
        "Tar’Ormène était la ville la plus proche de Gag’Nemon Rabaram. Malheureusement, c’est la première capitale contemporaine à avoir chutée face à l’avènement de Géants de plus en plus ingénieux. Le Rabarium y était une présence familière : certains fragments roulent dans les rues et peuvent transformer les bâtiments durant la nuit.",
        "Tar’Ormène", "City",
        "Tar’Ormène was the city closest to Gag’Nemon Rabaram. Unfortunately, it was the first contemporary capital to fall before the rise of increasingly ingenious Giants. Rabarium was a familiar presence there: fragments of it can be found rolling through the streets, capable of transforming buildings overnight.",
        null
    );

    /* Service de lutte contre les nuisibles */
    add(
        "opcd",
        "OPCD", "Service de lutte contre les nuisibles",
        "L’OPCD est le service de lutte contre les nuisibles d’Ormène. Il tente notamment de récupérer les fragments de Rabarium qui s’aventurent dans les rues de Tar’Ormène pour les ramener sur les pentes de Rabaram.",
        "OPCD", "Pest Control Department",
        "The OPCD is Ormène’s pest control department. Among its duties, it tries to retrieve Rabarium fragments that wander into the streets of Tar’Ormène and return them to the slopes of Rabaram.",
        null
    );

    /* Surnom */
    add(
        "mineral-des-imbeciles",
        "Minéral des Imbéciles", "Surnom",
        "Le « Minéral des Imbéciles » est le surnom donné au Rabarium en raison de la facilité avec laquelle certains de ses fragments échappent aux personnes qui tentent de les capturer.",
        "Mineral of Fools", "Nickname",
        "‘Mineral of Fools’ is a nickname given to Rabarium because some of its fragments are remarkably good at escaping those who try to capture them.",
        null
    );

    /* Lieu / Environnement */
    add(
        "lacs-sulfureux",
        "Lacs sulfureux", "Lieu / Environnement",
        "Les lacs sulfureux de Gag’Nemon Gongue sont les eaux dans lesquelles se trouve le Gongium.",
        "Sulfurous Lakes", "Place / Environment",
        "The sulfurous lakes of Gag’Nemon Gongue are the waters in which Gongium is found.",
        null
    );

    /* Phénomène / État */
    add(
        "non-mort",
        "Non-Mort", "Phénomène / État",
        "La Non-Mort est le domaine sur lequel Gongue exerce son pouvoir. Le Gongium agit sur les frontières entre la vie et la mort, et certains Élus de Yelu’Nam affirment avoir trouvé un moyen de la soigner.",
        "Undeath", "Phenomenon / State",
        "Undeath is the domain over which Gongue holds power. Gongium acts upon the boundaries between life and death, and some of the Chosen of Yelu’Nam claim to have found a way to heal it.",
        null
    );

    /* Personnage / Divinité */
    add(
        "saint-grail",
        "Saint Grail", "Personnage / Divinité",
        "Saint Grail était autrefois le Frère dont Gongue était le plus proche.",
        "Saint Grail", "Character / Deity",
        "Saint Grail was once the Brother to whom Gongue was closest.",
        null
    );

    /* Titre */
    add(
        "briseur-de-equilibre",
        "Briseur de l'Équilibre", "Titre",
        "Briseur de l'Équilibre est le titre sous lequel Gongue est désormais connu depuis sa corruption d'origine inconnue.",
        "Breaker of Equilibrium", "Title",
        "Breaker of Equilibrium is the title by which Gongue is now known following his corruption of unknown origin.",
        null
    );

    add(
        "archidruidesse",
        "Archidruidesse", "Titre",
        "Archidruidesse est le titre que certaines rumeurs attribuent à Yelu’Nam. Cette identité n'est pas confirmée.",
        "Archdruidess", "Title",
        "Archdruidess is the title that some rumours attribute to Yelu’Nam. This identity is unconfirmed.",
        null
    );

    /* Groupe de Cristalchimistes */
    add(
        "elus-de-yelu-nam",
        "Élus de Yelu’Nam", "Groupe de Cristalchimistes",
        "Les Élus de Yelu’Nam sont un groupe de Cristalchimistes qui utilise ouvertement le Gongium. Ils affirment pouvoir purifier le minéral en traversant sa corruption plutôt qu'en cherchant seulement à la contenir. Beaucoup ont échoué ; certains ont été exécutés pour avoir manipulé des forces corrompues. D'autres auraient réussi à soigner la Non-Mort et à briser le cycle de la corruption.",
        "Chosen of Yelu’Nam", "Group of Crystal Alchemists",
        "The Chosen of Yelu’Nam are a group of Crystal Alchemists who openly use Gongium. They claim they can purify the mineral by passing through its corruption rather than merely containing it. Many have failed; some were executed for manipulating corrupted forces. Others are said to have healed Undeath and broken the cycle of corruption.",
        null
    );

    /* Individu mystérieux */
    add(
        "yelu-nam",
        "Yelu’Nam", "Individu mystérieux",
        "Personne ne sait réellement qui est Yelu’Nam. Il est raconté qu'il pourrait s'agir d'une Archidruidesse. Aucun individu extérieur à ses Élus ne l'aurait jamais rencontrée.",
        "Yelu’Nam", "Mysterious Individual",
        "No one truly knows who Yelu’Nam is. Rumour has it that Yelu’Nam may be an Archdruidess. No one outside the Chosen is said to have ever met them.",
        null
    );

    /* Peuple */
    add(
        "granians",
        "Granians", "Peuple",
        "Les Granians sont des êtres de matière dont l'éveil est associé à Grail. Leur existence est intimement liée à la transformation et à l'évolution de la matière. Ceci est un gros article. Pour en savoir plus:",
        "Granians", "People",
        "The Granians are beings of matter whose awakening is associated with Grail. Their existence is closely tied to the transformation and evolution of matter.",
        "http://siriusmaat.github.io/Pages/Races/Granians.html"
    );

    add(
        "geants",
        "Géants", "Peuple",
        "",
        "Giants", "People",
        "",
        null
    );

    add(
        "crabbs",
        "Crabbs", "Peuple",
        "Les Crabb regroupent plusieurs grandes lignées de peuples arthropodes de Sirius’Maat : les Aquaans, Auraans, Terraans, Ignaans, Rochs et Arcanis. Au fil de leur histoire, ces lignées ont donné naissance à diverses branches et populations métissées, parmi lesquelles les Bouaans, Magmaans, Cendraans et Mistaan. Leurs origines, leurs adaptations et leurs relations ont façonné une grande diversité de cultures et de civilisations sur le Continent. Ceci est un immense article. Pour en savoir plus:",
        "Crabbs", "People",
        "The Crabb encompass several major lineages of arthropod peoples on Sirius’Maat: the Aquaans, Auraans, Terraans, Ignaans, Rochs, and Arcanis. Throughout their history, these lineages have given rise to various branches and mixed populations, including the Bouaans, Magmaans, Cendraans, and Mistaan. Their origins, adaptations, and relationships have shaped a wide diversity of cultures and civilizations across the Continent.",
        "http://siriusmaat.github.io/Pages/Races/Crabbs.html"
    );

    add(
        "crabbs-terrans",
        "Crabbs Terrans", "Peuple",
        "",
        "Terran Crabbs", "People",
        "",
        null
    );

    add(
        "tabaxis",
        "Tabaxis", "Peuple",
        "Les origines des Tabaxis remontent à l’arrivée de Géants venus de Shakrull sur Sirius’Maat. Leur histoire est liée à Maat ; un lien avec cette divinité aurait donné naissance à un collectif ancestral, à partir duquel le peuple Tabaxi a progressivement pris forme. Les Tabaxis ressemblent à des êtres félins. Ceci est un grand article. Pour en savoir plus:",
        "Tabaxis", "People",
        "The origins of the Tabaxi lie in the arrival of Giants from Shakrull on Sirius’Maat. Their history is linked to Maat; a connection with this deity is said to have given rise to an ancestral collective, from which the Tabaxi people gradually took shape. The Tabaxi resemble cat-folk.",
        "http://siriusmaat.github.io/Pages/Races/Tabaxis.html"
    );

    add(
        "thri-kreen",
        "Thri-Kreen", "Peuple",
        "",
        "Thri-Kreen", "People",
        "",
        null
    );

    add(
        "aquaan",
        "Aquaan", "Peuple",
        "",
        "Aquaan", "People",
        "",
        null
    );

    add(
        "aquaan-sooraa",
        "Aquaan Sooraa", "Peuple",
        "",
        "Aquaan Sooraa", "People",
        "",
        null
    );

    add(
        "auraan",
        "Auraan", "Peuple",
        "",
        "Auraan", "People",
        "",
        null
    );

    add(
        "altiens",
        "Altiens", "Peuple",
        "",
        "Altiens", "People",
        "",
        null
    );

    add(
        "gnomes-des-hauteurs",
        "Gnomes des hauteurs", "Peuple",
        "Les gnomes des hauteurs vivent dans les régions élevées tel que le Doc’Rogar, Scavalles et les 3 Selammel. Ils sont notamment associés aux Aluines de Pêluqê et au culte de Doc’Rogar.",
        "Highland Gnomes", "People",
        "Highland gnomes dwell in elevated regions such as Doc’Rogar, Scavalles, and the three Selammel. They are notably associated with the Aluines of Pêluqê and the cult of Doc’Rogar.",
        null
    );

    add(
        "freres-du-ciel",
        "Frères du Ciel", "Peuple",
        "Les Frères du Ciel sont des disciples du Doc’Rogar.",
        "Sky Brothers,", "People",
        "The Brothers of the Sky are disciples of Doc’Rogar.",
        null
    );

    /* Groupe culturel */
    add(
        "shamans-geants",
        "Shamans Géants", "Groupe culturel",
        "",
        "Giant Shamans", "Cultural Group",
        "",
        null
    );

    /* Créatures célestes */
    add(
        "beniela",
        "Bénie’La", "Créatures célestes",
        "Les Bénie’La sont de gigantesques créatures semblables à des baleines célestes, capables de traverser le vide entre les mondes. Leur corps peut abriter des écosystèmes entiers : végétation, organismes, colonies, voyageurs et peuples. Elles semblent relier Sirius’Maat, Nu’Reyu et Irodeus, transportant avec elles des espèces endémiques, des histoires et parfois des civilisations entières.",
        "Benie’La", "Celestial Creatures",
        "The Benie’La are gargantuan creatures resembling celestial whales, capable of crossing the void between worlds. Their bodies can shelter entire ecosystems: vegetation, organisms, colonies, travelers and peoples. They appear to connect Sirius’Maat, Nu’Reyu and Irodeus, carrying endemic species, histories and sometimes entire civilizations.",
        null
    );

    /* Créature */
    add(
        "aluine-de-peluqe",
        "Aluine de Pêluqê", "Créature",
        "Les Aluines de Pêluqê sont de gigantesques oiseaux blancs, puissants et adaptés aux vents des hautes altitudes. Leur envergure et leur force leur permettent de transporter des cavaliers. Les gnomes des hauteurs les apprivoisent et les montent pour parcourir les hauteurs.",
        "Aluine of Pêluqê", "Creature",
        "The Aluines of Pêluqê are enormous white birds, powerful and adapted to the winds of great heights. Their wingspan and strength allow them to carry riders. The highland gnomes tame and ride them to travel across the upper reaches.",
        null
    );

    add(
        "barabara",
        "Barabara", "Créature",
        "Le Barabara est un mollusque brun pouvant atteindre 30 mètres de long, apprécié des Terraans pour sa chair raffinée, notamment en Baraburger aux Algues, et utilisé comme appât par les chasseurs-pêcheurs Aquaans. Il produit également une colle extrêmement puissante lorsqu’il est agressé, dont l’exploitation fait débat. Certains Krack’Akken adultes sont même retrouvés empêtrés dans cette substance.",
        "Barabara", "Creature",
        "The Barabara is a brown mollusc that can grow up to 30 metres long. Its meat is prized by Terraans, particularly in the form of Seaweed Baraburgers, and it is used as bait by Aquaan hunters and fishers. When threatened, it also produces an extremely powerful adhesive, whose potential uses remain controversial. Some adult Krack’Akken have even been found tangled in this substance.",
        null
    );

    add(
        "razatan",
        "Raz’Atan", "Créature",
        "Raz’Atan est une créature colossale, à mi-chemin entre un roc, un pic et un cap, habitée par les Glaçaans. Ceux-ci ont bâti Tar’Zaan, leur capitale, sur son corps. Issus d’un mélange entre Auraans et Aquaans Doon, les Glaçaans seraient parvenus à vaincre cette créature, fils d’Asharana. Tar’Zaan daterait d’environ 80 000 ACO.",
        "Raz’Atan", "Creature",
        "Raz’Atan is a colossal creature, resembling a cross between a rock, a peak, and a headland, inhabited by the Glaçaans. They built Tar’Zaan, their capital, upon its body. Descended from a mixture of Auraans and Doon Aquaans, the Glaçaans are said to have defeated this creature, a son of Asharana. Tar’Zaan is believed to date back to approximately 80,000 ACO.",
        null
    );

    add(
        "krackakken",
        "Krack’Akken", "Créature",
        "Les Krack’Akken sont des créatures mythiques des profondeurs aquaanes, reconnaissables à leur corps massif, leur couronne de plaques osseuses et leurs longs tentacules parcourus de nervures lumineuses. Leur origine fait débat entre Ignaan et Aquaan, ces derniers les considérant comme d’anciennes puissances des océans. Certains portent des cristaux Divins ou Némonaux incrustés dans leur corps. L’un d’eux fut dompté par Lagaal Faldoon, dirigeant d’Aquapol, et protège désormais les eaux de Ropustopol en attaquant les navires géants.",
        "Krack’Akken", "Creature",
        "Krack’Akken are mythical creatures of the Aquaan depths, recognizable by their massive bodies, crowns of bony plates, and long tentacles crossed with luminous veins. Their origins remain disputed between Ignaan and Aquaan, the latter regarding them as ancient powers of the oceans. Some bear Divine or Némonal crystals embedded in their bodies. One was tamed by Lagaal Faldoon, ruler of Aquapol, and now protects the waters of Ropustopol by attacking Giant ships.",
        null
    );

    add(
        "nemonal",
        "Némonal", "Créature",
        "",
        "Némonal", "Creature",
        "",
        null
    );

    /* Structure / Bibliothèque */
    add(
        "pilier-du-savoir",
        "Pilier du Savoir", "Structure / Bibliothèque",
        "Le Pilier du Savoir est une immense colonne qui traverse la montagne de Gag’Nemon Poth Breter. Presque indestructible, il est entièrement constitué de Bretium pur et abrite la plus ancienne bibliothèque du continent, antérieure même aux grandes bibliothèques des Rochs et de Sooraa. Poth Breter l'a relié à un fragment de Shatrium situé à proximité, lui permettant d'en absorber certaines propriétés.",
        "Pillar of Knowledge", "Structure / Library",
        "The Pillar of Knowledge is an immense column that runs through the mountain of Gag’Nemon Poth Breter. Almost indestructible, it is made entirely of pure Bretium and houses the oldest library on the continent, predating even the great libraries of the Rochs and Sooraa. Poth Breter connected it to a nearby fragment of Shatrium, allowing it to absorb some of its properties.",
        null
    );

    /* Civilisation */
    add(
        "rochs",
        "Rochs", "Civilisation",
        "",
        "Rochs", "Civilization",
        "",
        null
    );

    add(
        "sooraa",
        "Sooraa", "Civilisation",
        "",
        "Sooraa", "Civilization",
        "",
        null
    );

    /* Personnage */
    add(
        "oshycawe",
        "Oshycawe", "Personnage",
        "Oshycawe est un chercheur et explorateur interplanaire, visiteur de la galaxie de Domen.",
        "Oshycawe", "Character",
        "Oshycawe is an interplanetary researcher and explorer, a visitor from the Domen galaxy.",
        null
    );

    add(
        "orvane-tressel",
        "Orvane Tressel", "Personnage",
        "",
        "Orvane Tressel", "Character",
        "",
        null
    );

    add(
        "dolotragor-gherzak",
        "Dolotragor Gherzak", "Personnage",
        "",
        "Dolotragor Gherzak", "Character",
        "",
        null
    );

    add(
        "miravel-mirmiravael",
        "Miravel Mirmiravael", "Personnage",
        "",
        "Miravel Mirmiravael", "Character",
        "",
        null
    );

    add(
        "van-ilia-tenebris",
        "Van’Ilia Ténébris", "Personnage",
        "",
        "Van’Ilia Ténébris", "Character",
        "",
        null
    );

    add(
        "moushtolmec",
        "Moushtolmec", "Personnage",
        "",
        "Moushtolmec", "Character",
        "",
        null
    );

    add(
        "aoon-ron-vomatar",
        "Aoon’Ron Vomatar", "Personnage",
        "",
        "Aoon’Ron Vomatar", "Character",
        "",
        null
    );

    add(
        "titiana-del-solaam",
        "Titiana Del Solaam", "Personnage",
        "",
        "Titiana Del Solaam", "Character",
        "",
        null
    );

    add(
        "incath-nu-rak",
        "Incath Nu’Rak", "Personnage",
        "",
        "Incath Nu’Rak", "Character",
        "",
        null
    );

    /* Personnage / Lieu */
    add(
        "atah-nam",
        "Atah’Nam", "Personnage / Lieu",
        "",
        "Atah’Nam", "Character / Place",
        "",
        null
    );

    add(
        "papurika",
        "Papurika", "Personnage / Lieu",
        "",
        "Papurika", "Character / Place",
        "",
        null
    );

    /* Cité granienne */
    add(
        "manarier",
        "Manarier", "Cité granienne",
        "Le Manarier est la plus grande cité granienne de Sirius’Maat et l'une des principales puissances militaires du continent. Certains le considèrent comme la capitale des Granians, même si la notion de capitale leur est étrangère. Construite en pierre et en terre rouge, la cité présente une architecture massive, sobre et stable. Sous la titanesque roche qui lui sert de toit, elle se prolonge profondément sous terre : c'est le Bunker Manarien.",
        "Manarier", "Granian City",
        "Manarier is the largest Granian city on Sirius’Maat and one of the continent's major military powers. Some consider it the Granians' capital, although the very notion of a capital is foreign to their culture. Built from stone and red earth, the city has a massive, restrained and stable architecture. Beneath the titanic rock that serves as its roof, it extends deep underground: this is the Manarian Bunker.",
        "http://siriusmaat.github.io/Pages/Cities/Manarier.html"
    );

    /* Cité / Peuple tabaxi */
    add(
        "rachamel",
        "Rachamel", "Cité / Peuple tabaxi",
        "",
        "Rachamel", "City / Tabaxi People",
        "",
        null
    );

    /* Cité / Région */
    add(
        "amarynthe",
        "Amarynthe", "Cité / Région",
        "",
        "Amarynthe", "City / Region",
        "",
        null
    );

    add(
        "tar-lenga-am",
        "Tar’Lenga’Am", "Cité / Région",
        "",
        "Tar’Lenga’Am", "City / Region",
        "",
        null
    );

    /* Lieu */
    add(
        "tel-rhiod",
        "Tel’Rhiod", "Lieu",
        "",
        "Tel’Rhiod", "Place",
        "",
        null
    );

    add(
        "tar-auraan",
        "Tar Auraan", "Lieu",
        "",
        "Tar Auraan", "Place",
        "",
        null
    );

    add(
        "tar-manawaa",
        "Tar Manawaa", "Lieu",
        "",
        "Tar Manawaa", "Place",
        "",
        null
    );

    add(
        "gal-tela",
        "Gal’Tela", "Lieu",
        "",
        "Gal’Tela", "Place",
        "",
        null
    );

    add(
        "koma",
        "Koma", "Lieu",
        "",
        "Koma", "Place",
        "",
        null
    );

    add(
        "hell-whims",
        "Hell-Whims", "Lieu",
        "",
        "Hell-Whims", "Place",
        "",
        null
    );

    add(
        "rot-pulos",
        "Rot’Pulos", "Lieu",
        "",
        "Rot’Pulos", "Place",
        "",
        null
    );

    add(
        "gar-epirre",
        "Gar’Epirre", "Lieu",
        "",
        "Gar’Epirre", "Place",
        "",
        null
    );

    add(
        "dunever",
        "Dunever", "Lieu",
        "",
        "Dunever", "Place",
        "",
        null
    );

    add(
        "pilleas-ormene",
        "Pilleas Ormène", "Lieu",
        "",
        "Pilleas Ormène", "Place",
        "",
        null
    );

    add(
        "mera-vocava",
        "Mera’Vocava", "Lieu",
        "",
        "Mera’Vocava", "Place",
        "",
        null
    );

    add(
        "trois-selammel",
        "Trois Selammel", "Lieu",
        "",
        "Trois Selammel", "Place",
        "",
        null
    );

    add(
        "aldadar",
        "Aldadar", "Lieu",
        "",
        "Aldadar", "Place",
        "",
        null
    );

    add(
        "baernalium",
        "Baernalium", "Lieu",
        "",
        "Baernalium", "Place",
        "",
        null
    );

    add(
        "spirale-dankhali",
        "Spirale d’Ankhali", "Lieu",
        "",
        "Spiral of Ankhali", "Place",
        "",
        null
    );

    add(
        "nalfheschnie",
        "Nalfheschnie", "Lieu",
        "",
        "Nalfheschnie", "Place",
        "",
        null
    );

    add(
        "tomahhok",
        "Tomahhok", "Lieu",
        "",
        "Tomahhok", "Place",
        "",
        null
    );

    add(
        "eveteque",
        "Eveteque", "Lieu",
        "",
        "Eveteque", "Place",
        "",
        null
    );

    add(
        "tertekk",
        "Tertekk", "Lieu",
        "",
        "Tertekk", "Place",
        "",
        null
    );

    add(
        "pilarok",
        "Pilarok", "Lieu",
        "",
        "Pilarok", "Place",
        "",
        null
    );

    add(
        "bras-de-calahar",
        "Le Bras de Calahar", "Lieu",
        "",
        "The Arm of Calahar", "Place",
        "",
        null
    );

    add(
        "dome-du-ti-sha",
        "Dôme du Ti-Sha", "Lieu",
        "",
        "Dome of Ti-Sha", "Place",
        "",
        null
    );

    add(
        "arene-de-roc-fu",
        "Arène de Roc-Fu", "Lieu",
        "",
        "Roc-Fu Arena", "Place",
        "",
        null
    );

    add(
        "croute-de-livre",
        "Croûte de Livre", "Lieu",
        "",
        "Book Crust", "Place",
        "",
        null
    );

    add(
        "chiarre-egaree",
        "Chiarre Égarée", "Lieu",
        "",
        "Lost Chiarre", "Place",
        "",
        null
    );

    add(
        "brol-puri",
        "Brol Puri", "Lieu",
        "",
        "Brol Puri", "Place",
        "",
        null
    );

    add(
        "calahar-prok",
        "Calahar Prok", "Lieu",
        "",
        "Calahar Prok", "Place",
        "",
        null
    );

    add(
        "cirque-de-psychose",
        "Cirque de Psychose", "Lieu",
        "",
        "Circus of Psychosis", "Place",
        "",
        null
    );

    add(
        "clou-fondu",
        "Clou Fondu", "Lieu",
        "",
        "Molten Nail", "Place",
        "",
        null
    );

    /* Cité géante */
    add(
        "ropustopol",
        "Ropustopol", "Cité géante",
        "",
        "Ropustopol", "Giant City",
        "",
        null
    );

    add(
        "palpe-ses",
        "Palpe’Ses", "Cité géante",
        "",
        "Palpe’Ses", "Giant City",
        "",
        null
    );

    add(
        "canducos",
        "Canducos", "Cité géante",
        "",
        "Canducos", "Giant City",
        "",
        null
    );

    add(
        "petit-yaffar",
        "Petit Yaffar", "Cité géante",
        "",
        "Petit Yaffar", "Giant City",
        "",
        null
    );

    add(
        "petite-julie",
        "Petite Julie", "Cité géante",
        "",
        "Petite Julie", "Giant City",
        "",
        null
    );

    add(
        "cirepupe",
        "Cire’Pupe", "Cité géante",
        "Cire’Pupe est une cité géante située au centre de Sirius’Maat, bâtie sur un territoire saturé de nappes de Pet-Troll et de Dhiarresel. Le sol y est noir, épais et instable, traversé de fissures suintantes et de geysers bitumineux pouvant atteindre plusieurs kilomètres de hauteur. Les Géants de Cire’Pupe éprouvent une profonde aversion pour le Manarier.",
        "Cire’Pupe", "Giant City",
        "Cire’Pupe is a Giant city located in the center of Sirius’Maat, built on territory saturated with deposits of Shart-Troll and Dhiarresel. The ground is black, thick and unstable, crossed by seeping fissures and bituminous geysers that can reach several kilometers in height. The Giants of Cire’Pupe have a deep aversion to Manarier.",
        "http://siriusmaat.github.io/Pages/Cities/CirePupe.html"
    );

    add(
        "lelle",
        "Lelle", "Cité géante",
        "",
        "Lelle", "Giant City",
        "",
        null
    );

    add(
        "lise",
        "Lise", "Cité géante",
        "",
        "Lise", "Giant City",
        "",
        null
    );

    add(
        "mohu-grabe",
        "Mohu’Grabé", "Cité géante",
        "",
        "Mohu’Grabé", "Giant City",
        "",
        null
    );

    add(
        "brioches",
        "Brioches", "Cité géante",
        "",
        "Brioches", "Giant City",
        "",
        null
    );

    add(
        "sabestopol",
        "Sabestopol", "Cité géante",
        "",
        "Sabestopol", "Giant City",
        "",
        null
    );

    /* Cité */
    add(
        "santa-epirre",
        "Santa’Epirre", "Cité",
        "",
        "Santa’Epirre", "City",
        "",
        null
    );

    add(
        "rivenal",
        "Rivenal", "Cité",
        "",
        "Rivenal", "City",
        "",
        null
    );

    /* Cité auraan */
    add(
        "tar-pararyie",
        "Tar’Pararyie", "Cité auraan",
        "",
        "Tar’Pararyie", "Auraan City",
        "",
        null
    );

    /* Montagne */
    add(
        "montagne-de-rabaram",
        "Montagne de Rabaram", "Montagne",
        "",
        "Mount Rabaram", "Mountain",
        "",
        null
    );

    add(
        "mont-amarynthe",
        "Mont Amarynthe", "Montagne",
        "",
        "Mount Amarynthe", "Mountain",
        "",
        null
    );

    /* Région / Lieu */
    add(
        "altis",
        "Altis", "Région / Lieu",
        "",
        "Altis", "Region / Place",
        "",
        null
    );

    /* Région */
    add(
        "vino-rinoire",
        "Vino-Rinoire", "Région",
        "",
        "Vino-Rinoire", "Region",
        "",
        null
    );

    add(
        "cote-des-tours",
        "Côte des Tours", "Région",
        "",
        "Coast of Towers", "Region",
        "",
        null
    );

    /* Région historique */
    add(
        "ormene",
        "Ormène", "Région historique",
        "",
        "Ormène", "Historical Region",
        "",
        null
    );

    /* Port / Lieu */
    add(
        "pilleas-pararyie",
        "Pilleas Pararyie", "Port / Lieu",
        "",
        "Pilleas Pararyie", "Port / Place",
        "",
        null
    );

    /* Ordre de Cristalchimistes */
    add(
        "morgguh-lin-rul",
        "Morgguh Lin’Rul", "Ordre de Cristalchimistes",
        "Les Morgguh Lin’Rul font partie des seuls ordres Terraans connus à faire usage du Linium.",
        "Morgguh Lin’Rul", "Order of Crystal Alchemists",
        "The Morgguh Lin’Rul are among the only known Terraan tribes to make use of Linium.",
        null
    );

    /* Institution / Lieu */
    add(
        "stellarium",
        "Stellarium", "Institution / Lieu",
        "",
        "Stellarium", "Institution / Place",
        "",
        null
    );

    /* Lieu / Région */
    add(
        "crabborea",
        "Crabborea", "Lieu / Région",
        "",
        "Crabborea", "Place / Region",
        "",
        null
    );

    /* Artefact */
    add(
        "palaisdegrail",
        "Palais de Grail", "Artefact",
        "Le Palais de Grail est une forteresse volante colossale de 300 mètres de long, 100 mètres de large et 500 mètres de haut. Conçu comme une arme de guerre et un bastion mobile, il fut créé par l'Ancien Gaïan pour le Manarier afin de mener des campagnes militaires au-dessus des territoires ennemis.",
        "Grail’s Palace", "Artifact",
        "Grail’s Palace is a colossal flying fortress, 300 meters long, 100 meters wide and 500 meters high. Designed as a weapon of war and a mobile stronghold, it was created by the Ancient Gaïan for Manarier to conduct military campaigns above enemy territory.",
        "http://siriusmaat.github.io/"
    );

    add(
        "armure-de-dequatre",
        "Armure de Déquatre", "Artefact",
        "",
        "Armor of Déquatre", "Artifact",
        "",
        null
    );

    add(
        "gong-roch",
        "Gong Roch", "Artefact",
        "",
        "Gong Roch", "Artifact",
        "",
        null
    );

    /* Infrastructure */
    add(
        "bunker-manarien",
        "Bunker Manarien", "Infrastructure",
        "Le Bunker Manarien constitue l'immense prolongement souterrain du Manarier, enfoui sous une couverture rocheuse titanesque.",
        "Manarian Bunker", "Infrastructure",
        "The Manarian Bunker is the immense underground extension of Manarier, buried beneath a titanic layer of rock.",
        null
    );

    add(
        "reseau-messager",
        "Réseau Messager", "Infrastructure",
        "",
        "Messenger Network", "Infrastructure",
        "",
        null
    );

    /* Infrastructure militaire */
    add(
        "forts-de-grail",
        "Forts de Grail", "Infrastructure militaire",
        "",
        "Forts of Grail", "Military Infrastructure",
        "",
        null
    );

    /* Objet */
    add(
        "char-tabaxi",
        "Char Tabaxi", "Objet",
        "",
        "Tabaxi Cart", "Object",
        "",
        null
    );

    add(
        "ges-gangha",
        "Ges’Gangha", "Objet",
        "",
        "Ges’Gangha", "Object",
        "",
        null
    );

    /* Objet / Créature */
    add(
        "scervalle",
        "Scervalle", "Objet / Créature",
        "",
        "Scervalle", "Object / Creature",
        "",
        null
    );

    /* Discipline */
    add(
        "cristalchimie",
        "Cristalchimie", "Discipline",
        "",
        "Crystalchemy", "Discipline",
        "",
        null
    );

    /* Courant culturel */
    add(
        "manarisme",
        "Manarisme", "Courant culturel",
        "",
        "Manarism", "Cultural Movement",
        "",
        null
    );

    /* Institution */
    add(
        "conseil-de-chanym",
        "Conseil de Chanym", "Institution",
        "",
        "Council of Chanym", "Institution",
        "",
        null
    );

    /* Phénomène */
    add(
        "maree-des-sequences",
        "Marée des Séquences", "Phénomène",
        "",
        "Tide of Sequences", "Phenomenon",
        "",
        null
    );

    /* Lieu / Structure */
    add(
        "dome-krackabraham",
        "Le Soleil/Le Dôme de Krackabraham", "Lieu / Structure",
        "Cette gigantesque hémisphère abrite le palais de Krackabraham. Originellement inhabité, le Dôme a été modifié à l'arrivée de Krackabraham sur Sirius’Mat. Le côté plat de l’hémisphère constitue une plage gigantesque, aménagée de jacuzzis, de saunas, d’hôtels luxueux et de divers laboratoires en Adamantine. Ce matériau est indispensable à la préservation de la structure du Dôme, car Krackabraham et ses élus ont tendance à provoquer un véritable carnage explosif. Les colonistes Auraan viennent parfois y séjourner. Quant aux clercs les plus bénis de Krackabraham, ils résident au sein du Dôme et y vivent en immortalité.",
        "Sun/Krackabraham's Dome", "Lieu / Structure",
        "This gigantic hemisphere houses the palace of Krackabraham. Originally uninhabited, the Dome was modified when Krackabraham arrived on Sirius’Mat. The flat side of the hemisphere is an enormous beach, equipped with jacuzzis, saunas, luxurious hotels, and various laboratories made of Adamantine. Adamantine is necessary to preserve the Dome's structure, as Krackabraham and his chosen ones have a tendency to cause explosive devastation. Auraan colonists occasionally come to visit. Krackabraham's most blessed clerics, meanwhile, reside here and live in immortality.",
        null
    );

    /* Gag’Némon (Ancien) */
    add(
        "balakivera",
        "Bala’Kivera", "Gag’Némon (Ancien)",
        "Née Demi-Terraan, fille d’Asharana et d’Atah’Nam, Bala’Kivera devint Archidruidesse durant la rébellion contre les Shrakrull. Lors de la brèche des portails, elle se sacrifia pour protéger Sirius’Maat de l’invasion et fut élevée au rang de Gag’Némon par sa mère. Gag’Némon Ancienne de la météo et Veilleuse des abysses, elle protège le Continent de l’Haleine de Sha’Thri et des mondes hostiles au-delà. Elle est également considérée comme la sœur de Bhenlac, la Soeur Tempestive. Biologiquement, et pas que symboliquement !",
        "Bala’Kivera", "Gag’Némon (Ancien)",
        "Born Demi-Terraan, daughter of Asharana and Atah’Nam, Bala’Kivera became an Archdruidess during the rebellion against the Shrakrull. When the world portals were breached, she sacrificed herself to protect Sirius’Maat from invasion, and her mother elevated her to the rank of Gag’Némon. An Ancient Gag’Némon of weather and Watcher of the Abyss, she shields the Continent from Sha’Thri’s Breath and the hostile worlds beyond. She is also regarded as Bhenlac’s sister.",
        "https://siriusmaat.github.io/Pages/BalaKivera.html"
    );

    add(
        "aurocerus",
        "Aurocérus", "Gag’Némon (Ancien)",
        "Aurocérus est le huitième Gag’Némon Ancien, né de l’effondrement d’un volcan colossal dont le cœur s’est refermé sur lui-même. Contrairement aux autres Gag’Némons, il s’enfonce dans les profondeurs du Continent plutôt que de s’élever au-dessus de celui-ci. Sa montagne forme une immense caldeira abritant un lac, sous laquelle reposent des profondeurs encore inexplorées. Silencieux et patient, il semble veiller sur ce qui demeure enfoui sous son cœur.",
        "Aurocerus", "Gag’Némon (Ancien)",
        "Aurocerus is the eighth Ancient Gag’Némon, born from the collapse of a colossal volcano whose core folded in upon itself. Unlike the other Gag’Némons, he sinks into the depths of the Continent rather than rising above it. His mountain forms an immense caldera surrounding a lake, beneath which lie depths yet to be explored. Silent and patient, he seems to guard whatever remains buried beneath his heart.",
        "https://siriusmaat.github.io/Pages/Aurocerus.html"
    );

    /* Némon (Ancien) */
    add(
        "aurocerium",
        "Aurocérium", "Némon (Ancien)",
        "L’Aurocérium est un Némon Ancien pourpre, parcouru de zigzags lumineux, principalement présent dans les profondeurs d’Aurocérus. Il absorbe et conserve d’immenses quantités d’énergie sous des pressions extrêmes, puis les redistribue progressivement. Peu démonstratif, il communique par sensations de poids, de chaleur et de vibrations profondes. Lent à réagir, il peut néanmoins manifester une puissance considérable.",
        "Aurocerium", "Némon (Ancien)",
        "Aurocérium is an Ancient purple Némon, crossed by glowing zigzag patterns and found primarily in the depths of Aurocérus. It absorbs and stores immense amounts of energy under extreme pressure, then gradually redistributes it. Reserved in nature, it communicates through sensations of weight, heat, and deep vibrations. Slow to react, it can nevertheless unleash tremendous power.",
        "https://siriusmaat.github.io/Pages/Aurocerus.html"
    );

    /* ============================================================
       ALIAS
       Les anciennes variantes sont conservées ; celles du lexique
       sont ajoutées et pointent vers leur fiche canonique.
       ============================================================ */

    const ALIASES = {
        "benie-la": "beniela",
        "benie'la": "beniela",
        "benie’la": "beniela",
        "benie-la-s": "beniela",
        "aluine-de-peluqe": "aluine-de-peluqe",
        "aluines-pêquel": "aluine-de-peluqe",
        "aluine-pêquel": "aluine-de-peluqe",
        "aluines-pequel": "aluine-de-peluqe",
        "aluine-pequel": "aluine-de-peluqe",
        "asharana": "ashararna",
        "ashararna": "ashararna",
        "krakabraham": "krackabraham",
        "krack-abraham": "krackabraham",
        "krak-abraham": "krackabraham",
        "krackabraham": "krackabraham",
        "ali-rahalilo": "alirahalilo",
        "ali rahalilo": "alirahalilo",
        "aliha rahilo": "alirahalilo",
        "rahalilo": "alirahalilo",
        "sha-thri": "sha-thri",
        "sha'thri": "sha-thri",
        "sha’thri": "sha-thri",
        "shathri": "sha-thri",
        "o'nacé": "onace",
        "o’nacé": "onace",
        "o-nace": "onace",
        "o'nace": "onace",
        "gag'nemon": "gag-nemons",
        "gag’nemon": "gag-nemons",
        "gag'némons": "gag-nemons",
        "gag’némons": "gag-nemons",
        "crystal-alchemist": "cristalchimistes",
        "crystal-alchemists": "cristalchimistes",
        "doc'rogar": "doc-rogar",
        "doc rogar": "doc-rogar",
        "doc-rogar": "doc-rogar",
        "archidruide-bhenlac": "bhenlac",
        "morgguh lin'rul": "morgguh-lin-rul",
        "morgguh lin’rul": "morgguh-lin-rul",
        "granian": "granians",
        "graniane": "granians",
        "graniens": "granians",
        "tabaxi": "tabaxis",
        "crabb": "crabbs",
        "thri kreen": "thri-kreen",
        "thri’kreen": "thri-kreen",
        "shra-kreen": "thri-kreen",
        "géant": "geants",
        "geant": "geants",
        "giants": "geants",
        "frere-du-ciel": "freres-du-ciel",
        "freres du ciel": "freres-du-ciel",
        "sirius-maat": "siriusmaat",
        "sirius maat": "siriusmaat",
        "sirius'maat": "siriusmaat",
        "nu'reyu": "nureyu",
        "nu reyu": "nureyu",
        "tel'rhiod": "tel-rhiod",
        "tar'lenga'am": "tar-lenga-am",
        "tar'pararyie": "tar-pararyie",
        "santa'epirre": "santa-epirre",
        "palpe'ses": "palpe-ses",
        "cire'pupe": "cirepupe",
        "cire-pupe": "cirepupe",
        "mohu'grabé": "mohu-grabe",
        "gal'tela": "gal-tela",
        "mera'vocava": "mera-vocava",
        "pilleas-pararyie": "pilleas-pararyie",
        "pilleas-ormene": "pilleas-ormene",
        "palais-de-grail": "palaisdegrail",
        "grail's-palace": "palaisdegrail",
        "bunker-manarien": "bunker-manarien",
        "forts-de-grail": "forts-de-grail",
        "Zone de Pivotage": "zone-de-pivotage",
        "Calendrier Gravitationnel": "calendrier-gravitationnel",
        "Champ Accélérateur": "champ-accelerateur",
        "Champ Accélérateur ou l’haleine de Sha-Thri": "champ-accelerateur",
        "l’haleine de Sha-Thri": "champ-accelerateur",
        "Anneaux": "anneaux",
        "Rings": "anneaux",
        "Anneaux d’Ali Rahalilo": "anneaux",
        "Le Soleil/Le Dôme de Krackabraham": "dome-krackabraham",
        "Esprit de Grail": "grail",
        "Saint Grail": "grail",
        "Glandes lacrymales d’Ashararna": "glandeslacrymalesdashararna",
        "Cristalchimistes": "cristalchimistes",
        "Minéral des Imbéciles": "mineral-des-imbeciles",
        "Élus de Yelu’Nam": "elus-de-yelu-nam",
        "Géants": "geants",
        "Crabbs Terrans": "crabbs-terrans",
        "Gnomes des hauteurs": "gnomes-des-hauteurs",
        "Sky Brothers": "freres-du-ciel",
        "Frères du Ciel": "freres-du-ciel",
        "Shamans Géants": "shamans-geants",
        "Aluine de Pêluqê": "aluine-de-peluqe",
        "Pilier du Savoir": "pilier-du-savoir",
        "Spirale d’Ankhali": "spirale-dankhali",
        "Palais de Grail": "palaisdegrail",
        "Bunker Manarien": "bunker-manarien",
        "Forts de Grail": "forts-de-grail",
        "Char Tabaxi": "char-tabaxi",
        "Armure de Déquatre": "armure-de-dequatre",
        "Réseau Messager": "reseau-messager",
        "Cristalchimie": "cristalchimie",
        "Manarisme": "manarisme",
        "Conseil de Chanym": "conseil-de-chanym",
        "Le Bras de Calahar": "bras-de-calahar",
        "Côte des Tours": "cote-des-tours",
        "Mont Amarynthe": "mont-amarynthe",
        "Dôme du Ti-Sha": "dome-du-ti-sha",
        "Arène de Roc-Fu": "arene-de-roc-fu",
        "Cirque de Psychose": "cirque-de-psychose",
        "Clou Fondu": "clou-fondu",
        "Marée des Séquences": "maree-des-sequences"
    };

    /* ------------------------------------------------------------
       NORMALISATION ET INDEX DES NOMS
       ------------------------------------------------------------ */

    const normalizeText = value => String(value ?? "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[’‘`´]/g, "'")
        .replace(/[‐‑‒–—]/g, "-")
        .toLocaleLowerCase()
        .replace(/\s+/g, " ")
        .trim();

    const normalizeKey = value => normalizeText(value)
        .replace(/[\s_]+/g, "-")
        .replace(/-+/g, "-");

    const aliasIndex = new Map();

    for (const [key, entry] of Object.entries(LORE)) {
        aliasIndex.set(normalizeKey(key), key);
        aliasIndex.set(normalizeKey(entry.fr.title), key);
        aliasIndex.set(normalizeKey(entry.en.title), key);
    }

    for (const [alias, canonicalKey] of Object.entries(ALIASES)) {
        if (LORE[canonicalKey]) aliasIndex.set(normalizeKey(alias), canonicalKey);
    }

    const names = [];

    for (const [key, entry] of Object.entries(LORE)) {
        const candidates = [
            entry.fr.title,
            entry.en.title,
            ...Object.entries(ALIASES)
                .filter(([, canonicalKey]) => canonicalKey === key)
                .map(([alias]) => alias)
        ];

        for (const name of new Set(candidates.filter(Boolean))) {
            // Les fiches sans texte descriptif restent accessibles via un
            // éventuel data-lore manuel, mais ne polluent pas la détection.
            if (!entry.fr.description && !entry.en.description && !entry.fr.url) continue;
            names.push({ name, key });
        }
    }

    names.sort((a, b) => b.name.length - a.name.length);

    const escapeRegex = value => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const detectorPattern = names.length
        ? new RegExp(
            `(?<![\\p{L}\\p{N}])(${names.map(item => escapeRegex(item.name)).join("|")})(?![\\p{L}\\p{N}])`,
            "giu"
        )
        : null;

    /* ------------------------------------------------------------
       LANGUE ET LIENS INTERNES
       ------------------------------------------------------------ */

    function currentLanguage() {
        return (document.documentElement.lang || "fr").toLowerCase().startsWith("en")
            ? "en"
            : "fr";
    }

    function internalPage(url) {
        if (!url) return null;

        try {
            const parsed = new URL(url, window.location.origin);
            const allowedHosts = new Set([
                window.location.hostname.toLowerCase(),
                "siriusmaat.github.io"
            ]);

            if (!allowedHosts.has(parsed.hostname.toLowerCase())) return null;
            if (parsed.pathname === "/" && !parsed.search && !parsed.hash) return null;

            return parsed.pathname + parsed.search + parsed.hash;
        } catch {
            return null;
        }
    }

    /* ------------------------------------------------------------
       APPARENCE
       ------------------------------------------------------------ */

    const STYLE_ID = "maat-lexicon-window-style";

    function installAppearance() {
        if (document.getElementById(STYLE_ID)) return;

        const style = document.createElement("style");
        style.id = STYLE_ID;
        style.textContent = `
            .maat-lore-term {
                color: inherit;
                text-decoration-line: underline;
                text-decoration-style: solid;
                text-decoration-color: rgba(190, 161, 105, .58);
                text-decoration-thickness: 1px;
                text-underline-offset: 3px;
                text-decoration-skip-ink: auto;
                cursor: help;
                transition: color .18s ease, text-decoration-color .18s ease,
                            text-decoration-thickness .18s ease;
            }

            .maat-lore-term:hover,
            .maat-lore-term:focus-visible {
                color: #e8d2a7;
                text-decoration-color: rgba(224, 194, 137, .95);
                text-decoration-thickness: 1.5px;
                outline: none;
            }

            #maat-lore-card {
                position: fixed;
                z-index: 2147483000;
                width: min(370px, calc(100vw - 28px));
                max-height: min(430px, calc(100vh - 28px));
                overflow-y: auto;
                box-sizing: border-box;
                padding: 19px 21px 15px;
                color: #e8e0d0;
                background:
                    radial-gradient(ellipse at top left, rgba(181, 145, 83, .10), transparent 58%),
                    linear-gradient(145deg, rgba(25, 34, 48, .985), rgba(9, 14, 24, .995));
                border: 1px solid rgba(190, 161, 105, .62);
                border-radius: 8px;
                box-shadow: 0 16px 46px rgba(0, 0, 0, .58),
                            inset 0 0 24px rgba(190, 161, 105, .035);
                opacity: 0;
                visibility: hidden;
                transform: translateY(6px);
                transition: opacity .16s ease, transform .16s ease, visibility .16s ease;
                pointer-events: none;
                font-family: inherit;
            }

            #maat-lore-card.is-visible {
                opacity: 1;
                visibility: visible;
                transform: translateY(0);
                pointer-events: auto;
            }

            #maat-lore-card .maat-lore-category {
                margin: 0 0 8px;
                color: #c9ae77;
                font-size: 9px;
                line-height: 1.4;
                font-weight: 700;
                letter-spacing: 1.65px;
                text-transform: uppercase;
            }

            #maat-lore-card .maat-lore-title {
                margin: 0 0 11px;
                color: #f1dfb8;
                font-family: "Cinzel", Georgia, serif;
                font-size: 20px;
                line-height: 1.25;
                font-weight: 600;
            }

            #maat-lore-card .maat-lore-description {
                margin: 0;
                color: #d5d0c6;
                font-size: 12.5px;
                line-height: 1.72;
                white-space: pre-line;
            }

            #maat-lore-card .maat-lore-bottom {
                display: flex;
                justify-content: flex-end;
                align-items: center;
                gap: 12px;
                margin-top: 16px;
                padding-top: 10px;
                border-top: 1px solid rgba(190, 161, 105, .22);
            }

            #maat-lore-card .maat-lore-page {
                color: #d7bd83;
                font-size: 11px;
                text-decoration: none;
            }

            #maat-lore-card .maat-lore-page:hover {
                color: #f3e2bd;
                text-decoration: underline;
            }

            #maat-lore-card .maat-lore-close {
                position: absolute;
                top: 8px;
                right: 10px;
                padding: 2px 5px;
                color: #a99e89;
                background: transparent;
                border: 0;
                font: inherit;
                font-size: 17px;
                cursor: pointer;
            }

            #maat-lore-card .maat-lore-close:hover {
                color: #f1dfb8;
            }

            @media (max-width: 600px) {
                #maat-lore-card {
                    width: min(370px, calc(100vw - 22px));
                    padding: 17px 17px 13px;
                }
                #maat-lore-card .maat-lore-title {
                    font-size: 18px;
                    padding-right: 15px;
                }
            }

            @media (prefers-reduced-motion: reduce) {
                #maat-lore-card,
                .maat-lore-term {
                    transition: none;
                }
            }
        `;
        document.head.appendChild(style);
    }

    /* ------------------------------------------------------------
       FENÊTRE DE NOTICE
       ------------------------------------------------------------ */

    let card = null;
    let currentTerm = null;
    let closeTimer = null;

    function cancelClose() {
        if (closeTimer !== null) {
            window.clearTimeout(closeTimer);
            closeTimer = null;
        }
    }

    function closeCard() {
        cancelClose();
        if (card) card.classList.remove("is-visible");
        currentTerm = null;
    }

    function delayClose() {
        cancelClose();
        closeTimer = window.setTimeout(closeCard, 210);
    }

    function makeCard() {
        if (card) return card;

        card = document.createElement("aside");
        card.id = "maat-lore-card";
        card.setAttribute("role", "dialog");
        card.setAttribute("aria-live", "polite");
        card.innerHTML = `
            <button class="maat-lore-close" type="button" aria-label="Close">×</button>
            <p class="maat-lore-category"></p>
            <h3 class="maat-lore-title"></h3>
            <p class="maat-lore-description"></p>
            <div class="maat-lore-bottom">
                <a class="maat-lore-page" hidden></a>
            </div>
        `;
        document.body.appendChild(card);

        card.addEventListener("pointerenter", cancelClose);
        card.addEventListener("pointerleave", delayClose);
        card.querySelector(".maat-lore-close").addEventListener("click", closeCard);

        return card;
    }

    function placeCard(anchor) {
        if (!card) return;

        const margin = 11;
        const rect = anchor ? anchor.getBoundingClientRect() : null;
        const width = card.offsetWidth;
        const height = card.offsetHeight;

        let left = rect ? rect.left + rect.width / 2 - width / 2
                        : (window.innerWidth - width) / 2;
        let top = rect ? rect.bottom + 9
                       : (window.innerHeight - height) / 2;

        if (rect && top + height > window.innerHeight - margin) {
            top = rect.top - height - 9;
        }

        left = Math.max(margin, Math.min(left, window.innerWidth - width - margin));
        top = Math.max(margin, Math.min(top, window.innerHeight - height - margin));

        card.style.left = `${left}px`;
        card.style.top = `${top}px`;
    }

    function openNotice(key, anchor) {
        const entry = LORE[key];
        if (!entry) return;

        cancelClose();

        const lang = currentLanguage();
        const content = entry[lang] || entry.fr;
        const panel = makeCard();

        panel.querySelector(".maat-lore-category").textContent = content.category || "";
        panel.querySelector(".maat-lore-title").textContent = content.title || "";
        panel.querySelector(".maat-lore-description").textContent = content.description || "";

        const pageLink = panel.querySelector(".maat-lore-page");
        const page = internalPage(content.url);

        if (page) {
            pageLink.href = page;
            pageLink.textContent = lang === "en" ? "Explore the page" : "Consulter la page";
            pageLink.hidden = false;
            pageLink.target = "_self";
            pageLink.removeAttribute("rel");
        } else {
            pageLink.hidden = true;
            pageLink.removeAttribute("href");
        }

        currentTerm = anchor || null;
        panel.classList.add("is-visible");
        placeCard(anchor);
    }

    /* ------------------------------------------------------------
       DÉTECTION AUTOMATIQUE DANS LE TEXTE
       ------------------------------------------------------------ */

    const blockedSelector = [
        "a", "button", "input", "textarea", "select",
        "script", "style", "code", "pre", "noscript",
        "[contenteditable='true']", "[data-no-lore]",
        ".maat-lore-term", "#maat-lore-card", "[data-lore]"
    ].join(",");

    function textNodeCanBeScanned(node) {
        const parent = node.parentElement;
        if (!parent || !node.nodeValue || !node.nodeValue.trim()) return false;

        // Détection auto uniquement dans les paragraphes, pas dans les titres,
        // menus, cartes, boutons ou autres éléments qui structurent la page.
        if (!parent.closest("p")) return false;
        if (parent.closest(blockedSelector)) return false;

        return true;
    }

    function wrapTextNode(node) {
        if (!detectorPattern || !textNodeCanBeScanned(node)) return false;

        const textValue = node.nodeValue;
        detectorPattern.lastIndex = 0;

        const matches = [...textValue.matchAll(detectorPattern)];
        if (!matches.length) return false;

        const fragment = document.createDocumentFragment();
        let cursor = 0;

        for (const match of matches) {
            const start = match.index;
            const end = start + match[0].length;
            const key = names.find(item =>
                normalizeText(item.name) === normalizeText(match[0])
            )?.key;

            if (!key || start < cursor) continue;

            if (start > cursor) {
                fragment.appendChild(document.createTextNode(textValue.slice(cursor, start)));
            }

            const term = document.createElement("span");
            term.className = "maat-lore-term";
            term.dataset.maatLore = key;
            term.setAttribute("role", "button");
            term.setAttribute("tabindex", "0");
            term.textContent = match[0];
            fragment.appendChild(term);

            cursor = end;
        }

        if (cursor === 0) return false;
        if (cursor < textValue.length) {
            fragment.appendChild(document.createTextNode(textValue.slice(cursor)));
        }

        node.parentNode.replaceChild(fragment, node);
        return true;
    }

    function scanText(root = document.body) {
        if (!root || !detectorPattern) return;

        const walker = document.createTreeWalker(
            root,
            NodeFilter.SHOW_TEXT,
            {
                acceptNode(node) {
                    return textNodeCanBeScanned(node)
                        ? NodeFilter.FILTER_ACCEPT
                        : NodeFilter.FILTER_REJECT;
                }
            }
        );

        const nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach(wrapTextNode);
    }

    /* ------------------------------------------------------------
       ÉVÉNEMENTS : SURVOL, CLIC ET CLAVIER
       ------------------------------------------------------------ */

    function termFromTarget(target) {
        if (!target || typeof target.closest !== "function") return null;
        return target.closest(".maat-lore-term, [data-lore]");
    }

    function keyFromTerm(term) {
        if (!term) return null;
        if (term.dataset.maatLore && LORE[term.dataset.maatLore]) return term.dataset.maatLore;

        const raw = term.dataset.lore || term.getAttribute("data-lore");
        return aliasIndex.get(normalizeKey(raw)) || null;
    }

    function connectInteractions() {
        document.addEventListener("pointerover", event => {
            if (event.pointerType !== "mouse") return;
            const term = termFromTarget(event.target);
            if (!term || (event.relatedTarget && term.contains(event.relatedTarget))) return;

            const key = keyFromTerm(term);
            if (key) openNotice(key, term);
        });

        document.addEventListener("pointerout", event => {
            const term = termFromTarget(event.target);
            if (!term || (event.relatedTarget && term.contains(event.relatedTarget))) return;
            delayClose();
        });

        document.addEventListener("focusin", event => {
            const term = termFromTarget(event.target);
            const key = keyFromTerm(term);
            if (term && key) openNotice(key, term);
        });

        document.addEventListener("focusout", event => {
            const term = termFromTarget(event.target);
            if (term) delayClose();
        });

        document.addEventListener("click", event => {
            const term = termFromTarget(event.target);

            if (term) {
                const key = keyFromTerm(term);
                if (key) {
                    event.preventDefault();
                    openNotice(key, term);
                }
                return;
            }

            if (!event.target.closest("#maat-lore-card")) closeCard();
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") closeCard();
            if ((event.key === "Enter" || event.key === " ") &&
                termFromTarget(event.target)) {
                event.preventDefault();
                const term = termFromTarget(event.target);
                const key = keyFromTerm(term);
                if (key) openNotice(key, term);
            }
        });

        window.addEventListener("resize", () => {
            if (card?.classList.contains("is-visible")) placeCard(currentTerm);
        });

        window.addEventListener("scroll", () => {
            if (card?.classList.contains("is-visible")) placeCard(currentTerm);
        }, { passive: true });
    }

    /* ------------------------------------------------------------
       OBSERVATION DES CHANGEMENTS DE PAGE
       ------------------------------------------------------------ */

    let scanQueued = false;

    function queueScan() {
        if (scanQueued) return;
        scanQueued = true;

        window.requestAnimationFrame(() => {
            scanQueued = false;
            scanText(document.body);
        });
    }

    function startLexicon() {
        if (!document.body || document.documentElement.dataset.maatLexiconReady === "true") return;

        document.documentElement.dataset.maatLexiconReady = "true";
        installAppearance();
        makeCard();
        scanText(document.body);
        connectInteractions();

        const observer = new MutationObserver(records => {
            let shouldScan = false;
            let languageChanged = false;

            for (const record of records) {
                if (record.type === "attributes" && record.attributeName === "lang") {
                    languageChanged = true;
                    continue;
                }

                if (record.type === "childList") {
                    const target = record.target;
                    if (target.nodeType === Node.ELEMENT_NODE &&
                        target.closest && target.closest("#maat-lore-card")) continue;

                    if ([...record.addedNodes].some(node =>
                        node.nodeType === Node.TEXT_NODE ||
                        (node.nodeType === Node.ELEMENT_NODE &&
                         !node.closest?.("#maat-lore-card"))
                    )) shouldScan = true;
                }
            }

            if (languageChanged && currentTerm?.isConnected) {
                openNotice(keyFromTerm(currentTerm), currentTerm);
            }

            if (shouldScan) queueScan();
        });

        observer.observe(document.documentElement, {
            subtree: true,
            childList: true,
            attributes: true,
            attributeFilter: ["lang"]
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", startLexicon, { once: true });
    } else {
        startLexicon();
    }
})();
