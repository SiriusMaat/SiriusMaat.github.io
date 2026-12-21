/* ============================================================
   SIRIUS’MAAT — LORE WINDOWS
   Fenêtres flottantes de lore — Français / English
   Fichier : LoreWindows.js

   Identifiants historiques conservés.
   Alias normalisés vers les entrées canoniques.
   Liens existants conservés ; liens absents :
   https://siriusmaat.github.io/
   Aucun lien vers le dépôt Obsidian.
   ============================================================ */

(() => {
    "use strict";

    const DEFAULT_URL = "https://siriusmaat.github.io/";

    /* ------------------------------------------------------------
       DONNÉES DU LORE
       ------------------------------------------------------------ */

    const LORE = {};

    function add(key, frTitle, frCategory, frDescription,
                 enTitle, enCategory, enDescription,
                 url = DEFAULT_URL) {

        LORE[key] = {
            fr: {
                title: frTitle,
                category: frCategory,
                description: frDescription,
                url,
                linkLabel: "Consulter la page"
            },
            en: {
                title: enTitle,
                category: enCategory,
                description: enDescription,
                url,
                linkLabel: "Visit the page"
            }
        };
    }

    /* ============================================================
       MONDES ET COSMOLOGIE
       ============================================================ */

    add(
        "siriusmaat",
        "Sirius’Maat", "Monde",
        "Sirius’Maat est un monde ancien, colossal et densément peuplé. Ses territoires, ses civilisations et ses phénomènes naturels s'inscrivent dans une géographie d'une ampleur exceptionnelle.",
        "Sirius’Maat", "World",
        "Sirius’Maat is an ancient, colossal and densely populated world. Its territories, civilizations and natural phenomena belong to a geography of extraordinary scale."
    );

    add(
        "nureyu",
        "Nu’Reyu", "Monde",
        "Nu’Reyu est l'un des mondes associés aux migrations des Bénie’La.",
        "Nu’Reyu", "World",
        "Nu’Reyu is one of the worlds associated with the migrations of the Bénie’La."
    );

    add(
        "irodeus",
        "Irodeus", "Monde",
        "Irodeus est l'un des mondes associés aux migrations des Bénie’La.",
        "Irodeus", "World",
        "Irodeus is one of the worlds associated with the migrations of the Bénie’La."
    );

    add(
        "maat",
        "Maat", "Cosmologie",
        "",
        "Maat", "Cosmology",
        ""
    );

    add(
        "zone-de-pivotage",
        "Zone de Pivotage", "Cosmologie",
        "",
        "Pivoting Zone", "Cosmology",
        ""
    );

    add(
        "calendrier-gravitationnel",
        "Calendrier Gravitationnel", "Cosmologie",
        "",
        "Gravitational Calendar", "Cosmology",
        ""
    );

    add(
        "champ-accelerateur",
        "Champ Accélérateur", "Cosmologie",
        "",
        "Accelerator Field", "Cosmology",
        ""
    );

    add(
        "anneaux",
        "Anneaux", "Cosmologie",
        "",
        "Rings", "Cosmology",
        ""
    );

    add(
        "couronne-de-rahalilo",
        "Couronne de Rahalilo", "Cosmologie",
        "",
        "Crown of Rahalilo", "Cosmology",
        ""
    );

    add(
        "alium-rahalium",
        "Alium-Rahalium", "Cosmologie",
        "",
        "Alium-Rahalium", "Cosmology",
        ""
    );

    add(
        "shatrium",
        "Shatrium", "Cosmologie",
        "",
        "Shatrium", "Cosmology",
        ""
    );

    /* ============================================================
       CRÉATEURS, DIVINITÉS ET ESPRITS
       ============================================================ */

    add(
        "grail",
        "Grail", "Divinité",
        "Grail est l'Ancien Créateur, associé à la vie et à la nature. Son éveil est à l'origine de la mise en mouvement de la matière sur Sirius’Maat. Les Granians le considèrent comme une figure fondatrice de leur existence et de leur conscience.",
        "Grail", "Deity",
        "Grail is the Ancient Creator, associated with life and nature. His awakening set matter into motion on Sirius’Maat. The Granians regard him as a foundational figure in their existence and consciousness.",
        "http://siriusmaat.github.io/Grail"
    );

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

    add(
        "sha-thri",
        "Sha-Thri", "Divinité",
        "",
        "Sha-Thri", "Deity",
        ""
    );

    add(
        "onace",
        "O’Nacé", "Divinité supposée",
        "O’Nacé est le nom donné par Oshycawe à la divinité qu'il soupçonne d'être liée aux rites des Bénie’La. Il ignore si ces créatures la nomment ainsi, ou même si elles lui donnent un nom. Certains théoriciens envisagent un lien ancien entre O’Nacé et Maat, mais cette idée demeure une hypothèse.",
        "O’Nace", "Suspected Deity",
        "O’Nace is the name Oshycawe gives to the deity he suspects may be connected to the rites of the Bénie’La. He does not know whether these creatures call it by that name, or even whether they give it a name. Some theorists suggest an ancient connection between O’Nacé and Maat, but this remains a hypothesis.",
        "http://siriusmaat.github.io/ONace"
    );

    add(
        "haleine-de-sha-thri",
        "Haleine de Sha-Thri", "Phénomène divin",
        "",
        "Breath of Sha-Thri", "Divine Phenomenon",
        ""
    );

    add(
        "glandeslacrymalesdashararna",
        "Glandes lacrymales d’Ashararna", "Artefact divin",
        "Ces deux organes divins sont les glandes lacrymales arrachées à Ashararna lors d'un cataclysme oublié. Chacune contient une masse liquide en perpétuel mouvement, semblable à une mer miniature agitée de tempêtes internes.",
        "Ashararna’s Lacrimal Glands", "Divine Artifact",
        "These two divine organs are the lacrimal glands torn from Ashararna during a forgotten cataclysm. Each contains a constantly moving mass of liquid, resembling a miniature sea stirred by internal storms.",
        "http://siriusmaat.github.io/"
    );

    /* ============================================================
       GAG’NÉMONS
       ============================================================ */

    add(
        "doc-rogar",
        "Doc’Rogar", "Gag’Némon",
        "Doc’Rogar est une figure importante parmi les gnomes des hauteurs. Connu sous le nom de Frère du Ciel, il est également le cinquième Frère Gag’Némon. Les Gag’Némons sont des êtres profondément liés à leur Montagne d'Origine, qui porte le même nom. Il en existe six primordiaux.",
        "Doc’Rogar", "Gag’Némon",
        "Doc’Rogar is an important figure among the gnomes of the heights. Known as the Brother of the Sky, he is also the fifth Gag’Némon Brother. Gag’Némons are beings deeply connected to their Origin Mountain, which bears the same name. Six primordial Gag’Némons exist.",
        "http://siriusmaat.github.io/DocRogar"
    );

    add(
        "bhenlac",
        "Bhenlac", "Gag’Némon",
        "Le Gag’Némon Bhenlac est souvent désigné comme un Archidruide et le Frère Gardien. Il est le troisième Frère Gag’Némon et veille sur le Manarier. Sa montagne abrite des civils, des espèces végétales et animales, ainsi que des soldats blessés, retraités ou incapables de poursuivre le combat.",
        "Bhenlac", "Gag’Némon",
        "Bhenlac is often called an Archdruid and the Guardian Brother. He is the third Gag’Némon Brother and watches over Manarier. His mountain shelters civilians, plant and animal species, as well as wounded, retired and otherwise unfit soldiers.",
        "http://siriusmaat.github.io/Bhenlac"
    );

    add(
        "rabaram",
        "Rabaram", "Gag’Némon",
        "",
        "Rabaram", "Gag’Némon",
        ""
    );

    add(
        "rabarium",
        "Rabarium", "Gag’Némon",
        "",
        "Rabarium", "Gag’Némon",
        ""
    );

    add(
        "bretium",
        "Bretium", "Gag’Némon",
        "",
        "Bretium", "Gag’Némon",
        ""
    );

    add(
        "gongium",
        "Gongium", "Gag’Némon",
        "",
        "Gongium", "Gag’Némon",
        ""
    );

    add(
        "linium",
        "Linium", "Gag’Némon",
        "",
        "Linium", "Gag’Némon",
        ""
    );

    add(
        "rogarium",
        "Rogarium", "Gag’Némon",
        "",
        "Rogarium", "Gag’Némon",
        ""
    );

    add(
        "bhenlium",
        "Bhenlium", "Gag’Némon",
        "",
        "Bhenlium", "Gag’Némon",
        ""
    );

    /* ============================================================
       PEUPLES ET CIVILISATIONS
       ============================================================ */

    add(
        "granians",
        "Granians", "Peuple",
        "Les Granians sont des êtres de matière dont l'éveil est associé à Grail. Leur existence est intimement liée à la transformation et à l'évolution de la matière. Leur société repose notamment sur la transmission de l'expertise, l'héritage de l'âme et la réincarnation.",
        "Granians", "People",
        "The Granians are beings of matter whose awakening is associated with Grail. Their existence is closely tied to the transformation and evolution of matter. Their society places particular importance on the transmission of expertise, the inheritance of the soul and reincarnation.",
        "http://siriusmaat.github.io/Granians"
    );

    add(
        "geants",
        "Géants", "Peuple",
        "",
        "Giants", "People",
        ""
    );

    add(
        "crabbs",
        "Crabbs", "Peuple",
        "",
        "Crabbs", "People",
        ""
    );

    add(
        "crabbs-terrans",
        "Crabbs Terrans", "Peuple",
        "",
        "Terran Crabbs", "People",
        ""
    );

    add(
        "tabaxis",
        "Tabaxis", "Peuple",
        "",
        "Tabaxis", "People",
        ""
    );

    add(
        "thri-kreen",
        "Thri-Kreen", "Peuple",
        "",
        "Thri-Kreen", "People",
        ""
    );

    add(
        "aquaan",
        "Aquaan", "Peuple",
        "",
        "Aquaan", "People",
        ""
    );

    add(
        "aquaan-sooraa",
        "Aquaan Sooraa", "Peuple",
        "",
        "Aquaan Sooraa", "People",
        ""
    );

    add(
        "auraan",
        "Auraan", "Peuple",
        "",
        "Auraan", "People",
        ""
    );

    add(
        "altiens",
        "Altiens", "Peuple",
        "",
        "Altiens", "People",
        ""
    );

    add(
        "gnomes-des-hauteurs",
        "Gnomes des hauteurs", "Peuple",
        "Les gnomes des hauteurs vivent dans les régions élevées et sont notamment associés aux Aluines de Pêluqê et au culte de Doc’Rogar.",
        "Highland Gnomes", "People",
        "The highland gnomes dwell in elevated regions and are particularly associated with the Aluines of Pêluqê and the worship of Doc’Rogar."
    );

    add(
        "freres-du-ciel",
        "Frères du Ciel", "Peuple",
        "Les Frères du Ciel sont des gnomes vivant dans les hauteurs. Ils sont notamment connus pour leur maîtrise des Aluines de Pêluqê et leur dévotion envers le Gag’Némon Doc’Rogar.",
        "Sky Brothers", "People",
        "The Sky Brothers are gnomes who dwell in the heights. They are particularly known for their mastery of the Aluines of Pêluqê and their devotion to the Gag’Némon Doc’Rogar."
    );

    add(
        "shamans-geants",
        "Shamans Géants", "Groupe culturel",
        "",
        "Giant Shamans", "Cultural Group",
        ""
    );

    /* ============================================================
       CRÉATURES
       ============================================================ */

    add(
        "beniela",
        "Bénie’La", "Créatures célestes",
        "Les Bénie’La sont de gigantesques créatures semblables à des baleines célestes, capables de traverser le vide entre les mondes. Leur corps peut abriter des écosystèmes entiers : végétation, organismes, colonies, voyageurs et peuples. Elles semblent relier Sirius’Maat, Nu’Reyu et Irodeus, transportant avec elles des espèces endémiques, des histoires et parfois des civilisations entières.",
        "Benie’La", "Celestial Creatures",
        "The Benie’La are gargantuan creatures resembling celestial whales, capable of crossing the void between worlds. Their bodies can shelter entire ecosystems: vegetation, organisms, colonies, travelers and peoples. They appear to connect Sirius’Maat, Nu’Reyu and Irodeus, carrying endemic species, histories and sometimes entire civilizations."
    );

    add(
        "aluine-de-peluqe",
        "Aluine de Pêluqê", "Créature",
        "Les Aluines de Pêluqê sont de gigantesques oiseaux blancs, puissants et adaptés aux vents des hautes altitudes. Leur envergure et leur force leur permettent de transporter des cavaliers. Les gnomes des hauteurs les apprivoisent et les montent pour parcourir les hauteurs.",
        "Aluine of Pêluqê", "Creature",
        "The Aluines of Pêluqê are enormous white birds, powerful and adapted to the winds of great heights. Their wingspan and strength allow them to carry riders. The highland gnomes tame and ride them to travel across the upper reaches."
    );

    add(
        "barabara",
        "Barabara", "Créature",
        "",
        "Barabara", "Creature",
        ""
    );

    add(
        "razatan",
        "Raz’Atan", "Créature",
        "",
        "Raz’Atan", "Creature",
        ""
    );

    add(
        "krackakken",
        "Krack’Akken", "Créature",
        "",
        "Krack’Akken", "Creature",
        ""
    );

    add(
        "nemonal",
        "Némonal", "Créature",
        "",
        "Némonal", "Creature",
        ""
    );

    /* ============================================================
       PERSONNAGES ET INDIVIDUS
       ============================================================ */

    add(
        "oshycawe",
        "Oshycawe", "Personnage",
        "Oshycawe est un chercheur dont les travaux portent notamment sur les migrations et les rites des Bénie’La.",
        "Oshycawe", "Character",
        "Oshycawe is a researcher whose work notably concerns the migrations and rites of the Bénie’La."
    );

    add(
        "poth-breter",
        "Poth Breter", "Personnage",
        "",
        "Poth Breter", "Character",
        ""
    );

    add(
        "orvane-tressel",
        "Orvane Tressel", "Personnage",
        "",
        "Orvane Tressel", "Character",
        ""
    );

    add(
        "atah-nam",
        "Atah’Nam", "Personnage / Lieu",
        "",
        "Atah’Nam", "Character / Place",
        ""
    );

    add(
        "dolotragor-gherzak",
        "Dolotragor Gherzak", "Personnage",
        "",
        "Dolotragor Gherzak", "Character",
        ""
    );

    add(
        "miravel-mirmiravael",
        "Miravel Mirmiravael", "Personnage",
        "",
        "Miravel Mirmiravael", "Character",
        ""
    );

    add(
        "van-ilia-tenebris",
        "Van’Ilia Ténébris", "Personnage",
        "",
        "Van’Ilia Ténébris", "Character",
        ""
    );

    add(
        "moushtolmec",
        "Moushtolmec", "Personnage",
        "",
        "Moushtolmec", "Character",
        ""
    );

    add(
        "papurika",
        "Papurika", "Personnage / Lieu",
        "",
        "Papurika", "Character / Place",
        ""
    );

    add(
        "aoon-ron-vomatar",
        "Aoon’Ron Vomatar", "Personnage",
        "",
        "Aoon’Ron Vomatar", "Character",
        ""
    );

    add(
        "titiana-del-solaam",
        "Titiana Del Solaam", "Personnage",
        "",
        "Titiana Del Solaam", "Character",
        ""
    );

    add(
        "incath-nu-rak",
        "Incath Nu’Rak", "Personnage",
        "",
        "Incath Nu’Rak", "Character",
        ""
    );

    /* ============================================================
       VILLES, RÉGIONS ET LIEUX
       ============================================================ */

    add(
        "manarier",
        "Manarier", "Cité granienne",
        "Le Manarier est la plus grande cité granienne de Sirius’Maat et l'une des principales puissances militaires du continent. Certains le considèrent comme la capitale des Granians, même si la notion de capitale leur est étrangère. Construite en pierre et en terre rouge, la cité présente une architecture massive, sobre et stable. Sous la titanesque roche qui lui sert de toit, elle se prolonge profondément sous terre : c'est le Bunker Manarien.",
        "Manarier", "Granian City",
        "Manarier is the largest Granian city on Sirius’Maat and one of the continent's major military powers. Some consider it the Granians' capital, although the very notion of a capital is foreign to their culture. Built from stone and red earth, the city has a massive, restrained and stable architecture. Beneath the titanic rock that serves as its roof, it extends deep underground: this is the Manarian Bunker.",
        "http://siriusmaat.github.io/Manarier"
    );

    add(
        "rachamel",
        "Rachamel", "Cité / Peuple tabaxi",
        "",
        "Rachamel", "City / Tabaxi People",
        ""
    );

    add(
        "amarynthe",
        "Amarynthe", "Cité / Région",
        "",
        "Amarynthe", "City / Region",
        ""
    );

    add(
        "tel-rhiod",
        "Tel’Rhiod", "Lieu",
        "",
        "Tel’Rhiod", "Place",
        ""
    );

    add(
        "ropustopol",
        "Ropustopol", "Cité géante",
        "",
        "Ropustopol", "Giant City",
        ""
    );

    add(
        "santa-epirre",
        "Santa’Epirre", "Cité",
        "",
        "Santa’Epirre", "City",
        ""
    );

    add(
        "tar-lenga-am",
        "Tar’Lenga’Am", "Cité / Région",
        "",
        "Tar’Lenga’Am", "City / Region",
        ""
    );

    add(
        "tar-pararyie",
        "Tar’Pararyie", "Cité auraan",
        "",
        "Tar’Pararyie", "Auraan City",
        ""
    );

    add(
        "montagne-de-rabaram",
        "Montagne de Rabaram", "Montagne",
        "",
        "Mount Rabaram", "Mountain",
        ""
    );

    add(
        "tar-auraan",
        "Tar Auraan", "Lieu",
        "",
        "Tar Auraan", "Place",
        ""
    );

    add(
        "tar-manawaa",
        "Tar Manawaa", "Lieu",
        "",
        "Tar Manawaa", "Place",
        ""
    );

    add(
        "altis",
        "Altis", "Région / Lieu",
        "",
        "Altis", "Region / Place",
        ""
    );

    add(
        "gal-tela",
        "Gal’Tela", "Lieu",
        "",
        "Gal’Tela", "Place",
        ""
    );

    add(
        "koma",
        "Koma", "Lieu",
        "",
        "Koma", "Place",
        ""
    );

    add(
        "hell-whims",
        "Hell-Whims", "Lieu",
        "",
        "Hell-Whims", "Place",
        ""
    );

    add(
        "vino-rinoire",
        "Vino-Rinoire", "Région",
        "",
        "Vino-Rinoire", "Region",
        ""
    );

    add(
        "ormene",
        "Ormène", "Région historique",
        "",
        "Ormène", "Historical Region",
        ""
    );

    add(
        "palpe-ses",
        "Palpe’Ses", "Cité géante",
        "",
        "Palpe’Ses", "Giant City",
        ""
    );

    add(
        "rot-pulos",
        "Rot’Pulos", "Lieu",
        "",
        "Rot’Pulos", "Place",
        ""
    );

    add(
        "rivenal",
        "Rivenal", "Cité",
        "",
        "Rivenal", "City",
        ""
    );

    add(
        "gar-epirre",
        "Gar’Epirre", "Lieu",
        "",
        "Gar’Epirre", "Place",
        ""
    );

    add(
        "dunever",
        "Dunever", "Lieu",
        "",
        "Dunever", "Place",
        ""
    );

    add(
        "pilleas-pararyie",
        "Pilleas Pararyie", "Port / Lieu",
        "",
        "Pilleas Pararyie", "Port / Place",
        ""
    );

    add(
        "pilleas-ormene",
        "Pilleas Ormène", "Lieu",
        "",
        "Pilleas Ormène", "Place",
        ""
    );

    add(
        "mera-vocava",
        "Mera’Vocava", "Lieu",
        "",
        "Mera’Vocava", "Place",
        ""
    );

    add(
        "trois-selammel",
        "Trois Selammel", "Lieu",
        "",
        "Trois Selammel", "Place",
        ""
    );

    add(
        "aldadar",
        "Aldadar", "Lieu",
        "",
        "Aldadar", "Place",
        ""
    );

    add(
        "baernalium",
        "Baernalium", "Lieu",
        "",
        "Baernalium", "Place",
        ""
    );

    add(
        "stellarium",
        "Stellarium", "Institution / Lieu",
        "",
        "Stellarium", "Institution / Place",
        ""
    );

    add(
        "spirale-dankhali",
        "Spirale d’Ankhali", "Lieu",
        "",
        "Spiral of Ankhali", "Place",
        ""
    );

    add(
        "nalfheschnie",
        "Nalfheschnie", "Lieu",
        "",
        "Nalfheschnie", "Place",
        ""
    );

    add(
        "tomahhok",
        "Tomahhok", "Lieu",
        "",
        "Tomahhok", "Place",
        ""
    );

    add(
        "eveteque",
        "Eveteque", "Lieu",
        "",
        "Eveteque", "Place",
        ""
    );

    add(
        "tertekk",
        "Tertekk", "Lieu",
        "",
        "Tertekk", "Place",
        ""
    );

    add(
        "pilarok",
        "Pilarok", "Lieu",
        "",
        "Pilarok", "Place",
        ""
    );

    add(
        "crabborea",
        "Crabborea", "Lieu / Région",
        "",
        "Crabborea", "Place / Region",
        ""
    );

    /* ============================================================
       CITÉS GÉANTES
       ============================================================ */

    add("canducos", "Canducos", "Cité géante", "", "Canducos", "Giant City", "");
    add("petit-yaffar", "Petit Yaffar", "Cité géante", "", "Petit Yaffar", "Giant City", "");
    add("petite-julie", "Petite Julie", "Cité géante", "", "Petite Julie", "Giant City", "");
    add("cirepupe", "Cire’Pupe", "Cité géante",
        "Cire’Pupe est une cité géante située au centre de Sirius’Maat, bâtie sur un territoire saturé de nappes de Pet-Troll et de Dhiarresel. Le sol y est noir, épais et instable, traversé de fissures suintantes et de geysers bitumineux pouvant atteindre plusieurs kilomètres de hauteur. Les Géants de Cire’Pupe éprouvent une profonde aversion pour le Manarier.",
        "Cire’Pupe", "Giant City",
        "Cire’Pupe is a Giant city located in the center of Sirius’Maat, built on territory saturated with deposits of Pet-Troll and Dhiarresel. The ground is black, thick and unstable, crossed by seeping fissures and bituminous geysers that can reach several kilometers in height. The Giants of Cire’Pupe have a deep aversion to Manarier.",
        "http://siriusmaat.github.io/CirePupe"
    );
    add("lelle", "Lelle", "Cité géante", "", "Lelle", "Giant City", "");
    add("lise", "Lise", "Cité géante", "", "Lise", "Giant City", "");
    add("mohu-grabe", "Mohu’Grabé", "Cité géante", "", "Mohu’Grabé", "Giant City", "");
    add("brioches", "Brioches", "Cité géante", "", "Brioches", "Giant City", "");
    add("sabestopol", "Sabestopol", "Cité géante", "", "Sabestopol", "Giant City", "");

    /* ============================================================
       OBJETS, ARTEFACTS ET CONCEPTS
       ============================================================ */

    add(
        "palaisdegrail",
        "Palais de Grail", "Artefact",
        "Le Palais de Grail est une forteresse volante colossale de 300 mètres de long, 100 mètres de large et 500 mètres de haut. Conçu comme une arme de guerre et un bastion mobile, il fut créé par l'Ancien Gaïan pour le Manarier afin de mener des campagnes militaires au-dessus des territoires ennemis.",
        "Grail’s Palace", "Artifact",
        "Grail’s Palace is a colossal flying fortress, 300 meters long, 100 meters wide and 500 meters high. Designed as a weapon of war and a mobile stronghold, it was created by the Ancient Gaïan for Manarier to conduct military campaigns above enemy territory.",
        "http://siriusmaat.github.io/"
    );

    add(
        "bunker-manarien",
        "Bunker Manarien", "Infrastructure",
        "Le Bunker Manarien constitue l'immense prolongement souterrain du Manarier, enfoui sous une couverture rocheuse titanesque.",
        "Manarian Bunker", "Infrastructure",
        "The Manarian Bunker is the immense underground extension of Manarier, buried beneath a titanic layer of rock."
    );

    add(
        "forts-de-grail",
        "Forts de Grail", "Infrastructure militaire",
        "",
        "Forts of Grail", "Military Infrastructure",
        ""
    );

    add(
        "char-tabaxi",
        "Char Tabaxi", "Objet",
        "",
        "Tabaxi Cart", "Object",
        ""
    );

    add(
        "scervalle",
        "Scervalle", "Objet / Créature",
        "",
        "Scervalle", "Object / Creature",
        ""
    );

    add(
        "armure-de-dequatre",
        "Armure de Déquatre", "Artefact",
        "",
        "Armor of Déquatre", "Artifact",
        ""
    );

    add(
        "gong-roch",
        "Gong Roch", "Artefact",
        "",
        "Gong Roch", "Artifact",
        ""
    );

    add(
        "ges-gangha",
        "Ges’Gangha", "Objet",
        "",
        "Ges’Gangha", "Object",
        ""
    );

    add(
        "reseau-messager",
        "Réseau Messager", "Infrastructure",
        "",
        "Messenger Network", "Infrastructure",
        ""
    );

    add(
        "cristalchimie",
        "Cristalchimie", "Discipline",
        "",
        "Crystalchemy", "Discipline",
        ""
    );

    add(
        "manarisme",
        "Manarisme", "Courant culturel",
        "",
        "Manarism", "Cultural Movement",
        ""
    );

    add(
        "conseil-de-chanym",
        "Conseil de Chanym", "Institution",
        "",
        "Council of Chanym", "Institution",
        ""
    );

    /* ============================================================
       AUTRES LIEUX ET ÉLÉMENTS DU VAULT
       Entrées conservées sans description lorsque le contenu
       disponible ne permet pas de rédiger une fiche canonique.
       ============================================================ */

    add("bras-de-calahar", "Le Bras de Calahar", "Lieu", "", "The Arm of Calahar", "Place", "");
    add("cote-des-tours", "Côte des Tours", "Région", "", "Coast of Towers", "Region", "");
    add("mont-amarynthe", "Mont Amarynthe", "Montagne", "", "Mount Amarynthe", "Mountain", "");
    add("dome-du-ti-sha", "Dôme du Ti-Sha", "Lieu", "", "Dome of Ti-Sha", "Place", "");
    add("arene-de-roc-fu", "Arène de Roc-Fu", "Lieu", "", "Roc-Fu Arena", "Place", "");
    add("croute-de-livre", "Croûte de Livre", "Lieu", "", "Book Crust", "Place", "");
    add("chiarre-egaree", "Chiarre Égarée", "Lieu", "", "Lost Chiarre", "Place", "");
    add("brol-puri", "Brol Puri", "Lieu", "", "Brol Puri", "Place", "");
    add("calahar-prok", "Calahar Prok", "Lieu", "", "Calahar Prok", "Place", "");
    add("cirque-de-psychose", "Cirque de Psychose", "Lieu", "", "Circus of Psychosis", "Place", "");
    add("clou-fondu", "Clou Fondu", "Lieu", "", "Molten Nail", "Place", "");
    add("maree-des-sequences", "Marée des Séquences", "Phénomène", "", "Tide of Sequences", "Phenomenon", "");

    /* ============================================================
       ALIAS
       Tous les anciens noms et variantes pointent vers la même
       fiche canonique. Les identifiants historiques ne changent pas.
       ============================================================ */

    const ALIASES = {
        /* Bénie’La */
        "benie-la": "beniela",
        "benie'la": "beniela",
        "benie’la": "beniela",
        "benie-la-s": "beniela",

        /* Aluines */
        "aluine-de-peluqe": "aluine-de-peluqe",
        "aluines-pêquel": "aluine-de-peluqe",
        "aluine-pêquel": "aluine-de-peluqe",
        "aluines-pequel": "aluine-de-peluqe",
        "aluine-pequel": "aluine-de-peluqe",

        /* Divinités */
        "asharana": "ashararna",
        "ashararna": "ashararna",
        "krakabraham": "krackabraham",
        "krack-abraham": "krackabraham",
        "krak-abraham": "krackabraham",
        "krack-abraham": "krackabraham",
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

        /* Gag’Némons */
        "doc'rogar": "doc-rogar",
        "doc rogar": "doc-rogar",
        "doc-rogar": "doc-rogar",
        "archidruide-bhenlac": "bhenlac",

        /* Peuples */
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

        /* Lieux */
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

        /* Artefacts */
        "palais-de-grail": "palaisdegrail",
        "grail's-palace": "palaisdegrail",
        "bunker-manarien": "bunker-manarien",
        "forts-de-grail": "forts-de-grail"
    };

    function normalizeKey(key) {
        if (key === null || key === undefined) return null;

        const raw = String(key).trim().toLowerCase();
        if (!raw) return null;

        const normalizeAlias = value => String(value)
            .trim()
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[’‘`´]/g, "'")
            .replace(/[‐‑‒–—]/g, "-")
            .replace(/[\s_]+/g, "-")
            .replace(/-+/g, "-");

        const normalized = normalizeAlias(raw);

        if (LORE[raw]) return raw;
        if (LORE[normalized]) return normalized;

        if (ALIASES[raw]) return ALIASES[raw];
        if (ALIASES[normalized]) return ALIASES[normalized];

        // Résolution tolérante des anciennes variantes :
        // accents, apostrophes typographiques, espaces et tirets.
        for (const [alias, canonicalKey] of Object.entries(ALIASES)) {
            if (normalizeAlias(alias) === normalized) {
                return canonicalKey;
            }
        }

        // Dernier recours : certaines anciennes clés ont été
        // écrites avec des séparateurs différents.
        for (const canonicalKey of Object.keys(LORE)) {
            if (normalizeAlias(canonicalKey) === normalized) {
                return canonicalKey;
            }
        }

        return null;
    }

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
                white-space: pre-line;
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
        const canonicalKey = normalizeKey(key);
        const entry = canonicalKey ? LORE[canonicalKey] : null;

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

    let delegatedEventsInstalled = false;

    function getLoreLink(target) {
        if (!target || typeof target.closest !== "function") return null;
        return target.closest("[data-lore]");
    }

    function isInsideLoreWindow(target) {
        return !!(
            target &&
            typeof target.closest === "function" &&
            target.closest("#sirius-lore-window")
        );
    }

    function init(root = document) {
        injectStyles();
        createWindow();

        // L'initialisation est déléguée au document : les liens ajoutés
        // plus tard par setLanguage() (innerHTML) restent fonctionnels.
        if (root && root.querySelectorAll) {
            root.querySelectorAll("[data-lore]").forEach(link => {
                const key = link.dataset.lore;
                if (normalizeKey(key)) {
                    link.classList.add("sirius-lore-link");
                }
            });
        }

        if (delegatedEventsInstalled) return;
        delegatedEventsInstalled = true;

        document.addEventListener("pointerover", event => {
            const link = getLoreLink(event.target);
            if (!link || isInsideLoreWindow(event.target)) return;
            if (event.relatedTarget && link.contains(event.relatedTarget)) return;

            const key = link.dataset.lore;
            if (normalizeKey(key)) show(key, link);
        });

        document.addEventListener("pointerout", event => {
            const link = getLoreLink(event.target);
            if (!link || isInsideLoreWindow(event.target)) return;
            if (event.relatedTarget && link.contains(event.relatedTarget)) return;
            scheduleHide();
        });

        document.addEventListener("focusin", event => {
            const link = getLoreLink(event.target);
            if (!link || isInsideLoreWindow(event.target)) return;

            const key = link.dataset.lore;
            if (normalizeKey(key)) show(key, link);
        });

        document.addEventListener("focusout", event => {
            const link = getLoreLink(event.target);
            if (!link || isInsideLoreWindow(event.target)) return;
            scheduleHide();
        });

        document.addEventListener("click", event => {
            const link = getLoreLink(event.target);
            if (!link || isInsideLoreWindow(event.target)) return;

            const key = link.dataset.lore;
            if (!normalizeKey(key)) return;

            event.preventDefault();

            // Un clic doit toujours ouvrir la fiche.
            // Sur écran tactile, pointerover peut déjà l'avoir ouverte
            // avant click : un toggle la refermerait immédiatement.
            show(key, link);
        });
    }

    /* ------------------------------------------------------------
       API PUBLIQUE
       ------------------------------------------------------------ */

    window.SiriusLoreWindows = {
        version: "2.1.0",
        init,
        show,
        hide,

        refreshLanguage: () => {
            if (activeLink && activeLink.isConnected) {
                const key = activeLink.dataset.lore;
                if (key) show(key, activeLink);
            } else if (activeLink) {
                hide();
            }
        },

        getEntries: () => Object.keys(LORE),

        getCanonicalKey: normalizeKey,

        data: LORE,

        aliases: ALIASES
    };

    /* ------------------------------------------------------------
       DÉMARRAGE AUTOMATIQUE
       ------------------------------------------------------------ */

    function announceLoreReady() {
        window.dispatchEvent(new CustomEvent("sirius:lore-ready", {
            detail: {
                version: "2.1.0",
                entries: Object.keys(LORE).length
            }
        }));

        // Si SiriusGraph a démarré avant LoreWindows, il a pu
        // construire un graphe vide. On lui demande de relire
        // la source canonique dès qu'elle devient disponible.
        if (
            window.SiriusGraph &&
            typeof window.SiriusGraph.refresh === "function"
        ) {
            try {
                window.SiriusGraph.refresh();
            } catch (error) {
                console.error(
                    "[SiriusLoreWindows] Impossible d'actualiser SiriusGraph :",
                    error
                );
            }
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => {
            init();
            announceLoreReady();
        }, { once: true });
    } else {
        init();
        announceLoreReady();
    }

})();
