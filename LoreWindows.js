/* ============================================================
   SIRIUS’MAAT — LORE WINDOWS
   Fenêtres flottantes de lore — Français / English
   Registre reconstruit — 147 entrées de lore
   ============================================================ */

(() => {
    "use strict";

    /*
     * Une entrée = une fiche canonique. Les alias sont indexés séparément
     * et peuvent aussi être utilisés directement dans data-lore.
     * Les clés historiques sont conservées dans les alias de compatibilité.
     */
    const RECORDS = [
        // MONDES ET COSMOLOGIE
        ["siriusmaat", "Sirius’Maat", "Sirius’Maat", "Monde", "World", "Sirius’Maat désigne la plaque céleste originelle, associée à Maat, au sein du système galactique de Domen. Les plaques célestes Nu’Reyu et Irodeus font partie de cette structure. Ses territoires, ses civilisations et ses phénomènes naturels s’inscrivent dans une géographie d’une ampleur exceptionnelle.", "Sirius’Maat refers to the original celestial plate, associated with Maat, within the Domen galactic system. The Nu’Reyu and Irodeus celestial plates are part of this structure. Its territories, civilizations, and natural phenomena exist within a geography of exceptional scale.", ["sirius-maat", "sirius maat", "sirius'maat"]],
        ["nureyu", "Nu’Reyu", "Nu’Reyu", "Monde", "World", "Nu’Reyu désigne la plaque céleste liée à l’Esprit de Grail au sein du système galactique de Domen. Les plaques célestes Sirius’Maat et Irodeus font partie de cet ensemble. Nu’Reyu est particulièrement réputé pour ses légendaires Granians de diamant, qui sont dotés d’une puissance incroyable.", "Nu’Reyu refers to the celestial plate linked to the Spirit of Grail within the Domen galactic system. The celestial plates Sirius’Maat and Irodeus are part of this group. Nu’Reyu is particularly well-known for its legendary Diamond Granians, which are incredibly powerful.", ["nu'reyu", "nu reyu"]],
        ["irodeus", "Irodeus", "Irodeus", "Monde", "World", "Irodeus désigne la plaque céleste liée à la Déesse mystérieuse O’Nacé au sein du système galactique de Domen. Les plaques célestes Sirius’Maat et Nu’Reyu font partie de cet ensemble. Irodeus est souvent qualifié de port des Bénie’La, car ils y font escale plus fréquemment que sur n’importe quel autre monde.", "Irodeus refers to the celestial plate linked to the mysterious Goddess O’Nacé within the Domen galactic system. The celestial plates Sirius’Maat and Nu’Reyu are part of this group. Irodeus is often described as the port of the Bénie’La, as they stop there more frequently than on any other world."],
        ["maat", "Maat", "Maat", "Cosmologie", "Cosmology", "", "", ["maât"]],
        ["zonepivotage", "Zone de Pivotage", "Pivoting Zone", "Cosmologie", "Cosmology"],
        ["calendriergravitationnel", "Calendrier Gravitationnel", "Gravitational Calendar", "Cosmologie", "Cosmology"],
        ["champaccelerateur", "Champ Accélérateur", "Accelerator Field", "Cosmologie", "Cosmology", "Le Champ Accélérateur est une zone de magnification gravitationnelle créée par le noyau central de Shatrium, qui infecte la plaque de Sirius’Maat. Il attire, accélère et fait s’écraser les transports interplanétaires. Le champ accélère ses cibles dans la direction vers laquelle elles se déplacent déjà, éjectant ainsi les vaisseaux quittant la planète à haute vitesse vers les Anneaux d’Ali-Rahalilo et au-delà. La Colonie Auraan des Anneaux maîtrise cette propriété et l’utilise pour catapulter ses vaisseaux à grande vitesse lors de missions d’exploration. Le champ commence à environ 83 kilomètres d’altitude : toute matière qui y pénètre est catapultée vers l’espace. Sa largeur fluctue, mais il forme toujours une sphère complète autour de la plaque, d’une épaisseur d’environ 20 kilomètres.", "The Accelerator Field is an area of gravitational magnification created by the central core of Shatrium, which infects the plate of Sirius’Maat. It attracts, accelerates, and causes interplanetary transports to crash. The field accelerates its targets in the direction they are already travelling, hurling vessels leaving the planet at high speeds towards the Rings and beyond. The Auraan Colony of the Rings of Ali-Rahalilo has mastered this property and uses it to catapult its vessels at high speeds during exploration missions. The field begins at an altitude of approximately 83 kilometres: any matter entering it is catapulted into space. Its width fluctuates, but it always forms a complete sphere around the plate, approximately 20 kilometres thick.", ["l’haleine de sha-thri", "l'haleine de sha-thri", "l’haleine de sha-tri", "l'haleine de sha-tri", "champ accélérateur"]],
        ["anneauxalirahalilo", "Anneaux d’Ali-Rahalilo", "Rings of Ali-Rahalilo", "Cosmologie", "Cosmology", "Les Anneaux sont une immense accumulation d’Alium-Rahalium provenant des centaines de milliers de vaisseaux Auraan qui, depuis plus de trois millions d’années, passent par-dessus bord de la plaque de Sirius’Maat. À l’origine, les Anneaux n’existaient pas. Ils se sont formés lorsque les premières centaines de vaisseaux Auraan ont commencé à s’accumuler au rebord de la bulle gravitationnelle de Sirius’Maat. Les habitants du Continent ignorent plus ou moins l’existence de la Colonie Auraan des Anneaux, bien que les scientifiques Roch aient remarqué que leur taille augmente depuis des centaines de millénaires. Les Auraan de la Colonie, fidèles à leur nature, regardent constamment vers ce qui demeure inexploré. Ils ont fini par se lasser de Sirius’Maat, et très peu de colonistes souhaitent y retourner. Cette tendance pourrait être accentuée par la forte concentration d’Alium-Rahalium, qui amplifie encore davantage les inclinations naturelles des Auraan.", "The Rings are a massive accumulation of Alium-Rahalium originating from the hundreds of thousands of Auraan vessels that have gone over the edge of the plate of Sirius’Maat for more than three million years. Originally, the Rings did not exist. They came into being when the first few hundred Auraan vessels began accumulating at the edge of Sirius’Maat’s gravitational bubble. The inhabitants of the Continent remain largely unaware of the Auraan Colony of the Rings, although Roch scientists have observed that the Rings have been growing for hundreds of millennia. Being Auraan, the colonists are always looking towards what remains unexplored. They eventually grew bored with Sirius’Maat, and very few colonists wish to return. This tendency may be the result of the high concentration of Alium-Rahalium, which further amplifies the Auraan’s natural inclinations.", ["anneaux de rahalilo", "anneaux d’ali", "anneaux d'ali", "les anneaux d’ali-rahalilo", "couronne de rahalilo", "couronne d’ali rahalilo", "couronne d’ali-rahalilo", "couronne d’ali’rahalilo"]],
        ["domedekrackabraham", "Le Soleil / Le Dôme de Krackabraham", "Sun / Krackabraham’s Dome", "Lieu", "Location", "Cette gigantesque hémisphère abrite le palais de Krackabraham. Originellement inhabité, le Dôme a été modifié à l’arrivée de Krackabraham sur Sirius’Maat. Le côté plat de l’hémisphère constitue une plage gigantesque, aménagée de jacuzzis, de saunas, d’hôtels luxueux et de divers laboratoires en Adamantine. Ce matériau est indispensable à la préservation de la structure du Dôme, car Krackabraham et ses élus ont tendance à provoquer un véritable carnage explosif. Les colonistes Auraan viennent parfois y séjourner. Quant aux clercs les plus bénis de Krackabraham, ils résident au sein du Dôme et y vivent en immortalité.", "This gigantic hemisphere houses the palace of Krackabraham. Originally uninhabited, the Dome was modified when Krackabraham arrived on Sirius’Maat. The flat side of the hemisphere is an enormous beach, equipped with jacuzzis, saunas, luxurious hotels, and various laboratories made of Adamantine. Adamantine is necessary to preserve the Dome’s structure, as Krackabraham and his chosen ones have a tendency to cause explosive devastation. Auraan colonists occasionally come to visit. Krackabraham’s most blessed clerics, meanwhile, reside here and live in immortality.", ["soleil", "dôme de krackabraham", "dome de krackabraham", "dôme de krakabraham", "dome de krakabraham"]],
        ["aliumrahalium", "Alium-Rahalium", "Alium-Rahalium", "Minéral", "Mineral", "", "", ["alium", "rahalium", "alium rahalium", "alium’rahalium"]],
        ["shatrium", "Shatrium", "Shatrium", "Minéral", "Mineral"],

        // CRÉATEURS, DIVINITÉS ET ESPRITS
        ["grail", "Grail", "Grail", "Créateur", "Creator", "Grail est l’Ancien Créateur, associé à la vie et à la nature. Son éveil est à l’origine de la mise en mouvement de la matière sur Sirius’Maat. Les Granians le considèrent comme une figure fondatrice de leur existence et de leur conscience.", "Grail is the Ancient Creator, associated with life and nature. His awakening set matter into motion on Sirius’Maat. The Granians regard him as a foundational figure in their existence and consciousness.", ["esprit de grail", "saint grail"], "http://siriusmaat.github.io/Pages/Gods/Grail.html"],
        ["ashararna", "Ashararna", "Ashararna", "Divinité", "Deity", "Ashararna est la déesse native de Sirius’Maat, incarnation de l’océan destructeur et de la force inévitable de la nature. Paradoxalement, elle possède une personnalité douce et mélancolique : elle semble regretter les destructions qu’elle inflige, contemplant le chaos avec une profonde tristesse. Ashararna est également couramment appelée Asharana.", "Ashararna is the native goddess of Sirius’Maat, embodying the destructive ocean and the inevitable force of nature. Paradoxically, she has a gentle and melancholic personality, seemingly regretting the destruction she brings. She is also commonly known as Asharana.", ["asharana"], "http://siriusmaat.github.io/Ashararna"],
        ["alirahalilo", "Ali-Rahalilo", "Ali-Rahalilo", "Divinité", "Deity", "Ali-Rahalilo ne désigne pas un dieu, mais une infinité. Présence diffuse et insaisissable, Ali-Rahalilo est le souffle du changement et la promesse qu’aucune forme n’est définitive. Ils incarnent la transition et la métamorphose, qu’elle soit physique, spirituelle ou identitaire. Ali-Rahalilo est également couramment appelé Aliha Rahilo.", "Ali-Rahalilo does not refer to a single god, but to an infinity. A diffuse and elusive presence, Ali-Rahalilo embodies change and the promise that no form is final. They represent transition and metamorphosis, whether physical, spiritual or personal. Ali-Rahalilo is also commonly called Aliha Rahilo.", ["ali-rahalilo", "ali rahalilo", "aliha rahilo", "rahalilo"], "http://siriusmaat.github.io/AliRahalilo"],
        ["krackabraham", "Krackabraham", "Krackabraham", "Divinité", "Deity", "Krackabraham est le dieu du feu et des explosions, incarnation de l’étincelle de génie et de la réalisation soudaine. Il symbolise autant la clarté d’une idée brillante que la violence de sa manifestation. Chez lui, comprendre et détruire sont parfois deux étapes d’un même processus.", "Krackabraham is the god of fire and explosions, embodying flashes of genius and sudden realization. He represents both the clarity of a brilliant idea and the violence of its manifestation. For him, understanding and destruction can be two stages of the same process.", ["krakabraham", "krack-abraham", "krak-abraham"], "http://siriusmaat.github.io/Krackabraham"],
        ["sha-thri", "Sha-Thri", "Sha-Thri", "Divinité mineure", "Minor Deity", "Sha-Thri est une divinité mineure et un éclaireur des Shrakrull, une civilisation d’insectoïdes parasites ayant conquis un empire Géant. Elle a parasité Maat, provoquant la transformation de nombreux Crabb en Thri-Kreen. Elle est également à l’origine de l’invasion des Géants sur Sirius’Maat.", "Sha-Thri is a minor deity and a scout for the Shrakrull, a civilization of parasitic insectoids that conquered a Giant empire. She parasitized Maat, triggering the transformation of many Crabb into Thri-Kreen. She is also responsible for the Giants’ invasion of Sirius’Maat.", ["sha'thri", "sha’thri", "shathri", "sha-tri", "sha tri"]],
        ["onace", "O’Nacé", "O’Nace", "Divinité supposée", "Suspected Deity", "O’Nacé est le nom donné par Oshycawe à une divinité qu’il soupçonne être liée aux rites des Bénie’La. Il ignore si ces créatures la nomment ainsi, ou même si elles lui donnent un nom. Certains théoriciens envisagent un lien ancien entre O’Nacé et Maat, mais cette idée demeure une hypothèse.", "O’Nace is the name Oshycawe gives to the deity he suspects may be connected to the rites of the Bénie’La. He does not know whether these creatures call it by that name or even whether they give it a name. Some theorists suggest an ancient connection between O’Nacé and Maat, but this remains a hypothesis.", ["o'nacé", "o’nacé", "o-nace", "o'nace"], "http://siriusmaat.github.io/Pages/Gods/ONace.html"],
        ["glandeslacrymalesashararna", "Glandes lacrymales d’Ashararna", "Ashararna’s Lacrimal Glands", "Artefact divin", "Divine Artifact", "Ces deux organes divins sont les glandes lacrymales arrachées à Ashararna lors d’un cataclysme oublié. Chacune contient une masse liquide en perpétuel mouvement, semblable à une mer miniature agitée de tempêtes internes.", "These two divine organs are the lacrimal glands torn from Ashararna during a forgotten cataclysm. Each contains a constantly moving mass of liquid, resembling a miniature sea stirred by internal storms.", [], "http://siriusmaat.github.io/"],

        // GAG’NÉMONS ET NÉMONS
        ["gagnemons", "Gag’Némons", "Gag’Némons", "Entités montagnardes", "Mountain Entities", "Les Gag’Némons sont d’immenses montagnes anciennes de Sirius’Maat. Chacune porte également le nom d’une divinité, appelée Frère ou Sœur de la montagne. Le nom désigne donc à la fois la montagne réelle et la divinité qui lui est associée.", "The Gag’Némons are immense ancient mountains of Sirius’Maat. Each also bears the name of a deity, known as the mountain’s Brother or Sister. The name therefore refers both to the real mountain and to its associated deity.", ["gag'nemon", "gag’nemon", "gag'némons", "gag’némons", "gag’némon"]],
        ["nemons", "Némons", "Némons", "Minéraux conscients", "Sentient Minerals", "Les Némons sont des minéraux conscients présents dans les Gag’Némons. Ils possèdent leur propre personnalité et communiquent par télépathie, au moyen de mots, d’images ou d’émotions. Chaque fragment développe sa propre personnalité lorsqu’il est séparé de sa montagne d’origine.", "Némons are conscious minerals found within the Gag’Némons. They possess their own personalities and communicate telepathically through words, images or emotions. Each fragment develops its own personality when separated from its mountain of origin."],
        ["cristalchimistes", "Cristalchimistes", "Crystal Alchemists", "Pratique", "Practice", "Les Cristalchimistes apprennent à communiquer avec les Némons et à faire appel à leurs pouvoirs. Leur pratique repose sur l’écoute, la compréhension et la confiance : un Némon est un être conscient, et non un simple outil.", "Crystal Alchemists learn to communicate with Némons and draw upon their powers. Their practice relies on listening, understanding and trust: a Némon is a conscious being, not a mere tool.", ["crystal-alchemist", "crystal-alchemists"]],
        ["gongue", "Gongue", "Gongue", "Gag’Némon primordial", "Primordial Gag’Némon", "Gongue est le Frère Vengeur. Autrefois le Frère le plus proche de Saint Grail, il a été transformé par une corruption d’origine inconnue en Briseur de l’Équilibre et seigneur de la Non-Mort. Les lacs sulfureux de sa montagne abritent le Gongium, le plus dangereux des Némons connus. Il est également le sixième Frère Gag’Némon Primordial.", "Gongue is the Vengeful Brother. Once the Brother closest to Saint Grail, he was transformed by an unknown corruption into the Breaker of Equilibrium and lord of Undeath. The sulfurous lakes of his mountain contain Gongium, the most dangerous known Némon. He is also the sixth Primordial Gag’Némon Brother.", [], "https://siriusmaat.github.io/Pages/Gongue.html"],
        ["doc-rogar", "Doc’Rogar", "Doc’Rogar", "Gag’Némon primordial", "Primordial Gag’Némon", "Doc’Rogar est une figure importante parmi les gnomes des hauteurs. Connu sous le nom de Frère du Ciel, il est également le cinquième Frère Gag’Némon. Les Gag’Némons sont des êtres profondément liés à leur Montagne d’Origine, qui porte le même nom. Il en existe six primordiaux.", "Doc’Rogar is an important figure among the highland gnomes. Known as the Brother of the Sky, he is also the fifth Gag’Némon Brother. Gag’Némons are beings deeply connected to their Origin Mountain, which bears the same name. Six primordial Gag’Némons exist.", ["doc'rogar", "doc rogar"], "https://siriusmaat.github.io/Pages/DocRogar.html"],
        ["lino", "Lino", "Lino", "Gag’Némon primordial", "Primordial Gag’Némon", "Lino est un Gag’Némon mystérieux et cryptique. Ses cavernes les plus profondes abritent le Linium. Dans cette montagne, le temps ne s’écoule pas au même rythme qu’à l’extérieur : une heure passée sous terre peut correspondre à une décennie au-dehors. Les profondeurs de Lino sont particulièrement dangereuses à explorer. Lino est le deuxième Frère Gag’Némon Primordial.", "Lino is a mysterious and cryptic Gag’Némon. Its deepest caverns house Linium. Within this mountain, time does not flow at the same pace as it does on the outside: one hour spent underground can correspond to a decade in the outside world. The depths of Lino are particularly dangerous to explore. Lino is the second Primordial Gag’Némon Brother.", [], "http://siriusmaat.github.io/Pages/Lino.html"],
        ["bhenlac", "Bhenlac", "Bhenlac", "Gag’Némon primordial", "Primordial Gag’Némon", "Bhenlac est le Frère Gardien et le troisième des Frères Gag’Némons. Il veille sur le Manarier. Sa montagne abrite des civils, des espèces végétales et animales, ainsi que des soldats blessés, retraités ou incapables de poursuivre le combat.", "Bhenlac is the Guardian Brother and the third of the Gag’Némon Brothers. He watches over Manarier. His mountain shelters civilians, plant and animal species, as well as wounded, retired and otherwise unfit soldiers.", ["archidruide-bhenlac"], "https://siriusmaat.github.io/Pages/Bhenlac.html"],
        ["bhenlium", "Bhenlium", "Bhenlium", "Némon", "Némon", "Le Bhenlium est un minéral semblable au fer, parcouru d’une lumière intense et changeante. Il se trouve dans les cavernes de Gag’Némon Bhenlac. Autoritaire et obstiné, il cherche à imposer sa volonté à son porteur, qui doit apprendre à lui tenir tête avant de le maîtriser. Les veines de Bhenlium sont surveillées par le Manarier afin de protéger Bhenlac contre une corruption semblable à celle qui a frappé Gongue.", "Bhenlium is an iron-like mineral filled with an intense, shifting light. It is found in the caverns of Gag’Némon Bhenlac. Authoritarian and stubborn, it seeks to impose its will upon its bearer, who must learn to stand their ground before mastering it. The veins of Bhenlium are monitored by Manarier to protect Bhenlac from corruption similar to that which struck Gongue.", [], "https://siriusmaat.github.io/Pages/Bhenlac.html"],
        ["rabaram", "Rabaram", "Rabaram", "Gag’Némon primordial", "Primordial Gag’Némon", "Quatrième des Frères Gag’Némons Primordiaux, Rabaram porte le surnom de Frère Festif. Bon vivant, imprévisible et amateur de désordre, il apprécie les changements et les situations qui échappent aux habitudes. Son goût pour les surprises s’est notamment manifesté lors de l’installation de l’Haleine de Sha’Thri, événement au cours duquel le sommet de sa montagne fut tranché.", "The fourth of the Primordial Gag’Némon Brothers, Rabaram is known as the Festive Brother. A jovial and unpredictable soul with a taste for mischief, he delights in change, surprises, and situations that defy convention. His fondness for the unexpected was particularly evident during the installation of Sha’Thri’s Breath, when the summit of his mountain was severed.", [], "https://siriusmaat.github.io/Pages/Rabaram.html"],
        ["rabarium", "Rabarium", "Rabarium", "Némon", "Némon", "Le Rabarium se trouve sur les pentes de Gag’Némon Rabaram. Ce Némon à la silhouette de flamme change lentement de couleur et se déplace librement : il roule dans son environnement et transforme les matières selon ses envies. Attiré par les individus imaginatifs, il communique en inondant leurs pensées d’images et de possibilités. Curieux, joueur et imprévisible, il est très courant chez les Cristalchimistes et particulièrement apprécié des architectes pour construire, entretenir et transformer les grandes cités. À Tar’Ormène, ses fragments s’aventurent parfois dans les rues et modifient les bâtiments. Le service de lutte contre les nuisibles d’Ormène (OPCD) tente de les ramener à la montagne, mais ils s’échappent souvent, d’où son surnom de « Minéral des Imbéciles ».", "Rabarium is found on the slopes of Gag’Némon Rabaram. This flame-shaped Némon slowly changes colour and moves freely: it rolls through its surroundings and transforms materials according to its whims. Drawn to imaginative individuals, it communicates by flooding their thoughts with images and possibilities. Curious, playful and unpredictable, it is widely used by Crystal Alchemists and particularly valued by architects for building, maintaining and transforming the great cities. In Tar’Ormène, its fragments sometimes wander into the streets and alter buildings. The Ormène Pest Control Department (OPCD) tries to return them to the mountain, but they often escape, earning it the nickname ‘Mineral of Fools.’"],
        ["tarormene", "Tar’Ormène", "Tar’Ormène", "Ville", "City", "Tar’Ormène était la ville la plus proche de Gag’Némon Rabaram. Malheureusement, c’est la première capitale contemporaine à avoir chuté face à l’avènement de Géants de plus en plus ingénieux. Le Rabarium y était une présence familière : certains fragments roulaient dans les rues et pouvaient transformer les bâtiments durant la nuit.", "Tar’Ormène was the city closest to Gag’Némon Rabaram. Unfortunately, it was the first contemporary capital to fall before the rise of increasingly ingenious Giants. Rabarium was a familiar presence there: fragments of it could be found rolling through the streets, capable of transforming buildings overnight."],
        ["opcd", "OPCD", "OPCD", "Organisation", "Organization", "L’OPCD est le service de lutte contre les nuisibles d’Ormène. Il tente notamment de récupérer les fragments de Rabarium qui s’aventurent dans les rues de Tar’Ormène pour les ramener sur les pentes de Rabaram.", "The OPCD is Ormène’s pest control department. Among its duties, it tries to retrieve Rabarium fragments that wander into the streets of Tar’Ormène and return them to the slopes of Rabaram."],
        ["mineraldesimbeciles", "Minéral des Imbéciles", "Mineral of Fools", "Surnom", "Nickname", "Le « Minéral des Imbéciles » est le surnom donné au Rabarium en raison de la facilité avec laquelle certains de ses fragments échappent aux personnes qui tentent de les capturer.", "‘Mineral of Fools’ is a nickname given to Rabarium because some of its fragments are remarkably good at escaping those who try to capture them."],
        ["bretium", "Bretium", "Bretium", "Némon", "Némon", "Le Bretium se développe près du Pilier du Savoir de Gag’Némon Poth Breter. Ce minéral blanc scintillant est parcouru de filaments dorés lumineux. Némon introspectif et généralement coopératif, il remet volontiers en question les pensées de son Cristalchimiste et lui transmet ses propres réflexions. Il est le Némon le plus étroitement lié à Maat et permet de manipuler les forces d’équilibre et de distance.", "Bretium grows near the Pillar of Knowledge of Gag’Némon Poth Breter. This sparkling white mineral is crossed by luminous golden filaments. An introspective and generally cooperative Némon, it readily questions its Crystal Alchemist’s thoughts and transmits its own reflections to them. It is the Némon most closely connected to Maat and allows the forces of balance and distance to be manipulated."],
        ["gongium", "Gongium", "Gongium", "Némon", "Némon", "Le Gongium est le plus dangereux des Némons connus. Immergé dans les lacs sulfureux de Gag’Némon Gongue, il est noir comme l’obsidienne, visqueux et parcouru d’un faible éclat vert émeraude. Il agit sur les frontières entre la vie et la mort, peut provoquer des mutations monstrueuses, créer des abominations ou ramener certains morts-vivants à la vie. Il semble dépourvu de conscience véritable, se déplace de manière autonome et provoque des mutations aléatoires chez les êtres vivants qui s’en approchent. Son extraction est extrêmement dangereuse. Les Géants semblent également chercher à s’en procurer, pour des raisons inconnues.", "Gongium is the most dangerous known Némon. Submerged in the sulfurous lakes of Gag’Némon Gongue, it is black as obsidian, viscous and threaded with a faint emerald-green glow. It acts upon the boundaries between life and death, can cause monstrous mutations, create abominations or bring certain undead back to life. It appears to lack true consciousness, moves autonomously and causes random mutations in living beings that approach it. Its extraction is extremely dangerous. The Giants also appear to be seeking it, for unknown reasons.", [], "https://siriusmaat.github.io/Pages/Gongue.html"],
        ["balakivera", "Bala’Kivera", "Bala’Kivera", "Gag’Némon ancien", "Ancient Gag’Némon", "Née Demi-Terraan, fille d’Asharana et d’Atah’Nam, Bala’Kivera devint Archidruidesse durant la rébellion contre les Shrakrull. Lors de la brèche des portails, elle se sacrifia pour protéger Sirius’Maat de l’invasion et fut élevée au rang de Gag’Némon par sa mère. Gag’Némon Ancienne de la météo et Veilleuse des abysses, elle protège le Continent de l’Haleine de Sha’Thri et des mondes hostiles au-delà. Elle est également considérée comme la sœur de Bhenlac, la Sœur Tempestive. Biologiquement, et pas que symboliquement !", "Born Demi-Terraan, daughter of Asharana and Atah’Nam, Bala’Kivera became an Archdruidess during the rebellion against the Shrakrull. When the world portals were breached, she sacrificed herself to protect Sirius’Maat from invasion, and her mother elevated her to the rank of Gag’Némon. An Ancient Gag’Némon of weather and Watcher of the Abyss, she shields the Continent from Sha’Thri’s Breath and the hostile worlds beyond. She is also regarded as Bhenlac’s sister.", [], "https://siriusmaat.github.io/Pages/BalaKivera.html"],
        ["kiverium", "Kiverium", "Kiverium", "Némon", "Némon", "Némon de Bala’Kivera, le Kiverium est un alliage cristallin d’Asharium et de particules de Shatrium, formé sous la pression de l’Haleine de Sha’Thri. Il ne crée pas la météo, mais permet de diriger les phénomènes existants. Sa présence provoque une concentration intense, pouvant vider les pensées et entraîner une tension physique. Les Sooraa comptent le plus grand nombre de ses Cristalchimistes.", "Bala’Kivera’s Némon, Kiverium is a crystalline alloy of Asharium and Shatrium particles, formed under the pressure of Sha’Thri’s Breath. It cannot create weather, but allows existing weather phenomena to be directed. Its presence induces intense concentration, capable of emptying thoughts and causing physical tension. The Sooraa have the greatest number of its Crystal Alchemists.", [], "https://siriusmaat.github.io/Pages/BalaKivera.html"],
        ["aurocerus", "Aurocérus", "Aurocerus", "Gag’Némon ancien", "Ancient Gag’Némon", "Aurocérus est le huitième Gag’Némon Ancien, né de l’effondrement d’un volcan colossal dont le cœur s’est refermé sur lui-même. Contrairement aux autres Gag’Némons, il s’enfonce dans les profondeurs du Continent plutôt que de s’élever au-dessus de celui-ci. Sa montagne forme une immense caldeira abritant un lac, sous laquelle reposent des profondeurs encore inexplorées. Silencieux et patient, il semble veiller sur ce qui demeure enfoui sous son cœur.", "Aurocerus is the eighth Ancient Gag’Némon, born from the collapse of a colossal volcano whose core folded in upon itself. Unlike the other Gag’Némons, he sinks into the depths of the Continent rather than rising above it. His mountain forms an immense caldera surrounding a lake, beneath which lie depths yet to be explored. Silent and patient, he seems to guard whatever remains buried beneath his heart.", [], "https://siriusmaat.github.io/Pages/Aurocerus.html"],
        ["aurocérium", "Aurocérium", "Aurocerium", "Némon ancien", "Ancient Némon", "L’Aurocérium est un Némon Ancien pourpre, parcouru de zigzags lumineux, principalement présent dans les profondeurs d’Aurocérus. Il absorbe et conserve d’immenses quantités d’énergie sous des pressions extrêmes, puis les redistribue progressivement. Peu démonstratif, il communique par sensations de poids, de chaleur et de vibrations profondes. Lent à réagir, il peut néanmoins manifester une puissance considérable.", "Aurocérium is an Ancient purple Némon, crossed by glowing zigzag patterns and found primarily in the depths of Aurocérus. It absorbs and stores immense amounts of energy under extreme pressure, then gradually redistributes it. Reserved in nature, it communicates through sensations of weight, heat, and deep vibrations. Slow to react, it can nevertheless unleash tremendous power.", [], "https://siriusmaat.github.io/Pages/Aurocerus.html"],
        ["elus-yelunam", "Élus de Yelu’Nam", "Chosen of Yelu’Nam", "Ordre", "Order", "Les Élus de Yelu’Nam sont un groupe de Cristalchimistes qui utilise ouvertement le Gongium. Ils affirment pouvoir purifier le minéral en traversant sa corruption plutôt qu’en cherchant seulement à la contenir. Beaucoup ont échoué ; certains ont été exécutés pour avoir manipulé des forces corrompues. D’autres auraient réussi à soigner la Non-Mort et à briser le cycle de la corruption.", "The Chosen of Yelu’Nam are a group of Crystal Alchemists who openly use Gongium. They claim they can purify the mineral by passing through its corruption rather than merely containing it. Many have failed; some were executed for manipulating corrupted forces. Others are said to have healed Undeath and broken the cycle of corruption."],
        ["yelunam", "Yelu’Nam", "Yelu’Nam", "Individu mystérieux", "Mysterious Individual", "Personne ne sait réellement qui est Yelu’Nam. Il est raconté qu’il pourrait s’agir d’une Archidruidesse. Aucun individu extérieur à ses Élus ne l’aurait jamais rencontrée.", "No one truly knows who Yelu’Nam is. Rumour has it that Yelu’Nam may be an Archdruidess. No one outside the Chosen is said to have ever met them."],
        ["linium", "Linium", "Linium", "Némon", "Némon", "Le Linium est un minéral aux reflets violacés, semblable à une goutte de mercure. Il se trouve dans les cavernes les plus profondes de Gag’Némon Lino et agit sur le temps ainsi que sur les futurs possibles. Il communique rarement directement avec son porteur : il lui transmet plutôt des visions intuitives. Sa maîtrise exige une confiance absolue entre le minéral et son Cristalchimiste. Les seuls ordres connus à en faire usage sont le Stellarium et les Morgguh Lin’Rul.", "Linium is a mineral with violet reflections, resembling a drop of mercury. It is found in the deepest caverns of Gag’Némon Lino and acts upon time and possible futures. It rarely communicates directly with its bearer, instead conveying intuitive visions. Mastering it requires absolute trust between the mineral and its Crystal Alchemist. The only known orders to use it are the Stellarium and the Morgguh Lin’Rul.", [], "http://siriusmaat.github.io/Pages/Lino.html"],
        ["rogarium", "Rogarium", "Rogarium", "Némon", "Némon", "Le Rogarium est un Némon bleuté aux taches blanches, présent dans les cavernes d’altitude de Doc’Rogar. Naturellement dépourvu de poids, il peut alléger et faire flotter tout ce qu’il touche, voire gonfler soudainement de volume. Doux, curieux et particulièrement docile, il est considéré comme le plus facile à apprivoiser des Némons.", "Rogarium is a blue-hued Némon dotted with white spots, found in the high-altitude caverns of Doc’Rogar. Naturally weightless, it can lighten anything it touches and make it float, as well as suddenly expand in volume. Gentle, curious, and particularly docile, it is considered the easiest Némon to tame.", [], "https://siriusmaat.github.io/Pages/DocRogar.html"],
        ["pothbreter", "Poth Breter", "Poth Breter", "Gag’Némon primordial", "Primordial Gag’Némon", "Poth Breter est le Frère Sage, le premier Frère Gag’Némon. Sa montagne abrite le Pilier du Savoir, une immense colonne presque indestructible entièrement constituée de Bretium pur. Elle traverse la montagne et renferme la plus ancienne bibliothèque du continent, antérieure aux grandes bibliothèques des Rochs et de Sooraa. Poth Breter a relié le Pilier à un fragment de Shatrium situé à proximité, lui permettant d’en absorber certaines propriétés.", "Poth Breter is the Wise Brother, the first Gag’Némon Brother. His mountain houses the Pillar of Knowledge, an immense, almost indestructible column made entirely of pure Bretium. It runs through the mountain and contains the oldest library on the continent, predating the great libraries of the Rochs and Sooraa. Poth Breter connected the Pillar to a nearby fragment of Shatrium, allowing it to absorb some of its properties.", [], "https://siriusmaat.github.io/Pages/PothBreter.html"],
        ["pilierdusavoir", "Pilier du Savoir", "Pillar of Knowledge", "Structure", "Structure", "Le Pilier du Savoir est une immense colonne qui traverse la montagne de Gag’Némon Poth Breter. Presque indestructible, il est entièrement constitué de Bretium pur et abrite la plus ancienne bibliothèque du continent, antérieure même aux grandes bibliothèques des Rochs et de Sooraa. Poth Breter l’a relié à un fragment de Shatrium situé à proximité, lui permettant d’en absorber certaines propriétés.", "The Pillar of Knowledge is an immense column that runs through the mountain of Gag’Némon Poth Breter. Almost indestructible, it is made entirely of pure Bretium and houses the oldest library on the continent, predating even the great libraries of the Rochs and Sooraa. Poth Breter connected it to a nearby fragment of Shatrium, allowing it to absorb some of its properties."],

        // PEUPLES ET CIVILISATIONS
        ["granians", "Granians", "Granians", "Peuple", "People", "Les Granians sont des êtres de matière dont l’éveil est associé à Grail. Leur existence est intimement liée à la transformation et à l’évolution de la matière. Ceci est un gros article. Pour en savoir plus :", "The Granians are beings of matter whose awakening is associated with Grail. Their existence is closely tied to the transformation and evolution of matter.", ["granian", "graniane", "graniens"], "http://siriusmaat.github.io/Pages/Races/Granians.html"],
        ["geants", "Géants", "Giants", "Peuple", "People", "", "", ["géant", "geant", "giants"]],
        ["crabbs", "Crabbs", "Crabbs", "Peuples arthropodes", "Arthropod Peoples", "Les Crabb regroupent plusieurs grandes lignées de peuples arthropodes de Sirius’Maat : les Aquaans, Auraans, Terraans, Ignaans, Rochs et Arcanis. Au fil de leur histoire, ces lignées ont donné naissance à diverses branches et populations métissées, parmi lesquelles les Bouaans, Magmaans, Cendraans et Mistaan. Leurs origines, leurs adaptations et leurs relations ont façonné une grande diversité de cultures et de civilisations sur le Continent. Ceci est un immense article. Pour en savoir plus :", "The Crabb encompass several major lineages of arthropod peoples on Sirius’Maat: the Aquaans, Auraans, Terraans, Ignaans, Rochs, and Arcanis. Throughout their history, these lineages have given rise to various branches and mixed populations, including the Bouaans, Magmaans, Cendraans, and Mistaan. Their origins, adaptations, and relationships have shaped a wide diversity of cultures and civilizations across the Continent.", ["crabb"], "http://siriusmaat.github.io/Pages/Races/Crabbs.html"],
        ["crabbsterrans", "Crabbs Terrans", "Terran Crabbs", "Peuple", "People"],
        ["tabaxis", "Tabaxis", "Tabaxis", "Peuple", "People", "Les origines des Tabaxis remontent à l’arrivée de Géants venus de Shakrull sur Sirius’Maat. Leur histoire est liée à Maat ; un lien avec cette divinité aurait donné naissance à un collectif ancestral, à partir duquel le peuple Tabaxi a progressivement pris forme. Les Tabaxis ressemblent à des êtres félins. Ceci est un grand article. Pour en savoir plus :", "The origins of the Tabaxi lie in the arrival of Giants from Shakrull on Sirius’Maat. Their history is linked to Maat; a connection with this deity is said to have given rise to an ancestral collective, from which the Tabaxi people gradually took shape. The Tabaxi resemble cat-folk.", ["tabaxi"], "http://siriusmaat.github.io/Pages/Races/Tabaxis.html"],
        ["thri-kreen", "Thri-Kreen", "Thri-Kreen", "Peuple", "People", "", "", ["thri kreen", "thri’kreen", "shra-kreen"]],
        ["aquaan", "Aquaan", "Aquaan", "Peuple", "People"],
        ["sooraa", "Sooraa", "Sooraa", "Peuple", "People"],
        ["auraan", "Auraan", "Auraan", "Peuple", "People"],
        ["altiens", "Altiens", "Altiens", "Peuple", "People"],
        ["gnomes-hauteurs", "Gnomes des hauteurs", "Highland Gnomes", "Peuple", "People", "Les gnomes des hauteurs vivent dans les régions élevées telles que Doc’Rogar, Scavalles et les trois Selammel. Ils sont notamment associés aux Aluines de Pêluqê et au culte de Doc’Rogar.", "Highland gnomes dwell in elevated regions such as Doc’Rogar, Scavalles, and the three Selammel. They are notably associated with the Aluines of Pêluqê and the cult of Doc’Rogar.", ["gnomes"]],
        ["freresduciel", "Frères du Ciel", "Sky Brothers", "Ordre", "Order", "Les Frères du Ciel sont des disciples du Doc’Rogar.", "The Brothers of the Sky are disciples of Doc’Rogar.", ["frere-du-ciel", "freres du ciel"]],
        ["shamansgeants", "Shamans Géants", "Giant Shamans", "Groupe", "Group"],

        // CRÉATURES, STRUCTURES ET CIVILISATIONS
        ["beniela", "Bénie’La", "Benie’La", "Créatures célestes", "Celestial Creatures", "Les Bénie’La sont de gigantesques créatures semblables à des baleines célestes, capables de traverser le vide entre les mondes. Leur corps peut abriter des écosystèmes entiers : végétation, organismes, colonies, voyageurs et peuples. Elles semblent relier Sirius’Maat, Nu’Reyu et Irodeus, transportant avec elles des espèces endémiques, des histoires et parfois des civilisations entières.", "The Benie’La are gargantuan creatures resembling celestial whales, capable of crossing the void between worlds. Their bodies can shelter entire ecosystems: vegetation, organisms, colonies, travelers and peoples. They appear to connect Sirius’Maat, Nu’Reyu and Irodeus, carrying endemic species, histories and sometimes entire civilizations.", ["benie-la", "benie'la", "benie’la", "benie-la-s"]],
        ["aluine-peluqe", "Aluine de Pêluqê", "Aluine of Pêluqê", "Créature", "Creature", "Les Aluines de Pêluqê sont de gigantesques oiseaux blancs, puissants et adaptés aux vents des hautes altitudes. Leur envergure et leur force leur permettent de transporter des cavaliers. Les gnomes des hauteurs les apprivoisent et les montent pour parcourir les hauteurs.", "The Aluines of Pêluqê are enormous white birds, powerful and adapted to the winds of great heights. Their wingspan and strength allow them to carry riders. The highland gnomes tame and ride them to travel across the upper reaches.", ["aluines-pêquel", "aluine-pêquel", "aluines-pequel", "aluine-pequel"]],
        ["barabara", "Barabara", "Barabara", "Créature", "Creature", "Le Barabara est un mollusque brun pouvant atteindre 30 mètres de long, apprécié des Terraans pour sa chair raffinée, notamment en Baraburger aux Algues, et utilisé comme appât par les chasseurs-pêcheurs Aquaans. Il produit également une colle extrêmement puissante lorsqu’il est agressé, dont l’exploitation fait débat. Certains Krack’Akken adultes sont même retrouvés empêtrés dans cette substance.", "The Barabara is a brown mollusc that can grow up to 30 metres long. Its meat is prized by Terraans, particularly in the form of Seaweed Baraburgers, and it is used as bait by Aquaan hunters and fishers. When threatened, it also produces an extremely powerful adhesive, whose potential uses remain controversial. Some adult Krack’Akken have even been found tangled in this substance."],
        ["razatan", "Raz’Atan", "Raz’Atan", "Créature colossale", "Colossal Creature", "Raz’Atan est une créature colossale, à mi-chemin entre un roc, un pic et un cap, habitée par les Glaçaans. Ceux-ci ont bâti Tar’Zaan, leur capitale, sur son corps. Issus d’un mélange entre Auraans et Aquaans Doon, les Glaçaans seraient parvenus à vaincre cette créature, fils d’Asharana. Tar’Zaan daterait d’environ 80 000 ACO.", "Raz’Atan is a colossal creature, resembling a cross between a rock, a peak, and a headland, inhabited by the Glaçaans. They built Tar’Zaan, their capital, upon its body. Descended from a mixture of Auraans and Doon Aquaans, the Glaçaans are said to have defeated this creature, a son of Asharana. Tar’Zaan is believed to date back to approximately 80,000 ACO."],
        ["krackakken", "Krack’Akken", "Krack’Akken", "Créature", "Creature", "Les Krack’Akken sont des créatures mythiques des profondeurs aquaanes, reconnaissables à leur corps massif, leur couronne de plaques osseuses et leurs longs tentacules parcourus de nervures lumineuses. Leur origine fait débat entre Ignaan et Aquaan, ces derniers les considérant comme d’anciennes puissances des océans. Certains portent des cristaux Divins ou Némonaux incrustés dans leur corps. L’un d’eux fut dompté par Lagaal Faldoon, dirigeant d’Aquapol, et protège désormais les eaux de Ropustopol en attaquant les navires géants.", "Krack’Akken are mythical creatures of the Aquaan depths, recognizable by their massive bodies, crowns of bony plates, and long tentacles crossed with luminous veins. Their origins remain disputed between Ignaan and Aquaan, the latter regarding them as ancient powers of the oceans. Some bear Divine or Némonal crystals embedded in their bodies. One was tamed by Lagaal Faldoon, ruler of Aquapol, and now protects the waters of Ropustopol by attacking Giant ships.", ["krack’aken", "krack'aken", "krack aken", "krack akken"]],
        ["rochs", "Rochs", "Rochs", "Peuple", "People"],

        // PERSONNAGES ET INDIVIDUS
        ["oshycawe", "Oshycawe", "Oshycawe", "Individu", "Individual", "Oshycawe est un chercheur et explorateur interplanaire, visiteur de la galaxie de Domen.", "Oshycawe is an interplanetary researcher and explorer, a visitor from the Domen galaxy."],
        ["orvane-tressel", "Orvane Tressel", "Orvane Tressel", "Individu", "Individual"],
        ["atah-nam", "Atah’Nam", "Atah’Nam", "Archidruidesse", "Archdruidess", "Atah’Nam, la « Mère-Arbre », est la fondatrice de Crabborea et une archidruidesse dont l’âge dépasserait 20 000 ans. Les habitants de Crabborea l’appellent respectueusement « Ma ». Elle passe la majeure partie de son temps à sommeiller au sein de Crabborea et ne s’éveille qu’une fois par an pour faire croître la cité.", "Atah’Nam, the ‘Treemother’, is the founder of Crabborea and an Archdruidess said to be over 20,000 years old. The inhabitants of Crabborea respectfully call her ‘Ma’. She spends most of her time sleeping within Crabborea and awakens only once a year to make the city grow."],
        ["dolotragor-gherzak", "Dolotragor Gherzak", "Dolotragor Gherzak", "Individu", "Individual"],
        ["miravel-mirmiravael", "Miravel Mirmiravael", "Miravel Mirmiravael", "Individu", "Individual"],
        ["vanilia-tenebris", "Van’Ilia Ténébris", "Van’Ilia Ténébris", "Individu", "Individual"],
        ["moushtolmec", "Moushtolmec", "Moushtolmec", "Individu", "Individual"],
        ["papurika", "Papurika", "Papurika", "Individu", "Individual"],
        ["aoonron-vomatar", "Aoon’Ron Vomatar", "Aoon’Ron Vomatar", "Individu", "Individual"],
        ["titiana-del-solaam", "Titiana Del Solaam", "Titiana Del Solaam", "Individu", "Individual"],
        ["incath-nurak", "Incath Nu’Rak", "Incath Nu’Rak", "Individu", "Individual"],
        ["goola-b", "Goola’B", "Goola’B", "Individu", "Individual", "Goola’B est un ancien Géant culiniste, une sorte de fin gourmet, dont on raconte qu’il a goûté à toutes les espèces, notamment les Crabbs, les Granians, les Tabaxis et même les Gnomes de Sirius’Maat. Cependant, après avoir goûté à la chair de ses semblables, il en est devenu dépendant. C’est pour cette raison qu’il a rejoint Rivenal afin de combattre les Géants et, par la même occasion, de pouvoir à nouveau savourer leur chair.", "Goola’B is a former Giant ‘culinarian’, a sort of refined gourmet, who is said to have tasted every species, including Crabbs, Granians, Tabaxis, and even the Gnomes of Sirius’Maat. However, after sampling the flesh of his own kind, he became addicted to it. It is for this reason that he joined Rivenal to fight against the Giants, while also gaining the opportunity to savor their flesh once again.", ["goolab"]],
        ["tt-nz", "T.T et N.Z", "T.T and N.Z", "Créateurs", "Creators", "Entités mystérieuses… Bon, plus sérieusement. Nous sommes les créateurs de Sirius’Maat, les deux esprits plus ou moins responsables de l’existence de ce monde (et probablement de quelques migraines chez ceux qui tentent d’en comprendre toute l’histoire). T.T. rédige une grande partie du lore, s’occupe du site, de l’art, des thèmes de musique et de l’identité visuelle de Sirius’Maat. N.Z. est une source inépuisable d’idées uniques, farfelues et parfois franchement improbables, mais toujours avec une certaine cohérence thématique. Elle est également responsable des mécaniques de notre Homebrew, aussi bien pour Plotweaver que pour Dungeons & Dragons 5e.", "Mysterious entities… Well, more seriously. We are the creators of Sirius’Maat, the two spirits more or less responsible for this world’s existence (and probably for a few headaches among those trying to understand its entire history). T.T. writes much of the lore and takes care of the website, art, music themes, and visual identity of Sirius’Maat. N.Z. is an inexhaustible source of unique, eccentric, and sometimes frankly improbable ideas, always with a certain thematic coherence. She is also responsible for the mechanics of our homebrew, both for Plotweaver and Dungeons & Dragons 5th Edition.", ["t.t", "n.z"]],

        // VILLES, RÉGIONS ET LIEUX
        ["manarier", "Manarier", "Manarier", "Cité granienne", "Granian City", "Le Manarier est la plus grande cité granienne de Sirius’Maat et l’une des principales puissances militaires du continent. Certains le considèrent comme la capitale des Granians, même si la notion de capitale leur est étrangère. Construite en pierre et en terre rouge, la cité présente une architecture massive, sobre et stable. Sous la titanesque roche qui lui sert de toit, elle se prolonge profondément sous terre : c’est le Bunker Manarien.", "Manarier is the largest Granian city on Sirius’Maat and one of the continent’s major military powers. Some consider it the Granians’ capital, although the very notion of a capital is foreign to their culture. Built from stone and red earth, the city has a massive, restrained and stable architecture. Beneath the titanic rock that serves as its roof, it extends deep underground: this is the Manarian Bunker.", [], "http://siriusmaat.github.io/Pages/Cities/Manarier.html"],
        ["rachamel", "Rachamel", "Rachamel", "Ville", "City"], ["amarynthe", "Amarynthe", "Amarynthe", "Lieu", "Location"], ["tel-rhiod", "Tel’Rhiod", "Tel’Rhiod", "Lieu", "Location", "", "", ["tel'rhiod"]], ["ropustopol", "Ropustopol", "Ropustopol", "Cité géante", "Giant City"],
        ["santa-epirre", "Santa’Epirre", "Santa’Epirre", "Région", "Region", "Santa’Epirre est une région montagneuse centrale, organisée autour d’un bassin fluvial enclavé. Elle n’a aucun accès maritime. Toute sa puissance repose sur la maîtrise des fleuves, des ponts et des cols. Deux grands fleuves structurent le territoire : le Fleuve Epirre, descendant des hauteurs nord-est de Rivenal vers le sud-ouest, et le Fleuve Lenga, qui prend naissance au sud-est et rejoint l’Epirre dans la confluence rocheuse appelée le Verrou. Les montagnes sont abruptes, boisées par endroits, avec des plateaux cultivables. Les routes sont rares mais les ponts nombreux. La capitale est Gar’Epirre, cité Granienne.", "Santa’Epirre is a central mountainous region, organized around an enclosed river basin. It has no access to the sea. Its entire strength relies on the control of its rivers, bridges, and mountain passes. Two major rivers define the territory: the Epirre River, which descends from the northeastern heights of Rivenal toward the southwest, and the Lenga River, which originates in the southeast and joins the Epirre at a rocky confluence known as the Bolt. The mountains are steep and, in places, forested, with plateaus suitable for cultivation. Roads are scarce, but bridges are numerous. The capital is Gar’Epirre.", ["santa'epirre"]],
        ["tarlengaam", "Tar’Lenga’Am", "Tar’Lenga’Am", "Lieu", "Location", "", "", ["tar'lenga'am"]], ["tarpararyie", "Tar’Pararyie", "Tar’Pararyie", "Ville", "City", "", "", ["tar'pararyie"]], ["tarauraan", "Tar Auraan", "Tar Auraan", "Ville", "City"], ["tarmanawaa", "Tar Manawaa", "Tar Manawaa", "Ville", "City"], ["altis", "Altis", "Altis", "Lieu", "Location"], ["galtela", "Gal’Tela", "Gal’Tela", "Lieu", "Location", "", "", ["gal'tela"]], ["koma", "Koma", "Koma", "Ville", "City"], ["hell-whims", "Hell-Whims", "Hell-Whims", "Lieu", "Location"], ["vino-rinoire", "Vino-Rinoire", "Vino-Rinoire", "Lieu", "Location"], ["ormene", "Ormène", "Ormène", "Ville", "City"], ["palpeses", "Palpe’Ses", "Palpe’Ses", "Lieu", "Location", "", "", ["palpe'ses"]], ["rotpulos", "Rot’Pulos", "Rot’Pulos", "Lieu", "Location"], ["rivenal", "Rivenal", "Rivenal", "Région", "Region"], ["dunever", "Dunever", "Dunever", "Ville", "City"], ["pilleas-pararyie", "Pilleas Pararyie", "Pilleas Pararyie", "Port", "Port"], ["pilleas-ormene", "Pilleas Ormène", "Pilleas Ormène", "Port", "Port"], ["meravocava", "Mera’Vocava", "Mera’Vocava", "Cité aquaan", "Aquaan City", "Mera’Vocava est une cité Aquaan nichée à l’intérieur des terres, une particularité qui ne l’empêche certainement pas de cultiver l’amour des festivités propre à bien des communautés de son peuple. Pourtant, elle cache un sombre secret…", "Mera’Vocava is an inland Aquaan city, a peculiarity that certainly does not prevent it from cultivating the love of festivities shared by many communities of its people. Yet it hides a dark secret…", ["mera'vocava"]],
        ["trois-selammel", "Trois Selammel", "Three Selammel", "Région", "Region"], ["aldadar", "Aldadar", "Aldadar", "Lieu", "Location"], ["baernalium", "Baernalium", "Baernalium", "Lieu", "Location"], ["morgguh-linrul", "Morgguh Lin’Rul", "Morgguh Lin’Rul", "Ordre", "Order", "Les Morgguh Lin’Rul font partie des seuls ordres Terraans connus à faire usage du Linium.", "The Morgguh Lin’Rul are among the only known Terraan orders to make use of Linium.", ["morgguh lin'rul", "morgguh lin’rul"]], ["stellarium", "Stellarium", "Stellarium", "Ordre", "Order"], ["spirale-ankhali", "Spirale d’Ankhali", "Spiral of Ankhali", "Lieu", "Location"], ["nalfheschnie", "Nalfheschnie", "Nalfheschnie", "Lieu", "Location"], ["tomahhok", "Tomahhok", "Tomahhok", "Lieu", "Location"], ["eveteque", "Eveteque", "Eveteque", "Lieu", "Location"], ["tertekk", "Tertekk", "Tertekk", "Lieu", "Location"], ["pilarok", "Pilarok", "Pilarok", "Lieu", "Location"], ["crabborea", "Crabborea", "Crabborea", "Cité", "City"],
        ["tar-amarynthe", "Tar’Amarynthe", "Tar’Amarynthe", "Cité", "City", "", "", ["amarynthe", "tar amarynthe"]],
        ["tar-vocava", "Tar’Vocava", "Tar’Vocava", "Cité aquaan", "Aquaan City", "Capitale de la culture d’Aquaans Soora et temple ancien dédié à Ashararna, Tar’Vocava est une grande cité ellipsoïde qui encercle le lac Mera’Vocava. De nombreux Ignaans en parlent avec admiration et terreur.", "The cultural capital of the Soora Aquaans and an ancient temple dedicated to Ashararna, Tar’Vocava is a large ellipsoid city that encircles Lake Mera’Vocava. Many Ignaans speak of it with admiration and fear.", ["tar vocava"]],

        // CITÉS GÉANTES
        ["canducos", "Canducos", "Canducos", "Cité géante", "Giant City"], ["petit-yaffar", "Petit Yaffar", "Petit Yaffar", "Cité géante", "Giant City"], ["petite-julie", "Petite Julie", "Petite Julie", "Cité géante", "Giant City"], ["cirepupe", "Cire’Pupe", "Cire’Pupe", "Cité géante", "Giant City", "Cire’Pupe est une cité géante située au centre de Sirius’Maat, bâtie sur un territoire saturé de nappes de Pet-Troll et de Dhiarresel. Le sol y est noir, épais et instable, traversé de fissures suintantes et de geysers bitumineux pouvant atteindre plusieurs kilomètres de hauteur. Les Géants de Cire’Pupe éprouvent une profonde aversion pour le Manarier.", "Cire’Pupe is a Giant city located in the center of Sirius’Maat, built on territory saturated with deposits of Pet-Troll and Dhiarresel. The ground is black, thick and unstable, crossed by seeping fissures and bituminous geysers that can reach several kilometers in height. The Giants of Cire’Pupe have a deep aversion to Manarier.", ["cire'pupe", "cire-pupe"], "http://siriusmaat.github.io/Pages/Cities/CirePupe.html"], ["lelle", "Lelle", "Lelle", "Cité géante", "Giant City"], ["lise", "Lise", "Lise", "Cité géante", "Giant City"], ["mohu-grabe", "Mohu’Grabé", "Mohu’Grabé", "Cité géante", "Giant City", "", "", ["mohu'grabé"]], ["brioches", "Brioches", "Brioches", "Cité géante", "Giant City"], ["sabestopol", "Sabestopol", "Sabestopol", "Cité géante", "Giant City"],

        // OBJETS, ARTEFACTS ET CONCEPTS
        ["palaisdegrail", "Palais de Grail", "Grail’s Palace", "Artefact", "Artifact", "Le Palais de Grail est une forteresse volante colossale de 300 mètres de long, 100 mètres de large et 500 mètres de haut. Conçu comme une arme de guerre et un bastion mobile, il fut créé par l’Ancien Gaïan pour le Manarier afin de mener des campagnes militaires au-dessus des territoires ennemis.", "Grail’s Palace is a colossal flying fortress, 300 meters long, 100 meters wide and 500 meters high. Designed as a weapon of war and a mobile stronghold, it was created by the Ancient Gaïan for Manarier to conduct military campaigns above enemy territory.", ["palais-de-grail", "grail's-palace"], "http://siriusmaat.github.io/"],
        ["bunkermanarien", "Bunker Manarien", "Manarian Bunker", "Structure", "Structure", "Le Bunker Manarien constitue l’immense prolongement souterrain du Manarier, enfoui sous une couverture rocheuse titanesque.", "The Manarian Bunker is the immense underground extension of Manarier, buried beneath a titanic layer of rock."],
        ["fortsdegrail", "Forts de Grail", "Forts of Grail", "Structure militaire", "Military Structure"], ["chartabaxi", "Char Tabaxi", "Tabaxi Cart", "Objet", "Object"], ["scervalle", "Scervalle", "Scervalle", "Objet", "Object"], ["armuredequatre", "Armure de Déquatre", "Armor of Déquatre", "Objet", "Object"], ["gongroch", "Gong Roch", "Gong Roch", "Objet", "Object"], ["gesgangha", "Ges’Gangha", "Ges’Gangha", "Objet", "Object"], ["reseaumessager", "Réseau Messager", "Messenger Network", "Concept", "Concept"], ["cristalchimie", "Cristalchimie", "Crystalchemy", "Concept", "Concept"], ["manarisme", "Manarisme", "Manarism", "Concept", "Concept"], ["conseildechanym", "Conseil de Chanym", "Council of Chanym", "Institution", "Institution"],

        // AUTRES LIEUX ET ÉLÉMENTS DU VAULT
        ["brascalahar", "Le Bras de Calahar", "The Arm of Calahar", "Lieu", "Location"], ["cotedestours", "Côte des Tours", "Coast of Towers", "Région", "Region"], ["montamarynthe", "Mont Amarynthe", "Mount Amarynthe", "Lieu", "Location"], ["domedutisha", "Dôme du Ti-Sha", "Dome of Ti-Sha", "Lieu", "Location"], ["arenederocfu", "Arène de Roc-Fu", "Roc-Fu Arena", "Lieu", "Location"], ["cirquedepsychose", "Cirque de Psychose", "Circus of Psychosis", "Lieu", "Location"], ["cloufondu", "Clou Fondu", "Molten Nail", "Lieu", "Location"], ["mareedesquences", "Marée des Séquences", "Tide of Sequences", "Concept", "Concept"],

        // AUTRES — FLORE, AUTEURS ET TRANSPORTS
        ["totame", "To’Tame", "To’Tame", "Fruit", "Fruit", "Haute comme un tonneau de brasseur, ce fruit en sphère écarlate à la peau luisante et tendue comme du cuir fin pèse le poids d’un Gral’Terraan adulte. Ses nervures profondes pulsent d’une sève épaisse et sucrée au parfum poivré, capable d’attirer les créatures des sous-bois à des lieues à la ronde. Une seule tranche suffit à rassasier une escouade de gardes, tandis que son jus rubis est prisé des alchimistes pour ses vertus revigorantes.", "As tall as a brewer’s barrel, this scarlet, spherical fruit—its skin glossy and taut like fine leather—weighs as much as an adult Gral’Terraan. Its deep veins pulse with a thick, sugary sap that carries a peppery scent, capable of drawing creatures from the undergrowth for leagues around. A single slice is enough to satisfy an entire squad of guards, while its ruby-colored juice is prized by alchemists for its invigorating properties."],
        ["tocarte", "To’Carte", "To’Carte", "Racine", "Root", "Cette racine orangée peut atteindre la taille d’un tronc d’arbre et s’enfonce parfois si profondément dans la terre qu’il faut plusieurs bêtes de trait pour l’en extraire. Sa chair ferme et légèrement sucrée est particulièrement riche en eau. Lorsqu’on la coupe, elle libère une odeur terreuse très prononcée, que les animaux fouisseurs sont capables de détecter à grande distance. Les cultivateurs préfèrent la récolter avant sa maturité complète : les spécimens trop anciens développent des fibres si résistantes qu’elles peuvent endommager les outils.", "This orange root can grow as large as a tree trunk, sometimes burrowing so deep into the earth that several draft beasts are needed to pull it out. Its firm, slightly sweet flesh is particularly rich in water. When cut, it releases a strong earthy scent that burrowing animals can detect from great distances. Farmers prefer to harvest it before it reaches full maturity: older specimens develop fibres so tough they can damage tools."],
        ["pomem", "Po’Mem", "Po’Mem", "Fruit", "Fruit", "Ce fruit rond, généralement rouge ou vert, pousse sur des arbres dont les branches ploient sous le poids des récoltes. Sa peau épaisse protège une chair croquante et juteuse, dont le parfum varie selon la saison et la région. Certaines variétés produisent une légère fermentation naturelle une fois tombées au sol, attirant une multitude de petits animaux. Les fruits les plus sucrés sont conservés dans des caves fraîches, où ils peuvent se garder plusieurs mois sans perdre leur saveur.", "This round fruit, usually red or green, grows on trees whose branches bend beneath the weight of their harvests. Its thick skin protects a crisp, juicy flesh, whose aroma varies with the season and region. Some varieties undergo a mild natural fermentation after falling to the ground, attracting countless small animals. The sweetest fruits are stored in cool cellars, where they can keep for several months without losing their flavour."],
        ["nabane", "Na’Bane", "Na’Bane", "Fruit", "Fruit", "Ce fruit allongé pousse en grappes particulièrement lourdes, suspendues à de grandes plantes aux feuilles larges comme des voiles. Sa peau jaune, parfois tachetée de brun, renferme une chair tendre et nourrissante. Les grappes sauvages peuvent peser plusieurs centaines de kilogrammes et nécessitent une structure solide pour être transportées. Les voyageurs en emportent souvent quelques fruits encore verts : ils mûrissent lentement et constituent une réserve alimentaire pratique durant les longues traversées.", "This elongated fruit grows in particularly heavy clusters, hanging from large plants with leaves as broad as sails. Its yellow skin, sometimes speckled with brown, encloses a soft and nourishing flesh. Wild clusters can weigh several hundred kilograms and require sturdy equipment to transport. Travellers often carry a few fruits while still green: they ripen slowly and provide a convenient food supply during long journeys."],
        ["tricon", "Tri’Con", "Tri’Con", "Fruit", "Fruit", "Ce fruit jaune à l’écorce épaisse dégage un parfum acide et pénétrant, perceptible bien avant que l’arbre soit visible. Sa pulpe est extrêmement juteuse, mais son acidité naturelle rend sa consommation directe difficile pour la plupart des peuples. Son jus est pourtant très recherché : il sert à conserver certains aliments, à préparer des boissons rafraîchissantes et à neutraliser plusieurs odeurs persistantes. Les marins en gardent souvent quelques-uns à bord, car leur écorce se conserve longtemps.", "This yellow fruit, with its thick rind, gives off a sharp, penetrating scent that can be detected long before the tree itself is visible. Its pulp is extremely juicy, but its natural acidity makes it difficult for most peoples to eat raw. Its juice is nevertheless highly sought after: it is used to preserve food, prepare refreshing drinks and neutralise several persistent odours. Sailors often keep a few aboard their vessels, as the rind stores well."],
        ["brigueena", "Bri’Gueena", "Bri’Gueena", "Fruit", "Fruit", "Ce fruit oblong à la peau violette et brillante pousse sur des arbustes robustes aux feuilles larges et veloutées. Sa chair claire, spongieuse lorsqu’elle est crue, absorbe remarquablement bien les jus et les épices pendant la cuisson. Certaines variétés développent une peau presque noire et particulièrement résistante, tandis que d’autres prennent des teintes violacées si profondes qu’elles semblent absorber la lumière. Les aubergines sont très appréciées dans les cuisines de Sirius’Maat, notamment pour leur capacité à prendre le goût des aliments avec lesquels elles sont préparées.", "This oblong fruit, with its glossy purple skin, grows on sturdy shrubs with broad, velvety leaves. Its pale flesh, spongy when raw, absorbs juices and spices remarkably well during cooking. Some varieties develop an almost black and particularly tough skin, while others take on such deep shades of purple that they seem to absorb light. Aubergines are widely appreciated in the cuisines of Sirius’Maat, particularly for their ability to take on the flavours of the ingredients with which they are prepared."],
        ["naviresfalaises", "Navires-Falaises", "Cliff Ships", "Navires", "Ships", "Les Navires-Falaises, ces immenses embarcations semblables à des icebergs, transportent des tonnes de matériaux tout autour du continent. On les présente souvent comme une « création originale de Tar’Amarynthe ». Pf. Quelle plaisanterie. Nous, les Glaçaans, peuple du Raz’Attan, n’avons même pas eu droit à une mention. Cette invention vient de chez nous : elle est le fruit de notre technologie et de notre maîtrise de la Haute Mer. Des millénaires d’expertise ont été nécessaires pour concevoir des navires capables de tenir face à des vagues de plusieurs dizaines de kilomètres de haut. Et voilà que Tar’Amarynthe s’en attribue la création.", "Cliff Ships, immense vessels resembling icebergs, transport tonnes of materials all around the continent. They are often presented as an ‘original creation of Tar’Amarynthe’. Pah. What a joke. We, the Glaçaans, people of Raz’Attan, have not even been given a mention. This invention comes from us: it is the result of our technology and mastery of the High Seas. Millennia of expertise went into designing vessels capable of withstanding waves dozens of kilometres high. And yet Tar’Amarynthe takes the credit for their creation.", ["navire falaise", "navires falaises"]]
    ];

    const LEGACY_ALIASES = {
        "aluine-de-peluqe": "aluine-peluqe",
        "freres-du-ciel": "freresduciel",
        "glandeslacrymalesdashararna": "glandeslacrymalesashararna",
        "pilierd savoir": "pothbreter",
        "bhenlac": "bhenlac",
        "cirepupe": "cirepupe",
        "palaisdegrail": "palaisdegrail",
        "manarier": "manarier",
        "onace": "onace",
        "siriusmaat": "siriusmaat",
        "nureyu": "nureyu",
        "irodeus": "irodeus",
        "ashararna": "ashararna",
        "krackabraham": "krackabraham",
        "doc-rogar": "doc-rogar"
    };

    function normalize(value) {
        return String(value || "")
            .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
            .toLocaleLowerCase("fr")
            .replace(/[’‘`]/g, "'")
            .replace(/[^a-z0-9]+/g, "")
            .trim();
    }

    const LORE = Object.create(null);
    const ALIAS_INDEX = Object.create(null);

    for (const record of RECORDS) {
        const [key, frTitle, enTitle, frCategory, enCategory, frDescription = "", enDescription = "", aliases = [], url = ""] = record;
        const entry = {
            fr: { title: frTitle, category: frCategory, description: frDescription },
            en: { title: enTitle, category: enCategory, description: enDescription }
        };
        if (url) {
            entry.fr.url = url;
            entry.fr.linkLabel = "Consulter la page";
            entry.en.url = url;
            entry.en.linkLabel = "Visit the page";
        }
        LORE[key] = entry;
        for (const name of [key, frTitle, enTitle, ...aliases]) {
            const normalized = normalize(name);
            if (normalized) ALIAS_INDEX[normalized] = key;
        }
    }

    for (const [legacy, canonical] of Object.entries(LEGACY_ALIASES)) {
        if (LORE[canonical]) ALIAS_INDEX[normalize(legacy)] = canonical;
    }

    function resolveKey(value) {
        if (LORE[value]) return value;
        return ALIAS_INDEX[normalize(value)] || null;
    }


    /* ------------------------------------------------------------
       DÉTECTION AUTOMATIQUE DES NOMS DANS LES PARAGRAPHES
       (mécanisme conservé : TreeWalker + MutationObserver)
       ------------------------------------------------------------ */
    const detectedNames = [];
    for (const record of RECORDS) {
        const [key, frTitle, enTitle, , , frDescription = "", enDescription = "", aliases = [], url = ""] = record;
        if (!frDescription && !enDescription && !url) continue;
        for (const name of new Set([frTitle, enTitle, ...aliases].filter(Boolean))) {
            detectedNames.push({ name, key });
        }
    }
    for (const [alias, canonical] of Object.entries(LEGACY_ALIASES)) {
        if (LORE[canonical]) detectedNames.push({ name: alias, key: canonical });
    }
    detectedNames.sort((a, b) => b.name.length - a.name.length);
    const escapeRegex = value => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const detectorPattern = detectedNames.length
        ? new RegExp(`(?<![\\p{L}\\p{N}])(${detectedNames.map(item => escapeRegex(item.name)).join("|")})(?![\\p{L}\\p{N}])`, "giu")
        : null;

    const blockedSelector = [
        "a", "button", "input", "textarea", "select", "script", "style",
        "code", "pre", "noscript", "[contenteditable='true']", "[data-no-lore]",
        ".sirius-lore-link", "#sirius-lore-window", "[data-lore]"
    ].join(",");

    function textNodeCanBeScanned(node) {
        const parent = node.parentElement;
        if (!parent || !node.nodeValue || !node.nodeValue.trim()) return false;
        if (!parent.closest("p") || parent.closest(blockedSelector)) return false;
        return true;
    }

    function wrapTextNode(node) {
        if (!detectorPattern || !textNodeCanBeScanned(node)) return false;
        const value = node.nodeValue;
        detectorPattern.lastIndex = 0;
        const matches = [...value.matchAll(detectorPattern)];
        if (!matches.length) return false;
        const fragment = document.createDocumentFragment();
        let cursor = 0;
        for (const match of matches) {
            const start = match.index;
            const end = start + match[0].length;
            const key = detectedNames.find(item => normalize(item.name) === normalize(match[0]))?.key;
            if (!key || start < cursor) continue;
            if (start > cursor) fragment.appendChild(document.createTextNode(value.slice(cursor, start)));
            const term = document.createElement("span");
            term.dataset.lore = key;
            term.className = "sirius-lore-link";
            term.setAttribute("role", "button");
            term.setAttribute("tabindex", "0");
            term.textContent = match[0];
            fragment.appendChild(term);
            cursor = end;
        }
        if (!cursor) return false;
        if (cursor < value.length) fragment.appendChild(document.createTextNode(value.slice(cursor)));
        node.parentNode.replaceChild(fragment, node);
        return true;
    }

    function scanText(root = document.body) {
        if (!root || !detectorPattern) return;
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
            acceptNode(node) {
                return textNodeCanBeScanned(node) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
            }
        });
        const nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach(wrapTextNode);
    }

    /* ------------------------------------------------------------
       LANGUE
       ------------------------------------------------------------ */
    function getLanguage() {
        const htmlLanguage = document.documentElement.lang;
        return htmlLanguage && htmlLanguage.toLowerCase().startsWith("en") ? "en" : "fr";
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
            .sirius-lore-link { color: inherit; text-decoration: underline; text-decoration-style: dotted; text-decoration-color: #b99b62; text-underline-offset: 3px; cursor: pointer; transition: color .2s ease; }
            .sirius-lore-link:hover { color: #d9bd80; }
            #sirius-lore-window { position: fixed; z-index: 99999; width: min(360px, calc(100vw - 32px)); max-height: min(420px, calc(100vh - 32px)); overflow-y: auto; padding: 20px 22px; box-sizing: border-box; color: #e8dfca; background: linear-gradient(145deg, rgba(25, 34, 48, .98), rgba(10, 15, 25, .99)); border: 1px solid rgba(185, 155, 98, .65); border-radius: 7px; box-shadow: 0 12px 40px rgba(0, 0, 0, .65), inset 0 0 20px rgba(185, 155, 98, .05); opacity: 0; visibility: hidden; transform: translateY(7px); transition: opacity .18s ease, transform .18s ease, visibility .18s ease; pointer-events: none; font-family: inherit; }
            #sirius-lore-window.sirius-lore-visible { opacity: 1; visibility: visible; transform: translateY(0); pointer-events: auto; }
            #sirius-lore-window .lore-category { margin-bottom: 7px; color: #c4a66c; font-size: 10px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; }
            #sirius-lore-window .lore-title { margin: 0 0 12px; color: #f0dfb9; font-size: 21px; line-height: 1.25; font-weight: 600; }
            #sirius-lore-window .lore-description { margin: 0; color: #d4d0c7; font-size: 13px; line-height: 1.7; white-space: pre-line; }
            #sirius-lore-window .lore-footer { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-top: 17px; padding-top: 12px; border-top: 1px solid rgba(185, 155, 98, .25); }
            #sirius-lore-window .lore-link { color: #d7b878; font-size: 12px; text-decoration: none; }
            #sirius-lore-window .lore-link:hover { color: #f0dfb9; text-decoration: underline; }
            #sirius-lore-window .lore-close { padding: 3px 7px; color: #b8ae9a; background: transparent; border: 0; cursor: pointer; font-size: 18px; line-height: 1; }
            #sirius-lore-window .lore-close:hover { color: #fff; }
            @media (prefers-reduced-motion: reduce) { #sirius-lore-window { transition: none; } }
        `;
        document.head.appendChild(style);
    }

    /* ------------------------------------------------------------
       CRÉATION / AFFICHAGE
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
        tooltip.innerHTML = `<div class="lore-category"></div><h3 class="lore-title"></h3><p class="lore-description"></p><div class="lore-footer"><a class="lore-link" hidden></a><button class="lore-close" type="button" aria-label="Close">×</button></div>`;
        document.body.appendChild(tooltip);
        tooltip.addEventListener("mouseenter", cancelHide);
        tooltip.addEventListener("mouseleave", scheduleHide);
        tooltip.querySelector(".lore-close").addEventListener("click", hide);
        return tooltip;
    }

    function show(keyOrAlias, element) {
        const key = resolveKey(keyOrAlias);
        const entry = key && LORE[key];
        if (!entry) return;
        cancelHide();
        const language = getLanguage();
        const data = entry[language] || entry.fr;
        const windowElement = createWindow();
        windowElement.querySelector(".lore-category").textContent = data.category || "";
        windowElement.querySelector(".lore-title").textContent = data.title || "";
        windowElement.querySelector(".lore-description").textContent = data.description || "";
        const link = windowElement.querySelector(".lore-link");
        if (data.url) {
            link.href = data.url;
            link.textContent = data.linkLabel || (language === "en" ? "Visit the page" : "Consulter la page");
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
            if (y + height > window.innerHeight - margin) y = rect.top - height - 10;
        }
        x = Math.max(margin, Math.min(x, window.innerWidth - width - margin));
        y = Math.max(margin, Math.min(y, window.innerHeight - height - margin));
        tooltip.style.left = `${x}px`;
        tooltip.style.top = `${y}px`;
    }

    function hide() {
        if (!tooltip) return;
        tooltip.classList.remove("sirius-lore-visible");
        activeLink = null;
    }
    function scheduleHide() {
        cancelHide();
        hideTimeout = window.setTimeout(hide, 180);
    }
    function cancelHide() {
        if (hideTimeout) { window.clearTimeout(hideTimeout); hideTimeout = null; }
    }

    /* ------------------------------------------------------------
       INITIALISATION DES LIENS — data-lore accepte clé ou variante
       ------------------------------------------------------------ */
    let observerStarted = false;
    let scanQueued = false;

    function init(root = document) {
        injectStyles();
        createWindow();
        const scanRoot = root === document ? document.body : root;
        if (scanRoot) scanText(scanRoot);
        const links = root.querySelectorAll("[data-lore]");
        links.forEach(link => {
            if (link.dataset.loreInitialized === "true") return;
            const key = resolveKey(link.dataset.lore);
            if (!key) return;
            link.dataset.loreInitialized = "true";
            link.dataset.loreCanonical = key;
            link.classList.add("sirius-lore-link");
            link.addEventListener("mouseenter", () => show(key, link));
            link.addEventListener("mouseleave", scheduleHide);
            link.addEventListener("focus", () => show(key, link));
            link.addEventListener("blur", scheduleHide);
            link.addEventListener("click", event => {
                event.preventDefault();
                if (tooltip && tooltip.classList.contains("sirius-lore-visible") && activeLink === link) hide();
                else show(key, link);
            });
        });

        if (!observerStarted && document.body) {
            observerStarted = true;
            const observer = new MutationObserver(records => {
                const shouldScan = records.some(record => record.type === "childList" &&
                    [...record.addedNodes].some(node => node.nodeType === Node.TEXT_NODE ||
                        (node.nodeType === Node.ELEMENT_NODE && !node.closest?.("#sirius-lore-window"))));
                if (!shouldScan || scanQueued) return;
                scanQueued = true;
                window.requestAnimationFrame(() => {
                    scanQueued = false;
                    scanText(document.body);
                    init(document);
                });
            });
            observer.observe(document.body, { subtree: true, childList: true });
        }
    }

    window.SiriusLoreWindows = {
        init,
        show,
        hide,
        resolveKey,
        refreshLanguage: () => { if (activeLink) show(activeLink.dataset.loreCanonical || activeLink.dataset.lore, activeLink); },
        getEntries: () => Object.keys(LORE),
        getAliases: () => ({ ...ALIAS_INDEX }),
        data: LORE
    };

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => init());
    else init();
})();
