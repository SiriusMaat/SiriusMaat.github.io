/*
 * Sirius'Maat — registre et cristalchimie
 * Version 2.2 — Aurocérium, Kiverium et nouvelles distinctions
 *
 * À charger sur les pages :
 * <script src="Achievements.js" defer></script>
 *
 * Les découvertes restent dans le navigateur.
 * Pas de compte, pas de serveur, pas de dépendance.
 */

(() => {
  'use strict';

  if (window.SiriusMaatAchievements) return;

  const STORAGE_KEY = 'siriusmaat-discovery-v1';
  const LANGUAGE_KEY = 'siriusmaat-language';

  // ============================================================
  // DISTINCTIONS
  // ============================================================

  const ACHIEVEMENTS = [
    ['first','⌂',
      ['Premier pas','Franchir le seuil du portail.','Tu as quitté la page d’accueil pour explorer une autre page.'],
      ['First Steps','Cross the portal threshold.','You left the homepage to explore another page.'],
      'ium'
    ],
    ['calendar','◷',
      ['Gardien du calendrier','Le temps conserve ce que les peuples oublient.','Tu as visité le calendrier.'],
      ['Keeper of the Calendar','Time preserves what peoples forget.','You visited the calendar.'],
      'rog'
    ],
    ['chronology','⌛',
      ['Témoin des âges','Les âges ne disparaissent jamais tout à fait.','Tu as consulté la chronologie.'],
      ['Witness of Ages','Ages never truly disappear.','You explored the chronology.'],
      'gar'
    ],
    ['wanderer','✧',
      ['Voyageur','Les chemins relient les fragments épars.','Tu as exploré trois pages différentes.'],
      ['Wanderer','Paths connect scattered fragments.','You explored three different pages.'],
      'brut'
    ],
    ['bilingual','文',
      ['Deux voix','Deux langues, une même mémoire.','Tu as changé la langue du portail.'],
      ['Two Voices','Two languages, one memory.','You changed the portal language.'],
      'ettor'
    ],
    ['secret','◇',
      ['Le mot juste','L’équilibre se cache parfois dans un mot.','Tu as découvert le mot secret MAAT.'],
      ['The Right Word','Balance sometimes hides in a word.','You discovered the secret word MAAT.'],
      'li'
    ],
    ['cartographer','⌖',
      ['Cartographe','Peu à peu, les lieux prennent forme.','Tu as visité cinq pages différentes.'],
      ['Cartographer','Little by little, places take shape.','You visited five different pages.'],
      'noio'
    ],
    ['archivist','▤',
      ['Archiviste','Chaque page conserve une trace.','Tu as visité huit pages différentes.'],
      ['Archivist','Every page preserves a trace.','You visited eight different pages.'],
      'rab'
    ],
    ['deep-reader','◈',
      ['Lecteur des profondeurs','Certains textes méritent que l’on s’y attarde.','Tu as exploré plusieurs pages en profondeur ou passé quatre minutes sur le portail.'],
      ['Deep Reader','Some texts deserve a little more time.','You explored several pages deeply or spent four minutes on the portal.'],
      'aram'
    ],
    ['summit','△',
      ['Au sommet','Il faut parfois aller jusqu’au bout.','Tu as parcouru une page jusqu’à presque son extrémité.'],
      ['The Summit','Sometimes you must reach the end.','You scrolled almost to the bottom of a page.'],
      'gong'
    ],
    ['patient','⧖',
      ['Patience','Le temps révèle ce que la précipitation ignore.','Tu es resté au moins deux minutes sur le portail.'],
      ['Patience','Time reveals what haste overlooks.','You spent at least two minutes on the portal.'],
      'bhen'
    ],
    ['pathfinder','↗',
      ['Traceur de chemins','Chaque passage ouvre une possibilité.','Tu as suivi cinq liens internes.'],
      ['Pathfinder','Every passage opens a possibility.','You followed five internal links.'],
      'laka'
    ],
    ['bridge','⇄',
      ['Au-delà des frontières','Le monde ne s’arrête pas aux limites du portail.','Tu as ouvert un lien extérieur.'],
      ['Beyond the Borders','The world does not end at the portal.','You opened an external link.'],
      'ash'
    ],
    ['returner','⟲',
      ['Le retour','Certains chemins méritent d’être retrouvés.','Tu es revenu un autre jour.'],
      ['The Return','Some paths are worth finding again.','You returned on another day.'],
      'rarna'
    ],
    ['curator','☷',
      ['Curateur','Un registre peut lui aussi être organisé.','Tu as changé deux fois le classement des distinctions.'],
      ['Curator','A register can be arranged too.','You changed the achievement sorting order twice.'],
      'krack'
    ],
    ['collector','✥',
      ['Collectionneur','Chaque découverte enrichit le registre.','Tu as obtenu huit autres distinctions.'],
      ['Collector','Every discovery enriches the register.','You earned eight other achievements.'],
      'braham'
    ],
    ['convergence','✧',
      ['Convergence','Des fragments dispersés peuvent former une seule vérité.','Tu as réussi une transmutation.'],
      ['Convergence','Scattered fragments can form one truth.','You completed a transmutation.'],
      'sha'
    ],
    ['observer','◎',
      ['Observateur','Les détails ne se révèlent pas à ceux qui passent trop vite.','Tu as exploré plusieurs pages et atteint leur moitié.'],
      ['Observer','Details do not reveal themselves to those who rush.','You explored several pages and reached their midpoint.'],
      'ttrik'
    ],
    ['night-owl','☾',
      ['Veilleur','Même lorsque le portail se tait, le savoir demeure.','Tu as visité le portail lors de plusieurs sessions.'],
      ['Night Watcher','Even when the portal falls silent, knowledge remains.','You visited the portal across multiple sessions.'],
      'ali'
    ],
    ['explorer','✥',
      ['Explorateur','Le monde est plus vaste que son premier horizon.','Tu as visité dix pages différentes.'],
      ['Explorer','The world is wider than its first horizon.','You visited ten different pages.'],
      'lilo'
    ],
    ['reader','❖',
      ['Lecteur assidu','Les archives récompensent la curiosité.','Tu as passé huit minutes à explorer le portail.'],
      ['Avid Reader','The archives reward curiosity.','You spent eight minutes exploring the portal.'],
      'raha'
    ],
    ['link-master','⌘',
      ['Tisseur de passages','Les chemins finissent par former un réseau.','Tu as suivi quinze liens internes.'],
      ['Path Weaver','Paths eventually form a network.','You followed fifteen internal links.'],
      'liloha'
    ],
    ['returning-scholar','◌',
      ['Mémoire persistante','Une découverte en appelle une autre.','Tu es revenu lors de trois jours différents.'],
      ['Persistent Memory','One discovery calls for another.','You returned on three different days.'],
      'rilola'
    ],
    ['hidden-eye','◉',
      ['Œil dissimulé','Tout n’est pas écrit à la surface.','Tu as découvert le mot secret et exploré la chronologie.'],
      ['Hidden Eye','Not everything is written on the surface.','You found the secret word and explored the chronology.'],
      'grail'
    ],
    ['bookworm','▧',
      ['Le livre insiste','Tu as ouvert et refermé le petit registre sept fois.','Le savoir attendra bien quelques secondes.'],
      ['Persistent Reader','You opened and closed the little register seven times.','Knowledge can wait a few seconds.']
    ],
    ['sirius-whisper','✧',
      ['Le nom véritable','Tu as trouvé un second mot caché dans le portail.','Sirius répond à ceux qui savent écouter.'],
      ['The True Name','You found a second hidden word in the portal.','Sirius answers those who know how to listen.']
    ],
    ['first-crystal','◇',
      ['Premier éclat','Tu as assemblé ton premier cristal.','La Cristalothèque vient de reconnaître ta première création.'],
      ['First Shard','You assembled your first crystal.','The Crystal Archive has recognised your first creation.']
    ],
    ['crystal-garden','✥',
      ['Jardin cristallin','Tu as créé cinq cristaux différents.','Chaque branche révèle une nouvelle résonance.'],
      ['Crystal Garden','You created five different crystals.','Each branch reveals a new resonance.']
    ],
    ['crystal-master','✺',
      ['Maître cristallier','Tu as découvert tous les cristaux de la Cristalothèque.','L’arbre entier répond désormais à ton toucher.'],
      ['Crystal Master','You discovered every crystal in the archive.','The whole tree now answers your touch.']
    ],
    ['tree-savant','⌘',
      ['L’arbre te connaît','Tu as placé dix fragments au bon endroit.','Tu commences à comprendre ses ramifications.'],
      ['The Tree Knows You','You placed ten fragments in the right positions.','You are beginning to understand its branches.']
    ],
    ['wrong-alchemist','⚗',
      ['Alchimiste obstiné','Tu as tenté cinq assemblages incorrects.','La Cristalothèque a beaucoup de patience.'],
      ['Stubborn Alchemist','You attempted five incorrect placements.','The Crystal Archive has a lot of patience.']
    ],
    ['night-reader','☾',
      ['Lecteur des heures creuses','Tu as visité le portail au cœur de la nuit.','Même les archives semblent différentes à cette heure.'],
      ['After-Hours Reader','You visited the portal in the middle of the night.','Even the archives seem different at this hour.']
    ],
    ['silent-scholar','◌',
      ['Le silence aussi parle','Tu as désactivé les sons du registre.','Certaines découvertes n’ont pas besoin de musique.'],
      ['Silent Scholar','You turned off the register sounds.','Some discoveries need no music.']
    ],
    ['far-horizon','⌖',
      ['Au-delà de la carte','Tu as exploré quinze pages différentes.','Tu as dépassé les frontières du premier itinéraire.'],
      ['Beyond the Map','You explored fifteen different pages.','You have gone beyond the first route.']
    ],
    ['long-watch','⧖',
      ['La longue veille','Tu as passé quinze minutes sur le portail.','Le temps a fini par remarquer ta présence.'],
      ['The Long Watch','You spent fifteen minutes on the portal.','Time has finally noticed your presence.']
    ],
    ['buried-brother','◈',
      ['Le Frère enfoui','Tu as retrouvé la trace d’Aurocérus.','Même sous la montagne, certaines présences ne disparaissent pas.'],
      ['The Buried Brother','You found the trail of Aurocerus.','Even beneath the mountain, some presences never truly vanish.'],
      'auro'
    ],
    ['storm-keeper','⌁',
      ['La mémoire des nuages','Tu as étudié les travaux de Bala’Kivera.','La météo n’est pas une création : c’est un langage qu’il faut apprendre à diriger.'],
      ['Keeper of the Storm','You studied Bala’Kivera’s work.','Weather is not something to create, but a language to learn to guide.'],
      'kiver'
    ],
    ['violet-pressure','✧',
      ['Le cœur sous pression','Tu as transmuté l’Aurocérium.','La pression n’a pas brisé le cristal. Elle lui a appris à retenir l’énergie.'],
      ['Heart Under Pressure','You transmuted Aurocerium.','Pressure did not break the crystal. It taught it to hold energy.']
    ],
    ['living-current','ϟ',
      ['Le courant vivant','Tu as transmuté le Kiverium.','La tempête suit désormais une direction, sans qu’il soit nécessaire de la faire naître.'],
      ['The Living Current','You transmuted Kiverium.','The storm now has a direction, without needing to be created.']
    ],
    ['twin-resonance','⟡',
      ['Deux résonances','Tu as obtenu l’Aurocérium et le Kiverium.','La pression des profondeurs et le mouvement du ciel se répondent.'],
      ['Twin Resonance','You obtained Aurocerium and Kiverium.','The pressure of the deep and the motion of the sky answer one another.']
    ],
    ['pressure-sovereign','⬡',
      ['Maître de la pression','Tu as équipé le cosmétique de l’Aurocérium.','Les anneaux se resserrent. Les éclats restent intacts.'],
      ['Master of Pressure','You equipped Aurocerium’s cosmetic.','The rings tighten. The shards remain whole.']
    ],
    ['sky-conductor','ϟ',
      ['Conducteur des courants','Tu as équipé le cosmétique du Kiverium.','Les lignes de la tempête se plient à une trajectoire.'],
      ['Conductor of Currents','You equipped Kiverium’s cosmetic.','The storm’s paths bend into a single trajectory.']
    ],
    ['tenfold-alchemy','✺',
      ['Dix transmutations','Tu as créé dix cristaux différents.','L’arbre ne ressemble plus à une découverte. Il ressemble à une œuvre.'],
      ['Tenfold Alchemy','You created ten different crystals.','The tree no longer looks like a discovery. It looks like a work of art.']
    ],
    ['krackabrahams-eye','◉',
      ['L’Œil de Krakabraham','Tu as éveillé l’Œil de Krakabraham.','Il ne regarde pas le monde. Il vérifie ce que le monde lui cache.'],
      ['Krakabraham’s Eye','You awakened Krakabraham’s Eye.','It does not look at the world. It checks what the world is hiding.']
    ],
    ['heart-of-furnace','✹',
      ['Le Cœur de la Fournaise','Tu as achevé la poursuite de Krakabraham à travers le portail.','Il fallait vraiment traverser tout le site pour mériter ça ? Apparemment, oui.'],
      ['Heart of the Furnace','You completed Krakabraham’s chase across the portal.','You really had to cross the whole site to earn this? Apparently, yes.']
    ]
  ];

  const IDS = ACHIEVEMENTS.map(a => a[0]);

  const fragmentFor = Object.fromEntries(
    ACHIEVEMENTS.map(a => [a[0], a[4]])
  );

  // ============================================================
  // FRAGMENTS
  // Ce sont les fragments qui servent aux recettes.
  // Pas les créations finales.
  // ============================================================

  const FRAGMENTS = {
    ium: {
      name:'Ium',
      fr:'Ium est le premier morceau du puzzle. Les autres fragments peuvent discuter, lui doit être là.',
      en:'Ium is the first piece of the puzzle. The other fragments can argue; this one has to be there.'
    },
    rog: {
      name:'Rog',
      fr:'Rog n’a pas vraiment le sens de l’attente. Il veut déjà savoir ce qu’on fabrique.',
      en:'Rog has very little patience. It already wants to know what you are making.'
    },
    gar: {
      name:'Gar',
      fr:'Gar fait le travail que personne ne remarque : tenir les morceaux ensemble.',
      en:'Gar does the job nobody notices: keeping all the pieces together.'
    },
    brut: {
      name:'Brut',
      fr:'Brut aime les faits, les preuves et les choses qu’on peut examiner de près.',
      en:'Brut likes facts, evidence, and things that can be examined properly.'
    },
    ettor: {
      name:'Ettor',
      fr:'Ettor écoute avant de répondre. Ça lui donne souvent une longueur d’avance.',
      en:'Ettor listens before answering. It often gets a head start that way.'
    },
    li: {
      name:'Li',
      fr:'Li n’a pas besoin de faire du bruit pour remettre les choses à leur place.',
      en:'Li does not need to make a fuss to put things back in balance.'
    },
    noio: {
      name:'Noio',
      fr:'Noio trouve des liens là où les autres voient juste des idées éparpillées.',
      en:'Noio finds connections where everyone else sees scattered thoughts.'
    },
    rab: {
      name:'Rab',
      fr:'Rab tient bon. Même quand le reste commence à sérieusement douter.',
      en:'Rab holds its ground, even when everything else starts having doubts.'
    },
    aram: {
      name:'Aram',
      fr:'Aram pousse à avancer. Parfois, il faudrait quand même regarder où l’on va.',
      en:'Aram gives you a push. Sometimes, it would still be wise to look where you are going.'
    },
    gong: {
      name:'Gong',
      fr:'Gong est lourd, bruyant, et attire parfois des ennuis qui n’étaient pas invités.',
      en:'Gong is heavy, loud, and sometimes attracts trouble nobody invited.'
    },
    bhen: {
      name:'Bhen',
      fr:'Bhen préfère prévenir les dégâts plutôt que raconter ensuite comment ils sont arrivés.',
      en:'Bhen would rather prevent trouble than explain afterwards how it happened.'
    },
    laka: {
      name:'Laka',
      fr:'Laka est le point d’appui. Sans lui, les bonnes intentions glissent vite.',
      en:'Laka is the foothold. Without it, good intentions tend to slip.'
    },
    ash: {
      name:'Ash',
      fr:'Ash connaît les courants cachés. Il sait qu’une eau calme peut déplacer des montagnes.',
      en:'Ash knows the hidden currents. It knows that calm water can move mountains.'
    },
    rarna: {
      name:'Rarna',
      fr:'Rarna glisse entre les doigts et revient toujours, comme une marée.',
      en:'Rarna slips through your fingers and always returns, like a tide.'
    },
    krack: {
      name:'Krack',
      fr:'Krack a généralement une idée. Le problème, c’est ce qui arrive juste après.',
      en:'Krack usually has an idea. The problem is what happens right afterwards.'
    },
    braham: {
      name:'Braham',
      fr:'Braham met les idées à l’épreuve. Les établis s’en souviennent longtemps.',
      en:'Braham puts ideas to the test. Workbenches remember it for a long time.'
    },
    sha: {
      name:'Sha',
      fr:'Sha parle peu. Ce n’est pas pour autant qu’il n’a rien à dire.',
      en:'Sha does not say much. That does not mean it has nothing to say.'
    },
    ttrik: {
      name:'Ttrik',
      fr:'Ttrik s’occupe des contradictions. Il en a, disons, l’habitude.',
      en:'Ttrik deals with contradictions. It is, let us say, used to them.'
    },
    ali: {
      name:'Ali',
      fr:'Ali ouvre une porte, puis une autre. Rester au même endroit l’ennuie.',
      en:'Ali opens one door, then another. Staying in one place gets boring.'
    },
    lilo: {
      name:'Lilo',
      fr:'Lilo montre le chemin. Il ne va pas le parcourir à votre place.',
      en:'Lilo shows the way. It will not walk it for you.'
    },
    raha: {
      name:'Raha',
      fr:'Raha a toujours de la place pour un fragment de plus autour de la table.',
      en:'Raha always has room for one more fragment around the table.'
    },
    liloha: {
      name:'Liloha',
      fr:'Liloha rassemble les avis. Même ceux qui ne voulaient surtout pas se parler.',
      en:'Liloha brings opinions together, including those that wanted nothing to do with each other.'
    },
    rilola: {
      name:'Rilola',
      fr:'Rilola essaie de garder tout le monde sur la même page. Ce n’est pas simple.',
      en:'Rilola tries to keep everyone on the same page. It is not easy.'
    },
    grail: {
      name:'Grail',
      fr:'Grail se souvient de choses que les archives n’ont même pas pensé à noter.',
      en:'Grail remembers things the archives never even thought to write down.'
    },
    auro: {
      name:'Auro',
      fr:'Auro garde une pression immense dans une structure qui refuse de céder. Il préfère accumuler avant de répondre.',
      en:'Auro holds immense pressure in a structure that refuses to yield. It prefers to gather before answering.'
    },
    kiver: {
      name:'Kiver',
      fr:'Kiver suit les courants déjà présents. Il ne crée pas la tempête : il lui indique une voie.',
      en:'Kiver follows currents that are already there. It does not create the storm; it gives it a path.'
    }
  };

  // Chaque fragment a son mot à dire. Ils ne sont pas tous d'accord.
  const FRAGMENT_VOICES = {
    ium:['Doucement. Sans moi, vous n’irez nulle part.','Easy. You are not going anywhere without me.'],
    rog:['On peut y aller ? On peut ?','Can we go? Can we?'],
    gar:['Tu peux d’abord arrêter de trembler ?','Could you stop shaking first?'],
    brut:['Quelqu’un a demandé une idée solide ?','Did someone ask for a solid idea?'],
    ettor:['Une idée solide, c’est bien. Encore faut-il qu’elle soit juste.','A solid idea is nice. It still has to be right.'],
    li:['Moins fort. Je réfléchis.','A little quieter. I am thinking.'],
    noio:['Vous avez fini de vous chamailler ? Je vous relie.','Finished arguing? I will connect you.'],
    rab:['Laissez, je m’en occupe.','Leave it. I will handle this.'],
    aram:['Tu dis ça à chaque fois.','You say that every time.'],
    gong:['J’ai entendu mon nom.','I heard my name.'],
    bhen:['Et nous voilà repartis…','And here we go again…'],
    laka:['Je maintiens que tout le monde devrait rester calme.','I still think everyone should calm down.'],
    ash:['J’entends l’eau avant les autres.','I hear the water before the others.'],
    rarna:['Et moi, je sens qu’on va recommencer.','And I have a feeling we will do this again.'],
    krack:['J’ai une idée.','I have an idea.'],
    braham:['Non.','No.'],
    sha:['Vous êtes tous bruyants.','You are all very loud.'],
    ttrik:['Pour une fois, je suis d’accord.','For once, I agree.'],
    ali:['Et si on changeait de direction ?','What if we changed direction?'],
    lilo:['Encore ?','Again?'],
    raha:['Il y a de la place pour tout le monde.','There is room for everyone.'],
    liloha:['C’est exactement ce que je disais.','That is exactly what I was saying.'],
    rilola:['Vous pourriez au moins vous écouter.','You could at least listen to each other.'],
    grail:['Je vous entends depuis bien avant votre arrivée.','I have heard you since long before you arrived.'],
    auro:['Ne force pas. La pression travaille déjà.','Do not force it. The pressure is already at work.'],
    kiver:['La tempête était là avant nous. Je ne fais que lui montrer le chemin.','The storm was here before us. I only show it the way.']
  };

  const FRAGMENT_PAIR_LINES = {
    'krack|braham':['Krack : « J’ai une idée. » Braham : « Je sais. C’est ça qui m’inquiète. »','Krack: “I have an idea.” Braham: “I know. That is what worries me.”'],
    'rog|gar':['Rog : « On y va ! » Gar : « On construit d’abord quelque chose qui tient. »','Rog: “Let’s go!” Gar: “First, let us build something that stays together.”'],
    'sha|ttrik':['Sha : « Silence. » Ttrik : « Tu sais que ça ne marche jamais. »','Sha: “Silence.” Ttrik: “You know that never works.”'],
    'ali|lilo':['Ali : « On change de route. » Lilo : « Tu pourrais prévenir avant ? »','Ali: “We are changing route.” Lilo: “Could you warn me first?”'],
    'rab|aram':['Rab : « Je m’en occupe. » Aram : « Tu dis ça à chaque fois. »','Rab: “I will handle it.” Aram: “You say that every time.”'],
    'ium|grail':['Ium : « Je suis le commencement. » Grail : « Pas le premier. »','Ium: “I am the beginning.” Grail: “Not the first.”']
  };

  // ============================================================
  // CRÉATIONS DE CRISTALCHIMIE
  //
  // toutes les créations sont des cristaux
  // Les recettes sont exactes : pas de mélange approximatif.
  // ============================================================

  const RECIPES = [
    {
      id:'rogarium',
      parts:['ium','rog','gar'],
      name:'Cristal de Rogarium',
      kind:'crystal',
      fr:'Le Rogarium est nerveux jusque dans sa structure. Une fois lancé, il n’a pas l’air de vouloir s’arrêter.',
      en:'Rogarium is restless all the way through. Once it gets going, it does not seem interested in stopping.',
      cosmeticName:'Traînée de Rogarium',
      cosmeticDesc:'Des circuits bleus et or s’allument sous les pages, courent le long des bordures et déclenchent des impulsions en chaîne jusque sur les écrans tactiles.',
      effect:'rogarium'
    },
    {
      id:'bretium',
      parts:['ium','brut','ettor'],
      name:'Cristal de Bretium',
      kind:'crystal',
      fr:'Le Bretium retient les informations qu’on croyait perdues. Pratique, surtout quand quelqu’un affirme n’avoir jamais dit ça.',
      en:'Bretium holds on to information people thought was lost. Useful, especially when someone claims they never said that.',
      cosmeticName:'Constellation de Bretium',
      cosmeticDesc:'Un ciel profond se déploie sur le site : étoiles scintillantes, constellations mouvantes et lignes lumineuses qui relient les découvertes.',
      effect:'bretium'
    },
    {
      id:'linium',
      parts:['ium','li','noio'],
      name:'Cristal de Linium',
      kind:'crystal',
      fr:'Le Linium ne cherche pas à dominer les autres matières. Il cherche surtout à éviter qu’elles se disputent.',
      en:'Linium does not try to dominate other materials. It mostly tries to stop them arguing.',
      cosmeticName:'Halo de Linium',
      cosmeticDesc:'Des halos violets se déploient en profondeur, des anneaux se croisent et une aurore douce enveloppe les pages.',
      effect:'linium'
    },
    {
      id:'rabarium',
      parts:['ium','rab','aram'],
      name:'Cristal de Rabarium',
      kind:'crystal',
      fr:'Le Rabarium garde une chaleur tenace. Rab ne parle pas fort, mais il ne lâche rien.',
      en:'Rabarium keeps a stubborn heat. Rab does not speak loudly, but it does not give up.',
      cosmeticName:'Braises de Rabarium',
      cosmeticDesc:'Des fusées jaillissent des marges et explosent en véritables bouquets pyrotechniques : traînées, gerbes, étincelles et retombées dorées sur toutes les pages.',
      effect:'rabarium'
    },
    {
      id:'gongium',
      parts:['ium','gong'],
      name:'Cristal de Gongium',
      kind:'crystal',
      fr:'Le Gongium est lourd, bruyant, et pas toujours très recommandable. On raconte qu’il attire ce qui aurait dû rester enfoui.',
      en:'Gongium is heavy, loud, and not always a good influence. It is said to attract things that should have stayed buried.',
      cosmeticName:'Résonance de Gongium',
      cosmeticDesc:'Une pénombre vivante gagne les marges ; une présence violette semble s’y déplacer, des fissures s’ouvrent dans l’obscurité et un regard apparaît par instants.',
      effect:'gongium',
      special:'nemon'
    },
    {
      id:'bhenlium',
      parts:['ium','bhen','laka'],
      name:'Cristal de Bhenlium',
      kind:'crystal',
      fr:'Le Bhenlium ne promet pas de tout sauver. Il promet de tenir. C’est déjà beaucoup.',
      en:'Bhenlium does not promise to save everything. It promises to hold. That is already quite a lot.',
      cosmeticName:'Égide de Bhenlium',
      cosmeticDesc:'Des sceaux hexagonaux et des lignes de protection se construisent aux quatre coins de l’écran, puis se verrouillent comme une égide autour du contenu.',
      effect:'bhenlium'
    },
    {
      id:'ashararna',
      parts:['ium','ash','rarna'],
      name:'Cristal divin d’Ashararna',
      kind:'crystal',
      fr:'Ashararna porte la mémoire des eaux profondes : calme en surface, immense dans ses mouvements.',
      en:'Ashararna carries the memory of deep waters: calm on the surface, immense in its movements.',
      cosmeticName:'Marée d’Ashararna',
      cosmeticDesc:'Des vagues translucides traversent l’écran, des gouttes lumineuses remontent à contre-courant et des anneaux d’eau se déploient autour des pages.',
      effect:'ashararna'
    },
    {
      id:'krackabraham',
      parts:['ium','krack','braham'],
      name:'Cristal divin de Krackabraham',
      kind:'crystal',
      fr:'On dit que Krackabraham a déjà fait exploser trois ateliers pour vérifier une idée. Il nie les deux premiers.',
      en:'They say Krackabraham once blew up three workshops to test an idea. It denies the first two.',
      cosmeticName:'Éclats de Krackabraham',
      cosmeticDesc:'Des arcs électriques fendent les marges, des éclairs ramifiés traversent l’écran et de brefs flashs dorés marquent chaque décharge.',
      effect:'krackabraham'
    },
    {
      id:'shatri',
      parts:['ium','sha','ttrik'],
      name:'Cristal divin de Sha-Tri',
      kind:'crystal',
      fr:'Sha-Tri est la terre profonde : ses strates gardent la mémoire des âges et ses racines soutiennent ce qui semble immobile.',
      en:'Sha-Tri is the deep earth: its layers remember the ages and its roots support what seems unmoving.',
      cosmeticName:'Éveil tellurique de Sha-Tri',
      cosmeticDesc:'Des failles dorées s’allument sous la surface, des fragments de roche orbitent autour de sceaux telluriques et de puissantes pulsations parcourent les marges.',
      effect:'shatri'
    },
    {
      id:'ali-rahalilo',
      parts:['ium','ali','lilo','raha','liloha','rilola'],
      name:'Cristal divin d’Ali-Rahalilo',
      kind:'crystal',
      fr:'Le cristal d’Ali-Rahalilo change de teinte quand on le regarde trop longtemps. Ou alors c’est lui qui s’amuse.',
      en:'Ali-Rahalilo’s crystal changes colour when you stare at it for too long. Or perhaps it is playing with you.',
      cosmeticName:'Souffle d’Ali-Rahalilo',
      cosmeticDesc:'Des rubans d’aurore bleus, violets et dorés ondulent sur toute la page, se croisent et entraînent la lumière dans un courant aérien.',
      effect:'ali-rahalilo'
    },
    {
      id:'grail',
      parts:['ium','grail'],
      name:'Cristal divin de Grail',
      kind:'crystal',
      fr:'Le Grail porte une mémoire plus ancienne que les archives qui prétendent la raconter.',
      en:'Grail carries a memory older than the archives that claim to tell its story.',
      cosmeticName:'Sceau de Grail',
      cosmeticDesc:'Un immense sceau ancien se dessine lentement derrière les pages : cercles concentriques, glyphes rayonnants et poussière d’or en suspension.',
      effect:'grail'
    },
    {
      id:'aurocerium',
      parts:['ium','auro'],
      name:'Cristal d’Aurocérium',
      kind:'crystal',
      fr:'L’Aurocérium est un cristal pourpre parcouru de zigzagues lumineux. Il supporte une pression extrême, emmagasine l’énergie et peut la restituer sans céder.',
      en:'Aurocerium is a purple crystal crossed by luminous zigzags. It withstands extreme pressure, stores energy, and can release it without yielding.',
      cosmeticName:'Couronne de Pression',
      cosmeticDesc:'Un champ de compression pourpre se déploie autour de la page. Des anneaux concentriques se resserrent puis relâchent leur énergie en ondes silencieuses ; des éclats anguleux orbitent dans une gravité impossible, parcourus de veines violettes et d’éclairs blancs.',
      effect:'aurocerium'
    },
    {
      id:'kiverium',
      parts:['ium','kiver'],
      name:'Cristal de Kiverium',
      kind:'crystal',
      fr:'Le Kiverium se forme sous le souffle de Sha-Thri, près du sommet de Bala’Kivera. Ce cristal d’Asharium, parcouru de particules infimes de Shatrium, canalise les phénomènes météorologiques déjà présents sans jamais créer le temps qu’il dirige.',
      en:'Kiverium forms beneath Sha-Thri’s Breath, near Bala’Kivera’s summit. This Asharium crystal, threaded with minute Shatrium particles, channels weather phenomena that already exist without ever creating the weather it guides.',
      cosmeticName:'Convergence de l’Orage',
      cosmeticDesc:'Des courants atmosphériques parcourent l’écran en spirales immenses. Des arcs bleu-blanc se ramifient entre des nœuds de plasma, des voiles d’aurore se déplacent comme des fronts nuageux et des particules électriques suivent des trajectoires qui se recomposent sans cesse.',
      effect:'kiverium'
    }
  ];

  // ============================================================
  // TEXTES D'INTERFACE
  // ============================================================

  const TEXT = {
    fr:{
      kicker:'REGISTRE PERSONNEL',
      title:'Distinctions',
      subtitle:'Sirius’Maat',
      progress:'DISTINCTIONS OBTENUES',
      unlocked:'OBTENUE',
      locked:'NON DÉCOUVERTE',
      close:'Fermer',
      open:'Ouvrir les distinctions',
      fragments:'FRAGMENTS DE CRISTAUX PRIMORDIAUX',
      fragmentLocked:'Fragment non découvert',
      hint:'Progression enregistrée sur ce navigateur.',
      toast:'Distinction obtenue : ',
      secretToast:'La Voix de Maat a répondu.',
      archiveTitle:'Archive scellée — Voix de Maat',
      archiveText:'La Voix de Maat a reconnu le mot. Une partie de ses archives vous est désormais accessible.',
      all:'Toutes',
      earned:'Obtenues',
      hidden:'Non découvertes',
      order:'CLASSEMENT',
      original:'Ordre initial',
      alphabetical:'Ordre alphabétique',
      recent:'Dernières obtenues',
      empty:'Aucune distinction dans cette catégorie.',
      unknown:'Distinction inconnue',
      obtained:'Obtenu en : ',
      workshop:'CRISTALCHIMIE',
      workshopTitle:'La Cristalothèque',
      workshopText:'Chaque fragment possède une place dans l’arbre. Trouve les bonnes correspondances et réveille les cristaux.',
      assembledDone:'Cette création est déjà connue.',
      fragmentCount:'Fragments disponibles',
      discovered:'TRANSMUTATION RÉUSSIE',
      cosmetic:'EFFET DÉBLOQUÉ',
      equip:'Activer',
      equipped:'ACTIF',
      unequip:'Désactiver',
      nemon:'CRISTAL DE NÉMON RÉVÉLÉ',
      soundOn:'Activés',
      soundOff:'Désactivés',
      sound:'SONS',
      cosmetics:'EFFETS COSMÉTIQUES',
      baseTitle:'Ium — matière primordiale',
      baseHint:'Ium est nécessaire à toutes les transmutations. Les autres fragments doivent correspondre à une recette exacte.',
      resultNemon:'Un cristal de Némon est apparu. Sa surface semble retenir une présence consciente.',
      noCosmetic:'Aucun effet obtenu pour le moment.',
      forgeDone:'Création obtenue',
      crystal:'CRISTAL',
      wip:'DOSSIER EN PRÉPARATION',
      wipText:'Les archives consacrées à cette création ne sont pas encore ouvertes. Revenez lorsque le dossier sera achevé.',
      wipClose:'Retour à la Cristalothèque',
      activeEffect:'Effet actuellement actif',
      noActiveEffect:'Aucun effet actif',
      recipeCount:'créations',
      recipeDone:'obtenue',
      recipeNotDone:'à découvrir',
      crystalProgress:'ARBRES ÉVEILLÉS',crystalEmpty:'Aucune branche ne répond encore.',
      treeIntro:'L’arbre de cristal — Fais glisser les fragments découverts vers les emplacements des branches. Le bon fragment révèle sa place. Quand une branche est complète, le cristal naît.',
      treeShelf:'FRAGMENTS DISPONIBLES',
      treeBranch:'BRANCHE SCELLÉE',
      treeUnknown:'Résonance inconnue',
      treeDrop:'Déposer ici',
      treePlaced:'Fragment accordé',
      treeWrong:'Cette place ne résonne pas avec ce fragment.',
      treeComplete:'La branche entière s’illumine… un cristal vient de naître.',
      treeEmpty:'Aucun fragment découvert pour le moment.',
      treeCrafted:'CRISTAL OBTENU',
      treeProgress:'fragments accordés',
      treeDrag:'Touchez un fragment pour le sélectionner, puis touchez sa place dans l’arbre. Le glisser-déposer reste possible sur ordinateur.',
      treeSelected:'Sélectionné : ',
      treeSelectCancel:'Touchez à nouveau le fragment pour annuler sa sélection.',
      treeReset:'Recommencer cette branche',
      treeArchive:'CRISTAUX DÉCOUVERTS',
      treeAvailable:'Branche éveillée',
      treeLocked:'Branche endormie',
      treeMobile:'Sur téléphone : touche un fragment, fais défiler si nécessaire, puis touche son emplacement.',
      treeRootTitle:'Ium — noyau primordial',
      treeRootHint:'Dépose Ium au centre. Il alimentera les veines de l’arbre et permettra aux autres fragments de résonner.',
      treeRootDrop:'Déposer Ium au centre',
      treeRootReady:'Noyau éveillé · les veines sont alimentées',
      workshopCTA:'Devenir un Crystalchimiste'
    },

    en:{
      kicker:'PERSONAL REGISTER',
      title:'Achievements',
      subtitle:'Sirius’Maat',
      progress:'ACHIEVEMENTS EARNED',
      unlocked:'UNLOCKED',
      locked:'UNDISCOVERED',
      close:'Close',
      open:'Open achievements',
      fragments:'PRIMORDIAL CRYSTAL FRAGMENTS',
      fragmentLocked:'Undiscovered fragment',
      hint:'Progress is saved in this browser.',
      toast:'Achievement unlocked: ',
      secretToast:'The Voice of Maat has answered.',
      archiveTitle:'Sealed Archive — Voice of Maat',
      archiveText:'The Voice of Maat recognised the word. Part of its archives is now accessible.',
      all:'All',
      earned:'Unlocked',
      hidden:'Undiscovered',
      order:'SORT BY',
      original:'Original order',
      alphabetical:'Alphabetical order',
      recent:'Recently unlocked',
      empty:'No achievements in this category.',
      unknown:'Unknown achievement',
      obtained:'Obtained by: ',
      workshop:'CRYSTALCHEMY',
      workshopTitle:'The Crystal Archive',
      workshopText:'Every fragment has a place in the tree. Find the right correspondences and awaken the crystals.',
      assembledDone:'This creation is already known.',
      fragmentCount:'Available fragments',
      discovered:'TRANSMUTATION SUCCESSFUL',
      cosmetic:'EFFECT UNLOCKED',
      equip:'Activate',
      equipped:'ACTIVE',
      unequip:'Deactivate',
      nemon:'NÉMON CRYSTAL REVEALED',
      soundOn:'On',
      soundOff:'Off',
      sound:'SOUND',
      cosmetics:'COSMETIC EFFECTS',
      baseTitle:'Ium — primordial matter',
      baseHint:'Ium is required for every transmutation. Other fragments must match an exact recipe.',
      resultNemon:'A Némon crystal has appeared. Its surface seems to hold a conscious presence.',
      noCosmetic:'No effects discovered yet.',
      forgeDone:'Creation obtained',
      crystal:'CRYSTAL',
      wip:'RECORD IN PREPARATION',
      wipText:'The archives dedicated to this creation are not yet open. Return when the record is complete.',
      wipClose:'Back to the Crystal Archive',
      activeEffect:'Currently active effect',
      noActiveEffect:'No active effect',
      recipeCount:'creations',
      recipeDone:'obtained',
      recipeNotDone:'undiscovered',
      crystalProgress:'AWAKENED TREES',crystalEmpty:'No branch is responding yet.',
      treeIntro:'The crystal tree — Drag discovered fragments into the branch sockets. The right fragment reveals its place. When a branch is complete, the crystal is born.',
      treeShelf:'AVAILABLE FRAGMENTS',
      treeBranch:'SEALED BRANCH',
      treeUnknown:'Unknown resonance',
      treeDrop:'Drop here',
      treePlaced:'Fragment attuned',
      treeWrong:'This socket does not resonate with that fragment.',
      treeComplete:'The whole branch lights up… a crystal has been born.',
      treeEmpty:'No fragments discovered yet.',
      treeCrafted:'CRYSTAL OBTAINED',
      treeProgress:'fragments attuned',
      treeDrag:'Tap a fragment to select it, then tap its place in the tree. Drag and drop is also available on desktop.',
      treeSelected:'Selected: ',
      treeSelectCancel:'Tap the fragment again to cancel its selection.',
      treeReset:'Reset this branch',
      treeArchive:'DISCOVERED CRYSTALS',
      treeAvailable:'Awakened branch',
      treeLocked:'Sleeping branch',
      treeMobile:'On mobile: tap a fragment, scroll if needed, then tap its socket.',
      treeRootTitle:'Ium — primordial core',
      treeRootHint:'Drop Ium in the centre. It will feed the tree veins and allow the other fragments to resonate.',
      treeRootDrop:'Drop Ium in the centre',
      treeRootReady:'Core awakened · the veins are powered',
      workshopCTA:'Become a Crystalchemist'
    }
  };

  // ============================================================
  // SAUVEGARDE
  // ============================================================

  const defaults = {
    version:8,
    pages:[],
    unlocked:[],
    secret:false,
    visits:0,
    links:0,
    externalLinks:0,
    scroll50:[],
    scroll90:[],
    sortChanges:0,
    firstVisit:'',
    lastVisit:'',
    visitDays:[],
    treePlacements:{},
    iumPlaced:false,
    treeMoves:0,
    wrongDrops:0,
    bookToggles:0,
    crafted:[],
    equipped:'',
    sound:true,
    sessionCount:0,
    nemonCrystal:false
  };

  function load(){
    try{
      const value=JSON.parse(
        localStorage.getItem(STORAGE_KEY)||'null'
      )||{};

      const unlocked=Array.isArray(value.unlocked)
        ?[...new Set(value.unlocked.filter(id=>IDS.includes(id)))]
        :[];

      const crafted=Array.isArray(value.crafted)
        ?[...new Set(value.crafted.filter(id=>RECIPES.some(r=>r.id===id)))]
        :[];

      const treePlacements={};
      for(const recipe of RECIPES){
        const raw=value.treePlacements?.[recipe.id];
        if(Array.isArray(raw)){
          treePlacements[recipe.id]=recipe.parts.map((part,index)=>raw[index]===part?part:null);
        }
      }

      return {
        ...defaults,
        ...value,
        version:8,
        unlocked,
        secret:unlocked.includes('secret'),
        pages:Array.isArray(value.pages)?[...new Set(value.pages)]:[],
        scroll50:Array.isArray(value.scroll50)?[...new Set(value.scroll50)]:[],
        scroll90:Array.isArray(value.scroll90)?[...new Set(value.scroll90)]:[],
        visitDays:Array.isArray(value.visitDays)?[...new Set(value.visitDays)]:[],
            treePlacements,
        iumPlaced:Boolean(value.iumPlaced)||Object.values(treePlacements).some(parts=>Array.isArray(parts)&&parts[0]==='ium')||crafted.length>0,
        treeMoves:Number(value.treeMoves)||0,
        wrongDrops:Number(value.wrongDrops)||0,
        bookToggles:Number(value.bookToggles)||0,
        crafted,
        equipped:RECIPES.some(r=>r.id===value.equipped&&crafted.includes(r.id))
          ?value.equipped:'',
        sound:value.sound!==false,
        sortChanges:Number(value.sortChanges)||0,
        links:Number(value.links)||0,
        visits:Number(value.visits)||0,
        externalLinks:Number(value.externalLinks)||0
      };
    }catch(_){
      return {...defaults};
    }
  }

  let state=load();
  let language=getLanguage();

  let currentFilter='all';
  let currentSort='original';
  let toastTimer=0;
  let secretBuffer='';
  let siriusBuffer='';
  let developerBuffer='';
  let audio=null;
  let audioReady=false;

  // ============================================================
  // PETITS OUTILS
  // ============================================================

  function getLanguage(){
    try{
      return localStorage.getItem(LANGUAGE_KEY)==='en'?'en':'fr';
    }catch(_){
      return 'fr';
    }
  }

  function t(){
    return TEXT[language];
  }

  function today(){
    const d=new Date();

    return [
      d.getFullYear(),
      String(d.getMonth()+1).padStart(2,'0'),
      String(d.getDate()).padStart(2,'0')
    ].join('-');
  }

  function save(){
    try{
      localStorage.setItem(STORAGE_KEY,JSON.stringify(state));
    }catch(_){}
  }

  function isUnlocked(id){
    return state.unlocked.includes(id);
  }

  function achievement(id){
    return ACHIEVEMENTS.find(a=>a[0]===id);
  }

  function unlockedFragments(){
    return [...new Set(
      state.unlocked.map(id=>fragmentFor[id]).filter(Boolean)
    )];
  }

  function escapeHTML(value){
    return String(value).replace(/[&<>"']/g,c=>({
      '&':'&amp;',
      '<':'&lt;',
      '>':'&gt;',
      '"':'&quot;',
      "'":'&#39;'
    }[c]));
  }

  function getRecipe(id){
    return RECIPES.find(recipe=>recipe.id===id);
  }

  function recipeKnown(recipe){
    return recipe.parts.every(id=>unlockedFragments().includes(id));
  }

  function recipeMissing(recipe){
    const available=unlockedFragments();
    return recipe.parts.filter(id=>!available.includes(id));
  }

  function recipeType(recipe){
    return t().crystal;
  }

  // ============================================================
  // SONS
  // Plus doux, moins de bips à répétition.
  // ============================================================

  function playSound(kind='click'){
    if(!state.sound)return;
    try{
      const Context=window.AudioContext||window.webkitAudioContext;
      if(!Context)return;
      audio=audio||new Context();
      if(audio.state==='suspended')audio.resume();
      const now=audio.currentTime;
      const palettes={
        click:[[392,.11,.012,'sine']],
        select:[[440,.13,.014,'sine'],[587,.18,.009,'sine']],
        success:[[392,.22,.014,'sine'],[523.25,.28,.012,'sine'],[659.25,.34,.009,'sine']],
        unlock:[[349.23,.24,.012,'sine'],[440,.3,.013,'sine'],[587.33,.38,.012,'sine'],[783.99,.52,.008,'sine']],
        error:[[196,.16,.009,'sine'],[174.61,.2,.007,'sine']],
        forge:[[130.81,.38,.018,'triangle'],[196,.48,.012,'sine'],[261.63,.55,.009,'sine']],
        open:[[261.63,.3,.009,'sine'],[392,.42,.008,'sine']]
      };
      const notes=palettes[kind]||palettes.click;
      notes.forEach(([frequency,duration,volume,type],index)=>{
        const oscillator=audio.createOscillator();
        const gain=audio.createGain();
        const start=now+index*.075;
        oscillator.type=type;
        oscillator.frequency.setValueAtTime(frequency,start);
        gain.gain.setValueAtTime(.0001,start);
        gain.gain.exponentialRampToValueAtTime(volume,start+.045);
        gain.gain.exponentialRampToValueAtTime(.0001,start+duration);
        oscillator.connect(gain);gain.connect(audio.destination);
        oscillator.start(start);oscillator.stop(start+duration+.04);
      });
    }catch(_){}
  }

  // Le navigateur attend une première interaction avant le son.
  function prepareSound(){
    if(audioReady)return;
    audioReady=true;

    document.removeEventListener('pointerdown',prepareSound);
    document.removeEventListener('keydown',prepareSound);

    if(audio&&audio.state==='suspended'){
      audio.resume();
    }
  }

  document.addEventListener('pointerdown',prepareSound,{once:true});
  document.addEventListener('keydown',prepareSound,{once:true});

  // ============================================================
  // NOTIFICATION
  // ============================================================

  function toast(message){
    const element=document.getElementById('smaAchievementsToast');
    if(!element)return;

    element.textContent=message;
    element.classList.add('is-visible');

    clearTimeout(toastTimer);

    toastTimer=setTimeout(()=>{
      element.classList.remove('is-visible');
    },3200);
  }

  // ============================================================
  // DISTINCTIONS
  // ============================================================

  function unlock(id){
    if(!IDS.includes(id)||isUnlocked(id))return false;

    state.unlocked.push(id);

    if(id==='secret'){
      state.secret=true;
    }

    save();
    render();

    const item=achievement(id);

    if(item){
      const details=language==='fr'?item[2]:item[3];
      toast(t().toast+details[0]);
    }

    playSound('unlock');

    // Collectionneur : huit autres distinctions.
    if(
      id!=='collector'&&
      state.unlocked.filter(x=>x!=='collector').length>=8
    ){
      unlock('collector');
    }

    // L'œil ne s'ouvre que si les deux découvertes sont là.
    if(
      (id==='secret'||id==='chronology')&&
      isUnlocked('secret')&&
      isUnlocked('chronology')
    ){
      unlock('hidden-eye');
    }

    return true;
  }

  // ============================================================
  // STYLE
  // ============================================================

  const css=`
  .sma-dock{

    position:fixed;

    right:20px;

    bottom:18px;

    z-index:9998;

    display:flex;

    flex-direction:column;

    align-items:flex-end;

    gap:10px;

    font-family:Montserrat,Arial,sans-serif;

    pointer-events:none

  }

  .sma-toggle{

    position:relative;

    pointer-events:auto;

    width:49px;

    height:49px;

    border:1px solid #c9a96a99;

    border-radius:50%;

    background:#080f20f5;

    color:#ead7a5;

    display:grid;

    place-items:center;

    cursor:pointer;

    box-shadow:0 8px 28px #0007;

    transition:transform .25s,border-color .25s,box-shadow .25s

  }

  .sma-toggle:hover{

    transform:translateY(-3px);

    border-color:#ead7a5;

    box-shadow:0 10px 32px #c9a96a25

  }

  .sma-toggle svg{
  width:23px;
  height:23px
  }

  .sma-count{

    position:absolute;

    right:-3px;

    top:-4px;

    min-width:17px;

    height:17px;

    padding:0 4px;

    border-radius:20px;

    background:#c9a96a;

    color:#111827;

    font:700 9px/17px Montserrat;

    text-align:center

  }

  .sma-panel{

    pointer-events:auto;

    width:min(490px,calc(100vw - 28px));

    max-height:min(820px,calc(100svh - 100px));

    overflow:auto;

    padding:23px;

    border:1px solid #c9a96a77;

    background:
      radial-gradient(ellipse at 50% 0%,#c9a96a12,transparent 48%),
      linear-gradient(150deg,#13233cf7,#070e1cfb);

    color:#eee9dc;

    box-shadow:0 22px 75px #0009;

    backdrop-filter:blur(18px);

    opacity:0;

    visibility:hidden;

    transform:translateY(12px) scale(.985);

    transform-origin:bottom right;

    transition:.24s

  }

  .sma-panel.is-open{

    opacity:1;

    visibility:visible;

    transform:none

  }

  .sma-head{

    display:flex;

    justify-content:space-between;

    gap:12px

  }

  .sma-kicker,.sma-section,.sma-workshop-kicker{

    color:#c9a96a;

    font:600 8px Montserrat;

    letter-spacing:.18em

  }

  .sma-title{

    margin:7px 0 4px;

    font:500 21px Cinzel,Georgia,serif;

    color:#ead7a5

  }

  .sma-subtitle{

    margin:0;

    color:#aeb8c7;

    font:14px 'Crimson Pro',Georgia,serif

  }

  .sma-close{

    border:0;

    background:none;

    color:#aeb8c7;

    font-size:24px;

    cursor:pointer

  }

  .sma-progress{

    height:4px;

    margin:17px 0 7px;

    background:#ffffff12

  }

  .sma-progress span{

    display:block;

    height:100%;

    background:linear-gradient(90deg,#8d6b39,#ead7a5);

    transition:width .3s

  }

  .sma-progress-label{

    display:flex;

    justify-content:space-between;

    color:#929eae;

    font:9px Montserrat;

    letter-spacing:.06em

  }

  .sma-controls{

    display:flex;

    gap:7px;

    margin:17px 0 12px;

    flex-wrap:wrap

  }

  .sma-control,.sma-sort{

    border:1px solid #c9a96a33;

    background:#ffffff08;

    color:#aeb8c7;

    padding:7px 9px;

    font:9px Montserrat;

    cursor:pointer

  }

  .sma-control.is-active,.sma-control:hover{

    border-color:#c9a96a;

    color:#ead7a5;

    background:#c9a96a12

  }

  .sma-sort-row{

    display:flex;

    align-items:center;

    justify-content:space-between;

    gap:8px;

    margin:4px 0 10px

  }

  .sma-sort-label{

    color:#8f9aaa;

    font:8px Montserrat;

    letter-spacing:.12em

  }

  .sma-sort{

    max-width:190px;

    background:#101d32;

    color:#d9dce2

  }

  .sma-list{
  display:grid;
  gap:7px
  }

  .sma-item{

    display:grid;

    grid-template-columns:31px 1fr auto;

    align-items:center;

    gap:10px;

    padding:10px;

    border:1px solid #c9a96a20;

    background:#ffffff04

  }

  .sma-item.is-unlocked{

    border-color:#c9a96a55;

    background:#c9a96a0d

  }

  .sma-icon{

    width:29px;

    height:29px;

    display:grid;

    place-items:center;

    color:#667080;

    background:#080f2066

  }

  .sma-item.is-unlocked .sma-icon{

    color:#171b22;

    background:#ead7a5

  }

  .sma-name{

    color:#d9dce2;

    font:500 11px Montserrat

  }

  .sma-desc{

    margin-top:4px;

    color:#aeb8c7;

    font:13px/1.35 'Crimson Pro',Georgia,serif

  }

  .sma-obtained{

    margin-top:7px;

    padding-top:6px;

    border-top:1px solid #c9a96a29;

    color:#d9c28f;

    font:12px/1.4 'Crimson Pro',Georgia,serif

  }

  .sma-state{

    color:#747d8b;

    font:8px Montserrat;

    text-align:right

  }

  .sma-empty{

    padding:15px 10px;

    text-align:center;

    color:#8e99a9;

    font:14px 'Crimson Pro',Georgia,serif

  }

  .sma-section{
  margin:22px 0 10px
  }

  .sma-fragments{

    display:grid;

    grid-template-columns:repeat(4,minmax(0,1fr));

    gap:7px

  }

  .sma-fragment{

    min-height:58px;

    padding:9px 7px;

    border:1px solid #c9a96a44;

    background:linear-gradient(145deg,#c9a96a18,#ffffff04);

    color:#ead7a5;

    text-align:center;

    font:13px Cinzel,Georgia,serif;

    cursor:pointer;

    transition:.18s

  }

  .sma-fragment:hover:not(:disabled){

    transform:translateY(-2px);

    border-color:#ead7a5

  }

  .sma-fragment.is-selected{

    border-color:#fff1ba;

    background:#ead7a52b;

    box-shadow:0 0 16px #ead7a522

  }

  .sma-fragment:disabled{

    opacity:.28;

    cursor:default

  }

  .sma-fragment small{

    display:block;

    margin-top:5px;

    color:#9d8a61;

    font:7px Montserrat;

    letter-spacing:.08em

  }

  .sma-base{

    margin:12px 0;

    padding:11px;

    border-left:2px solid #c9a96a;

    background:#c9a96a0b;

    color:#bfc7d2;

    font:13px/1.45 'Crimson Pro',Georgia,serif

  }

  .sma-base strong{

    display:block;

    color:#ead7a5;

    font:12px Cinzel;

    margin-bottom:4px

  }

  /* La Cristalothèque : un lieu de collection, de lecture et de transmutation. */
  .sma-workshop{

    position:relative;

    margin-top:18px;

    padding:16px;

    border:1px solid #c9a96a66;

    background:
      radial-gradient(ellipse at 50% 0%,#c9a96a20,transparent 65%),
      linear-gradient(145deg,#0b1729,#070d19);

    overflow:hidden

  }

  .sma-workshop:before{

    content:"";

    position:absolute;

    inset:5px;

    border:1px solid #c9a96a16;

    pointer-events:none

  }

  .sma-workshop-head{

    position:relative;

    display:flex;

    align-items:center;

    justify-content:space-between;

    gap:10px

  }

  .sma-forge-mark{

    width:37px;

    height:37px;

    display:grid;

    place-items:center;

    border:1px solid #c9a96a55;

    color:#ead7a5;

    background:#c9a96a0c;

    font:20px Cinzel;

    box-shadow:0 0 22px #c9a96a0d

  }

  .sma-workshop-title{

    position:relative;

    margin:10px 0 5px;

    color:#ead7a5;

    font:500 18px Cinzel,Georgia,serif

  }

  .sma-workshop-text{

    position:relative;

    margin:0 0 15px;

    color:#aeb8c7;

    font:14px/1.45 'Crimson Pro',Georgia,serif

  }

  .sma-forge-status{

    position:relative;

    display:flex;

    justify-content:space-between;

    align-items:center;

    gap:8px;

    padding:9px 10px;

    margin-bottom:12px;

    border:1px solid #c9a96a24;

    background:#ffffff05;

    color:#aeb8c7;

    font:8px Montserrat;

    letter-spacing:.08em

  }

  .sma-forge-status strong{

    color:#ead7a5;

    font-weight:500

  }

  .sma-forge-actions{

    position:relative;

    display:flex;

    gap:7px

  }

  .sma-assemble,.sma-clear,.sma-equip{

    padding:11px 12px;

    border:1px solid #c9a96a88;

    background:#c9a96a17;

    color:#ead7a5;

    font:9px Montserrat;

    letter-spacing:.1em;

    cursor:pointer;

    transition:background .2s,border-color .2s,transform .2s

  }

  .sma-assemble{
  flex:1
  }

  .sma-clear{

    border-color:#ffffff22;

    color:#aeb8c7;

    background:#ffffff07

  }

  .sma-assemble:hover:not(:disabled),
  .sma-equip:hover,
  .sma-clear:hover{

    background:#c9a96a30;

    border-color:#ead7a5

  }

  .sma-assemble:active:not(:disabled),
  .sma-equip:active{

    transform:scale(.985)

  }

  .sma-assemble:disabled{

    opacity:.35;

    cursor:not-allowed

  }

  .sma-result{

    display:none;

    position:relative;

    margin-top:13px;

    padding:14px;

    border:1px dashed #c9a96a88;

    background:#c9a96a0b;

    animation:smaReveal .5s ease both

  }

  .sma-result.is-visible{
  display:block
  }

  .sma-result h4{

    margin:0 0 8px;

    color:#ead7a5;

    font:500 15px Cinzel

  }

  .sma-result p{

    margin:5px 0;

    color:#c5cbd4;

    font:14px/1.45 'Crimson Pro',Georgia,serif

  }

  .sma-forge-list{

    display:grid;

    grid-template-columns:repeat(2,minmax(0,1fr));

    gap:8px;

    margin-top:12px

  }

  .sma-recipe{

    position:relative;

    min-width:0;

    padding:11px;

    border:1px solid #c9a96a29;

    background:linear-gradient(145deg,#ffffff08,#ffffff02);

    transition:border-color .2s,background .2s

  }

  .sma-recipe.is-ready{

    border-color:#c9a96a66;

    background:linear-gradient(145deg,#c9a96a13,#ffffff03)

  }

  .sma-recipe.is-crafted{

    border-color:#d9c28f88;

    background:linear-gradient(145deg,#c9a96a1c,#ffffff04)

  }

  .sma-recipe-top{

    display:flex;

    justify-content:space-between;

    align-items:center;

    gap:6px;

    margin-bottom:8px

  }

  .sma-recipe-kind{

    color:#9e8c65;

    font:7px Montserrat;

    letter-spacing:.1em

  }

  .sma-recipe-state{

    color:#8f9aaa;

    font:7px Montserrat;

    text-align:right

  }

  .sma-recipe-name{

    display:block;

    width:100%;

    padding:0;

    border:0;

    background:none;

    color:#ead7a5;

    text-align:left;

    font:500 12px/1.4 Cinzel,Georgia,serif;

    cursor:pointer

  }

  .sma-recipe-name:hover{

    color:#fff0c9;

    text-decoration:underline;

    text-decoration-color:#c9a96a88;

    text-underline-offset:3px

  }

  .sma-recipe-desc{

    min-height:36px;

    margin:6px 0 9px;

    color:#aeb8c7;

    font:12px/1.35 'Crimson Pro',Georgia,serif

  }

  .sma-recipe-parts{

    display:flex;

    flex-wrap:wrap;

    gap:4px;

    margin-bottom:9px

  }

  .sma-recipe-part{

    padding:4px 5px;

    border:1px solid #c9a96a28;

    color:#bcae8e;

    font:7px Montserrat

  }

  .sma-recipe-part.is-missing{

    border-color:#9c626244;

    color:#a77c7c

  }

  .sma-recipe-action{

    width:100%;

    padding:7px 8px;

    border:1px solid #c9a96a44;

    background:#c9a96a0b;

    color:#d9c28f;

    font:8px Montserrat;

    cursor:pointer

  }

  .sma-recipe-action:hover:not(:disabled){

    background:#c9a96a22;

    border-color:#c9a96a88

  }

  .sma-recipe-action:disabled{

    opacity:.35;

    cursor:not-allowed

  }

  .sma-cosmetics{
  display:grid;
  gap:8px
  }

  .sma-cosmetic{

    display:grid;

    grid-template-columns:1fr auto;

    align-items:center;

    gap:10px;

    padding:12px;

    border:1px solid #c9a96a33;

    background:#ffffff06;

    transition:border-color .2s,background .2s

  }

  .sma-cosmetic.is-active{

    border-color:#d9c28f99;

    background:#c9a96a12

  }

  .sma-cosmetic strong{

    display:block;

    color:#ead7a5;

    font:11px Montserrat

  }

  .sma-cosmetic p{

    margin:5px 0 0;

    color:#aeb8c7;

    font:13px/1.35 'Crimson Pro',Georgia,serif

  }

  .sma-cosmetic .sma-equip{

    min-width:85px

  }

  .sma-sound{

    margin-top:15px;

    width:100%;

    padding:9px;

    border:1px solid #ffffff20;

    background:#ffffff08;

    color:#aeb8c7;

    font:8px Montserrat;

    letter-spacing:.1em;

    cursor:pointer

  }

  .sma-archive{

    margin-top:16px;

    padding:13px;

    border:1px dashed #c9a96a88;

    background:#c9a96a0e

  }

  .sma-archive strong{

    display:block;

    color:#ead7a5;

    font:12px Cinzel

  }

  .sma-archive p,.sma-hint{

    color:#aeb8c7;

    font:13px/1.45 'Crimson Pro',Georgia,serif

  }

  .sma-hint{

    margin:15px 0 0;

    color:#7f8b9c;

    font:9px Montserrat

  }

  .sma-toast{

    position:fixed;

    left:50%;

    bottom:24px;

    z-index:10000;

    transform:translate(-50%,18px);

    width:min(390px,calc(100vw - 34px));

    padding:13px 17px;

    text-align:center;

    color:#eee4ce;

    background:#0c182bf7;

    border:1px solid #c9a96a88;

    box-shadow:0 12px 40px #0008;

    font:14px 'Crimson Pro',Georgia,serif;

    opacity:0;

    visibility:hidden;

    transition:.25s;

    pointer-events:none

  }

  .sma-toast.is-visible{

    opacity:1;

    visibility:visible;

    transform:translate(-50%,0)

  }

  /* Les effets ne sont pas tous la même petite boule, cette fois. */
  .sma-cursor-particle{

    position:fixed;

    z-index:9997;

    pointer-events:none;

    width:7px;

    height:7px;

    opacity:.9;

    animation:smaParticle .8s ease-out forwards

  }

  .sma-cursor-particle[data-effect="rogarium"]{

    width:3px;

    height:13px;

    border-radius:4px;

    background:#fff;

    box-shadow:0 0 9px #fff;

    transform:rotate(35deg)

  }

  .sma-cursor-particle[data-effect="bretium"]{

    width:5px;

    height:5px;

    background:#dceaff;

    box-shadow:0 0 10px #9ec8ff;

    transform:rotate(45deg)

  }

  .sma-cursor-particle[data-effect="linium"]{

    width:9px;

    height:9px;

    border:1px solid #c7b7ff;

    border-radius:50%;

    background:transparent;

    box-shadow:0 0 9px #b9a7ff

  }

  .sma-cursor-particle[data-effect="rabarium"]{

    width:5px;

    height:9px;

    border-radius:70% 30% 65% 35%;

    background:#ffc36a;

    box-shadow:0 0 10px #ff8a36

  }

  .sma-cursor-particle[data-effect="gongium"]{

    width:8px;

    height:8px;

    border-radius:50%;

    background:#8c54ad;

    box-shadow:0 0 12px #8c54ad

  }

  .sma-cursor-particle[data-effect="bhenlium"]{

    width:7px;

    height:7px;

    border:1px solid #d5e8d8;

    background:#a5d7bd55;

    transform:rotate(45deg)

  }

  .sma-cursor-particle[data-effect="ashararna"]{

    width:5px;

    height:10px;

    border-radius:50%;

    background:#d6b4a0;

    box-shadow:0 0 10px #ff9a61

  }

  .sma-cursor-particle[data-effect="krackabraham"]{

    width:5px;

    height:5px;

    background:#ffe6a1;

    box-shadow:0 0 13px #ffb32e;

    transform:rotate(45deg)

  }

  .sma-cursor-particle[data-effect="shatri"]{

    width:10px;

    height:10px;

    border:1px solid #91e2ef;

    border-radius:50%;

    background:transparent;

    box-shadow:0 0 10px #91e2ef

  }

  .sma-cursor-particle[data-effect="ali-rahalilo"]{

    width:4px;

    height:13px;

    border-radius:50%;

    background:linear-gradient(#a8d8ff,#d5bfff,#ead7a5);

    box-shadow:0 0 12px #d5bfff

  }

  .sma-cursor-particle[data-effect="grail"]{

    width:8px;

    height:8px;

    border:1px solid #fff0c9;

    background:#ead7a566;

    box-shadow:0 0 12px #ead7a5;

    transform:rotate(45deg)

  }

  @keyframes smaReveal{

    from{
  opacity:0;
  transform:translateY(7px)
  }
    to{
  opacity:1;
  transform:none
  }

  }

  @keyframes smaParticle{

    0%{

      opacity:0;

      transform:translate(0,0) scale(.55)

  }
    18%{
  opacity:.95
  }
    100%{

      opacity:0;

      transform:translate(var(--dx),var(--dy)) scale(.12)

  }

  }

  /* Fenêtre WIP */
  .sma-wip-backdrop{

    position:fixed;

    inset:0;

    z-index:10020;

    display:grid;

    place-items:center;

    padding:20px;

    background:#020611c9;

    backdrop-filter:blur(8px);

    opacity:0;

    visibility:hidden;

    transition:.2s

  }

  .sma-wip-backdrop.is-open{

    opacity:1;

    visibility:visible

  }

  .sma-wip-box{

    position:relative;

    width:min(390px,100%);

    padding:25px;

    border:1px solid #c9a96a88;

    background:
      radial-gradient(ellipse at 50% 0%,#c9a96a1c,transparent 65%),
      linear-gradient(145deg,#13233c,#080f20);

    box-shadow:0 25px 90px #000b;

    transform:translateY(8px);

    transition:transform .25s

  }

  .sma-wip-backdrop.is-open .sma-wip-box{

    transform:none

  }

  .sma-wip-kicker{

    color:#c9a96a;

    font:8px Montserrat;

    letter-spacing:.2em

  }

  .sma-wip-title{

    margin:12px 0 8px;

    color:#ead7a5;

    font:500 19px Cinzel,Georgia,serif

  }

  .sma-wip-text{

    margin:0 0 18px;

    color:#b8c1ce;

    font:15px/1.5 'Crimson Pro',Georgia,serif

  }

  .sma-wip-close{

    width:100%;

    padding:11px;

    border:1px solid #c9a96a88;

    background:#c9a96a15;

    color:#ead7a5;

    font:9px Montserrat;

    letter-spacing:.12em;

    cursor:pointer

  }

  @media(max-width:560px){

    .sma-dock{
  right:12px;
  bottom:12px
  }
    .sma-toggle{
  width:44px;
  height:44px
  }
    .sma-panel{
  padding:18px 15px
  }
    .sma-fragments{
  grid-template-columns:repeat(3,minmax(0,1fr))
  }
    .sma-forge-list{
  grid-template-columns:1fr
  }
    .sma-recipe-desc{
  min-height:0
  }

  }

  @media(prefers-reduced-motion:reduce){

    .sma-panel,.sma-toggle,.sma-fragment,.sma-toast,
    .sma-wip-backdrop,.sma-wip-box{
  transition:none
  }
    .sma-cursor-particle{
  display:none
  }

  }

  /* Le registre devient une vraie fenêtre plein écran. */
  .sma-dock{
  z-index:10010
  }
  .sma-panel{

    position:fixed!important;

    inset:0!important;

    width:100vw!important;

    max-height:100svh!important;

    height:100svh!important;

    border:0!important;

    border-radius:0!important;

    padding:clamp(22px,4vw,54px)!important;

    overflow-y:auto!important;

    overscroll-behavior:contain;

    transform:translateY(22px) scale(.99)!important;

    transform-origin:center;

    background:
      radial-gradient(ellipse at 50% -8%,#c9a96a20,transparent 48%),
      radial-gradient(ellipse at 90% 80%,#253e6522,transparent 40%),
      linear-gradient(145deg,#101e34,#060b16 72%)!important;

    box-shadow:none!important;

  }
  .sma-panel.is-open{
  transform:none!important
  }
  .sma-panel:before{

    content:"";

    position:fixed;

    inset:14px;

    border:1px solid #c9a96a25;

    pointer-events:none;

    z-index:0;

  }
  .sma-panel>*{
  position:relative;
  z-index:1
  }
  .sma-head{

    max-width:1180px;

    margin:0 auto 18px;

    padding-bottom:20px;

    border-bottom:1px solid #c9a96a33;

    align-items:flex-start;

  }
  .sma-title{
  font-size:clamp(28px,4vw,44px)
  }
  .sma-progress,.sma-progress-label,.sma-controls,.sma-sort-row,
  .sma-list,.sma-section,.sma-fragments,.sma-fragment-talk,
  .sma-base,.sma-workshop,.sma-cosmetics,.sma-sound,.sma-hint,.sma-archive{

    width:min(1180px,100%);

    margin-left:auto!important;

    margin-right:auto!important;

  }
  .sma-list{
  grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr));
  gap:10px
  }
  .sma-item{
  min-height:84px;
  padding:14px
  }
  .sma-fragments{
  grid-template-columns:repeat(auto-fit,minmax(82px,1fr));
  gap:10px
  }
  .sma-fragment{
  min-height:82px;
  font-size:16px
  }
  .sma-fragment-talk{

    margin-top:12px!important;

    min-height:48px;

    padding:13px 16px;

    border-left:2px solid #c9a96a;

    background:linear-gradient(90deg,#c9a96a12,transparent);

    color:#d9d0bd;

    font:16px/1.45 'Crimson Pro',Georgia,serif;

  }
  .sma-workshop{
  padding:clamp(16px,3vw,30px);
  margin-top:28px
  }
  .sma-forge-list{
  grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr))
  }
  .sma-recipe{
  padding:16px
  }
  .sma-cosmetics{
  grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr))
  }
  .sma-close{

    position:sticky;

    top:0;

    width:44px;
  height:44px;

    border:1px solid #c9a96a66;

    background:#0a1425;

    color:#ead7a5;

    flex:0 0 auto;

    z-index:4;

  }
  .sma-toggle{
  z-index:10011
  }
  .sma-wip-backdrop{
  z-index:10030
  }
  body.sma-cosmetic-rogarium:after,
  body.sma-cosmetic-bretium:after,
  body.sma-cosmetic-linium:after,
  body.sma-cosmetic-rabarium:after,
  body.sma-cosmetic-gongium:after,
  body.sma-cosmetic-bhenlium:after,
  body.sma-cosmetic-ashararna:after,
  body.sma-cosmetic-krackabraham:after,
  body.sma-cosmetic-shatri:after,
  body.sma-cosmetic-ali-rahalilo:after,
  body.sma-cosmetic-grail:after{

    content:"";

    position:fixed;

    inset:0;

    z-index:9996;

    pointer-events:none;

    opacity:.2;

    border:10px solid transparent;

    animation:smaSiteAura 8s ease-in-out infinite alternate;

  }
  body.sma-cosmetic-rogarium:after{
  border-image:linear-gradient(130deg,#f5f7ff66,transparent 35%,#d9e8ff55) 1;
  background:linear-gradient(110deg,transparent 0 46%,#dceaff08 50%,transparent 54%)
  }
  body.sma-cosmetic-bretium:after{
  border-image:linear-gradient(45deg,#9ec8ff66,transparent 40%,#dceaff55) 1;
  background-image:radial-gradient(#dceaff66 .7px,transparent .9px);
  background-size:34px 34px
  }
  body.sma-cosmetic-linium:after{
  border-image:linear-gradient(90deg,#c7b7ff66,transparent 45%,#c7b7ff55) 1;
  background:radial-gradient(ellipse at 50% 0,#b9a7ff12,transparent 60%)
  }
  body.sma-cosmetic-rabarium:after{
  border-image:linear-gradient(0deg,#ff9a3666,transparent 40%,#ffc36a55) 1;
  background:radial-gradient(ellipse at 50% 100%,#ff8a3612,transparent 55%)
  }
  body.sma-cosmetic-gongium:after{
  border-image:linear-gradient(135deg,#8c54ad77,transparent 40%,#4b2b6a55) 1;
  background:radial-gradient(ellipse at 50% 50%,#8c54ad0d,transparent 70%)
  }
  body.sma-cosmetic-bhenlium:after{
  border-image:linear-gradient(45deg,#a5d7bd66,transparent 40%,#d5e8d855) 1;
  background:linear-gradient(90deg,#a5d7bd08,transparent 25% 75%,#a5d7bd08)
  }
  body.sma-cosmetic-ashararna:after{
  border-image:linear-gradient(0deg,#ff9a6177,transparent 35%,#d6b4a066) 1;
  background:radial-gradient(ellipse at 50% 100%,#ff9a6118,transparent 52%)
  }
  body.sma-cosmetic-krackabraham:after{
  border-image:linear-gradient(135deg,#ffb32e77,transparent 40%,#ffe6a155) 1;
  background-image:linear-gradient(45deg,transparent 49.8%,#ffe6a10c 50%,transparent 50.2%);
  background-size:70px 70px
  }
  body.sma-cosmetic-shatri:after{
  border-image:linear-gradient(90deg,#91e2ef66,transparent 40%,#91e2ef55) 1;
  background:repeating-radial-gradient(ellipse at 50% 50%,transparent 0 45px,#91e2ef09 46px 47px,transparent 48px 90px)
  }
  body.sma-cosmetic-ali-rahalilo:after{
  border-image:linear-gradient(120deg,#a8d8ff77,#d5bfff44,#ead7a566) 1;
  background:linear-gradient(115deg,transparent 25%,#a8d8ff09 50%,transparent 75%)
  }
  body.sma-cosmetic-grail:after{
  border-image:linear-gradient(45deg,#fff0c977,transparent 40%,#ead7a566) 1;
  background:radial-gradient(ellipse at 50% 0,#ead7a512,transparent 58%)
  }
  @keyframes smaSiteAura{
  from{
  opacity:.11
  }to{
  opacity:.28
  }
  }
  @media(max-width:600px){

    .sma-panel{
  padding:18px 14px 28px!important
  }
    .sma-panel:before{
  inset:6px
  }
    .sma-head{
  padding-right:2px
  }
    .sma-title{
  font-size:27px
  }
    .sma-fragments{
  grid-template-columns:repeat(3,minmax(0,1fr))
  }
    .sma-forge-actions{
  flex-direction:column
  }
    .sma-clear{
  width:100%
  }
    .sma-wip-box{
  width:calc(100vw - 28px)
  }

  }

  /* ------------------------------------------------------------
     Nouvelle Cristalothèque : fenêtre séparée, plus claire sur mobile.
     ------------------------------------------------------------ */
  .sma-open-workshop{

    width:100%;
  display:grid;
  grid-template-columns:42px minmax(0,1fr) 20px;

    align-items:center;
  gap:12px;
  margin:18px 0 8px;
  padding:13px 14px;

    border:1px solid #c9a96a77;
  background:
      radial-gradient(circle at 12% 50%,#c9a96a22,transparent 35%),
      linear-gradient(135deg,#142640,#091322);

    color:#ead7a5;
  text-align:left;
  cursor:pointer;
  transition:.22s;

  }
  .sma-open-workshop:hover{
  border-color:#ead7a5;
  transform:translateY(-2px);
  box-shadow:0 9px 30px #c9a96a12
  }
  .sma-open-workshop-mark{
  width:40px;
  height:40px;
  display:grid;
  place-items:center;

    border:1px solid #c9a96a66;
  border-radius:50%;
  font:24px Cinzel
  }
  .sma-open-workshop strong{
  display:block;
  font:500 14px Cinzel,Georgia,serif
  }
  .sma-open-workshop small{
  display:block;
  margin-top:4px;
  color:#aeb8c7;

    font:12px/1.35 'Crimson Pro',Georgia,serif
  }
  .sma-open-workshop-arrow{
  font-size:19px;
  text-align:center
  }
  .sma-workshop.is-detached{
  margin:0;
  padding:0;
  border:0;
  background:transparent;
  overflow:visible
  }
  .sma-workshop.is-detached:before{
  display:none
  }
  .sma-crystal-backdrop{

    position:fixed;
  inset:0;
  z-index:10003;
  display:grid;
  place-items:center;

    padding:clamp(8px,2vw,24px);
  background:#020712d9;
  backdrop-filter:blur(13px);

    opacity:0;
  visibility:hidden;
  pointer-events:none;
  transition:opacity .22s,visibility .22s;

  }
  .sma-crystal-backdrop.is-open{
  opacity:1;
  visibility:visible;
  pointer-events:auto
  }
  .sma-crystal-dialog{

    width:min(100%,920px);
  height:min(900px,calc(100dvh - 28px));
  min-height:0;

    display:flex;
  flex-direction:column;
  overflow:hidden;
  position:relative;

    border:1px solid #c9a96a88;
  background:
      radial-gradient(ellipse at 50% 0,#c9a96a17,transparent 52%),
      linear-gradient(150deg,#12233b,#070d19 75%);

    color:#eee9dc;
  box-shadow:0 28px 100px #000c;

  }
  .sma-crystal-top{
  flex:none;
  display:flex;
  justify-content:space-between;
  align-items:flex-start;

    gap:16px;
  padding:20px 24px 15px;
  border-bottom:1px solid #c9a96a33
  }
  .sma-crystal-eyebrow{
  color:#c9a96a;
  font:600 8px Montserrat;
  letter-spacing:.2em
  }
  .sma-crystal-top h2{
  margin:7px 0 3px;
  color:#ead7a5;
  font:500 23px Cinzel,Georgia,serif
  }
  .sma-crystal-top p{
  margin:0;
  max-width:650px;
  color:#aeb8c7;
  font:14px/1.35 'Crimson Pro',Georgia,serif
  }
  .sma-crystal-close{
  flex:none;
  width:38px;
  height:38px;
  border:1px solid #c9a96a55;

    background:#ffffff08;
  color:#ead7a5;
  font-size:25px;
  cursor:pointer
  }
  .sma-crystal-body{
  min-height:0;
  overflow:auto;
  overscroll-behavior:contain;
  padding:18px 24px 28px
  }
  .sma-crystal-body .sma-workshop{
  margin:0
  }
  .sma-crystal-body .sma-workshop-title,.sma-crystal-body .sma-workshop-text,
  .sma-crystal-body .sma-workshop-head{
  display:none
  }
  .sma-crystal-body .sma-forge-list{
  grid-template-columns:repeat(2,minmax(0,1fr))
  }
  .sma-crystal-body .sma-recipe{
  padding:14px
  }
  .sma-crystal-body .sma-recipe-desc{
  min-height:0
  }
  .sma-crystal-body .sma-forge-actions{
  position:sticky;
  bottom:0;
  padding:10px;

    margin:12px -4px 0;
  background:#091322ed;
  backdrop-filter:blur(8px);
  z-index:2
  }
  body.sma-crystal-open{
  overflow:hidden
  }
  .sma-fragment-talk{
  min-height:38px;
  margin:10px 0;
  padding:9px 11px;

    border-left:2px solid #c9a96a66;
  background:#c9a96a08;
  color:#cbbd9d;

    font:13px/1.4 'Crimson Pro',Georgia,serif
  }
  .sma-panel button,.sma-crystal-dialog button{
  min-height:38px;
  touch-action:manipulation
  }
  @media(max-width:650px){

    .sma-dock{
  right:10px;
  bottom:10px
  }
    .sma-panel{
  width:calc(100vw - 16px);
  max-height:calc(100dvh - 76px);
  padding:15px 12px 22px!important
  }
    .sma-item{
  grid-template-columns:27px minmax(0,1fr);
  gap:8px;
  padding:9px
  }
    .sma-state{
  grid-column:2;
  text-align:left
  }
    .sma-controls{
  display:grid;
  grid-template-columns:repeat(3,minmax(0,1fr))
  }
    .sma-control{
  padding:9px 4px;
  font-size:8px
  }
    .sma-sort-row{
  align-items:flex-start;
  flex-direction:column
  }
    .sma-sort{
  width:100%;
  max-width:none;
  min-height:40px
  }
    .sma-fragments{
  grid-template-columns:repeat(3,minmax(0,1fr));
  gap:6px
  }
    .sma-fragment{
  min-height:54px;
  padding:8px 3px;
  font-size:12px
  }
    .sma-crystal-backdrop{
  padding:0;
  place-items:stretch
  }
    .sma-crystal-dialog{
  width:100%;
  height:100dvh;
  max-height:100dvh;
  border-left:0;
  border-right:0
  }
    .sma-crystal-top{
  padding:15px 14px 12px
  }
    .sma-crystal-top h2{
  font-size:19px
  }
    .sma-crystal-top p{
  font-size:13px
  }
    .sma-crystal-body{
  padding:12px 12px 24px
  }
    .sma-crystal-body .sma-forge-list{
  grid-template-columns:1fr
  }
    .sma-crystal-body .sma-forge-actions{
  flex-direction:column
  }
    .sma-crystal-body .sma-clear{
  width:100%
  }
    .sma-crystal-body .sma-forge-status{
  align-items:flex-start;
  flex-direction:column
  }
    .sma-cosmetic{
  grid-template-columns:minmax(0,1fr);
  gap:8px
  }
    .sma-cosmetic .sma-equip{
  width:100%
  }

  }
  @media(prefers-reduced-motion:reduce){

    .sma-crystal-backdrop,.sma-open-workshop{
  transition:none
  }

  }

  .sma-atmosphere-canvas{
  position:fixed;
  inset:0;
  z-index:9990;
  width:100%;
  height:100%;

    pointer-events:none;
  overflow:hidden
  }
  body.sma-cosmetic-gongium:before{

    content:"";
  position:fixed;
  inset:0;
  z-index:9989;
  pointer-events:none;

    background:radial-gradient(ellipse at 50% 50%,transparent 25%,#12091d35 100%);

    box-shadow:inset 0 0 110px #16091f55;
  animation:smaGongThreat 8s ease-in-out infinite alternate

  }
  @keyframes smaGongThreat{
  from{
  opacity:.35
  }to{
  opacity:.95
  }
  }
  body.sma-cosmetic-rabarium:before{

    content:"";
  position:fixed;
  inset:auto 0 0;
  height:22vh;
  z-index:9988;
  pointer-events:none;

    background:radial-gradient(ellipse at 50% 100%,#ff8c3320,transparent 72%)

  }
  body.sma-cosmetic-ali-rahalilo:before{

    content:"";
  position:fixed;
  inset:0;
  z-index:9988;
  pointer-events:none;

    background:linear-gradient(115deg,transparent 20%,#7fbaff08 45%,#d3aaff0b 60%,transparent 80%);

    animation:smaWindVeil 13s ease-in-out infinite alternate

  }
  @keyframes smaWindVeil{
  from{
  transform:translateX(-5%)
  }to{
  transform:translateX(5%)
  }
  }

  .sma-crystal-toolbar{
  display:flex;
  align-items:center;
  justify-content:space-between;

    gap:12px;
  margin:0 0 14px;
  padding:0 0 13px;
  border-bottom:1px solid #c9a96a25
  }
  .sma-crystal-filters{
  display:flex;
  flex-wrap:wrap;
  gap:6px
  }
  .sma-crystal-filters button{
  min-height:35px;
  padding:7px 11px;
  border:1px solid #c9a96a33;

    background:#ffffff06;
  color:#aeb8c7;
  font:8px Montserrat;
  letter-spacing:.07em;
  cursor:pointer
  }
  .sma-crystal-filters button.is-active{
  border-color:#d9c28f;
  background:#c9a96a1b;
  color:#f0dfb5
  }
  .sma-crystal-progress{
  color:#a28d62;
  font:8px Montserrat;
  letter-spacing:.1em;
  text-align:right
  }
  .sma-crystal-empty{
  grid-column:1/-1;
  padding:24px;
  text-align:center;
  color:#aeb8c7;

    font:15px 'Crimson Pro',Georgia,serif
  }
  .sma-crystal-body .sma-forge-list{
  margin-top:0
  }
  .sma-crystal-body .sma-recipe{
  display:flex;
  flex-direction:column;
  min-height:0
  }
  .sma-crystal-body .sma-recipe-parts{
  margin-top:auto;
  padding-top:10px
  }
  .sma-crystal-body .sma-recipe-action{
  margin-top:2px;
  min-height:39px
  }
  .sma-crystal-body .sma-recipe-name{
  font-size:13px
  }
  .sma-crystal-body .sma-recipe-kind{
  font-size:8px
  }
  .sma-crystal-body .sma-recipe-state{
  font-size:8px
  }
  .sma-crystal-body .sma-recipe.is-crafted:after{
  content:"";
  height:2px;
  margin-top:9px;

    background:linear-gradient(90deg,#d9c28f,transparent)
  }
  .sma-open-workshop:focus-visible,.sma-crystal-dialog button:focus-visible,
  .sma-panel button:focus-visible{
  outline:2px solid #f2d99b;
  outline-offset:3px
  }
  @media(max-width:650px){

    .sma-crystal-toolbar{
  align-items:stretch;
  flex-direction:column
  }
    .sma-crystal-filters{
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr))
  }
    .sma-crystal-filters button{
  min-height:40px
  }
    .sma-crystal-progress{
  text-align:left
  }

  }

  /* ------------------------------------------------------------
     Variations de lumière propres à chaque transmutation.
     ------------------------------------------------------------ */
  body.sma-cosmetic-rogarium{
  --sma-ambient:#8bc9ff
  }
  body.sma-cosmetic-bretium{
  --sma-ambient:#9ec8ff
  }
  body.sma-cosmetic-linium{
  --sma-ambient:#b9a7ff
  }
  body.sma-cosmetic-rabarium{
  --sma-ambient:#ff9b45
  }
  body.sma-cosmetic-gongium{
  --sma-ambient:#8c54ad
  }
  body.sma-cosmetic-bhenlium{
  --sma-ambient:#9dcab2
  }
  body.sma-cosmetic-ashararna{
  --sma-ambient:#e87542
  }
  body.sma-cosmetic-krackabraham{
  --sma-ambient:#ffb52e
  }
  body.sma-cosmetic-shatri{
  --sma-ambient:#75c8d4
  }
  body.sma-cosmetic-ali-rahalilo{
  --sma-ambient:#b9dcff
  }
  body.sma-cosmetic-grail{
  --sma-ambient:#d7b96f
  }
  body[class*="sma-cosmetic-"] .sma-panel{
  border-color:color-mix(in srgb,var(--sma-ambient) 40%,transparent)
  }
  body[class*="sma-cosmetic-"] .sma-toggle{
  box-shadow:0 0 22px color-mix(in srgb,var(--sma-ambient) 22%,transparent)
  }
  body.sma-cosmetic-rogarium .sma-toggle{
  animation:smaRogPulse 3.2s ease-in-out infinite
  }
  @keyframes smaRogPulse{
  0%,100%{
  box-shadow:0 0 10px #8bc9ff22
  }50%{
  box-shadow:0 0 26px #8bc9ff66
  }
  }
  body.sma-cosmetic-bretium:before{
  content:"";
  position:fixed;
  inset:0;
  z-index:9987;
  pointer-events:none;

    background-image:radial-gradient(#c8e2ff20 .7px,transparent 1px);

    background-size:48px 48px;
  mask-image:linear-gradient(180deg,#000,transparent 80%)
  }
  body.sma-cosmetic-linium:before{
  content:"";
  position:fixed;
  inset:0;
  z-index:9987;
  pointer-events:none;

    background:radial-gradient(ellipse at 50% 0,#a99ae80c,transparent 60%);

    animation:smaLiniumBreath 9s ease-in-out infinite alternate
  }
  @keyframes smaLiniumBreath{
  from{
  opacity:.4
  }to{
  opacity:1
  }
  }
  body.sma-cosmetic-bhenlium:before{
  content:"";
  position:fixed;
  inset:12px;
  z-index:9987;
  pointer-events:none;

    border:1px solid #9dcab21c;
  outline:1px solid #9dcab20b;
  outline-offset:5px
  }
  body.sma-cosmetic-ashararna:before{
  content:"";
  position:fixed;
  inset:auto 0 0;
  height:40vh;
  z-index:9987;

    pointer-events:none;
  background:linear-gradient(0deg,#e8754210,transparent)
  }
  body.sma-cosmetic-krackabraham:before{
  content:"";
  position:fixed;
  inset:0;
  z-index:9987;
  pointer-events:none;

    background:linear-gradient(118deg,transparent 0 49.8%,#ffcf5b0b 50%,transparent 50.2%);

    animation:smaKrackFlash 11s steps(1,end) infinite
  }
  @keyframes smaKrackFlash{
  0%,92%,100%{
  opacity:0
  }93%{
  opacity:1
  }94%{
  opacity:.1
  }95%{
  opacity:.8
  }96%{
  opacity:0
  }
  }
  body.sma-cosmetic-shatri:before{
  content:"";
  position:fixed;
  inset:0;
  z-index:9987;
  pointer-events:none;

    background:repeating-radial-gradient(ellipse at 50% 55%,transparent 0 120px,#75c8d408 121px 122px,transparent 124px 190px)
  }
  body.sma-cosmetic-grail:before{
  content:"";
  position:fixed;
  inset:0;
  z-index:9987;
  pointer-events:none;

    background:radial-gradient(ellipse at 50% 0,#d7b96f0b,transparent 55%)
  }
  @media(prefers-reduced-motion:reduce){

    body.sma-cosmetic-rogarium .sma-toggle,body.sma-cosmetic-linium:before,
    body.sma-cosmetic-ali-rahalilo:before,body.sma-cosmetic-gongium:before,
    body.sma-cosmetic-krackabraham:before{
  animation:none!important
  }

  }

  /* circuit pulse : accents de l'interface, pas seulement des particules. */
  body.sma-cosmetic-rogarium .sma-section {

    text-shadow:0 0 12px #8bc9ff22;

  }
  body.sma-cosmetic-rogarium .sma-control.is-active {

    box-shadow:0 0 13px #8bc9ff22;

  }
  body.sma-cosmetic-rogarium .sma-fragment.is-selected {

    box-shadow:0 0 18px #8bc9ff30;

  }
  body.sma-cosmetic-rogarium .sma-open-workshop {

    border-color:#8bc9ff66;

    background-image:linear-gradient(115deg,#8bc9ff0b,transparent 60%);

  }
  body.sma-cosmetic-rogarium .sma-progress span {

    background:linear-gradient(90deg,#8bc9ff88,#ead7a5);

  }
  body.sma-cosmetic-rogarium .sma-cosmetic.is-active {

    border-color:#8bc9ff99;

    box-shadow:inset 0 0 22px #8bc9ff0c;

  }
  body.sma-cosmetic-rogarium .sma-crystal-dialog {

    border-color:#8bc9ff66;

  }
  body.sma-cosmetic-rogarium .sma-recipe.is-ready {

    box-shadow:inset 0 0 18px #8bc9ff0c;

  }
  body.sma-cosmetic-rogarium .sma-recipe.is-crafted {

    border-color:#8bc9ff77;

  }
  body.sma-cosmetic-rogarium .sma-assemble:not(:disabled) {

    border-color:#8bc9ff88;

  }
  body.sma-cosmetic-rogarium .sma-fragment-talk {

    border-left-color:#8bc9ff99;

  }

  /* archive stars : accents de l'interface, pas seulement des particules. */
  body.sma-cosmetic-bretium .sma-section {

    text-shadow:0 0 12px #9ec8ff22;

  }
  body.sma-cosmetic-bretium .sma-control.is-active {

    box-shadow:0 0 13px #9ec8ff22;

  }
  body.sma-cosmetic-bretium .sma-fragment.is-selected {

    box-shadow:0 0 18px #9ec8ff30;

  }
  body.sma-cosmetic-bretium .sma-open-workshop {

    border-color:#9ec8ff66;

    background-image:linear-gradient(115deg,#9ec8ff0b,transparent 60%);

  }
  body.sma-cosmetic-bretium .sma-progress span {

    background:linear-gradient(90deg,#9ec8ff88,#ead7a5);

  }
  body.sma-cosmetic-bretium .sma-cosmetic.is-active {

    border-color:#9ec8ff99;

    box-shadow:inset 0 0 22px #9ec8ff0c;

  }
  body.sma-cosmetic-bretium .sma-crystal-dialog {

    border-color:#9ec8ff66;

  }
  body.sma-cosmetic-bretium .sma-recipe.is-ready {

    box-shadow:inset 0 0 18px #9ec8ff0c;

  }
  body.sma-cosmetic-bretium .sma-recipe.is-crafted {

    border-color:#9ec8ff77;

  }
  body.sma-cosmetic-bretium .sma-assemble:not(:disabled) {

    border-color:#9ec8ff88;

  }
  body.sma-cosmetic-bretium .sma-fragment-talk {

    border-left-color:#9ec8ff99;

  }

  /* balance veil : accents de l'interface, pas seulement des particules. */
  body.sma-cosmetic-linium .sma-section {

    text-shadow:0 0 12px #b9a7ff22;

  }
  body.sma-cosmetic-linium .sma-control.is-active {

    box-shadow:0 0 13px #b9a7ff22;

  }
  body.sma-cosmetic-linium .sma-fragment.is-selected {

    box-shadow:0 0 18px #b9a7ff30;

  }
  body.sma-cosmetic-linium .sma-open-workshop {

    border-color:#b9a7ff66;

    background-image:linear-gradient(115deg,#b9a7ff0b,transparent 60%);

  }
  body.sma-cosmetic-linium .sma-progress span {

    background:linear-gradient(90deg,#b9a7ff88,#ead7a5);

  }
  body.sma-cosmetic-linium .sma-cosmetic.is-active {

    border-color:#b9a7ff99;

    box-shadow:inset 0 0 22px #b9a7ff0c;

  }
  body.sma-cosmetic-linium .sma-crystal-dialog {

    border-color:#b9a7ff66;

  }
  body.sma-cosmetic-linium .sma-recipe.is-ready {

    box-shadow:inset 0 0 18px #b9a7ff0c;

  }
  body.sma-cosmetic-linium .sma-recipe.is-crafted {

    border-color:#b9a7ff77;

  }
  body.sma-cosmetic-linium .sma-assemble:not(:disabled) {

    border-color:#b9a7ff88;

  }
  body.sma-cosmetic-linium .sma-fragment-talk {

    border-left-color:#b9a7ff99;

  }

  /* celebration sparks : accents de l'interface, pas seulement des particules. */
  body.sma-cosmetic-rabarium .sma-section {

    text-shadow:0 0 12px #ff9b4522;

  }
  body.sma-cosmetic-rabarium .sma-control.is-active {

    box-shadow:0 0 13px #ff9b4522;

  }
  body.sma-cosmetic-rabarium .sma-fragment.is-selected {

    box-shadow:0 0 18px #ff9b4530;

  }
  body.sma-cosmetic-rabarium .sma-open-workshop {

    border-color:#ff9b4566;

    background-image:linear-gradient(115deg,#ff9b450b,transparent 60%);

  }
  body.sma-cosmetic-rabarium .sma-progress span {

    background:linear-gradient(90deg,#ff9b4588,#ead7a5);

  }
  body.sma-cosmetic-rabarium .sma-cosmetic.is-active {

    border-color:#ff9b4599;

    box-shadow:inset 0 0 22px #ff9b450c;

  }
  body.sma-cosmetic-rabarium .sma-crystal-dialog {

    border-color:#ff9b4566;

  }
  body.sma-cosmetic-rabarium .sma-recipe.is-ready {

    box-shadow:inset 0 0 18px #ff9b450c;

  }
  body.sma-cosmetic-rabarium .sma-recipe.is-crafted {

    border-color:#ff9b4577;

  }
  body.sma-cosmetic-rabarium .sma-assemble:not(:disabled) {

    border-color:#ff9b4588;

  }
  body.sma-cosmetic-rabarium .sma-fragment-talk {

    border-left-color:#ff9b4599;

  }

  /* ominous pressure : accents de l'interface, pas seulement des particules. */
  body.sma-cosmetic-gongium .sma-section {

    text-shadow:0 0 12px #8c54ad22;

  }
  body.sma-cosmetic-gongium .sma-control.is-active {

    box-shadow:0 0 13px #8c54ad22;

  }
  body.sma-cosmetic-gongium .sma-fragment.is-selected {

    box-shadow:0 0 18px #8c54ad30;

  }
  body.sma-cosmetic-gongium .sma-open-workshop {

    border-color:#8c54ad66;

    background-image:linear-gradient(115deg,#8c54ad0b,transparent 60%);

  }
  body.sma-cosmetic-gongium .sma-progress span {

    background:linear-gradient(90deg,#8c54ad88,#ead7a5);

  }
  body.sma-cosmetic-gongium .sma-cosmetic.is-active {

    border-color:#8c54ad99;

    box-shadow:inset 0 0 22px #8c54ad0c;

  }
  body.sma-cosmetic-gongium .sma-crystal-dialog {

    border-color:#8c54ad66;

  }
  body.sma-cosmetic-gongium .sma-recipe.is-ready {

    box-shadow:inset 0 0 18px #8c54ad0c;

  }
  body.sma-cosmetic-gongium .sma-recipe.is-crafted {

    border-color:#8c54ad77;

  }
  body.sma-cosmetic-gongium .sma-assemble:not(:disabled) {

    border-color:#8c54ad88;

  }
  body.sma-cosmetic-gongium .sma-fragment-talk {

    border-left-color:#8c54ad99;

  }

  /* protective frame : accents de l'interface, pas seulement des particules. */
  body.sma-cosmetic-bhenlium .sma-section {

    text-shadow:0 0 12px #9dcab222;

  }
  body.sma-cosmetic-bhenlium .sma-control.is-active {

    box-shadow:0 0 13px #9dcab222;

  }
  body.sma-cosmetic-bhenlium .sma-fragment.is-selected {

    box-shadow:0 0 18px #9dcab230;

  }
  body.sma-cosmetic-bhenlium .sma-open-workshop {

    border-color:#9dcab266;

    background-image:linear-gradient(115deg,#9dcab20b,transparent 60%);

  }
  body.sma-cosmetic-bhenlium .sma-progress span {

    background:linear-gradient(90deg,#9dcab288,#ead7a5);

  }
  body.sma-cosmetic-bhenlium .sma-cosmetic.is-active {

    border-color:#9dcab299;

    box-shadow:inset 0 0 22px #9dcab20c;

  }
  body.sma-cosmetic-bhenlium .sma-crystal-dialog {

    border-color:#9dcab266;

  }
  body.sma-cosmetic-bhenlium .sma-recipe.is-ready {

    box-shadow:inset 0 0 18px #9dcab20c;

  }
  body.sma-cosmetic-bhenlium .sma-recipe.is-crafted {

    border-color:#9dcab277;

  }
  body.sma-cosmetic-bhenlium .sma-assemble:not(:disabled) {

    border-color:#9dcab288;

  }
  body.sma-cosmetic-bhenlium .sma-fragment-talk {

    border-left-color:#9dcab299;

  }

  /* rising embers : accents de l'interface, pas seulement des particules. */
  body.sma-cosmetic-ashararna .sma-section {

    text-shadow:0 0 12px #e8754222;

  }
  body.sma-cosmetic-ashararna .sma-control.is-active {

    box-shadow:0 0 13px #e8754222;

  }
  body.sma-cosmetic-ashararna .sma-fragment.is-selected {

    box-shadow:0 0 18px #e8754230;

  }
  body.sma-cosmetic-ashararna .sma-open-workshop {

    border-color:#e8754266;

    background-image:linear-gradient(115deg,#e875420b,transparent 60%);

  }
  body.sma-cosmetic-ashararna .sma-progress span {

    background:linear-gradient(90deg,#e8754288,#ead7a5);

  }
  body.sma-cosmetic-ashararna .sma-cosmetic.is-active {

    border-color:#e8754299;

    box-shadow:inset 0 0 22px #e875420c;

  }
  body.sma-cosmetic-ashararna .sma-crystal-dialog {

    border-color:#e8754266;

  }
  body.sma-cosmetic-ashararna .sma-recipe.is-ready {

    box-shadow:inset 0 0 18px #e875420c;

  }
  body.sma-cosmetic-ashararna .sma-recipe.is-crafted {

    border-color:#e8754277;

  }
  body.sma-cosmetic-ashararna .sma-assemble:not(:disabled) {

    border-color:#e8754288;

  }
  body.sma-cosmetic-ashararna .sma-fragment-talk {

    border-left-color:#e8754299;

  }

  /* invention flash : accents de l'interface, pas seulement des particules. */
  body.sma-cosmetic-krackabraham .sma-section {

    text-shadow:0 0 12px #ffb52e22;

  }
  body.sma-cosmetic-krackabraham .sma-control.is-active {

    box-shadow:0 0 13px #ffb52e22;

  }
  body.sma-cosmetic-krackabraham .sma-fragment.is-selected {

    box-shadow:0 0 18px #ffb52e30;

  }
  body.sma-cosmetic-krackabraham .sma-open-workshop {

    border-color:#ffb52e66;

    background-image:linear-gradient(115deg,#ffb52e0b,transparent 60%);

  }
  body.sma-cosmetic-krackabraham .sma-progress span {

    background:linear-gradient(90deg,#ffb52e88,#ead7a5);

  }
  body.sma-cosmetic-krackabraham .sma-cosmetic.is-active {

    border-color:#ffb52e99;

    box-shadow:inset 0 0 22px #ffb52e0c;

  }
  body.sma-cosmetic-krackabraham .sma-crystal-dialog {

    border-color:#ffb52e66;

  }
  body.sma-cosmetic-krackabraham .sma-recipe.is-ready {

    box-shadow:inset 0 0 18px #ffb52e0c;

  }
  body.sma-cosmetic-krackabraham .sma-recipe.is-crafted {

    border-color:#ffb52e77;

  }
  body.sma-cosmetic-krackabraham .sma-assemble:not(:disabled) {

    border-color:#ffb52e88;

  }
  body.sma-cosmetic-krackabraham .sma-fragment-talk {

    border-left-color:#ffb52e99;

  }

  /* resonance : accents de l'interface, pas seulement des particules. */
  body.sma-cosmetic-shatri .sma-section {

    text-shadow:0 0 12px #75c8d422;

  }
  body.sma-cosmetic-shatri .sma-control.is-active {

    box-shadow:0 0 13px #75c8d422;

  }
  body.sma-cosmetic-shatri .sma-fragment.is-selected {

    box-shadow:0 0 18px #75c8d430;

  }
  body.sma-cosmetic-shatri .sma-open-workshop {

    border-color:#75c8d466;

    background-image:linear-gradient(115deg,#75c8d40b,transparent 60%);

  }
  body.sma-cosmetic-shatri .sma-progress span {

    background:linear-gradient(90deg,#75c8d488,#ead7a5);

  }
  body.sma-cosmetic-shatri .sma-cosmetic.is-active {

    border-color:#75c8d499;

    box-shadow:inset 0 0 22px #75c8d40c;

  }
  body.sma-cosmetic-shatri .sma-crystal-dialog {

    border-color:#75c8d466;

  }
  body.sma-cosmetic-shatri .sma-recipe.is-ready {

    box-shadow:inset 0 0 18px #75c8d40c;

  }
  body.sma-cosmetic-shatri .sma-recipe.is-crafted {

    border-color:#75c8d477;

  }
  body.sma-cosmetic-shatri .sma-assemble:not(:disabled) {

    border-color:#75c8d488;

  }
  body.sma-cosmetic-shatri .sma-fragment-talk {

    border-left-color:#75c8d499;

  }

  /* moving air : accents de l'interface, pas seulement des particules. */
  body.sma-cosmetic-ali-rahalilo .sma-section {

    text-shadow:0 0 12px #b9dcff22;

  }
  body.sma-cosmetic-ali-rahalilo .sma-control.is-active {

    box-shadow:0 0 13px #b9dcff22;

  }
  body.sma-cosmetic-ali-rahalilo .sma-fragment.is-selected {

    box-shadow:0 0 18px #b9dcff30;

  }
  body.sma-cosmetic-ali-rahalilo .sma-open-workshop {

    border-color:#b9dcff66;

    background-image:linear-gradient(115deg,#b9dcff0b,transparent 60%);

  }
  body.sma-cosmetic-ali-rahalilo .sma-progress span {

    background:linear-gradient(90deg,#b9dcff88,#ead7a5);

  }
  body.sma-cosmetic-ali-rahalilo .sma-cosmetic.is-active {

    border-color:#b9dcff99;

    box-shadow:inset 0 0 22px #b9dcff0c;

  }
  body.sma-cosmetic-ali-rahalilo .sma-crystal-dialog {

    border-color:#b9dcff66;

  }
  body.sma-cosmetic-ali-rahalilo .sma-recipe.is-ready {

    box-shadow:inset 0 0 18px #b9dcff0c;

  }
  body.sma-cosmetic-ali-rahalilo .sma-recipe.is-crafted {

    border-color:#b9dcff77;

  }
  body.sma-cosmetic-ali-rahalilo .sma-assemble:not(:disabled) {

    border-color:#b9dcff88;

  }
  body.sma-cosmetic-ali-rahalilo .sma-fragment-talk {

    border-left-color:#b9dcff99;

  }

  /* ancient seal : accents de l'interface, pas seulement des particules. */
  body.sma-cosmetic-grail .sma-section {

    text-shadow:0 0 12px #d7b96f22;

  }
  body.sma-cosmetic-grail .sma-control.is-active {

    box-shadow:0 0 13px #d7b96f22;

  }
  body.sma-cosmetic-grail .sma-fragment.is-selected {

    box-shadow:0 0 18px #d7b96f30;

  }
  body.sma-cosmetic-grail .sma-open-workshop {

    border-color:#d7b96f66;

    background-image:linear-gradient(115deg,#d7b96f0b,transparent 60%);

  }
  body.sma-cosmetic-grail .sma-progress span {

    background:linear-gradient(90deg,#d7b96f88,#ead7a5);

  }
  body.sma-cosmetic-grail .sma-cosmetic.is-active {

    border-color:#d7b96f99;

    box-shadow:inset 0 0 22px #d7b96f0c;

  }
  body.sma-cosmetic-grail .sma-crystal-dialog {

    border-color:#d7b96f66;

  }
  body.sma-cosmetic-grail .sma-recipe.is-ready {

    box-shadow:inset 0 0 18px #d7b96f0c;

  }
  body.sma-cosmetic-grail .sma-recipe.is-crafted {

    border-color:#d7b96f77;

  }
  body.sma-cosmetic-grail .sma-assemble:not(:disabled) {

    border-color:#d7b96f88;

  }
  body.sma-cosmetic-grail .sma-fragment-talk {

    border-left-color:#d7b96f99;

  }

  /* Transitions de l'interface : lentes, nettes, sans secousses. */
  .sma-item,
  .sma-recipe,
  .sma-cosmetic,
  .sma-control,
  .sma-sort,
  .sma-fragment,
  .sma-assemble,
  .sma-clear,
  .sma-equip {

    -webkit-tap-highlight-color:transparent;

  }
  .sma-item,
  .sma-recipe,
  .sma-cosmetic {

    transition:border-color .22s ease,background .22s ease,box-shadow .22s ease;

  }
  .sma-fragment:active:not(:disabled),
  .sma-control:active,
  .sma-equip:active,
  .sma-recipe-action:active:not(:disabled) {

    transform:scale(.975);

  }
  .sma-fragment:focus-visible,
  .sma-control:focus-visible,
  .sma-sort:focus-visible,
  .sma-recipe-action:focus-visible,
  .sma-recipe-name:focus-visible,
  .sma-equip:focus-visible,
  .sma-assemble:focus-visible,
  .sma-clear:focus-visible {

    outline:2px solid #ead7a5;

    outline-offset:3px;

  }
  .sma-crystal-dialog,
  .sma-panel {

    scrollbar-color:#806c46 #081120;

    scrollbar-width:thin;

  }
  .sma-crystal-dialog ::-webkit-scrollbar,
  .sma-panel ::-webkit-scrollbar {

    width:7px;

    height:7px;

  }
  .sma-crystal-dialog ::-webkit-scrollbar-track,
  .sma-panel ::-webkit-scrollbar-track {

    background:#081120;

  }
  .sma-crystal-dialog ::-webkit-scrollbar-thumb,
  .sma-panel ::-webkit-scrollbar-thumb {

    background:#806c46;

    border:2px solid #081120;

  }
  .sma-crystal-dialog ::-webkit-scrollbar-thumb:hover,
  .sma-panel ::-webkit-scrollbar-thumb:hover {

    background:#c9a96a;

  }
  .sma-crystal-body .sma-recipe-parts {

    gap:5px;

  }
  .sma-crystal-body .sma-recipe-part {

    line-height:1.3;

  }
  .sma-crystal-body .sma-recipe-part:not(.is-missing) {

    background:#c9a96a0b;

  }
  .sma-crystal-body .sma-recipe-part.is-missing {

    background:#9c62640a;

  }
  .sma-crystal-body .sma-recipe-action:disabled {

    opacity:.5;

  }
  .sma-crystal-body .sma-recipe-action:not(:disabled):hover {

    color:#fff0c9;

  }
  .sma-crystal-body .sma-recipe-name {

    overflow-wrap:anywhere;

  }
  .sma-crystal-body .sma-recipe-desc {

    overflow-wrap:anywhere;

  }
  .sma-crystal-body .sma-forge-list {

    align-items:stretch;

  }
  .sma-crystal-body .sma-forge-status strong {

    font-size:9px;

  }
  .sma-crystal-body .sma-result {

    margin-bottom:14px;

  }
  .sma-crystal-body .sma-result h4 {

    line-height:1.4;

  }
  .sma-crystal-body .sma-result p {

    overflow-wrap:anywhere;

  }
  .sma-crystal-body .sma-result strong {

    color:#ead7a5;

  }
  .sma-crystal-body .sma-forge-actions button {

    min-height:43px;

  }
  .sma-crystal-body .sma-assemble {

    font-weight:600;

  }
  .sma-crystal-body .sma-clear {

    white-space:normal;

  }
  .sma-crystal-body .sma-forge-list:empty:after {

    content:"";

    display:block;

    height:1px;

    background:#c9a96a22;

  }
  .sma-crystal-body .sma-recipe-top {

    min-height:18px;

  }
  .sma-crystal-body .sma-recipe-kind {

    line-height:1.4;

  }
  .sma-crystal-body .sma-recipe-state {

    line-height:1.4;

  }
  .sma-crystal-body .sma-recipe-parts .sma-recipe-part {

    white-space:nowrap;

  }
  .sma-crystal-body .sma-recipe-action {

    letter-spacing:.06em;

  }
  .sma-crystal-body .sma-recipe.is-ready .sma-recipe-state {

    color:#d9c28f;

  }
  .sma-crystal-body .sma-recipe.is-crafted .sma-recipe-state {

    color:#ead7a5;

  }
  .sma-crystal-body .sma-recipe:not(.is-ready):not(.is-crafted) .sma-recipe-state {

    color:#a77c7c;

  }
  .sma-crystal-body .sma-recipe.is-crafted .sma-recipe-name {

    color:#f0dfb5;

  }
  .sma-crystal-body .sma-recipe.is-crafted .sma-recipe-name:after {

    content:"";

    display:inline-block;

    width:5px;

    height:5px;

    margin-left:6px;

    border-radius:50%;

    background:#d9c28f;

    vertical-align:middle;

  }
  .sma-crystal-body .sma-recipe.is-ready .sma-recipe-name:hover {

    text-decoration-thickness:1px;

  }
  .sma-crystal-top h2 {

    overflow-wrap:anywhere;

  }
  .sma-crystal-top p {

    max-width:68ch;

  }
  .sma-crystal-close:hover {

    color:#fff0c9;

    border-color:#ead7a5;

    background:#c9a96a15;

  }
  .sma-crystal-close:active {

    transform:scale(.94);

  }
  .sma-open-workshop:active {

    transform:scale(.99);

  }
  .sma-open-workshop small {

    max-width:68ch;

  }
  .sma-open-workshop-arrow {

    color:#c9a96a;

    transition:transform .2s;

  }
  .sma-open-workshop:hover .sma-open-workshop-arrow {

    transform:translate(2px,-2px);

  }
  .sma-crystal-backdrop.is-open .sma-crystal-dialog {

    animation:smaCrystalEnter .28s cubic-bezier(.2,.75,.25,1) both;

  }
  @keyframes smaCrystalEnter {

    from {
  opacity:0;
  transform:translateY(12px) scale(.99)
  }
    to {
  opacity:1;
  transform:translateY(0) scale(1)
  }

  }
  @media(max-width:420px) {

    .sma-toggle {

      width:45px;

      height:45px;

  }
    .sma-count {

      font-size:8px;

  }
    .sma-title {

      font-size:23px;

  }
    .sma-progress-label {

      font-size:8px;

  }
    .sma-fragment {

      min-height:51px;

  }
    .sma-fragment small {

      font-size:6px;

  }
    .sma-open-workshop {

      grid-template-columns:36px minmax(0,1fr) 16px;

      gap:9px;

      padding:11px;

  }
    .sma-open-workshop-mark {

      width:35px;

      height:35px;

      font-size:20px;

  }
    .sma-open-workshop strong {

      font-size:12px;

  }
    .sma-open-workshop small {

      font-size:11px;

  }
    .sma-crystal-top h2 {

      font-size:18px;

  }
    .sma-crystal-filters button {

      font-size:7px;

      padding:7px 5px;

  }

  }
  @media(min-width:651px) and (max-height:700px) {

    .sma-crystal-dialog {

      height:calc(100dvh - 18px);

  }
    .sma-crystal-top {

      padding-top:12px;

      padding-bottom:10px;

  }
    .sma-crystal-body {

      padding-top:12px;

  }
    .sma-crystal-body .sma-recipe {

      padding:10px;

  }

  }
  @media(hover:none) {

    .sma-open-workshop:hover {

      transform:none;

      box-shadow:none;

  }
    .sma-fragment:hover:not(:disabled) {

      transform:none;

  }
    .sma-control:hover {

      background:#ffffff08;

  }

  }
  @media(prefers-reduced-motion:reduce) {

    .sma-crystal-backdrop.is-open .sma-crystal-dialog {

      animation:none;

  }
    .sma-item,
    .sma-recipe,
    .sma-cosmetic,
    .sma-control,
    .sma-fragment,
    .sma-assemble,
    .sma-clear,
    .sma-equip {

      transition:none;

  }

  }

  /* Le registre reste volontairement petit : c'est un livre, pas un tableau de bord. */
  .sma-panel{

    width:min(390px,calc(100vw - 24px));

    max-height:min(72vh,680px);

    padding:16px;

    border-radius:3px 14px 3px 14px;

    box-shadow:0 18px 55px #000a, inset 0 0 0 1px #c9a96a12;

  }
  .sma-panel .sma-title{
  font-size:19px
  }
  .sma-panel .sma-progress{
  margin:12px 0 6px
  }
  .sma-panel .sma-controls{
  margin:12px 0 9px
  }
  .sma-panel .sma-item{
  padding:8px;
  gap:8px;
  grid-template-columns:27px 1fr auto
  }
  .sma-panel .sma-icon{
  width:25px;
  height:25px
  }
  .sma-panel .sma-name{
  font-size:10px
  }
  .sma-panel .sma-desc{
  font-size:12px
  }
  .sma-panel .sma-obtained{
  font-size:11px
  }
  .sma-panel .sma-open-workshop{

    display:flex;
  align-items:center;
  gap:10px;
  width:100%;

    margin-top:14px;
  padding:10px 11px;
  text-align:left;

    border:1px solid #c9a96a66;
  border-radius:2px 10px 2px 10px;

    background:linear-gradient(110deg,#c9a96a17,#ffffff04);

    color:#ead7a5;
  cursor:pointer;
  transition:.2s;

  }
  .sma-panel .sma-open-workshop:hover{

    border-color:#ead7a5;
  transform:translateY(-2px);

    box-shadow:0 8px 24px #c9a96a18;

  }
  .sma-open-workshop-mark{
  font:24px Cinzel;
  color:#ead7a5
  }
  .sma-open-workshop strong{
  display:block;
  font:11px Cinzel;
  letter-spacing:.08em
  }
  .sma-open-workshop small{
  display:block;
  margin-top:3px;
  color:#9eabba;
  font:12px 'Crimson Pro',Georgia,serif
  }
  .sma-open-workshop-arrow{
  margin-left:auto;
  color:#c9a96a;
  font-size:18px
  }
  .sma-panel .sma-hint{
  margin:9px 0 0;
  font-size:10px
  }

  /* Table d'assemblage : l'arbre est le coeur de la Cristalothèque. */
  .sma-crystal-dialog{

    width:min(1180px,calc(100vw - 28px));

    height:min(900px,calc(100dvh - 34px));

    max-height:calc(100dvh - 34px);

    border:1px solid #c9a96a88;

    border-radius:4px 18px 4px 18px;

    background:
      radial-gradient(ellipse at 50% 0%,#d7b96f16,transparent 48%),
      radial-gradient(ellipse at 80% 70%,#234c6540,transparent 55%),
      linear-gradient(145deg,#101e34,#050b16 78%);

    box-shadow:0 28px 100px #000d,0 0 55px #c9a96a12;

  }
  .sma-crystal-top{
  padding:20px 24px 14px;
  border-bottom:1px solid #c9a96a25
  }
  .sma-crystal-top h2{
  font-size:23px;
  letter-spacing:.08em
  }
  .sma-crystal-top p{
  max-width:700px
  }
  .sma-crystal-body{
  padding:16px 22px 24px
  }
  .sma-crystal-toolbar{
  margin-bottom:8px
  }
  .sma-crystal-progress{
  font:9px Montserrat;
  letter-spacing:.15em;
  color:#d9c28f
  }
  .sma-tree-intro{

    max-width:900px;
  margin:4px auto 17px;
  text-align:center;

    color:#b6c1ce;
  font:15px/1.45 'Crimson Pro',Georgia,serif;

  }
  .sma-tree-layout{

    display:grid;
  grid-template-columns:minmax(0,1fr) 245px;
  gap:18px;

    align-items:start;

  }
  .sma-tree-board-wrap{

    position:relative;
  isolation:isolate;
  min-height:450px;
  padding:17px 14px;

    border:1px solid #c9a96a2c;

    background:
      radial-gradient(ellipse at 50% 50%,#c9a96a0c,transparent 65%),
      linear-gradient(180deg,#0c1a2caa,#07101cdd);

    overflow:hidden;

  }
  .sma-tree-board-wrap:before,.sma-tree-board-wrap:after{

    content:"";
  position:absolute;
  pointer-events:none;
  z-index:-1;

    left:50%;
  top:0;
  bottom:0;
  width:1px;

    background:linear-gradient(transparent,#c9a96a55 12%,#c9a96a22 85%,transparent);

  }
  .sma-tree-board-wrap:after{

    left:calc(50% - 5px);
  width:11px;
  opacity:.12;

    background:linear-gradient(90deg,transparent,#c9a96a,transparent);

    filter:blur(5px);

  }
  .sma-tree-board{

    position:relative;
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));

    gap:12px;
  z-index:1;

  }
  .sma-tree-branch{

    position:relative;
  min-width:0;
  padding:12px;

    border:1px solid #c9a96a35;

    background:linear-gradient(145deg,#14243aee,#081322f2);

    box-shadow:0 7px 18px #0004;

    transition:border-color .25s,background .25s,box-shadow .25s;

  }
  .sma-tree-branch:before{

    content:"";
  position:absolute;
  top:22px;
  width:18px;
  height:1px;

    background:#c9a96a55;

  }
  .sma-tree-branch:nth-child(odd):before{
  right:-19px
  }
  .sma-tree-branch:nth-child(even):before{
  left:-19px
  }
  .sma-tree-branch.is-sleeping{
  opacity:.45;
  filter:saturate(.45)
  }
  .sma-tree-branch.is-awake{
  border-color:#c9a96a77;
  box-shadow:0 0 20px #c9a96a0b
  }
  .sma-tree-branch.is-crafted{

    border-color:#e5d19b;
  background:linear-gradient(145deg,#3c3425aa,#101b2b);

    box-shadow:0 0 24px #d7b96f1c,inset 0 0 24px #d7b96f0b;

  }
  .sma-tree-branch-head{
  display:flex;
  align-items:center;
  gap:9px;
  margin-bottom:11px
  }
  .sma-tree-branch-rune{

    flex:0 0 29px;
  width:29px;
  height:29px;
  display:grid;
  place-items:center;

    border:1px solid #c9a96a55;
  color:#d9c28f;
  font:19px Cinzel;

    background:#c9a96a0c;

  }
  .sma-tree-branch-copy{
  min-width:0;
  flex:1
  }
  .sma-tree-branch-copy small{
  display:block;
  color:#9d8c67;
  font:7px Montserrat;
  letter-spacing:.14em
  }
  .sma-tree-branch-copy strong{

    display:block;
  margin-top:4px;
  color:#ead7a5;

    font:11px Cinzel,Georgia,serif;
  overflow-wrap:anywhere;

  }
  .sma-tree-branch-progress{
  color:#bba879;
  font:9px Montserrat
  }
  .sma-tree-sockets{
  display:flex;
  flex-wrap:wrap;
  align-items:center;
  gap:6px
  }
  .sma-tree-socket{

    position:relative;
  min-width:62px;
  min-height:59px;
  flex:1 1 62px;

    display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  gap:3px;

    padding:6px 4px;
  border:1px dashed #8e9aa84a;

    background:#02081366;
  color:#8392a5;
  text-align:center;

    transition:.18s;

  }
  .sma-tree-socket:after{

    content:"";
  position:absolute;
  right:-7px;
  top:50%;
  width:7px;
  height:1px;

    background:#c9a96a38;

  }
  .sma-tree-socket:last-child:after{
  display:none
  }
  .sma-tree-socket.is-open{
  border-color:#c9a96a77;
  background:#c9a96a09;
  color:#c9b98f
  }
  .sma-tree-socket.is-target{

    border-style:solid;
  border-color:#fff0b8;
  background:#d9c28f22;

    box-shadow:0 0 20px #ead7a544;
  transform:scale(1.04);

  }
  .sma-tree-socket.is-filled{

    border-style:solid;
  border-color:#e2d09a;
  background:
      radial-gradient(circle at 50% 35%,#ead7a52b,transparent 70%),#c9a96a0d;

    color:#f1dfae;
  box-shadow:inset 0 0 14px #e7d19c12,0 0 12px #c9a96a12;

  }
  .sma-tree-socket-number{
  font:10px Cinzel;
  color:#bba879
  }
  .sma-tree-socket small{
  font:6px Montserrat;
  letter-spacing:.08em
  }
  .sma-tree-socket strong{
  font:9px Cinzel;
  color:#f0dfb5;
  overflow-wrap:anywhere
  }
  .sma-tree-socket-crystal{
  font-size:16px;
  color:#fff0bd;
  text-shadow:0 0 12px #ead7a5
  }
  .sma-tree-branch-note{

    margin:9px 0 0;
  color:#8f9dad;
  font:11px 'Crimson Pro',Georgia,serif;

  }
  .sma-tree-shelf-wrap{

    position:sticky;
  top:0;
  padding:14px;
  border:1px solid #c9a96a3b;

    background:linear-gradient(160deg,#17263a,#091321);

  }
  .sma-tree-shelf-wrap .sma-section{
  margin:0 0 8px
  }
  .sma-tree-drag-hint{
  margin:0 0 11px;
  color:#93a1b2;
  font:12px/1.35 'Crimson Pro',Georgia,serif
  }
  .sma-fragments-shelf{
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  gap:7px
  }
  .sma-tree-fragment{

    min-width:0;
  min-height:65px;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;

    gap:2px;
  padding:7px 5px;
  border:1px solid #c9a96a55;

    background:linear-gradient(145deg,#c9a96a19,#ffffff04);

    color:#ead7a5;
  cursor:grab;
  touch-action:none;
  user-select:none;

    transition:transform .15s,border-color .15s,box-shadow .15s;

  }
  .sma-tree-fragment:active{
  cursor:grabbing
  }
  .sma-tree-fragment:hover{
  border-color:#f0dca7;
  box-shadow:0 0 16px #c9a96a20;
  transform:translateY(-2px)
  }
  .sma-tree-fragment.is-dragging{
  opacity:.24
  }
  .sma-tree-fragment-glyph{
  font:18px Cinzel;
  text-shadow:0 0 12px #ead7a5
  }
  .sma-tree-fragment strong{
  font:11px Cinzel;
  overflow-wrap:anywhere
  }
  .sma-tree-fragment small{
  font:6px Montserrat;
  letter-spacing:.14em;
  color:#9c8b66
  }
  .sma-tree-empty{
  grid-column:1/-1;
  color:#8795a6;
  text-align:center;
  font:13px 'Crimson Pro',Georgia,serif
  }
  .sma-fragment-talk{

    margin-top:12px;
  padding:10px;
  border-left:2px solid #c9a96a77;

    background:#c9a96a0a;
  color:#b9c2ce;
  font:13px/1.4 'Crimson Pro',Georgia,serif;

  }
  .sma-drag-ghost{

    position:fixed;
  z-index:100000;
  left:0;
  top:0;
  pointer-events:none;

    transform:translate(-50%,-50%) scale(1.08);
  opacity:.96;

    border-color:#fff0b8!important;
  box-shadow:0 0 28px #ead7a566!important;

  }
  .sma-tree-result{

    display:none;
  align-items:center;
  gap:14px;
  margin:17px 0 10px;
  padding:14px;

    border:1px solid #e2cf98;
  background:
      radial-gradient(circle at 18% 50%,#e5ce8b24,transparent 40%),#c9a96a0b;

    box-shadow:0 0 28px #c9a96a13;

  }
  .sma-tree-result.is-visible{
  display:flex;
  animation:smaReveal .65s ease both
  }
  .sma-tree-result-seal{

    flex:0 0 48px;
  width:48px;
  height:48px;
  display:grid;
  place-items:center;

    border:1px solid #e5d19b;
  border-radius:50%;
  color:#fff0bd;

    font:29px Cinzel;
  text-shadow:0 0 18px #ead7a5;

    box-shadow:0 0 20px #d7b96f33,inset 0 0 16px #d7b96f22;

    animation:smaCrystalPulse 2.8s ease-in-out infinite;

  }
  .sma-tree-result small{
  display:block;
  color:#c9a96a;
  font:8px Montserrat;
  letter-spacing:.16em
  }
  .sma-tree-result strong{
  display:block;
  margin:5px 0;
  color:#f0dfb5;
  font:17px Cinzel
  }
  .sma-tree-result p{
  margin:4px 0;
  color:#b7c2ce;
  font:14px/1.4 'Crimson Pro',Georgia,serif
  }
  .sma-tree-result span{
  color:#c9b98f;
  font:9px Montserrat
  }
  .sma-crystal-cosmetics{
  margin-top:18px;
  padding-top:14px;
  border-top:1px solid #c9a96a29
  }
  .sma-crystal-cosmetics>.sma-section{
  margin:0 0 10px
  }
  @keyframes smaCrystalPulse{

    0%,100%{
  transform:scale(.96);
  box-shadow:0 0 14px #d7b96f22,inset 0 0 12px #d7b96f15
  }
    50%{
  transform:scale(1.06);
  box-shadow:0 0 30px #f0dfb566,inset 0 0 20px #d7b96f35
  }

  }

  /* Signatures des cosmétiques : chaque cristal transforme aussi l'interface. */
  body.sma-cosmetic-ashararna .sma-crystal-dialog,
  body.sma-cosmetic-ashararna .sma-panel{

    border-color:#65d6ee99;

    background-image:radial-gradient(ellipse at 50% 0%,#55cde833,transparent 55%),linear-gradient(150deg,#0d2c43f7,#06121ffb);

  }
  body.sma-cosmetic-ashararna .sma-tree-branch.is-crafted,
  body.sma-cosmetic-ashararna .sma-tree-socket.is-filled{

    border-color:#8deeff;
  box-shadow:0 0 22px #55cde833,inset 0 0 18px #55cde822;

  }
  body.sma-cosmetic-shatri .sma-crystal-dialog,
  body.sma-cosmetic-shatri .sma-panel{

    border-color:#c6a77b99;

    background-image:radial-gradient(ellipse at 50% 100%,#8c674533,transparent 55%),linear-gradient(150deg,#2a2119f7,#0c1018fb);

  }
  body.sma-cosmetic-shatri .sma-tree-branch.is-crafted{

    border-color:#e2c49a;
  box-shadow:inset 0 0 25px #c6a77b1c,0 0 20px #c6a77b22;

  }
  body.sma-cosmetic-rabarium .sma-tree-result-seal{
  animation:smaCrystalPulse .9s ease-in-out infinite
  }
  body.sma-cosmetic-gongium .sma-crystal-dialog{

    box-shadow:0 0 0 2px #321c48,0 25px 100px #000f,0 0 55px #8f54b833;

  }
  body.sma-cosmetic-gongium .sma-tree-branch.is-awake{

    border-color:#8f62ae;
  box-shadow:inset 0 0 25px #633b7b22;

  }
  body.sma-cosmetic-krackabraham .sma-tree-result-seal{

    animation:smaCrystalPulse .7s ease-in-out infinite;

    box-shadow:0 0 35px #ffca4b88;

  }
  body.sma-cosmetic-bretium .sma-tree-branch{
  background-image:linear-gradient(145deg,#162c49ee,#091525f2)
  }
  body.sma-cosmetic-linium .sma-tree-branch.is-awake{
  box-shadow:0 0 24px #b99aff20,inset 0 0 20px #b99aff12
  }
  body.sma-cosmetic-rogarium .sma-tree-socket.is-open{
  border-style:solid;
  box-shadow:inset 0 0 10px #8bc9ff22
  }
  body.sma-cosmetic-bhenlium .sma-tree-board-wrap{
  border-color:#9dcab288;
  box-shadow:inset 0 0 25px #9dcab222
  }
  body.sma-cosmetic-ali-rahalilo .sma-crystal-dialog{
  background-image:radial-gradient(ellipse at 15% 20%,#5c8cc833,transparent 40%),radial-gradient(ellipse at 85% 80%,#9a79c833,transparent 45%),linear-gradient(145deg,#101e34,#050b16 78%)
  }
  body.sma-cosmetic-grail .sma-tree-result{
  border-color:#f1dfae;
  box-shadow:0 0 35px #ead7a533
  }

  @media(max-width:760px){

    .sma-panel{
  width:min(370px,calc(100vw - 20px));
  max-height:min(76vh,680px);
  padding:13px
  }
    .sma-tree-layout{
  grid-template-columns:1fr
  }
    .sma-tree-shelf-wrap{
  position:relative;
  order:-1
  }
    .sma-fragments-shelf{
  grid-template-columns:repeat(4,minmax(0,1fr))
  }
    .sma-tree-board{
  grid-template-columns:1fr
  }
    .sma-tree-board-wrap{
  min-height:0;
  padding:12px 9px
  }
    .sma-tree-branch:nth-child(odd):before,.sma-tree-branch:nth-child(even):before{

      left:50%;
  right:auto;
  top:-13px;
  width:1px;
  height:13px;

  }
    .sma-tree-branch:first-child:before{
  display:none
  }
    .sma-crystal-dialog{
  width:calc(100vw - 12px);
  height:calc(100dvh - 12px);
  max-height:calc(100dvh - 12px)
  }
    .sma-crystal-top{
  padding:14px 14px 10px
  }
    .sma-crystal-top h2{
  font-size:19px
  }
    .sma-crystal-body{
  padding:12px 12px 18px
  }
    .sma-tree-intro{
  font-size:13px;
  margin-bottom:12px
  }
    .sma-tree-fragment{
  min-height:57px
  }
    .sma-tree-socket{
  min-width:54px;
  min-height:54px
  }
    .sma-tree-result{
  padding:10px
  }
    .sma-tree-result-seal{
  width:40px;
  height:40px;
  flex-basis:40px;
  font-size:24px
  }

  }
  @media(max-width:390px){

    .sma-fragments-shelf{
  grid-template-columns:repeat(3,minmax(0,1fr))
  }
    .sma-tree-branch{
  padding:9px
  }
    .sma-tree-socket{
  min-width:48px;
  flex-basis:48px
  }
    .sma-panel .sma-item{
  grid-template-columns:24px 1fr
  }
    .sma-panel .sma-state{
  grid-column:2;
  text-align:left
  }

  }
  @media(prefers-reduced-motion:reduce){

    .sma-tree-result-seal{
  animation:none!important
  }
    .sma-tree-branch,.sma-tree-socket,.sma-tree-fragment{
  transition:none
  }

  }

  /* ============================================================
     ULTRA MAX — REGISTRE FLOTTANT + ARBRE DE RÉSONANCE
     Ces règles remplacent volontairement les anciens styles plein écran.
     ============================================================ */
  .sma-dock{

    position:fixed!important;

    right:20px!important;

    bottom:18px!important;

    z-index:10010!important;

    width:auto!important;

    height:auto!important;

    pointer-events:none!important;

  }
  .sma-toggle{

    position:relative!important;

    z-index:10012!important;

    width:54px!important;

    height:54px!important;

    border:1px solid #d8bd7c!important;

    border-radius:50%!important;

    background:radial-gradient(circle at 35% 25%,#304765,#091322 72%)!important;

    color:#f2dfae!important;

    box-shadow:0 0 0 4px #c9a96a12,0 9px 34px #000b,0 0 28px #d9b76b20!important;

    pointer-events:auto!important;

  }
  .sma-toggle:before{

    content:"";

    position:absolute;

    inset:-5px;

    border:1px solid #c9a96a42;

    border-radius:50%;

    animation:smaBookHalo 5s ease-in-out infinite;

    pointer-events:none;

  }
  @keyframes smaBookHalo{
  0%,100%{
  transform:scale(.96);
  opacity:.35
  }50%{
  transform:scale(1.08);
  opacity:.9
  }
  }
  .sma-panel{

    position:fixed!important;

    inset:auto 20px 84px auto!important;

    width:min(470px,calc(100vw - 28px))!important;

    height:auto!important;

    max-height:min(76dvh,760px)!important;

    min-height:0!important;

    overflow-x:hidden!important;

    overflow-y:auto!important;

    overscroll-behavior:contain!important;

    padding:20px!important;

    border:1px solid #c9a96a88!important;

    border-radius:3px 18px 3px 18px!important;

    background:radial-gradient(ellipse at 50% 0,#c9a96a18,transparent 55%),linear-gradient(155deg,#14243aFA,#07101dfc 72%)!important;

    box-shadow:0 24px 90px #000c,0 0 40px #c9a96a12!important;

    backdrop-filter:blur(18px)!important;

    opacity:0!important;

    visibility:hidden!important;

    pointer-events:none!important;

    transform:translateY(14px) scale(.975)!important;

    transform-origin:bottom right!important;

    transition:opacity .22s ease,transform .22s ease,visibility .22s ease!important;

  }
  .sma-panel.is-open{

    opacity:1!important;

    visibility:visible!important;

    pointer-events:auto!important;

    transform:translateY(0) scale(1)!important;

  }
  .sma-panel:before{

    position:absolute!important;

    inset:7px!important;

    border:1px solid #c9a96a20!important;

    border-radius:2px 13px 2px 13px!important;

    pointer-events:none!important;

  }
  .sma-panel>*{
  position:relative;
  z-index:1
  }
  .sma-head{
  margin:0 0 12px!important;
  padding:0 0 12px!important
  }
  .sma-title{
  font-size:24px!important
  }
  .sma-progress,.sma-progress-label,.sma-controls,.sma-sort-row,
  .sma-list,.sma-section,.sma-fragment-talk,.sma-hint,.sma-archive{

    width:100%!important;

    max-width:none!important;

  }
  .sma-list{
  grid-template-columns:1fr!important;
  gap:7px!important
  }
  .sma-item{
  min-height:0!important;
  padding:10px!important
  }
  .sma-open-workshop{

    margin:15px 0 3px!important;

    border-radius:2px 12px 2px 12px!important;

    background:radial-gradient(circle at 12% 50%,#d6b66a24,transparent 40%),linear-gradient(135deg,#1a304b,#091423)!important;

  }
  .sma-open-workshop strong{
  font-size:13px!important;
  letter-spacing:.035em
  }
  .sma-open-workshop small{
  font-size:12px!important
  }
  .sma-close{
  position:relative!important;
  top:auto!important;
  width:34px!important;
  height:34px!important
  }
  body.sma-register-open{
  overflow:auto!important
  }
  body.sma-register-open .sma-panel{
  overscroll-behavior:contain
  }

  /* La Cristalothèque demeure une vraie fenêtre modale, jamais un bloc sous la page. */
  .sma-crystal-backdrop{

    position:fixed!important;

    inset:0!important;

    z-index:10030!important;

    display:grid!important;

    place-items:center!important;

    padding:clamp(10px,2vw,28px)!important;

    background:radial-gradient(ellipse at 50% 45%,#14253bc9,#020611ef 75%)!important;

    backdrop-filter:blur(15px)!important;

  }
  .sma-crystal-dialog{

    width:min(1180px,100%)!important;

    height:min(920px,calc(100dvh - 28px))!important;

    max-height:calc(100dvh - 28px)!important;

    border-radius:4px 18px 4px 18px!important;

    box-shadow:0 30px 120px #000e,0 0 60px #c9a96a12!important;

  }
  .sma-crystal-top{
  padding:19px 24px 15px!important
  }
  .sma-crystal-body{
  padding:18px 22px 30px!important
  }
  .sma-crystal-top h2{
  font-size:clamp(20px,2.2vw,29px)!important
  }
  .sma-crystal-close{
  border-radius:2px 9px 2px 9px!important
  }
  .sma-tree-intro{
  max-width:900px!important;
  margin:2px auto 18px!important
  }
  .sma-tree-layout{
  display:block!important
  }
  .sma-tree-board-wrap{

    min-height:760px!important;

    padding:25px 22px 30px!important;

    border:1px solid #c9a96a4a!important;

    border-radius:3px 18px 3px 18px!important;

    background:
      radial-gradient(ellipse at 50% 12%,#e5c87b13,transparent 28%),
      radial-gradient(ellipse at 50% 50%,#4d85b012,transparent 65%),
      linear-gradient(180deg,#0c1a2ddd,#050c17f5)!important;

    box-shadow:inset 0 0 80px #0008,0 15px 45px #0005!important;

  }
  .sma-tree-board-wrap:before{

    left:50%!important;
  top:0!important;
  bottom:0!important;
  width:2px!important;

    background:linear-gradient(transparent,#c9a96a1c 8%,#8fc8e766 48%,#c9a96a25 90%,transparent)!important;

    animation:smaVeinFlow 4.8s linear infinite!important;

  }
  .sma-tree-board-wrap:after{

    left:5%!important;
  right:5%!important;
  top:40%!important;
  bottom:auto!important;

    width:auto!important;
  height:2px!important;

    background:linear-gradient(90deg,transparent,#8fc8e744 18%,#d6bd7a66 50%,#8fc8e744 82%,transparent)!important;

    filter:blur(1px)!important;

  }
  @keyframes smaVeinFlow{
  0%{
  filter:brightness(.65);
  background-position:0 0
  }50%{
  filter:brightness(1.7)
  }100%{
  filter:brightness(.65)
  }
  }
  .sma-tree-board{
    position:relative!important;
    display:block!important;
    z-index:2!important;
  }
  .sma-tree-branches{
    position:relative!important;
    display:grid!important;
    grid-template-columns:repeat(3,minmax(0,1fr))!important;
    grid-auto-flow:row!important;
    align-items:stretch!important;
    gap:18px!important;
    z-index:2!important;
  }
  .sma-tree-core{

    position:relative!important;

    grid-column:2!important;

    grid-row:1!important;

    min-height:210px!important;

    display:flex!important;

    flex-direction:column!important;

    align-items:center!important;

    justify-content:center!important;

    isolation:isolate!important;

    margin:0 auto 28px!important;

    width:min(100%,300px)!important;

    text-align:center!important;

  }
  .sma-tree-core-orbit{

    position:absolute!important;

    left:50%!important;
  top:42%!important;

    width:170px!important;
  height:170px!important;

    border:1px solid #d9bd7960!important;

    border-radius:50%!important;

    transform:translate(-50%,-50%) rotateX(64deg)!important;

    box-shadow:0 0 25px #c9a96a13,inset 0 0 22px #c9a96a0c!important;

    pointer-events:none!important;

  }
  .sma-orbit-one{
  animation:smaOrbitTurn 18s linear infinite!important
  }
  .sma-orbit-two{
  width:218px!important;
  height:218px!important;
  border-color:#82b9d83d!important;
  transform:translate(-50%,-50%) rotateX(64deg) rotate(35deg)!important;
  animation:smaOrbitTurn 26s linear infinite reverse!important
  }
  @keyframes smaOrbitTurn{
  to{
  rotate:360deg
  }
  }
  .sma-tree-core-crystal{

    position:relative!important;
  z-index:3!important;
  pointer-events:auto!important;

    width:116px!important;
  height:116px!important;

    display:flex!important;
  flex-direction:column!important;
  align-items:center!important;
  justify-content:center!important;
  gap:4px!important;

    padding:12px!important;

    border:1px solid #c9a96a9c!important;

    clip-path:polygon(50% 0,88% 17%,100% 50%,83% 88%,50% 100%,12% 83%,0 50%,17% 12%)!important;

    background:radial-gradient(circle at 50% 35%,#f0d89b38,#19314b 52%,#08111e 82%)!important;

    color:#f5e5b9!important;

    box-shadow:0 0 32px #d8bd7c35,inset 0 0 26px #c9a96a20!important;

    cursor:default!important;

    transition:filter .3s,transform .3s,box-shadow .3s!important;

  }
  .sma-tree-core-crystal.is-target{
  filter:brightness(1.65)!important;
  transform:scale(1.1)!important;
  box-shadow:0 0 60px #e8d69a!important
  }
  .sma-tree-core.is-powered .sma-tree-core-crystal{
  background:radial-gradient(circle at 50% 35%,#fff1c9a0,#4c7894 42%,#101d31 80%)!important;
  box-shadow:0 0 48px #a9dfff55,inset 0 0 32px #fff4d533!important
  }
  .sma-tree-core-glyph{
  font-size:28px!important;
  line-height:1!important;
  text-shadow:0 0 18px #fff0b8!important
  }
  .sma-tree-core-crystal strong{
  font:600 13px Cinzel,Georgia,serif!important;
  letter-spacing:.08em!important
  }
  .sma-tree-core-crystal small{
  max-width:100px!important;
  color:#c9d8e4!important;
  font:6px Montserrat,sans-serif!important;
  letter-spacing:.08em!important;
  line-height:1.35!important
  }
  .sma-tree-core-hint{
  position:relative;
  z-index:2;
  max-width:255px;
  margin:13px auto 0!important;
  color:#aebdca!important;
  font:12px/1.4 'Crimson Pro',Georgia,serif!important
  }
  .sma-tree-branch{

    position:relative!important;

    min-width:0!important;

    min-height:145px!important;

    padding:13px!important;

    border:1px solid #7ca9c13d!important;

    border-radius:2px 12px 2px 12px!important;

    background:linear-gradient(145deg,#142b43f2,#071321f5)!important;

    box-shadow:inset 0 0 25px #78b9d308,0 8px 22px #0006!important;

    overflow:visible!important;

  }
  .sma-tree-branch:before{

    content:""!important;

    position:absolute!important;

    top:-19px!important;
  left:50%!important;
  right:auto!important;

    width:1px!important;
  height:19px!important;

    background:linear-gradient(transparent,#79c4e9a8)!important;

    box-shadow:0 0 8px #8ed9ff55!important;

  }
  .sma-tree-branch:after{

    content:""!important;
  position:absolute!important;
  inset:0!important;

    border:1px solid transparent!important;
  pointer-events:none!important;

    background:linear-gradient(110deg,transparent 15%,#8ed9ff18 50%,transparent 85%)!important;

    opacity:.35!important;
  animation:smaBranchCurrent 5.5s ease-in-out infinite!important;

  }
  @keyframes smaBranchCurrent{
  0%,100%{
  opacity:.12
  }50%{
  opacity:.62
  }
  }
  .sma-tree-branch.is-awake{
  border-color:#c9a96a9c!important;
  box-shadow:0 0 28px #c9a96a18,inset 0 0 22px #d9c17b0c!important
  }
  .sma-tree-branch.is-crafted{
  border-color:#f0d99a!important;
  background:linear-gradient(145deg,#3d3b31,#0e1d2d)!important;
  box-shadow:0 0 35px #e6ce8d2a,inset 0 0 30px #e6ce8d16!important
  }
  .sma-tree-branch-head{
  position:relative;
  z-index:1;
  margin-bottom:10px!important
  }
  .sma-tree-branch-rune{
  border-radius:50%!important;
  background:radial-gradient(circle,#c9a96a22,#071321)!important
  }
  .sma-tree-sockets{
  position:relative;
  z-index:1;
  gap:7px!important
  }
  .sma-tree-socket{

    min-width:55px!important;
  min-height:56px!important;
  flex:1 1 55px!important;

    border-radius:2px 9px 2px 9px!important;

    border-color:#719bb54f!important;

    background:linear-gradient(145deg,#071321,#0b1a2a)!important;

  }
  .sma-tree-socket:after{
  display:none!important
  }
  .sma-tree-socket.is-unpowered{
  opacity:.32!important;
  filter:saturate(.35)!important
  }
  .sma-tree-socket.is-powered.is-open{
  border-color:#8bcbe6a8!important;
  box-shadow:inset 0 0 18px #6bb8e51a!important
  }
  .sma-tree-socket.is-target{
  border-color:#fff0b8!important;
  box-shadow:0 0 28px #a9e6ff66!important
  }
  .sma-tree-socket.is-filled{
  border-color:#e5d39a!important;
  background:radial-gradient(circle at 50% 30%,#e7d39c38,transparent 75%),#0b1b2b!important;
  box-shadow:0 0 20px #c9a96a20,inset 0 0 15px #c9a96a16!important
  }
  .sma-tree-socket.is-filled:before{
  content:"";
  position:absolute;
  inset:-3px;
  border:1px solid #c9a96a44;
  border-radius:3px 10px 3px 10px;
  animation:smaSocketPulse 2.8s ease-in-out infinite;
  pointer-events:none
  }
  @keyframes smaSocketPulse{
  0%,100%{
  opacity:.2;
  transform:scale(.98)
  }50%{
  opacity:.85;
  transform:scale(1.04)
  }
  }
  .sma-tree-shelf-wrap{

    position:relative!important;
  top:auto!important;

    display:grid!important;
  grid-template-columns:1fr!important;

    margin-top:20px!important;
  padding:15px!important;

    border:1px solid #c9a96a4a!important;
  border-radius:3px 13px 3px 13px!important;

    background:linear-gradient(145deg,#152941,#081321)!important;

  }
  .sma-fragments-shelf{
  grid-template-columns:repeat(auto-fill,minmax(90px,1fr))!important;
  gap:9px!important
  }
  .sma-tree-fragment{

    position:relative!important;
  min-height:72px!important;

    border:1px solid #c9a96a70!important;
  border-radius:3px 10px 3px 10px!important;

    background:radial-gradient(circle at 50% 10%,#d8c08022,transparent 60%),linear-gradient(145deg,#152a41,#071321)!important;

    box-shadow:inset 0 0 18px #c9a96a0a!important;

  }
  .sma-tree-fragment[data-tree-fragment="ium"]{
  border-color:#e8d59a!important;
  box-shadow:0 0 22px #d8bd7c22,inset 0 0 22px #d8bd7c16!important
  }
  .sma-tree-fragment[data-tree-fragment="ium"] .sma-tree-fragment-glyph{
  color:#fff1bd;
  font-size:23px!important
  }
  .sma-tree-fragment:hover{
  transform:translateY(-3px) scale(1.025)!important
  }
  .sma-tree-result{
  border-radius:3px 14px 3px 14px!important
  }
  .sma-crystal-cosmetics{
  margin-top:22px!important
  }
  .sma-cosmetic{
  border-radius:3px 12px 3px 12px!important
  }
  .sma-sound{
  border-radius:3px 10px 3px 10px!important
  }
  .sma-drag-ghost{
  border-radius:3px 10px 3px 10px!important
  }
  @media(max-width:900px){

    .sma-tree-board-wrap{
  min-height:0!important;
  padding:20px 12px!important
  }
    .sma-tree-branches{
  grid-template-columns:repeat(2,minmax(0,1fr))!important;
  gap:12px!important
  }
    .sma-tree-core{
  grid-column:1/-1!important;
  grid-row:auto!important;
  margin-bottom:20px!important
  }
    .sma-tree-branch:before{
  top:-13px!important;
  height:13px!important
  }

  }
  @media(max-width:650px){

    .sma-dock{
  right:12px!important;
  bottom:12px!important
  }
    .sma-toggle{
  width:50px!important;
  height:50px!important
  }
    .sma-panel{
  inset:auto 10px 72px auto!important;
  width:min(440px,calc(100vw - 20px))!important;
  max-height:min(76dvh,680px)!important;
  padding:15px!important
  }
    .sma-panel:before{
  inset:5px!important
  }
    .sma-title{
  font-size:21px!important
  }
    .sma-crystal-backdrop{
  padding:0!important;
  place-items:stretch!important
  }
    .sma-crystal-dialog{
  width:100%!important;
  height:100dvh!important;
  max-height:100dvh!important;
  border:0!important;
  border-radius:0!important
  }
    .sma-crystal-top{
  padding:14px!important
  }
    .sma-crystal-body{
  padding:12px!important
  }
    .sma-tree-branches{
  grid-template-columns:1fr!important;
  gap:12px!important
  }
    .sma-tree-core{
  grid-column:1!important;
  min-height:190px!important;
  margin-bottom:14px!important
  }
    .sma-tree-branch{
  min-height:0!important
  }
    .sma-tree-branch:before{
  top:-13px!important;
  left:50%!important;
  height:13px!important
  }
    .sma-tree-core-orbit{
  width:145px!important;
  height:145px!important
  }
    .sma-orbit-two{
  width:184px!important;
  height:184px!important
  }
    .sma-fragments-shelf{
  grid-template-columns:repeat(3,minmax(0,1fr))!important
  }

  }
  @media(prefers-reduced-motion:reduce){

    .sma-toggle:before,.sma-tree-core-orbit,.sma-tree-branch:after,.sma-tree-socket.is-filled:before{
  animation:none!important
  }
    .sma-tree-board-wrap:before{
  animation:none!important
  }

  }


  /* ============================================================
     VERSION 2.1 — SÉLECTION TACTILE ET PERFORMANCE MOBILE
     ============================================================ */
  .sma-tree-fragment{
    touch-action:pan-y!important;
    -webkit-user-select:none!important;
    user-select:none!important;
    -webkit-tap-highlight-color:transparent;
  }
  .sma-tree-fragment.is-selected{
    border-color:#fff0b8!important;
    background:radial-gradient(circle at 50% 35%,#f3dfa64a,transparent 72%),linear-gradient(145deg,#253c54,#0b1726)!important;
    box-shadow:0 0 0 2px #ead7a566,0 0 18px #ead7a533,inset 0 0 18px #ead7a51c!important;
    transform:translateY(-2px)!important;
  }
  .sma-tree-socket.is-target{
    border-color:#fff0b8!important;
    outline:1px solid #ead7a566;
    outline-offset:2px;
    box-shadow:0 0 13px #a9e6ff44,inset 0 0 13px #ead7a51c!important;
    transform:none!important;
  }
  .sma-tree-core-crystal[role="button"]{
    cursor:pointer!important;
    touch-action:manipulation;
  }
  .sma-tree-core-crystal:focus-visible,
  .sma-tree-socket:focus-visible,
  .sma-tree-fragment:focus-visible{
    outline:2px solid #fff0b8!important;
    outline-offset:3px!important;
  }
  .sma-tree-socket[role="button"]{
    cursor:pointer;
    touch-action:manipulation;
  }
  @media(max-width:760px), (pointer:coarse){
    .sma-tree-fragment{
      min-height:64px!important;
      touch-action:pan-y!important;
      transition:border-color .12s,background-color .12s,box-shadow .12s!important;
    }
    .sma-tree-fragment:hover{
      transform:none!important;
    }
    .sma-tree-board-wrap:before{
      animation:none!important;
    }
    .sma-tree-branch:after,
    .sma-tree-socket.is-filled:before{
      animation:none!important;
    }
    .sma-tree-core-orbit{
      animation-duration:48s!important;
      box-shadow:none!important;
    }
    .sma-tree-branch{
      box-shadow:inset 0 0 14px #78b9d306,0 4px 12px #0004!important;
      transition:border-color .15s,background-color .15s!important;
    }
    .sma-tree-branch.is-crafted,
    .sma-tree-branch.is-awake{
      box-shadow:inset 0 0 14px #d9c17b0a!important;
    }
    .sma-tree-socket{
      transition:border-color .12s,background-color .12s!important;
    }
    .sma-tree-socket.is-target{
      box-shadow:0 0 10px #a9e6ff33,inset 0 0 10px #ead7a51a!important;
    }
  }
  @media(prefers-reduced-motion:reduce){
    .sma-tree-fragment.is-selected,
    .sma-tree-socket.is-target{
      transform:none!important;
      animation:none!important;
    }
  }

`;

  // ============================================================
  // INSTALLATION DU PANNEAU
  // ============================================================

  function mount(){
    if(document.getElementById('smaAchievementsDock'))return;

    const style=document.createElement('style');
    style.id='smaAchievementsStyles';
    style.textContent=css;
    document.head.appendChild(style);

    const dock=document.createElement('div');
    dock.className='sma-dock';
    dock.id='smaAchievementsDock';

    dock.innerHTML=`
      <section class="sma-panel" id="smaAchievementsPanel" aria-hidden="true">
        <div class="sma-head">
          <div>
            <div class="sma-kicker" data-sma="kicker"></div>
            <h2 class="sma-title" data-sma="title"></h2>
            <p class="sma-subtitle" data-sma="subtitle"></p>
          </div>
          <button class="sma-close" id="smaAchievementsClose" type="button" aria-label="Close">×</button>
        </div>
        <div class="sma-progress"><span id="smaAchievementsBar"></span></div>
        <div class="sma-progress-label">
          <span data-sma="progress"></span>
          <span id="smaAchievementsCount"></span>
        </div>
        <div class="sma-controls" id="smaAchievementFilters">
          <button class="sma-control is-active" data-filter="all" type="button"></button>
          <button class="sma-control" data-filter="earned" type="button"></button>
          <button class="sma-control" data-filter="hidden" type="button"></button>
        </div>
        <div class="sma-sort-row">
          <span class="sma-sort-label" data-sma="order"></span>
          <select class="sma-sort" id="smaAchievementSort">
            <option value="original"></option>
            <option value="alphabetical"></option>
            <option value="recent"></option>
          </select>
        </div>
        <div class="sma-list" id="smaAchievementsList"></div>
        <button class="sma-open-workshop" id="smaOpenWorkshop" type="button">
          <span class="sma-open-workshop-mark">◇</span>
          <span><strong data-sma="workshopCTA"></strong><small data-sma="workshopText"></small></span>
          <span class="sma-open-workshop-arrow">↗</span>
        </button>
        <p class="sma-hint" data-sma="hint"></p>
      </section>
      <button class="sma-toggle" id="smaAchievementsToggle" type="button" aria-expanded="false">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
          stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5z"/>
          <path d="M4 5.5v12M8 7h8M8 10h8M8 13h5"/>
        </svg>
        <span class="sma-count" id="smaAchievementsBadge">0</span>
      </button>
    `;
    document.body.appendChild(dock);

    // La Cristalothèque est une vraie table d'assemblage, séparée du petit registre.
    const workshop=document.createElement('div');
    workshop.className='sma-crystal-backdrop';
    workshop.id='smaCrystalPopup';
    workshop.setAttribute('aria-hidden','true');
    workshop.innerHTML=`
      <section class="sma-crystal-dialog" role="dialog" aria-modal="true"
        aria-labelledby="smaCrystalHeading">
        <header class="sma-crystal-top">
          <div>
            <div class="sma-crystal-eyebrow" data-sma="workshop"></div>
            <h2 id="smaCrystalHeading" data-sma="workshopTitle"></h2>
            <p data-sma="workshopText"></p>
          </div>
          <button class="sma-crystal-close" id="smaCrystalClose" type="button" aria-label="Close">×</button>
        </header>
        <div class="sma-crystal-body" id="smaCrystalBody">
          <div class="sma-crystal-toolbar">
            <div class="sma-crystal-progress" id="smaCrystalProgress"></div>
          </div>
          <p class="sma-tree-intro" data-sma="treeIntro"></p>
          <div class="sma-tree-layout">
            <div class="sma-tree-board-wrap">
              <div class="sma-tree-trunk" aria-hidden="true"></div>
              <div class="sma-tree-board" id="smaCrystalTree"></div>
            </div>
            <aside class="sma-tree-shelf-wrap">
              <h3 class="sma-section" data-sma="treeShelf"></h3>
              <p class="sma-tree-drag-hint" data-sma="treeDrag"></p>
              <div class="sma-fragments-shelf" id="smaFragmentsShelf"></div>
              <div class="sma-fragment-talk" id="smaFragmentTalk" aria-live="polite"></div>
            </aside>
          </div>
          <div class="sma-tree-result" id="smaAssemblyResult" aria-live="polite"></div>
          <section class="sma-crystal-cosmetics">
            <h3 class="sma-section" data-sma="cosmetics"></h3>
            <div class="sma-cosmetics" id="smaCosmetics"></div>
            <button class="sma-sound" id="smaSound" type="button"></button>
          </section>
        </div>
      </section>`;
    document.body.appendChild(workshop);

    const toastElement=document.createElement('div');
    toastElement.className='sma-toast';
    toastElement.id='smaAchievementsToast';
    toastElement.setAttribute('role','status');
    toastElement.setAttribute('aria-live','polite');
    document.body.appendChild(toastElement);

    const wip=document.createElement('div');
    wip.className='sma-wip-backdrop';
    wip.id='smaWipPopup';
    wip.setAttribute('aria-hidden','true');

    wip.innerHTML=`
      <section class="sma-wip-box" role="dialog" aria-modal="true">
        <div class="sma-wip-kicker" data-sma-wip="kicker"></div>
        <h3 class="sma-wip-title" id="smaWipTitle"></h3>
        <p class="sma-wip-text" data-sma-wip="text"></p>
        <button class="sma-wip-close" id="smaWipClose" type="button"></button>
      </section>
    `;

    document.body.appendChild(wip);

    document.getElementById('smaAchievementsToggle')
      .addEventListener('click',()=>{
        const panel=document.getElementById('smaAchievementsPanel');
        setOpen(!panel.classList.contains('is-open'));
      });

    document.getElementById('smaAchievementsClose')
      .addEventListener('click',()=>setOpen(false));

    document.getElementById('smaOpenWorkshop')
      .addEventListener('click',openCrystalArchive);
    document.getElementById('smaCrystalClose')
      .addEventListener('click',closeCrystalArchive);
    document.getElementById('smaCrystalPopup')
      .addEventListener('click',event=>{
        if(event.target.id==='smaCrystalPopup')closeCrystalArchive();
      });
    document.getElementById('smaCrystalPopup')
      .addEventListener('keydown',event=>{
        if(event.key!=='Tab')return;
        const popup=event.currentTarget;
        const focusables=[...popup.querySelectorAll(
          'button:not(:disabled),a[href],input:not(:disabled),select:not(:disabled),[tabindex]:not([tabindex="-1"])'
        )].filter(node=>node.offsetParent!==null);
        if(!focusables.length)return;
        const first=focusables[0];
        const last=focusables[focusables.length-1];
        if(event.shiftKey&&document.activeElement===first){
          event.preventDefault();last.focus();
        }else if(!event.shiftKey&&document.activeElement===last){
          event.preventDefault();first.focus();
        }
      });
    document.getElementById('smaAchievementFilters')
      .addEventListener('click',event=>{
        const button=event.target.closest('[data-filter]');
        if(!button)return;
        currentFilter=button.dataset.filter;
        playSound('click');
        render();
      });

    document.getElementById('smaAchievementSort')
      .addEventListener('change',event=>{
        currentSort=event.target.value;
        state.sortChanges++;
        if(state.sortChanges>=2)unlock('curator');
        save();
        playSound('click');
        render();
      });

    document.getElementById('smaCrystalTree')
      .addEventListener('click',event=>{
        const reset=event.target.closest('[data-tree-reset]');
        if(reset){
          resetTreeBranch(reset.dataset.treeReset);
          return;
        }
        const target=event.target.closest('[data-tree-root-drop],[data-tree-recipe][data-tree-slot]');
        if(target&&selectedTreeFragment){
          placeSelectedTreeFragment(target);
        }
      });

    document.getElementById('smaCrystalTree')
      .addEventListener('keydown',event=>{
        if(event.key!=='Enter'&&event.key!==' ')return;
        const target=event.target.closest('[data-tree-root-drop],[data-tree-recipe][data-tree-slot]');
        if(!target||!selectedTreeFragment)return;
        event.preventDefault();
        placeSelectedTreeFragment(target);
      });

    document.getElementById('smaCosmetics')
      .addEventListener('click',event=>{
        const button=event.target.closest('[data-equip]');
        if(button)equip(button.dataset.equip);
      });

    document.getElementById('smaSound')
      .addEventListener('click',()=>{
        state.sound=!state.sound;
        save();
        render();
        if(!state.sound)unlock('silent-scholar');
        else playSound('success');
      });

    document.getElementById('smaWipClose')
      .addEventListener('click',closeWip);

    document.getElementById('smaWipPopup')
      .addEventListener('click',event=>{
        if(event.target.id==='smaWipPopup')closeWip();
      });

    document.addEventListener('keydown',event=>{
      if(event.key==='Escape'){closeWip();closeCrystalArchive();setOpen(false);}
    });

    bindTreeDrag();
    cleanTreePlacements();
    render();
  }

  // ============================================================
  // OUVERTURE / FERMETURE
  // ============================================================

  function setOpen(open){
    const panel=document.getElementById('smaAchievementsPanel');
    const button=document.getElementById('smaAchievementsToggle');

    if(!panel||!button)return;

    panel.classList.toggle('is-open',open);
    panel.setAttribute('aria-hidden',String(!open));
    if(open){
      state.bookToggles=(Number(state.bookToggles)||0)+1;
      save();
      if(state.bookToggles>=7)unlock('bookworm');
    }
    button.setAttribute('aria-expanded',String(open));
    document.body.classList.toggle('sma-register-open',open);
    if(!document.body.classList.contains('sma-crystal-open'))document.body.style.overflow='';

    if(open){
      playSound('click');
      document.getElementById('smaAchievementsClose')?.focus({preventScroll:true});
    }else{
      button.focus({preventScroll:true});
    }
  }

  // ============================================================
  // ============================================================
  // CRISTALOTHÈQUE — fenêtre indépendante du registre
  // ============================================================

  function openCrystalArchive(){
    const popup=document.getElementById('smaCrystalPopup');
    if(!popup)return;
    const panel=document.getElementById('smaAchievementsPanel');
    if(panel?.classList.contains('is-open')){
      panel.classList.remove('is-open');
      panel.setAttribute('aria-hidden','true');
      document.getElementById('smaAchievementsToggle')?.setAttribute('aria-expanded','false');
      document.body.classList.remove('sma-register-open');
    }
    popup.classList.add('is-open');
    popup.setAttribute('aria-hidden','false');
    document.body.classList.add('sma-crystal-open');
    document.body.style.overflow='hidden';
    const closeButton=document.getElementById('smaCrystalClose');
    closeButton.setAttribute('aria-label',t().close);
    document.getElementById('smaCrystalClose')?.focus({preventScroll:true});
    playSound('open');
  }

  function closeCrystalArchive(){
    const popup=document.getElementById('smaCrystalPopup');
    if(!popup)return;
    popup.classList.remove('is-open');
    popup.setAttribute('aria-hidden','true');
    document.body.classList.remove('sma-crystal-open');
    document.body.style.overflow='';
    clearTreeSelection();
  }

  // POPUP WIP DES CRÉATIONS
  // ============================================================

  function openWip(id){
    const recipe=getRecipe(id);
    if(!recipe)return;

    const popup=document.getElementById('smaWipPopup');
    if(!popup)return;

    document.getElementById('smaWipTitle').textContent=recipe.name;

    popup.querySelector('[data-sma-wip="kicker"]').textContent=t().wip;
    popup.querySelector('[data-sma-wip="text"]').textContent=t().wipText;
    document.getElementById('smaWipClose').textContent=t().wipClose;

    popup.classList.add('is-open');
    popup.setAttribute('aria-hidden','false');

    playSound('click');
  }

  function closeWip(){
    const popup=document.getElementById('smaWipPopup');
    if(!popup)return;

    popup.classList.remove('is-open');
    popup.setAttribute('aria-hidden','true');
  }

  // ============================================================
  // ARBRE DE CRISTAL — les fragments se placent par glisser-déposer.
  // Chaque branche a ses propres emplacements, dans un ordre précis.
  // ============================================================

  function cleanTreePlacements(){
    const clean={};
    state.iumPlaced=Boolean(state.iumPlaced)||
      state.crafted.length>0||
      Object.values(state.treePlacements||{}).some(parts=>Array.isArray(parts)&&parts[0]==='ium');
    for(const recipe of RECIPES){
      const raw=state.treePlacements?.[recipe.id];
      if(state.crafted.includes(recipe.id)){
        clean[recipe.id]=[...recipe.parts];
        continue;
      }
      const placements=Array.isArray(raw)
        ?recipe.parts.map((expected,index)=>raw[index]===expected?expected:null)
        :recipe.parts.map(()=>null);
      if(state.iumPlaced)placements[0]='ium';
      clean[recipe.id]=placements;
    }
    state.treePlacements=clean;
    save();
  }

  function branchPlacements(recipe){
    const current=state.treePlacements?.[recipe.id];
    return Array.isArray(current)
      ?recipe.parts.map((_,index)=>current[index]||null)
      :recipe.parts.map(()=>null);
  }

  function placeIumCore(){
    if(state.iumPlaced||!unlockedFragments().includes('ium'))return false;
    state.iumPlaced=true;
    selectedTreeFragment='';
    for(const recipe of RECIPES){
      const placements=branchPlacements(recipe);
      placements[0]='ium';
      state.treePlacements[recipe.id]=placements;
    }
    state.treeMoves=(Number(state.treeMoves)||0)+1;
    save();
    playSound('forge');
    if(state.treeMoves>=10)unlock('tree-savant');
    render();
    toast(t().treeRootReady);
    return true;
  }

  function placeTreeFragment(recipeId,slotIndex,fragmentId){
    const recipe=getRecipe(recipeId);
    if(!recipe||!state.iumPlaced||!unlockedFragments().includes(fragmentId))return false;
    if(state.crafted.includes(recipeId))return false;

    const expected=recipe.parts[Number(slotIndex)];
    if(!expected)return false;

    if(expected!==fragmentId){
      state.wrongDrops=(Number(state.wrongDrops)||0)+1;
      save();
      playSound('error');
      toast(t().treeWrong);
      if(state.wrongDrops>=5)unlock('wrong-alchemist');
      return false;
    }

    const placements=branchPlacements(recipe);
    if(placements[slotIndex]===fragmentId)return true;
    placements[slotIndex]=fragmentId;
    selectedTreeFragment='';
    state.treePlacements[recipeId]=placements;
    state.treeMoves=(Number(state.treeMoves)||0)+1;
    save();
    playSound('select');

    if(state.treeMoves>=10)unlock('tree-savant');

    const complete=recipe.parts.every((part,index)=>placements[index]===part);
    if(complete){
      createCrystal(recipe);
    }else{
      render();
    }
    return true;
  }

  function resetTreeBranch(recipeId){
    const recipe=getRecipe(recipeId);
    if(!recipe||state.crafted.includes(recipeId))return;
    state.treePlacements[recipeId]=recipe.parts.map((part,index)=>index===0&&state.iumPlaced?'ium':null);
    save();
    playSound('click');
    render();
  }

  function createCrystal(recipe){
    if(!recipe||state.crafted.includes(recipe.id))return;

    state.crafted.push(recipe.id);
    state.treePlacements[recipe.id]=[...recipe.parts];

    if(recipe.special==='nemon')state.nemonCrystal=true;

    save();
    unlock('convergence');
    if(state.crafted.length>=1)unlock('first-crystal');
    if(state.crafted.length>=5)unlock('crystal-garden');
    if(state.crafted.length>=10)unlock('tenfold-alchemy');
    if(state.crafted.length>=RECIPES.length)unlock('crystal-master');

    if(recipe.id==='aurocerium')unlock('violet-pressure');
    if(recipe.id==='kiverium')unlock('living-current');
    if(state.crafted.includes('aurocerium')&&state.crafted.includes('kiverium')){
      unlock('twin-resonance');
    }

    playSound('forge');
    render();
    toast(`${recipe.name} — ${t().treeComplete}`);
  }

  // Ancienne API conservée pour les pages qui l'appelleraient encore.
  function transmute(){
    toast(t().treeDrag);
    playSound('click');
  }

  function clearSelection(){
    render();
  }

  function prepareRecipe(){
    toast(t().treeDrag);
  }

  // ============================================================
  // GLISSER-DÉPOSER — pointeur unique souris / stylet / tactile.
  // ============================================================

  let activeTreeDrag=null;
  let selectedTreeFragment='';
  let suppressTreeClickSource=null;

  function clearTreeSelection(){
    selectedTreeFragment='';
    document.querySelectorAll('.sma-tree-fragment.is-selected').forEach(node=>{
      node.classList.remove('is-selected');
      node.setAttribute('aria-pressed','false');
    });
    document.querySelectorAll('.sma-tree-socket.is-target,.sma-tree-core-crystal.is-target')
      .forEach(node=>node.classList.remove('is-target'));
    const talk=document.getElementById('smaFragmentTalk');
    if(talk)talk.textContent=t().treeDrag;
  }

  function selectTreeFragment(fragmentId){
    if(!unlockedFragments().includes(fragmentId))return;
    if(selectedTreeFragment===fragmentId){
      clearTreeSelection();
      playSound('click');
      return;
    }
    selectedTreeFragment=fragmentId;
    document.querySelectorAll('.sma-tree-fragment').forEach(node=>{
      const selected=node.dataset.treeFragment===fragmentId;
      node.classList.toggle('is-selected',selected);
      node.setAttribute('aria-pressed',String(selected));
    });
    document.querySelectorAll('.sma-tree-socket.is-target,.sma-tree-core-crystal.is-target')
      .forEach(node=>node.classList.remove('is-target'));
    if(fragmentId==='ium'){
      if(!state.iumPlaced){
        document.querySelector('[data-tree-root-drop]')?.classList.add('is-target');
      }
    }else if(state.iumPlaced){
      document.querySelectorAll('[data-tree-recipe][data-tree-slot]').forEach(node=>{
        const recipe=getRecipe(node.dataset.treeRecipe);
        const expected=recipe?.parts[Number(node.dataset.treeSlot)];
        if(expected===fragmentId&&!node.classList.contains('is-filled')){
          node.classList.add('is-target');
        }
      });
    }
    const talk=document.getElementById('smaFragmentTalk');
    if(talk){
      const voice=FRAGMENT_VOICES[fragmentId]?.[language==='fr'?0:1]||'';
      talk.textContent=t().treeSelected+FRAGMENTS[fragmentId].name+' — '+t().treeSelectCancel+
        (voice?'  '+voice:'');
    }
    playSound('select');
  }

  function placeSelectedTreeFragment(target){
    if(!selectedTreeFragment||!target)return false;
    let placed=false;
    if(target.matches('[data-tree-root-drop]')&&selectedTreeFragment==='ium'){
      placed=placeIumCore();
    }else{
      const socket=target.closest('[data-tree-recipe][data-tree-slot]');
      if(socket&&state.iumPlaced){
        placed=placeTreeFragment(socket.dataset.treeRecipe,Number(socket.dataset.treeSlot),selectedTreeFragment);
      }
    }
    if(placed)clearTreeSelection();
    return placed;
  }

  function startTreeDrag(event){
    const chip=event.target.closest('[data-tree-fragment]');
    if(!chip||chip.disabled)return;
    if(event.button!==undefined&&event.button!==0)return;
    // Sur écran tactile, ne jamais capturer le doigt : le navigateur doit
    // conserver le défilement vertical. La sélection se fait au tap/clic.
    if(event.pointerType==='touch')return;

    const fragmentId=chip.dataset.treeFragment;
    if(!unlockedFragments().includes(fragmentId))return;

    event.preventDefault();
    const ghost=chip.cloneNode(true);
    ghost.classList.add('sma-drag-ghost');
    ghost.style.width=Math.max(78,chip.getBoundingClientRect().width)+'px';
    document.body.appendChild(ghost);

    activeTreeDrag={
      id:fragmentId,
      source:chip,
      ghost,
      pointerId:event.pointerId,
      startX:event.clientX,
      startY:event.clientY,
      moved:false
    };
    chip.classList.add('is-dragging');
    moveTreeDrag(event);
    try{chip.setPointerCapture(event.pointerId);}catch(_){}
  }

  function moveTreeDrag(event){
    if(!activeTreeDrag)return;
    const ghost=activeTreeDrag.ghost;
    if(Math.abs(event.clientX-activeTreeDrag.startX)>7||
       Math.abs(event.clientY-activeTreeDrag.startY)>7){
      activeTreeDrag.moved=true;
    }
    ghost.style.left=event.clientX+'px';
    ghost.style.top=event.clientY+'px';
    const target=document.elementFromPoint(event.clientX,event.clientY);
    document.querySelectorAll('.sma-tree-socket.is-target,.sma-tree-core-crystal.is-target').forEach(node=>node.classList.remove('is-target'));
    const root=target?.closest('[data-tree-root-drop]');
    const socket=target?.closest('[data-tree-recipe][data-tree-slot]');
    if(root&&!state.iumPlaced&&activeTreeDrag.id==='ium')root.classList.add('is-target');
    if(socket&&!socket.classList.contains('is-filled')&&state.iumPlaced)socket.classList.add('is-target');
  }

  function endTreeDrag(event){
    if(!activeTreeDrag)return;
    if(event.pointerId!==undefined&&event.pointerId!==activeTreeDrag.pointerId)return;
    const drag=activeTreeDrag;
    if(event.type==='pointercancel'){
      drag.source.classList.remove('is-dragging');
      drag.ghost.remove();
      activeTreeDrag=null;
      document.querySelectorAll('.sma-tree-socket.is-target,.sma-tree-core-crystal.is-target').forEach(node=>node.classList.remove('is-target'));
      return;
    }
    const target=document.elementFromPoint(event.clientX,event.clientY);
    const root=target?.closest('[data-tree-root-drop]');
    const socket=target?.closest('[data-tree-recipe][data-tree-slot]');
    if(root&&drag.id==='ium')placeIumCore();
    else if(socket&&state.iumPlaced){
      placeTreeFragment(socket.dataset.treeRecipe,Number(socket.dataset.treeSlot),drag.id);
    }
    drag.source.classList.remove('is-dragging');
    drag.ghost.remove();
    document.querySelectorAll('.sma-tree-socket.is-target,.sma-tree-core-crystal.is-target').forEach(node=>node.classList.remove('is-target'));
    if(drag.moved)suppressTreeClickSource=drag.source;
    activeTreeDrag=null;
  }

  function bindTreeDrag(){
    const shelf=document.getElementById('smaFragmentsShelf');
    if(!shelf||shelf.dataset.dragBound)return;
    shelf.dataset.dragBound='1';
    shelf.addEventListener('pointerdown',startTreeDrag);
    shelf.addEventListener('click',event=>{
      const chip=event.target.closest('[data-tree-fragment]');
      if(!chip)return;
      if(suppressTreeClickSource===chip){
        suppressTreeClickSource=null;
        event.preventDefault();
        return;
      }
      selectTreeFragment(chip.dataset.treeFragment);
    });
    document.addEventListener('pointermove',moveTreeDrag,{passive:false});
    document.addEventListener('pointerup',endTreeDrag);
    document.addEventListener('pointercancel',endTreeDrag);
  }

  // ============================================================
  // COSMÉTIQUES
  // ============================================================

  function equip(id){
    if(
      id&&
      !RECIPES.some(r=>r.id===id&&state.crafted.includes(id))
    ){
      return;
    }

    state.equipped=state.equipped===id?'':id;

    if(state.equipped==='aurocerium')unlock('pressure-sovereign');
    if(state.equipped==='kiverium')unlock('sky-conductor');

    save();
    applyCosmetic();
    render();
    playSound('success');
  }

  function applyCosmetic(){
    const body=document.body;
    if(!body)return;

    // On retire seulement les classes de ce système.
    [...body.classList].forEach(className=>{
      if(className.startsWith('sma-cosmetic-')){
        body.classList.remove(className);
      }
    });

    delete body.dataset.smaCosmetic;
    if(!state.equipped){
      if(atmosphereFrame)cancelAnimationFrame(atmosphereFrame);
      atmosphereFrame=0;
      atmosphereParticles=[];
      if(atmosphereContext)atmosphereContext.clearRect(0,0,atmosphereWidth,atmosphereHeight);
      return;
    }

    const recipe=getRecipe(state.equipped);
    if(!recipe)return;

    body.classList.add('sma-cosmetic-'+recipe.id);
    body.dataset.smaCosmetic=recipe.effect;
    if(atmosphereContext&&!atmosphereFrame&&
       !matchMedia('(prefers-reduced-motion: reduce)').matches){
      atmosphereFrame=requestAnimationFrame(drawAtmosphere);
    }
  }

  // ============================================================
  // AMBIANCES DES COSMÉTIQUES
  // Le décor est dessiné sur un canvas plein écran : tactile compris.
  // ============================================================

  let atmosphereCanvas=null;
  let atmosphereContext=null;
  let atmosphereFrame=0;
  let atmosphereParticles=[];
  let atmosphereLastSpawn=0;
  let atmosphereLastFrame=0;
  let atmosphereWidth=0;
  let atmosphereHeight=0;

  const ATMOSPHERE_COLORS={
    rogarium:['#e8f5ff','#8bc9ff','#d5a94f'],
    bretium:['#dceaff','#9ec8ff','#fff1c5'],
    linium:['#d8caff','#a99ae8','#f0eaff'],
    rabarium:['#ffd18a','#ff9b45','#ffe7b5','#d65b3b'],
    gongium:['#a77acb','#5c347d','#24142f','#d6b8ee'],
    bhenlium:['#d8f2e2','#9dcab2','#ead7a5'],
    ashararna:['#c8f8ff','#55c7e8','#e9ffff','#72a7e8'],
    krackabraham:['#ffe7a0','#ffb52e','#fff8d7'],
    shatri:['#c6a77b','#806247','#e5d1a8','#f2e4c5'],
    'ali-rahalilo':['#b9dcff','#cdbaff','#ead7a5'],
    grail:['#fff0c5','#d7b96f','#fffaf0'],
    aurocerium:['#d8a4ff','#8d42d6','#54217f','#f4e5ff','#b67cff'],
    kiverium:['#e6fbff','#7cecff','#38a6df','#9a8cff','#f5faff']
  };

  function startAtmosphere(){
    if(atmosphereCanvas)return;
    atmosphereCanvas=document.createElement('canvas');
    atmosphereCanvas.className='sma-atmosphere-canvas';
    atmosphereCanvas.setAttribute('aria-hidden','true');
    atmosphereContext=atmosphereCanvas.getContext('2d',{alpha:true});
    if(!atmosphereContext)return;
    document.body.appendChild(atmosphereCanvas);
    resizeAtmosphere();
    addEventListener('resize',resizeAtmosphere,{passive:true});
    addEventListener('orientationchange',resizeAtmosphere,{passive:true});
    document.addEventListener('visibilitychange',()=>{
      if(document.hidden){
        cancelAnimationFrame(atmosphereFrame);
      }else if(state.equipped&&
        !matchMedia('(prefers-reduced-motion: reduce)').matches){
        atmosphereFrame=requestAnimationFrame(drawAtmosphere);
      }
    });
    if(state.equipped&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      atmosphereFrame=requestAnimationFrame(drawAtmosphere);
    }
  }

  function resizeAtmosphere(){
    if(!atmosphereCanvas)return;
    const lowPowerDevice=matchMedia('(max-width:760px), (pointer:coarse)').matches;
    const ratio=Math.min(devicePixelRatio||1,lowPowerDevice?1:1.5);
    atmosphereWidth=innerWidth;
    atmosphereHeight=innerHeight;
    atmosphereCanvas.width=Math.round(atmosphereWidth*ratio);
    atmosphereCanvas.height=Math.round(atmosphereHeight*ratio);
    atmosphereCanvas.style.width=atmosphereWidth+'px';
    atmosphereCanvas.style.height=atmosphereHeight+'px';
    atmosphereContext.setTransform(ratio,0,0,ratio,0,0);
  }

  function activeAtmosphere(){
    return state.equipped?getRecipe(state.equipped)?.effect||'':'';
  }

  function randomBetween(min,max){
    return min+Math.random()*(max-min);
  }

  function makeParticle(effect){
    const colors=ATMOSPHERE_COLORS[effect]||['#ead7a5'];
    const color=colors[Math.floor(Math.random()*colors.length)];
    const x=randomBetween(12,Math.max(13,atmosphereWidth-12));
    const y=randomBetween(12,Math.max(13,atmosphereHeight-12));
    const particle={effect,color,x,y,age:0,life:randomBetween(70,150),
      size:randomBetween(1.2,3.4),vx:randomBetween(-.45,.45),
      vy:randomBetween(-.8,-.15),phase:Math.random()*Math.PI*2};
    switch(effect){
      case 'rabarium':
        particle.kind='rocket';particle.x=randomBetween(25,atmosphereWidth-25);
        particle.y=atmosphereHeight+8;particle.vy=randomBetween(-5.4,-3.6);
        particle.vx=randomBetween(-.8,.8);particle.life=randomBetween(45,75);
        particle.size=randomBetween(2,3);break;
      case 'gongium':
        particle.kind='shade';particle.y=atmosphereHeight+30;
        particle.vy=randomBetween(-.45,-.12);particle.size=randomBetween(18,42);
        particle.life=randomBetween(100,180);break;
      case 'bhenlium':
        particle.kind='shield';particle.size=randomBetween(8,19);
        particle.vy=randomBetween(-.15,.15);break;
      case 'shatri':
        particle.kind='tectonic';particle.size=randomBetween(8,22);
        particle.life=randomBetween(90,155);particle.vy=randomBetween(-.2,.2);break;
      case 'grail':
        particle.kind='seal';particle.size=randomBetween(8,18);
        particle.life=randomBetween(110,180);break;
      case 'krackabraham':
        particle.kind='bolt';particle.size=randomBetween(8,20);
        particle.life=randomBetween(22,42);break;
      case 'linium':
        particle.kind='halo';particle.size=randomBetween(9,22);break;
      case 'bretium':
        particle.kind='star';particle.size=randomBetween(1.5,3.2);break;
      case 'rogarium':
        particle.kind='pulse';particle.size=randomBetween(4,11);
        particle.life=randomBetween(35,65);break;
      case 'ashararna':
        particle.kind='droplet';particle.y=randomBetween(-20,atmosphereHeight+20);
        particle.vy=randomBetween(.35,1.35);particle.vx=randomBetween(-.35,.35);
        particle.life=randomBetween(95,180);particle.size=randomBetween(2,6);break;
      case 'aurocerium':
        particle.kind='pressure';particle.vx*=.22;particle.vy*=.22;
        particle.life=randomBetween(105,190);particle.size=randomBetween(7,19);break;
      case 'kiverium':
        particle.kind='plasma';particle.vx=randomBetween(-1.1,1.1);
        particle.vy=randomBetween(-1.4,1.4);particle.life=randomBetween(38,76);
        particle.size=randomBetween(8,22);break;
      default:
        particle.kind='flow';particle.size=randomBetween(4,12);
    }
    return particle;
  }

  function spawnAtmosphere(effect,now){
    const intervals={
      rabarium:210,bretium:520,linium:680,gongium:520,bhenlium:650,
      ashararna:115,krackabraham:190,shatri:180,'ali-rahalilo':210,grail:360,rogarium:270,
      aurocerium:165,kiverium:105
    };
    const interval=intervals[effect]||500;
    if(now-atmosphereLastSpawn<interval)return;
    atmosphereLastSpawn=now;
    const lowPowerDevice=matchMedia('(max-width:760px), (pointer:coarse)').matches;
    const amount=lowPowerDevice?1:(({rabarium:2,ashararna:3,shatri:2,krackabraham:2,'ali-rahalilo':2,grail:1})[effect]||1);
    for(let i=0;i<amount;i++)atmosphereParticles.push(makeParticle(effect));
    const particleLimit=lowPowerDevice?38:95;
    if(atmosphereParticles.length>particleLimit){
      atmosphereParticles.splice(0,atmosphereParticles.length-particleLimit);
    }
  }

  function drawFirework(p,ctx,alpha){
    if(p.kind==='rocket'){
      ctx.globalAlpha=alpha;
      ctx.fillStyle=p.color;
      ctx.beginPath();ctx.arc(p.x,p.y,2.2,0,Math.PI*2);ctx.fill();
      ctx.strokeStyle=p.color;ctx.lineWidth=1.3;
      ctx.beginPath();ctx.moveTo(p.x,p.y+4);ctx.lineTo(p.x-p.vx*2,p.y+15);ctx.stroke();
      if(p.age>p.life*.68&&!p.burst){
        p.burst=true;
        const lowPowerDevice=matchMedia('(max-width:760px), (pointer:coarse)').matches;
        const count=lowPowerDevice?10+Math.floor(Math.random()*5):24+Math.floor(Math.random()*15);
        for(let i=0;i<count;i++){
          const angle=Math.PI*2*i/count+randomBetween(-.08,.08);
          const speed=randomBetween(1.3,3.4);
          atmosphereParticles.push({effect:'rabarium',kind:'spark',x:p.x,y:p.y,
            vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,
            age:0,life:randomBetween(34,58),size:randomBetween(1,2.7),
            color:p.color,phase:0});
        }
      }
      return;
    }
    if(p.kind==='spark'){
      ctx.globalAlpha=alpha*(1-p.age/p.life);
      ctx.fillStyle=p.color;ctx.shadowColor=p.color;ctx.shadowBlur=9;
      ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();
      ctx.shadowBlur=0;
    }
  }

  function drawAtmosphere(now){
    if(!atmosphereContext||document.hidden)return;
    const lowPowerDevice=matchMedia('(max-width:760px), (pointer:coarse)').matches;
    // 30 images/seconde suffisent pour les ambiances sur téléphone.
    if(lowPowerDevice&&now-atmosphereLastFrame<33){
      atmosphereFrame=requestAnimationFrame(drawAtmosphere);
      return;
    }
    atmosphereLastFrame=now;
    const ctx=atmosphereContext;
    ctx.clearRect(0,0,atmosphereWidth,atmosphereHeight);
    const effect=activeAtmosphere();
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(!effect||reduced){
      atmosphereParticles=[];
      atmosphereFrame=0;
      return;
    }
    // Deux nouvelles signatures : compression profonde et courant orageux.
    if(effect==='aurocerium'){
      const phase=now*.00042;
      ctx.save();
      const cx=atmosphereWidth*.5,cy=atmosphereHeight*.52;
      const radius=Math.max(atmosphereWidth,atmosphereHeight)*.62;
      const glow=ctx.createRadialGradient(cx,cy,12,cx,cy,radius);
      glow.addColorStop(0,'#8d42d61c');glow.addColorStop(.52,'#54217f12');glow.addColorStop(1,'#080b1b00');
      ctx.fillStyle=glow;ctx.fillRect(0,0,atmosphereWidth,atmosphereHeight);
      ctx.translate(cx,cy);
      for(let ring=0;ring<5;ring++){
        const pulse=Math.sin(phase+ring*.8);
        ctx.beginPath();
        ctx.ellipse(0,0,(65+ring*43)*(1+pulse*.035),(24+ring*18)*(1-pulse*.045),phase*.18+ring*.13,0,Math.PI*2);
        ctx.globalAlpha=.12+ring*.012;ctx.strokeStyle=ring%2?'#d8a4ff':'#8d42d6';
        ctx.lineWidth=ring===0?1.8:1;ctx.shadowColor=ctx.strokeStyle;ctx.shadowBlur=14;ctx.stroke();
      }
      ctx.shadowBlur=0;
      for(let i=0;i<12;i++){
        const angle=phase*.45+i*Math.PI/6;
        const r=115+Math.sin(phase+i)*18;
        ctx.globalAlpha=.13;ctx.strokeStyle='#e8caff';ctx.lineWidth=1;
        ctx.beginPath();ctx.moveTo(Math.cos(angle)*r,Math.sin(angle)*r*.55);
        ctx.lineTo(Math.cos(angle+.08)*(r+24),Math.sin(angle+.08)*(r+24)*.55);ctx.stroke();
      }
      ctx.restore();
    }else if(effect==='kiverium'){
      const phase=now*.00028;
      ctx.save();
      const sky=ctx.createLinearGradient(0,0,atmosphereWidth,atmosphereHeight);
      sky.addColorStop(0,'#102d4a08');sky.addColorStop(.5,'#48c9f018');sky.addColorStop(1,'#8068e018');
      ctx.fillStyle=sky;ctx.fillRect(0,0,atmosphereWidth,atmosphereHeight);
      for(let band=0;band<5;band++){
        ctx.beginPath();
        for(let x=0;x<=atmosphereWidth+10;x+=10){
          const y=atmosphereHeight*(.17+band*.16)+Math.sin(x*.004+phase+band*.9)*24+
            Math.sin(x*.011-phase*1.6+band)*8;
          if(x===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
        }
        ctx.globalAlpha=.11;ctx.strokeStyle=['#b7f6ff','#5bd8f5','#9a8cff','#e4fcff','#6aa9ff'][band];
        ctx.lineWidth=band===2?2:1;ctx.shadowColor=ctx.strokeStyle;ctx.shadowBlur=12;ctx.stroke();
      }
      ctx.shadowBlur=0;
      ctx.restore();
    }else if(effect==='ashararna'){
      const phase=now*.00034;
      ctx.save();
      for(let band=0;band<3;band++){
        ctx.beginPath();
        const y=atmosphereHeight*(.72+band*.09);
        for(let x=0;x<=atmosphereWidth+12;x+=12){
          const wave=Math.sin(x*.009+phase+band*.8)*10+
            Math.sin(x*.021-phase*1.4)*4;
          if(x===0)ctx.moveTo(x,y+wave);
          else ctx.lineTo(x,y+wave);
        }
        ctx.lineTo(atmosphereWidth,atmosphereHeight);
        ctx.lineTo(0,atmosphereHeight);
        ctx.closePath();
        ctx.globalAlpha=.035+band*.012;
        ctx.fillStyle=['#52cde8','#8eeaff','#d8ffff'][band];
        ctx.fill();
      }
      ctx.restore();
    }else if(effect==='shatri'){
      const pulse=(Math.sin(now*.00045)+1)/2;
      ctx.save();
      ctx.globalAlpha=.045+pulse*.035;
      const gradient=ctx.createRadialGradient(atmosphereWidth*.5,atmosphereHeight*.78,10,
        atmosphereWidth*.5,atmosphereHeight*.78,Math.max(atmosphereWidth,atmosphereHeight)*.8);
      gradient.addColorStop(0,'#d5b98c');
      gradient.addColorStop(1,'transparent');
      ctx.fillStyle=gradient;ctx.fillRect(0,0,atmosphereWidth,atmosphereHeight);
      ctx.globalAlpha=.18;
      ctx.strokeStyle='#c6a77b';ctx.lineWidth=1;
      const shift=(now*.018)%90;
      for(let i=0;i<7;i++){
        const y=atmosphereHeight*.2+i*34+shift;
        ctx.beginPath();ctx.moveTo(0,y);
        ctx.lineTo(atmosphereWidth*.22,y-10);
        ctx.lineTo(atmosphereWidth*.35,y+7);
        ctx.lineTo(atmosphereWidth*.58,y-12);
        ctx.lineTo(atmosphereWidth*.76,y+6);
        ctx.lineTo(atmosphereWidth,y-4);ctx.stroke();
      }
      ctx.restore();
    }else if(effect==='gongium'){
      const pulse=(Math.sin(now*.00023)+1)/2;
      ctx.save();
      const shade=ctx.createRadialGradient(atmosphereWidth*.5,atmosphereHeight*.52,atmosphereWidth*.08,
        atmosphereWidth*.5,atmosphereHeight*.52,Math.max(atmosphereWidth,atmosphereHeight)*.78);
      shade.addColorStop(0,'#12091b00');shade.addColorStop(.58,'#12091b22');shade.addColorStop(1,'#08040d'+Math.round(75+pulse*45).toString(16).padStart(2,'0'));
      ctx.fillStyle=shade;ctx.fillRect(0,0,atmosphereWidth,atmosphereHeight);
      ctx.translate(atmosphereWidth*.5,atmosphereHeight*.5);
      ctx.globalAlpha=.12+pulse*.08;ctx.strokeStyle='#a77acb';ctx.lineWidth=1.4;
      ctx.beginPath();ctx.ellipse(0,0,58+pulse*8,19+pulse*3,0,0,Math.PI*2);ctx.stroke();
      ctx.beginPath();ctx.moveTo(-43,0);ctx.quadraticCurveTo(0,-25,43,0);ctx.quadraticCurveTo(0,25,-43,0);ctx.stroke();
      ctx.restore();
    }else if(effect==='krackabraham'){
      ctx.save();
      const flash=Math.max(0,Math.sin(now*.0037))**18;
      if(flash>.05){
        ctx.globalAlpha=flash*.22;ctx.fillStyle='#ffe6a0';ctx.fillRect(0,0,atmosphereWidth,atmosphereHeight);
      }
      ctx.globalAlpha=.13;ctx.strokeStyle='#ffca4b';ctx.lineWidth=1.2;
      const offset=(now*.28)%180;
      for(let i=0;i<4;i++){
        const x=(i/3)*atmosphereWidth+offset-atmosphereWidth*.25;
        ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x-22,atmosphereHeight*.25);
        ctx.lineTo(x+17,atmosphereHeight*.44);ctx.lineTo(x-34,atmosphereHeight*.72);
        ctx.lineTo(x-12,atmosphereHeight);ctx.stroke();
      }
      ctx.restore();
    }else if(effect==='ali-rahalilo'){
      ctx.save();
      const phase=now*.00022;
      for(let band=0;band<5;band++){
        ctx.beginPath();
        for(let x=0;x<=atmosphereWidth+8;x+=8){
          const y=atmosphereHeight*(.18+band*.15)+Math.sin(x*.003+phase+band)*26+
            Math.sin(x*.009-phase*1.7)*8;
          if(x===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
        }
        ctx.globalAlpha=.12;ctx.strokeStyle=['#8fcfff','#b9a4ff','#ead7a5','#8fcfff','#d9c6ff'][band];
        ctx.lineWidth=band===2?2:1;ctx.shadowColor=ctx.strokeStyle;ctx.shadowBlur=13;ctx.stroke();
      }
      ctx.shadowBlur=0;ctx.restore();
    }else if(effect==='grail'){
      ctx.save();
      ctx.translate(atmosphereWidth*.5,atmosphereHeight*.5);
      ctx.rotate(now*.000035);
      const pulse=.85+Math.sin(now*.0004)*.08;
      ctx.globalAlpha=.12;ctx.strokeStyle='#ead7a5';ctx.lineWidth=1;
      for(let ring=0;ring<4;ring++){
        ctx.beginPath();ctx.arc(0,0,(55+ring*27)*pulse,0,Math.PI*2);ctx.stroke();
      }
      for(let i=0;i<12;i++){
        ctx.rotate(Math.PI/6);
        ctx.beginPath();ctx.moveTo(0,-55);ctx.lineTo(0,-155);
        ctx.moveTo(-7,-142);ctx.lineTo(0,-155);ctx.lineTo(7,-142);ctx.stroke();
      }
      ctx.restore();
    }else if(effect==='linium'){
      ctx.save();
      const pulse=(Math.sin(now*.00032)+1)/2;
      const halo=ctx.createRadialGradient(atmosphereWidth*.5,atmosphereHeight*.5,20,
        atmosphereWidth*.5,atmosphereHeight*.5,Math.max(atmosphereWidth,atmosphereHeight)*.68);
      halo.addColorStop(0,'#a99ae8'+Math.round(8+pulse*8).toString(16).padStart(2,'0'));
      halo.addColorStop(1,'#a99ae800');
      ctx.fillStyle=halo;ctx.fillRect(0,0,atmosphereWidth,atmosphereHeight);
      ctx.restore();
    }else if(effect==='bhenlium'){
      ctx.save();ctx.globalAlpha=.15;ctx.strokeStyle='#b8e0c9';ctx.lineWidth=1;
      const pad=28, size=26;
      for(const [x,y,sx,sy] of [[pad,pad,1,1],[atmosphereWidth-pad,pad,-1,1],[pad,atmosphereHeight-pad,1,-1],[atmosphereWidth-pad,atmosphereHeight-pad,-1,-1]]){
        ctx.beginPath();ctx.moveTo(x,y+sy*size);ctx.lineTo(x,y);ctx.lineTo(x+sx*size,y);
        ctx.moveTo(x+sx*8,y+sy*size);ctx.lineTo(x+sx*8,y+sy*8);ctx.lineTo(x+sx*size,y+sy*8);ctx.stroke();
      }
      ctx.restore();
    }else if(effect==='bretium'){
      ctx.save();ctx.globalAlpha=.2;ctx.strokeStyle='#a9cfff';ctx.lineWidth=.7;
      const stars=atmosphereParticles.filter(p=>p.kind==='star'&&p.age%2===0);
      for(let i=0;i<stars.length;i++){
        let nearest=null,dist=125;
        for(let j=0;j<stars.length;j++){
          if(i===j)continue;
          const d=Math.hypot(stars[i].x-stars[j].x,stars[i].y-stars[j].y);
          if(d<dist){dist=d;nearest=stars[j];}
        }
        if(nearest){ctx.beginPath();ctx.moveTo(stars[i].x,stars[i].y);ctx.lineTo(nearest.x,nearest.y);ctx.stroke();}
      }
      ctx.restore();
    }else if(effect==='rogarium'){
      ctx.save();ctx.globalAlpha=.13;ctx.strokeStyle='#8bc9ff';ctx.lineWidth=1;
      const shift=(now*.12)%70;
      for(let i=0;i<6;i++){
        const y=i%2?atmosphereHeight-22-i*13:22+i*13;
        ctx.beginPath();ctx.moveTo(0,y+shift);ctx.lineTo(atmosphereWidth*.16,y+shift);
        ctx.lineTo(atmosphereWidth*.22,y+shift+((i%2)?16:-16));
        ctx.lineTo(atmosphereWidth*.78,y+shift+((i%2)?16:-16));
        ctx.lineTo(atmosphereWidth*.84,y+shift);ctx.lineTo(atmosphereWidth,y+shift);ctx.stroke();
      }
      ctx.restore();
    }
    spawnAtmosphere(effect,now);
    const keep=[];
    for(const p of atmosphereParticles){
      p.age++;
      p.x+=p.vx;
      p.y+=p.vy;
      const progress=p.age/p.life;
      const alpha=Math.sin(Math.min(1,progress)*Math.PI)*.68;
      if(p.kind==='rocket'){
        drawFirework(p,ctx,alpha);
        p.vy+=.035;
      }else if(p.kind==='spark'){
        drawFirework(p,ctx,alpha);
        p.vy+=.035;p.vx*=.985;
      }else if(p.kind==='shade'){
        ctx.globalAlpha=alpha*.24;ctx.fillStyle=p.color;ctx.shadowColor=p.color;
        ctx.shadowBlur=28;ctx.beginPath();ctx.ellipse(p.x,p.y,p.size*.55,p.size*1.5,
          p.phase,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
      }else if(p.kind==='shield'){
        ctx.globalAlpha=alpha*.65;ctx.strokeStyle=p.color;ctx.lineWidth=1;
        ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.phase+p.age*.004);
        ctx.beginPath();ctx.moveTo(0,-p.size);ctx.lineTo(p.size*.8,-p.size*.25);
        ctx.lineTo(p.size*.55,p.size*.75);ctx.lineTo(0,p.size);
        ctx.lineTo(-p.size*.55,p.size*.75);ctx.lineTo(-p.size*.8,-p.size*.25);
        ctx.closePath();ctx.stroke();ctx.restore();
      }else if(p.kind==='wave'||p.kind==='halo'){
        ctx.globalAlpha=alpha*.5;ctx.strokeStyle=p.color;ctx.lineWidth=1;
        ctx.beginPath();ctx.arc(p.x,p.y,p.size+p.age*.38,0,Math.PI*2);ctx.stroke();
        if(p.kind==='halo'){ctx.beginPath();ctx.arc(p.x,p.y,p.size*.55+p.age*.2,0,Math.PI*2);ctx.stroke();}
      }else if(p.kind==='seal'){
        ctx.globalAlpha=alpha*.48;ctx.strokeStyle=p.color;ctx.lineWidth=1;
        ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.age*.003);
        ctx.beginPath();ctx.arc(0,0,p.size,0,Math.PI*2);
        ctx.moveTo(-p.size*.7,0);ctx.lineTo(p.size*.7,0);
        ctx.moveTo(0,-p.size*.7);ctx.lineTo(0,p.size*.7);ctx.stroke();ctx.restore();
      }else if(p.kind==='bolt'){
        ctx.globalAlpha=alpha*.65;ctx.strokeStyle=p.color;ctx.lineWidth=1.4;
        ctx.beginPath();ctx.moveTo(p.x-p.size*.4,p.y-p.size);
        ctx.lineTo(p.x+p.size*.15,p.y-p.size*.2);
        ctx.lineTo(p.x-p.size*.15,p.y+p.size*.1);
        ctx.lineTo(p.x+p.size*.45,p.y+p.size);ctx.stroke();
      }else if(p.kind==='star'){
        ctx.globalAlpha=alpha;ctx.fillStyle=p.color;
        ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();
        if(p.age%20<10){ctx.strokeStyle=p.color;ctx.globalAlpha=alpha*.25;
          ctx.beginPath();ctx.moveTo(p.x-18,p.y);ctx.lineTo(p.x+18,p.y);
          ctx.moveTo(p.x,p.y-18);ctx.lineTo(p.x,p.y+18);ctx.stroke();}
      }else if(p.kind==='pulse'){
        ctx.globalAlpha=alpha*.6;ctx.strokeStyle=p.color;ctx.lineWidth=1.5;
        ctx.beginPath();ctx.arc(p.x,p.y,p.size+p.age*.5,0,Math.PI*2);ctx.stroke();
      }else if(p.kind==='ember'){
        ctx.globalAlpha=alpha;ctx.fillStyle=p.color;ctx.shadowColor=p.color;
        ctx.shadowBlur=8;ctx.beginPath();ctx.ellipse(p.x,p.y,p.size*.55,p.size,0,0,Math.PI*2);
        ctx.fill();ctx.shadowBlur=0;
      }else if(p.kind==='droplet'){
        ctx.save();
        ctx.globalAlpha=alpha*.9;
        ctx.translate(p.x,p.y);
        ctx.shadowColor=p.color;ctx.shadowBlur=16;
        ctx.fillStyle=p.color;
        ctx.beginPath();
        ctx.moveTo(0,-p.size*1.7);
        ctx.bezierCurveTo(p.size*1.2,-p.size*.25,p.size*1.05,p.size*.65,0,p.size);
        ctx.bezierCurveTo(-p.size*1.05,p.size*.65,-p.size*1.2,-p.size*.25,0,-p.size*1.7);
        ctx.fill();
        ctx.shadowBlur=0;
        ctx.strokeStyle='#ffffffaa';ctx.lineWidth=.8;
        ctx.beginPath();ctx.arc(-p.size*.22,-p.size*.15,p.size*.28,0,Math.PI*1.5);ctx.stroke();
        ctx.restore();
        if(p.age%24===0){
          ctx.globalAlpha=alpha*.32;ctx.strokeStyle=p.color;ctx.lineWidth=1;
          ctx.beginPath();ctx.ellipse(p.x,p.y+p.size, p.size*1.8,p.size*.55,0,0,Math.PI*2);ctx.stroke();
        }
      }else if(p.kind==='pressure'){
        ctx.save();ctx.globalAlpha=alpha*.8;ctx.translate(p.x,p.y);ctx.rotate(p.phase+p.age*.012);
        ctx.strokeStyle=p.color;ctx.fillStyle=p.color;ctx.lineWidth=1.15;
        ctx.shadowColor=p.color;ctx.shadowBlur=15;
        ctx.beginPath();ctx.moveTo(0,-p.size);ctx.lineTo(p.size*.48,-p.size*.12);
        ctx.lineTo(p.size*.28,p.size*.9);ctx.lineTo(-p.size*.42,p.size*.55);
        ctx.lineTo(-p.size*.62,-p.size*.24);ctx.closePath();ctx.stroke();
        ctx.globalAlpha=alpha*.28;ctx.beginPath();ctx.arc(0,0,p.size*(1.2+Math.sin(p.age*.12)*.25),0,Math.PI*2);ctx.stroke();
        ctx.shadowBlur=0;ctx.restore();
      }else if(p.kind==='plasma'){
        ctx.save();ctx.globalAlpha=alpha*.85;ctx.strokeStyle=p.color;ctx.lineWidth=1.35;
        ctx.shadowColor=p.color;ctx.shadowBlur=16;
        const sway=Math.sin(p.age*.16+p.phase)*p.size*.7;
        ctx.beginPath();ctx.moveTo(p.x-p.size*.45,p.y-p.size);
        ctx.lineTo(p.x+sway,p.y-p.size*.25);
        ctx.lineTo(p.x-p.size*.18,p.y+p.size*.12);
        ctx.lineTo(p.x+p.size*.5,p.y+p.size);
        ctx.stroke();
        ctx.globalAlpha=alpha*.3;ctx.beginPath();ctx.arc(p.x,p.y,p.size*.85+p.age*.08,0,Math.PI*2);ctx.stroke();
        ctx.shadowBlur=0;ctx.restore();
      }else if(p.kind==='tectonic'){
        ctx.save();ctx.globalAlpha=alpha*.82;ctx.translate(p.x,p.y);ctx.rotate(p.phase+p.age*.002);
        ctx.fillStyle=p.color;ctx.strokeStyle='#f7e7c4aa';ctx.lineWidth=.8;
        ctx.shadowColor=p.color;ctx.shadowBlur=12;
        ctx.beginPath();ctx.moveTo(0,-p.size);ctx.lineTo(p.size*.62,-p.size*.22);
        ctx.lineTo(p.size*.38,p.size*.78);ctx.lineTo(-p.size*.48,p.size*.55);
        ctx.lineTo(-p.size*.72,-p.size*.28);ctx.closePath();ctx.fill();ctx.stroke();
        ctx.shadowBlur=0;ctx.restore();
      }else{
        ctx.globalAlpha=alpha*.5;ctx.strokeStyle=p.color;ctx.lineWidth=1.2;
        ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.quadraticCurveTo(
          p.x+Math.sin(p.age*.04)*p.size*2,p.y-p.size,p.x+p.size,p.y-p.size*2);
        ctx.stroke();
      }
      if(p.age<p.life&&p.x>-60&&p.x<atmosphereWidth+60&&p.y>-60&&p.y<atmosphereHeight+60)keep.push(p);
    }
    atmosphereParticles=keep;
    ctx.globalAlpha=1;
    atmosphereFrame=requestAnimationFrame(drawAtmosphere);
  }

  // ============================================================
  // AFFICHAGE
  // ============================================================

  function render(){
    const panel=document.getElementById('smaAchievementsPanel');
    if(!panel)return;

    const c=t();

    document.querySelectorAll('#smaCrystalPopup [data-sma],#smaAchievementsPanel [data-sma]').forEach(element=>{
      const key=element.dataset.sma;
      if(c[key]!==undefined)element.textContent=c[key];
    });

    // Filtres du petit registre.
    const labels={all:c.all,earned:c.earned,hidden:c.hidden};
    panel.querySelectorAll('[data-filter]').forEach(button=>{
      button.textContent=labels[button.dataset.filter];
      button.classList.toggle('is-active',button.dataset.filter===currentFilter);
    });

    const sort=document.getElementById('smaAchievementSort');
    sort.options[0].textContent=c.original;
    sort.options[1].textContent=c.alphabetical;
    sort.options[2].textContent=c.recent;
    sort.value=currentSort;

    let items=[...ACHIEVEMENTS];
    if(currentFilter==='earned')items=items.filter(a=>isUnlocked(a[0]));
    if(currentFilter==='hidden')items=items.filter(a=>!isUnlocked(a[0]));
    if(currentSort==='alphabetical'){
      items.sort((a,b)=>a[language==='fr'?2:3][0].localeCompare(b[language==='fr'?2:3][0],language));
    }
    if(currentSort==='recent'){
      items.sort((a,b)=>{
        const ai=state.unlocked.indexOf(a[0]);
        const bi=state.unlocked.indexOf(b[0]);
        if(ai<0&&bi<0)return IDS.indexOf(a[0])-IDS.indexOf(b[0]);
        if(ai<0)return 1;
        if(bi<0)return -1;
        return bi-ai;
      });
    }

    document.getElementById('smaAchievementsList').innerHTML=
      items.length?items.map(a=>{
        const done=isUnlocked(a[0]);
        const details=language==='fr'?a[2]:a[3];
        return `
          <article class="sma-item ${done?'is-unlocked':''}">
            <span class="sma-icon">${done?a[1]:'·'}</span>
            <div>
              <div class="sma-name">${done?escapeHTML(details[0]):c.unknown}</div>
              ${done?`
                <div class="sma-desc">${escapeHTML(details[1])}</div>
                <div class="sma-obtained"><strong>${escapeHTML(c.obtained)}</strong>${escapeHTML(details[2])}</div>
              `:''}
            </div>
            <span class="sma-state">${done?c.unlocked:c.locked}</span>
          </article>
        `;
      }).join(''):`<div class="sma-empty">${escapeHTML(c.empty)}</div>`;

    // Les fragments ne sont plus dans le registre : ils vivent sur la table de la Cristalothèque.
    const available=unlockedFragments();
    const shelf=document.getElementById('smaFragmentsShelf');
    if(shelf){
      shelf.innerHTML=available.length?available.map(id=>{
        const fragment=FRAGMENTS[id];
        return `
          <button class="sma-tree-fragment ${selectedTreeFragment===id?'is-selected':''}" type="button"
            data-tree-fragment="${id}" aria-pressed="${selectedTreeFragment===id}"
            aria-label="${escapeHTML(fragment.name)}"
            title="${escapeHTML(fragment[language])}">
            <span class="sma-tree-fragment-glyph">✧</span>
            <strong>${escapeHTML(fragment.name)}</strong>
            <small>${language==='fr'?'FRAGMENT':'FRAGMENT'}</small>
          </button>
        `;
      }).join(''):`<p class="sma-tree-empty">${escapeHTML(c.treeEmpty)}</p>`;
    }

    const tree=document.getElementById('smaCrystalTree');
    if(tree){
      const rootReady=Boolean(state.iumPlaced);
      const rootFragment=available.includes('ium');
      const rootMarkup=`
        <section class="sma-tree-core ${rootReady?'is-powered':''} ${rootFragment?'is-available':''}"
          data-tree-root="ium" aria-label="${escapeHTML(c.treeRootTitle)}">
          <div class="sma-tree-core-orbit sma-orbit-one"></div>
          <div class="sma-tree-core-orbit sma-orbit-two"></div>
          <div class="sma-tree-core-crystal" data-tree-root-drop="ium"
            role="button" tabindex="0" aria-label="${escapeHTML(c.treeRootDrop)}">
            <span class="sma-tree-core-glyph">${rootReady?'✦':'◇'}</span>
            <strong>${rootReady?'Ium':escapeHTML(c.treeRootTitle)}</strong>
            <small>${rootReady?escapeHTML(c.treeRootReady):escapeHTML(c.treeRootDrop)}</small>
          </div>
          <p class="sma-tree-core-hint">${escapeHTML(c.treeRootHint)}</p>
        </section>`;
      tree.innerHTML=rootMarkup+'<div class="sma-tree-branches">'+RECIPES.map((recipe,index)=>{
        const placements=branchPlacements(recipe);
        const done=state.crafted.includes(recipe.id);
        const known=recipeKnown(recipe);
        const hasAny=recipe.parts.some(part=>available.includes(part));
        const visible=done||known||hasAny;
        const progress=placements.slice(1).filter(Boolean).length+(rootReady?1:0);
        const label=done?recipe.name:known?recipe.name:c.treeUnknown;
        const sockets=recipe.parts.slice(1).map((expected,visibleSlot)=>{
          const slot=visibleSlot+1;
          const placed=placements[slot];
          const isOpen=rootReady&&available.includes(expected);
          const filled=Boolean(placed);
          return `
            <div class="sma-tree-socket ${filled?'is-filled':''} ${isOpen?'is-open':'is-sealed'} ${rootReady?'is-powered':'is-unpowered'}"
              data-tree-recipe="${recipe.id}" data-tree-slot="${slot}"
              role="button" tabindex="0" aria-label="${escapeHTML(c.treeDrop)} ${slot}">
              ${filled
                ?`<span class="sma-tree-socket-crystal">✧</span><strong>${escapeHTML(FRAGMENTS[placed].name)}</strong>`
                :`<span class="sma-tree-socket-number">${String(slot).padStart(2,'0')}</span><small>${isOpen?escapeHTML(c.treeDrop):'◇'}</small>`
              }
            </div>
          `;
        }).join('');

        return `
          <article class="sma-tree-branch ${done?'is-crafted':''} ${known?'is-awake':''} ${visible?'is-visible':'is-sleeping'}"
            data-tree-branch="${recipe.id}" style="--branch-index:${index}">
            <div class="sma-tree-branch-head">
              <span class="sma-tree-branch-rune">${done?'✺':known?'✧':'◇'}</span>
              <div class="sma-tree-branch-copy">
                <small>${done?escapeHTML(c.treeCrafted):known?escapeHTML(c.treeAvailable):escapeHTML(c.treeBranch)}</small>
                <strong>${escapeHTML(label)}</strong>
              </div>
              <span class="sma-tree-branch-progress">${done?'✓':`${progress}/${recipe.parts.length}`}</span>
            </div>
            <div class="sma-tree-sockets">${sockets}</div>
            ${done?`
              <p class="sma-tree-branch-note">${escapeHTML(recipe.cosmeticName)}</p>
            `:`
              <p class="sma-tree-branch-note">${escapeHTML(c.treeProgress)} : ${progress}/${recipe.parts.length}</p>
            `}
          </article>
        `;
      }).join('')+'</div>';
      // Une mise à jour de langue ou de progression reconstruit les sockets :
      // on restaure alors les destinations de la sélection tactile en cours.
      if(selectedTreeFragment==='ium'&&!state.iumPlaced){
        tree.querySelector('[data-tree-root-drop]')?.classList.add('is-target');
      }else if(selectedTreeFragment&&state.iumPlaced){
        tree.querySelectorAll('[data-tree-recipe][data-tree-slot]').forEach(node=>{
          const recipe=getRecipe(node.dataset.treeRecipe);
          if(recipe?.parts[Number(node.dataset.treeSlot)]===selectedTreeFragment&&
             !node.classList.contains('is-filled')){
            node.classList.add('is-target');
          }
        });
      }
    }

    const craftedCount=state.crafted.length;
    const progress=document.getElementById('smaCrystalProgress');
    if(progress){
      progress.textContent=`${c.treeArchive} · ${craftedCount} / ${RECIPES.length}`;
    }

    const talk=document.getElementById('smaFragmentTalk');
    if(talk){
      const voices=available.slice(-2).map(id=>FRAGMENT_VOICES[id]?.[language==='fr'?0:1]).filter(Boolean);
      if(selectedTreeFragment&&FRAGMENTS[selectedTreeFragment]){
        talk.textContent=c.treeSelected+FRAGMENTS[selectedTreeFragment].name+' — '+c.treeSelectCancel;
      }else{
        talk.textContent=voices.length?voices.join('  '):c.treeDrag;
      }
    }

    const result=document.getElementById('smaAssemblyResult');
    if(result){
      const latest=getRecipe(state.crafted[state.crafted.length-1]);
      if(latest){
        result.classList.add('is-visible');
        result.innerHTML=`
          <div class="sma-tree-result-seal">✺</div>
          <div>
            <small>${escapeHTML(c.discovered)}</small>
            <strong>${escapeHTML(latest.name)}</strong>
            <p>${escapeHTML(latest[language])}</p>
            <span>${escapeHTML(c.cosmetic)} · ${escapeHTML(latest.cosmeticName)}</span>
            ${latest.special==='nemon'?`<p>${escapeHTML(c.resultNemon)}</p>`:''}
          </div>
        `;
      }else{
        result.classList.remove('is-visible');
        result.innerHTML='';
      }
    }

    // Effets cosmétiques débloqués avec les cristaux.
    const cosmetics=document.getElementById('smaCosmetics');
    if(cosmetics){
      cosmetics.innerHTML=craftedCount?state.crafted.map(id=>{
        const recipe=getRecipe(id);
        if(!recipe)return '';
        const active=state.equipped===id;
        return `
          <div class="sma-cosmetic ${active?'is-active':''}">
            <div>
              <strong>${escapeHTML(recipe.cosmeticName)}${active?' — '+escapeHTML(c.equipped):''}</strong>
              <p>${escapeHTML(recipe.cosmeticDesc)}</p>
            </div>
            <button class="sma-equip" type="button" data-equip="${id}">
              ${active?escapeHTML(c.unequip):escapeHTML(c.equip)}
            </button>
          </div>
        `;
      }).join(''):`<p class="sma-hint">${escapeHTML(c.noCosmetic)}</p>`;
    }

    const sound=document.getElementById('smaSound');
    if(sound)sound.textContent=`${c.sound} : ${state.sound?c.soundOn:c.soundOff}`;

    // Archive MAAT : elle n'existe pas tant que le secret n'est pas gagné.
    let archive=document.getElementById('smaArchive');
    if(isUnlocked('secret')&&state.secret===true){
      if(!archive){
        archive=document.createElement('div');
        archive.id='smaArchive';
        archive.className='sma-archive';
        archive.innerHTML=`<strong data-sma-archive="title"></strong><p data-sma-archive="text"></p>`;
        const target=document.getElementById('smaAchievementsPanel');
        target.insertBefore(archive,target.querySelector('.sma-hint'));
      }
      archive.querySelector('[data-sma-archive="title"]').textContent=c.archiveTitle;
      archive.querySelector('[data-sma-archive="text"]').textContent=c.archiveText;
    }else if(archive){
      archive.remove();
    }

    const count=state.unlocked.length;
    document.getElementById('smaAchievementsCount').textContent=`${count} / ${ACHIEVEMENTS.length}`;
    document.getElementById('smaAchievementsBar').style.width=`${count/ACHIEVEMENTS.length*100}%`;
    document.getElementById('smaAchievementsBadge').textContent=String(count);

    const toggle=document.getElementById('smaAchievementsToggle');
    toggle.title=c.open;
    toggle.setAttribute('aria-label',c.open);
    document.getElementById('smaAchievementsClose').setAttribute('aria-label',c.close);

    applyCosmetic();
  }

  // ============================================================
  // PAGE ACTUELLE
  // ============================================================

  function currentPageId(){
    const explicit=document.body&&document.body.dataset.progressPage;

    if(explicit)return explicit.toLowerCase();

    const file=(location.pathname.split('/').pop()||'').toLowerCase();

    if(!file||file==='index.html')return 'index';

    return file.replace(/\.html?$/,'');
  }

  // ============================================================
  // SUIVI DES PAGES
  // ============================================================

  function recordPage(id){
    if(!id)return;

    id=String(id).toLowerCase().replace(/\.html?$/,'');

    if(id==='index'||id==='home')return;

    if(!state.pages.includes(id)){
      state.pages.push(id);
    }

    unlock('first');

    if(id==='calendar')unlock('calendar');
    if(id==='chronology')unlock('chronology');

    // Nouvelles archives de Gag'Némons et de Cristalchimie.
    if(/aurocerus|aurocerium/.test(id))unlock('buried-brother');
    if(/balakivera|kiverium/.test(id))unlock('storm-keeper');

    if(state.pages.length>=3)unlock('wanderer');
    if(state.pages.length>=5)unlock('cartographer');
    if(state.pages.length>=8)unlock('archivist');
    if(state.pages.length>=10)unlock('explorer');
    if(state.pages.length>=15)unlock('far-horizon');

    save();
    render();
  }

  // ============================================================
  // LIENS
  // ============================================================

  function trackLinks(){
    document.querySelectorAll('a[href]').forEach(link=>{
      if(link.dataset.smaTracked)return;
      link.dataset.smaTracked='1';

      link.addEventListener('click',()=>{
        const href=link.getAttribute('href')||'';

        if(
          !href||
          href.startsWith('#')||
          /^(mailto:|tel:|javascript:)/i.test(href)
        ){
          return;
        }

        if(/^https?:/i.test(href)){
          try{
            const destination=new URL(href,location.href);

            if(destination.hostname!==location.hostname){
              state.externalLinks++;
              save();
              unlock('bridge');
            }
          }catch(_){}

          return;
        }

        const explicit=link.dataset.progressPage;
        const file=href.split(/[?#]/)[0].split('/').pop();

        if(explicit){
          recordPage(explicit);
        }else if(file&&/\.html?$/i.test(file)){
          recordPage(file.replace(/\.html?$/,''));
        }

        state.links++;

        if(state.links>=5)unlock('pathfinder');
        if(state.links>=15)unlock('link-master');

        save();
      });
    });
  }

  // ============================================================
  // DÉFILEMENT
  // ============================================================

  function trackScroll(){
    let ticking=false;

    function check(){
      ticking=false;

      const page=currentPageId();
      const height=document.documentElement.scrollHeight-innerHeight;

      if(height<=0)return;

      const ratio=scrollY/height;

      if(ratio>=.5&&!state.scroll50.includes(page)){
        state.scroll50.push(page);
        save();

        if(state.scroll50.length>=3)unlock('deep-reader');
        if(state.scroll50.length>=5)unlock('observer');
      }

      if(ratio>=.9&&!state.scroll90.includes(page)){
        state.scroll90.push(page);
        save();
        unlock('summit');
      }
    }

    addEventListener('scroll',()=>{
      if(!ticking){
        ticking=true;
        requestAnimationFrame(check);
      }
    },{passive:true});

    check();
  }

  // ============================================================
  // TEMPS PASSÉ SUR LE PORTAIL
  // ============================================================

  function trackTime(){
    setTimeout(()=>unlock('patient'),120000);
    setTimeout(()=>unlock('deep-reader'),240000);
    setTimeout(()=>unlock('reader'),480000);
    setTimeout(()=>unlock('long-watch'),900000);
  }

  // ============================================================
  // VISITES
  // ============================================================

  function trackVisits(){
    const date=today();

    if(!state.firstVisit){
      state.firstVisit=date;
    }

    if(state.lastVisit&&state.lastVisit!==date){
      unlock('returner');
    }

    state.lastVisit=date;
    state.visits++;

    const localHour=new Date().getHours();
    if(localHour>=0&&localHour<5)unlock('night-reader');

    state.visitDays=[
      ...new Set([...(state.visitDays||[]),date])
    ];

    if(state.visitDays.length>=3){
      unlock('returning-scholar');
    }

    if(state.visits>=3){
      unlock('night-owl');
    }

    state.sessionCount++;
    save();
  }

  // ============================================================
  // MOT SECRET — MAAT
  // ============================================================

  function listenForSecret(){
    document.addEventListener('keydown',event=>{
      if(
        event.ctrlKey||
        event.altKey||
        event.metaKey||
        event.key.length!==1
      ){
        return;
      }

      const target=event.target;

      if(
        target&&
        (
          target.isContentEditable||
          /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)
        )
      ){
        return;
      }

      secretBuffer=(
        secretBuffer+event.key.toUpperCase()
      ).slice(-4);

      if(secretBuffer==='MAAT'&&!isUnlocked('secret')){
        secretBuffer='';
        unlock('secret');
        setOpen(true);
        toast(t().secretToast);
      }

      siriusBuffer=(siriusBuffer+event.key.toUpperCase()).slice(-6);
      if(siriusBuffer==='SIRIUS'){
        siriusBuffer='';
        unlock('sirius-whisper');
      }

      // Séquence de test : DEVELOPPER débloque toutes les distinctions.
      developerBuffer=(developerBuffer+event.key.toUpperCase()).slice(-10);
      if(developerBuffer==='DEVELOPPER'){
        developerBuffer='';
        IDS.forEach(id=>unlock(id));
        state.secret=isUnlocked('secret');
        save();
        render();
        setOpen(true);
        toast(language==='fr'
          ?'Mode développeur : toutes les distinctions sont débloquées.'
          :'Developer mode: all achievements are unlocked.');
      }
    });
  }

  // ============================================================
  // LANGUE
  // ============================================================

  function observeLanguageToggle(){
    const button=document.getElementById('langToggle');

    if(button){
      button.addEventListener('click',()=>{
        setTimeout(()=>{
          const next=getLanguage();

          if(next!==language){
            language=next;
            unlock('bilingual');
            render();
          }
        },60);
      });
    }

    addEventListener('storage',event=>{
      if(event.key===LANGUAGE_KEY){
        const next=getLanguage();

        if(next!==language){
          language=next;
          unlock('bilingual');
          render();
        }
      }

      if(event.key===STORAGE_KEY){
        state=load();
        render();
      }

      if(event.key==='bom-chase-secret-v1'&&event.newValue){
        unlock('heart-of-furnace');
      }
    });
  }

  // ============================================================
  // INITIALISATION
  // ============================================================

  function init(){
    mount();

    trackVisits();
    if(state.crafted.length>=1)unlock('first-crystal');
    if(state.crafted.length>=5)unlock('crystal-garden');
    if(state.crafted.length>=10)unlock('tenfold-alchemy');
    if(state.crafted.includes('aurocerium'))unlock('violet-pressure');
    if(state.crafted.includes('kiverium'))unlock('living-current');
    if(state.crafted.includes('aurocerium')&&state.crafted.includes('kiverium'))unlock('twin-resonance');
    if(state.pages.some(page=>/aurocerus|aurocerium/.test(page)))unlock('buried-brother');
    if(state.pages.some(page=>/balakivera|kiverium/.test(page)))unlock('storm-keeper');
    if(state.crafted.length>=RECIPES.length)unlock('crystal-master');
    try{
      if(localStorage.getItem('bom-chase-secret-v1'))unlock('heart-of-furnace');
    }catch(_){}
    recordPage(currentPageId());
    trackLinks();
    trackScroll();
    trackTime();
    listenForSecret();
    observeLanguageToggle();
    startAtmosphere();

    document.addEventListener('siriusmaat:krackabraham-eye',()=>unlock('krackabrahams-eye'));
    document.addEventListener('siriusmaat:heart-of-furnace',()=>unlock('heart-of-furnace'));

    addEventListener('pageshow',()=>{
      state=load();
      language=getLanguage();
      render();
    });
  }

  // ============================================================
  // API DU SITE
  // ============================================================

  window.SiriusMaatAchievements={
    recordPage,

    refreshLanguage:()=>{
      language=getLanguage();
      render();
    },

    unlock,

    // Pont de liaison pour les interactions de Bom Krackabraham.
    signal:(name)=>{
      const signals={
        eye:'krackabrahams-eye',
        'krackabrahams-eye':'krackabrahams-eye',
        furnace:'heart-of-furnace',
        'heart-of-furnace':'heart-of-furnace'
      };
      const id=signals[String(name||'').toLowerCase()];
      return id?unlock(id):false;
    },

    getState:()=>{
      return JSON.parse(JSON.stringify(state));
    },

    open:()=>setOpen(true),
    close:()=>setOpen(false),

    transmute,
    assembleFragments:transmute,

    getAchievements:()=>{
      return ACHIEVEMENTS.map(a=>({
        id:a[0],
        unlocked:isUnlocked(a[0]),
        fragment:a[4]
      }));
    },

    getRecipes:()=>{
      return RECIPES.map(recipe=>({
        id:recipe.id,
        name:recipe.name,
        kind:recipe.kind,
        crafted:state.crafted.includes(recipe.id),
        available:recipeKnown(recipe)
      }));
    },

    equip,

    openWip,

    clearSelection
  };

  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded',init,{once:true});
  }else{
    init();
  }

})();

/* ============================================================================
   GUIDE DE MAINTENANCE — SIRIUS’MAAT / REGISTRE & CRISTALOTHÈQUE
   ============================================================================

   ARCHITECTURE GÉNÉRALE
   ---------------------------------------------------------------------------
   Le registre est monté dans le document au chargement.
   Son bouton-livre reste fixé au coin inférieur droit.
   Le panneau des distinctions est une fenêtre flottante indépendante.
   La Cristalothèque est une seconde fenêtre, modale et indépendante.
   L'ouverture de la Cristalothèque ferme d'abord le registre.
   Le site situé derrière la fenêtre reste présent et n'est pas remplacé.

   PERSISTANCE
   ---------------------------------------------------------------------------
   STORAGE_KEY conserve les distinctions, les fragments, les cristaux,
   les effets cosmétiques, les préférences sonores et les placements.
   LANGUAGE_KEY reste la clé linguistique du portail.
   Les clés historiques ne sont pas renommées afin de préserver les données.
   Les tableaux sont filtrés avant leur réutilisation.
   Les identifiants de recettes inconnus ne sont jamais réinjectés.
   Les emplacements de branches sont reconstruits à partir des recettes exactes.
   Ium est mémorisé comme noyau partagé de l'arbre.

   DISTINCTIONS
   ---------------------------------------------------------------------------
   Les définitions d'ACHIEVEMENTS restent la source de vérité.
   Chaque entrée conserve son identifiant, son glyphe, ses deux langues,
   ses textes de découverte et, lorsqu'il existe, son fragment associé.
   Le registre ne révèle pas le nom ni le texte d'une distinction verrouillée.
   Les tris ne modifient jamais l'ordre canonique des données.
   Le classement récent s'appuie sur l'ordre d'obtention sauvegardé.
   Les filtres n'affectent que l'affichage courant.

   FRAGMENTS
   ---------------------------------------------------------------------------
   Les fragments sont des découvertes liées aux distinctions.
   Un fragment n'est pas un cristal final.
   Les descriptions des fragments restent dans FRAGMENTS.
   Les voix individuelles restent dans FRAGMENT_VOICES.
   Les échanges particuliers restent dans FRAGMENT_PAIR_LINES.
   Ces textes sont des éléments de personnalité d'interface.
   Ils ne changent pas les règles de transmutation.

   CRISTALCHIMIE
   ---------------------------------------------------------------------------
   Toutes les créations définies dans RECIPES sont des cristaux.
   Les recettes demeurent strictes : aucun assemblage approximatif.
   Chaque recette est un ensemble ordonné de fragments.
   Le premier élément de chaque recette est Ium.
   Ium est représenté une seule fois dans l'arbre comme noyau commun.
   Une fois le noyau alimenté, chaque branche expose ses autres sockets.
   Le placement d'un fragment erroné ne modifie pas la recette.
   Une recette achevée déclenche createCrystal une seule fois.
   Une création connue ne peut pas être forgée une seconde fois.

   ARBRE DE RÉSONANCE
   ---------------------------------------------------------------------------
   Le noyau est au centre de la composition.
   Les branches rayonnent autour de ce noyau.
   Les veines graphiques sont décoratives et ne remplacent pas les règles.
   Leur intensité visuelle augmente lorsque le noyau est alimenté.
   Les sockets restent associés à un identifiant de recette et à un index.
   Les index de sockets conservent leur position d'origine dans parts.
   Les branches peuvent être réinitialisées sans retirer le noyau commun.
   Les créations terminées restent visibles comme branches éveillées.

   INTERACTION DE GLISSEMENT
   ---------------------------------------------------------------------------
   Le système utilise Pointer Events pour souris, stylet et tactile.
   Le fragment fantôme suit le pointeur pendant le déplacement.
   Les cibles valides sont signalées avant le relâchement.
   Un fragment ne peut être placé que dans un socket correspondant.
   Ium ne peut être déposé que sur le noyau central.
   Les autres fragments ne peuvent être déposés qu'après l'éveil du noyau.
   Les erreurs sont comptabilisées sans corrompre les placements existants.
   Le système de glissement reste utilisable sur écran tactile.

   FENÊTRES ET NAVIGATION
   ---------------------------------------------------------------------------
   Le registre ne couvre jamais la page entière.
   Son contenu possède son propre défilement interne.
   Le défilement du site demeure possible lorsque le registre est ouvert.
   Le bouton de Cristalothèque se trouve sous les distinctions.
   Son activation ferme le registre et ouvre la fenêtre modale.
   La fenêtre modale possède son propre défilement interne.
   Un clic sur le voile extérieur ferme la Cristalothèque.
   La touche Échap ferme les fenêtres ouvertes.
   Le bouton-livre reste accessible lorsque les fenêtres sont fermées.

   LANGUES
   ---------------------------------------------------------------------------
   Les chaînes de l'interface sont définies dans TEXT.fr et TEXT.en.
   Tout nouveau libellé d'interface doit être ajouté dans les deux objets.
   Les noms propres de Sirius’Maat ne sont pas traduits automatiquement.
   Les noms de cristaux restent ceux définis dans RECIPES.
   Les descriptions existantes ne sont pas reformulées par le moteur.

   EFFETS COSMÉTIQUES
   ---------------------------------------------------------------------------
   Les effets sont activés après obtention d'un cristal.
   L'effet équipé est conservé dans state.equipped.
   applyCosmetic retire uniquement les classes sma-cosmetic-*.
   Les classes étrangères au système ne sont pas touchées.
   Les animations de fond respectent prefers-reduced-motion.
   Les effets ne changent ni les recettes ni les distinctions.

   SONS
   ---------------------------------------------------------------------------
   Les sons sont synthétisés localement avec l'API AudioContext.
   Aucun fichier audio externe n'est chargé.
   Le navigateur peut attendre une première interaction utilisateur.
   Le réglage sonore est sauvegardé dans le navigateur.
   La désactivation sonore peut débloquer la distinction prévue.

   COMPATIBILITÉ
   ---------------------------------------------------------------------------
   Le script ne requiert aucune bibliothèque externe.
   Les fonctionnalités principales reposent sur JavaScript standard.
   Le stockage est local au navigateur et à son origine.
   Un changement de navigateur ne transfère pas automatiquement les données.
   Le fichier peut être conservé avec l'extension TXT pour téléchargement.
   Pour l'exécuter sur le site, son contenu doit être chargé comme script.
   La balise script du site doit pointer vers le fichier JavaScript publié.

   NOTES DE MODIFICATION
   ---------------------------------------------------------------------------
   Les textes de lore des fragments et des cristaux ont été conservés.
   Les descriptions cosmétiques existantes ont été conservées.
   Les noms et compositions de RECIPES ont été conservés.
   Les distinctions existantes ont été conservées.
   Les corrections apportées concernent l'interface, le noyau Ium,
   les placements partagés et la présentation des circuits de l'arbre.

   FIN DU GUIDE DE MAINTENANCE
   ============================================================================
*/
