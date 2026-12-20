/*
 * Sirius'Maat — registre et cristalchimie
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
      fr:'Ash a connu le feu de près. Il n’a pas oublié, et il n’a aucune raison de le faire.',
      en:'Ash has known fire up close. It has not forgotten, and sees no reason to.'
    },
    rarna: {
      name:'Rarna',
      fr:'Rarna refroidit en apparence. En apparence seulement.',
      en:'Rarna looks cool. Only looks.'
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
    ash:['Ça sent le vieux feu.','Smells like an old fire.'],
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
    grail:['Je vous entends depuis bien avant votre arrivée.','I have heard you since long before you arrived.']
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
  // kind = metal ou crystal
  // Les recettes sont exactes : pas de mélange approximatif.
  // ============================================================

  const RECIPES = [
    {
      id:'rogarium',
      parts:['ium','rog','gar'],
      name:'Rogarium',
      kind:'metal',
      fr:'Le Rogarium est nerveux jusque dans sa structure. Une fois lancé, il n’a pas l’air de vouloir s’arrêter.',
      en:'Rogarium is restless all the way through. Once it gets going, it does not seem interested in stopping.',
      cosmeticName:'Traînée de Rogarium',
      cosmeticDesc:'Des lignes claires soulignent les bords du site ; sur ordinateur, de petites étincelles suivent aussi le curseur.',
      effect:'rogarium'
    },
    {
      id:'bretium',
      parts:['ium','brut','ettor'],
      name:'Bretium',
      kind:'metal',
      fr:'Le Bretium retient les informations qu’on croyait perdues. Pratique, surtout quand quelqu’un affirme n’avoir jamais dit ça.',
      en:'Bretium holds on to information people thought was lost. Useful, especially when someone claims they never said that.',
      cosmeticName:'Constellation de Bretium',
      cosmeticDesc:'Une poussière d’étoiles froides apparaît dans le décor, avec quelques éclats au passage du curseur.',
      effect:'bretium'
    },
    {
      id:'linium',
      parts:['ium','li','noio'],
      name:'Linium',
      kind:'metal',
      fr:'Le Linium ne cherche pas à dominer les autres matières. Il cherche surtout à éviter qu’elles se disputent.',
      en:'Linium does not try to dominate other materials. It mostly tries to stop them arguing.',
      cosmeticName:'Halo de Linium',
      cosmeticDesc:'Un halo violet très discret se pose sur les bords de la page et accompagne les changements de section.',
      effect:'linium'
    },
    {
      id:'rabarium',
      parts:['ium','rab','aram'],
      name:'Rabarium',
      kind:'metal',
      fr:'Le Rabarium garde une chaleur tenace. Rab ne parle pas fort, mais il ne lâche rien.',
      en:'Rabarium keeps a stubborn heat. Rab does not speak loudly, but it does not give up.',
      cosmeticName:'Braises de Rabarium',
      cosmeticDesc:'Une lueur de braise réchauffe le bas de la page ; quelques particules montent au passage du curseur.',
      effect:'rabarium'
    },
    {
      id:'gongium',
      parts:['ium','gong'],
      name:'Gongium',
      kind:'metal',
      fr:'Le Gongium est lourd, bruyant, et pas toujours très recommandable. On raconte qu’il attire ce qui aurait dû rester enfoui.',
      en:'Gongium is heavy, loud, and not always a good influence. It is said to attract things that should have stayed buried.',
      cosmeticName:'Résonance de Gongium',
      cosmeticDesc:'Un voile violet sombre marque les contours du site, comme une présence qui reste en retrait.',
      effect:'gongium',
      special:'nemon'
    },
    {
      id:'bhenlium',
      parts:['ium','bhen','laka'],
      name:'Bhenlium',
      kind:'metal',
      fr:'Le Bhenlium ne promet pas de tout sauver. Il promet de tenir. C’est déjà beaucoup.',
      en:'Bhenlium does not promise to save everything. It promises to hold. That is already quite a lot.',
      cosmeticName:'Égide de Bhenlium',
      cosmeticDesc:'Des lignes géométriques très fines encadrent le site, sans masquer le contenu.',
      effect:'bhenlium'
    },
    {
      id:'ashararna',
      parts:['ium','ash','rarna'],
      name:'Cristal divin d’Ashararna',
      kind:'crystal',
      fr:'Ashararna n’a jamais vraiment quitté le feu. Même refroidi, son cristal garde quelque chose qui crépite.',
      en:'Ashararna never truly left the fire. Even when cool, its crystal keeps something crackling inside.',
      cosmeticName:'Cendres d’Ashararna',
      cosmeticDesc:'Une lueur cuivrée remonte doucement depuis le bas de l’écran, comme une braise sous la cendre.',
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
      cosmeticDesc:'De fins éclats dorés apparaissent dans le décor, avec un motif anguleux qui rappelle les inventions de Krakabraham.',
      effect:'krackabraham'
    },
    {
      id:'shatri',
      parts:['ium','sha','ttrik'],
      name:'Cristal divin de Sha-Tri',
      kind:'crystal',
      fr:'Sha-Tri n’est pas d’accord avec lui-même. C’est probablement pour ça qu’il tient si bien.',
      en:'Sha-Tri cannot even agree with itself. That may be why it holds together so well.',
      cosmeticName:'Onde de Sha-Tri',
      cosmeticDesc:'Des anneaux presque invisibles traversent le fond du site ; le curseur peut en laisser quelques-uns.',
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
      cosmeticDesc:'Un voile bleu, violet et or traverse les bords de la page, même sur écran tactile.',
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
      cosmeticDesc:'Un sceau doré discret encadre le site, comme une marque laissée par une archive plus ancienne.',
      effect:'grail'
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
      workshopText:'Ici, les fragments ne sont pas de simples pièces de collection. Assemblez la bonne combinaison et voyez ce qu’elle révèle.',
      selected:'sélectionnés',
      assemble:'Lancer la transmutation',
      needFragments:'Sélectionnez les fragments d’une recette.',
      assembledDone:'Cette création est déjà connue.',
      fragmentSelected:'SÉLECTIONNÉ',
      fragmentAvailable:'DISPONIBLE',
      fragmentCount:'Fragments disponibles',
      incompatible:'Réaction incompatible. Aucun fragment n’a été consommé.',
      missing:'Il vous manque un ou plusieurs fragments de cette recette.',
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
      forgeStatus:'ÉTAT DE LA CRISTALLOTHÈQUE',
      forgeReady:'Recette disponible',
      forgeMissing:'Fragments manquants',
      forgeDone:'Création obtenue',
      forgeParts:'Fragments requis',
      forgeSelect:'Préparer cette recette',
      forgeClear:'Effacer la sélection',
      forgeAvailable:'CRÉATIONS CONNUES',
      forgeUnknown:'Création non découverte',
      metal:'MÉTAL DIVIN',
      crystal:'CRISTAL DIVIN',
      wip:'DOSSIER EN PRÉPARATION',
      wipText:'Les archives consacrées à cette création ne sont pas encore ouvertes. Revenez lorsque le dossier sera achevé.',
      wipClose:'Retour à la Cristalothèque',
      activeEffect:'Effet actuellement actif',
      noActiveEffect:'Aucun effet actif',
      recipeCount:'créations',
      recipeDone:'obtenue',
      recipeNotDone:'à découvrir',
      selectHint:'Choisissez les fragments dans le registre, ou préparez une recette ici.'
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
      workshopText:'These fragments are more than collectibles. Bring the right pieces together and see what they reveal.',
      selected:'selected',
      assemble:'Begin transmutation',
      needFragments:'Select the fragments of a recipe.',
      assembledDone:'This creation is already known.',
      fragmentSelected:'SELECTED',
      fragmentAvailable:'AVAILABLE',
      fragmentCount:'Available fragments',
      incompatible:'Incompatible reaction. No fragments were consumed.',
      missing:'One or more fragments for this recipe are missing.',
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
      forgeStatus:'CRYSTAL ARCHIVE STATUS',
      forgeReady:'Recipe available',
      forgeMissing:'Missing fragments',
      forgeDone:'Creation obtained',
      forgeParts:'Required fragments',
      forgeSelect:'Prepare this recipe',
      forgeClear:'Clear selection',
      forgeAvailable:'KNOWN CREATIONS',
      forgeUnknown:'Undiscovered creation',
      metal:'DIVINE METAL',
      crystal:'DIVINE CRYSTAL',
      wip:'RECORD IN PREPARATION',
      wipText:'The archives dedicated to this creation are not yet open. Return when the record is complete.',
      wipClose:'Back to the Crystal Archive',
      activeEffect:'Currently active effect',
      noActiveEffect:'No active effect',
      recipeCount:'creations',
      recipeDone:'obtained',
      recipeNotDone:'undiscovered',
      selectHint:'Choose fragments from the register, or prepare a recipe here.'
    }
  };

  // ============================================================
  // SAUVEGARDE
  // ============================================================

  const defaults = {
    version:6,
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
    selectedFragments:[],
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

      const validFragments=Object.keys(FRAGMENTS);

      const selectedFragments=Array.isArray(value.selectedFragments)
        ?[...new Set(value.selectedFragments.filter(id=>validFragments.includes(id)))]
        :[];

      const crafted=Array.isArray(value.crafted)
        ?[...new Set(value.crafted.filter(id=>RECIPES.some(r=>r.id===id)))]
        :[];

      return {
        ...defaults,
        ...value,
        version:6,
        unlocked,
        secret:unlocked.includes('secret'),
        pages:Array.isArray(value.pages)?[...new Set(value.pages)]:[],
        scroll50:Array.isArray(value.scroll50)?[...new Set(value.scroll50)]:[],
        scroll90:Array.isArray(value.scroll90)?[...new Set(value.scroll90)]:[],
        visitDays:Array.isArray(value.visitDays)?[...new Set(value.visitDays)]:[],
        selectedFragments,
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
    return recipe.kind==='crystal'?t().crystal:t().metal;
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

      if(audio.state==='suspended'){
        audio.resume();
      }

      const now=audio.currentTime;

      const sets={
        click:[
          [440,.045,.018,'sine']
        ],
        select:[
          [510,.055,.022,'sine'],
          [690,.09,.014,'sine']
        ],
        success:[
          [392,.08,.025,'sine'],
          [523.25,.12,.023,'sine'],
          [659.25,.17,.018,'sine']
        ],
        unlock:[
          [440,.09,.025,'sine'],
          [554.37,.14,.022,'sine'],
          [659.25,.19,.02,'sine'],
          [880,.25,.016,'sine']
        ],
        error:[
          [210,.08,.018,'triangle'],
          [165,.13,.012,'triangle']
        ],
        forge:[
          [130,.12,.025,'triangle'],
          [196,.16,.02,'sine'],
          [392,.24,.014,'sine']
        ]
      };

      const notes=sets[kind]||sets.click;

      notes.forEach(([frequency,duration,volume,type],index)=>{
        const oscillator=audio.createOscillator();
        const gain=audio.createGain();
        const start=now+index*.105;

        oscillator.type=type;
        oscillator.frequency.setValueAtTime(frequency,start);

        if(kind==='forge'){
          oscillator.frequency.exponentialRampToValueAtTime(
            frequency*1.35,
            start+duration
          );
        }

        gain.gain.setValueAtTime(.0001,start);
        gain.gain.exponentialRampToValueAtTime(
          volume,
          start+.025
        );
        gain.gain.exponentialRampToValueAtTime(
          .0001,
          start+duration
        );

        oscillator.connect(gain);
        gain.connect(audio.destination);

        oscillator.start(start);
        oscillator.stop(start+duration+.03);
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

  .sma-toggle svg{width:23px;height:23px}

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

  .sma-list{display:grid;gap:7px}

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

  .sma-section{margin:22px 0 10px}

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

  .sma-assemble{flex:1}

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

  .sma-result.is-visible{display:block}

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

  .sma-cosmetics{display:grid;gap:8px}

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
    from{opacity:0;transform:translateY(7px)}
    to{opacity:1;transform:none}
  }

  @keyframes smaParticle{
    0%{
      opacity:0;
      transform:translate(0,0) scale(.55)
    }
    18%{opacity:.95}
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
    .sma-dock{right:12px;bottom:12px}
    .sma-toggle{width:44px;height:44px}
    .sma-panel{padding:18px 15px}
    .sma-fragments{grid-template-columns:repeat(3,minmax(0,1fr))}
    .sma-forge-list{grid-template-columns:1fr}
    .sma-recipe-desc{min-height:0}
  }

  @media(prefers-reduced-motion:reduce){
    .sma-panel,.sma-toggle,.sma-fragment,.sma-toast,
    .sma-wip-backdrop,.sma-wip-box{transition:none}
    .sma-cursor-particle{display:none}
  }

  /* Le registre devient une vraie fenêtre plein écran. */
  .sma-dock{z-index:10010}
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
  .sma-panel.is-open{transform:none!important}
  .sma-panel:before{
    content:"";
    position:fixed;
    inset:14px;
    border:1px solid #c9a96a25;
    pointer-events:none;
    z-index:0;
  }
  .sma-panel>*{position:relative;z-index:1}
  .sma-head{
    max-width:1180px;
    margin:0 auto 18px;
    padding-bottom:20px;
    border-bottom:1px solid #c9a96a33;
    align-items:flex-start;
  }
  .sma-title{font-size:clamp(28px,4vw,44px)}
  .sma-progress,.sma-progress-label,.sma-controls,.sma-sort-row,
  .sma-list,.sma-section,.sma-fragments,.sma-fragment-talk,
  .sma-base,.sma-workshop,.sma-cosmetics,.sma-sound,.sma-hint,.sma-archive{
    width:min(1180px,100%);
    margin-left:auto!important;
    margin-right:auto!important;
  }
  .sma-list{grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr));gap:10px}
  .sma-item{min-height:84px;padding:14px}
  .sma-fragments{grid-template-columns:repeat(auto-fit,minmax(82px,1fr));gap:10px}
  .sma-fragment{min-height:82px;font-size:16px}
  .sma-fragment-talk{
    margin-top:12px!important;
    min-height:48px;
    padding:13px 16px;
    border-left:2px solid #c9a96a;
    background:linear-gradient(90deg,#c9a96a12,transparent);
    color:#d9d0bd;
    font:16px/1.45 'Crimson Pro',Georgia,serif;
  }
  .sma-workshop{padding:clamp(16px,3vw,30px);margin-top:28px}
  .sma-forge-list{grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr))}
  .sma-recipe{padding:16px}
  .sma-cosmetics{grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr))}
  .sma-close{
    position:sticky;
    top:0;
    width:44px;height:44px;
    border:1px solid #c9a96a66;
    background:#0a1425;
    color:#ead7a5;
    flex:0 0 auto;
    z-index:4;
  }
  .sma-toggle{z-index:10011}
  .sma-wip-backdrop{z-index:10030}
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
  body.sma-cosmetic-rogarium:after{border-image:linear-gradient(130deg,#f5f7ff66,transparent 35%,#d9e8ff55) 1;background:linear-gradient(110deg,transparent 0 46%,#dceaff08 50%,transparent 54%)}
  body.sma-cosmetic-bretium:after{border-image:linear-gradient(45deg,#9ec8ff66,transparent 40%,#dceaff55) 1;background-image:radial-gradient(#dceaff66 .7px,transparent .9px);background-size:34px 34px}
  body.sma-cosmetic-linium:after{border-image:linear-gradient(90deg,#c7b7ff66,transparent 45%,#c7b7ff55) 1;background:radial-gradient(ellipse at 50% 0,#b9a7ff12,transparent 60%)}
  body.sma-cosmetic-rabarium:after{border-image:linear-gradient(0deg,#ff9a3666,transparent 40%,#ffc36a55) 1;background:radial-gradient(ellipse at 50% 100%,#ff8a3612,transparent 55%)}
  body.sma-cosmetic-gongium:after{border-image:linear-gradient(135deg,#8c54ad77,transparent 40%,#4b2b6a55) 1;background:radial-gradient(ellipse at 50% 50%,#8c54ad0d,transparent 70%)}
  body.sma-cosmetic-bhenlium:after{border-image:linear-gradient(45deg,#a5d7bd66,transparent 40%,#d5e8d855) 1;background:linear-gradient(90deg,#a5d7bd08,transparent 25% 75%,#a5d7bd08)}
  body.sma-cosmetic-ashararna:after{border-image:linear-gradient(0deg,#ff9a6177,transparent 35%,#d6b4a066) 1;background:radial-gradient(ellipse at 50% 100%,#ff9a6118,transparent 52%)}
  body.sma-cosmetic-krackabraham:after{border-image:linear-gradient(135deg,#ffb32e77,transparent 40%,#ffe6a155) 1;background-image:linear-gradient(45deg,transparent 49.8%,#ffe6a10c 50%,transparent 50.2%);background-size:70px 70px}
  body.sma-cosmetic-shatri:after{border-image:linear-gradient(90deg,#91e2ef66,transparent 40%,#91e2ef55) 1;background:repeating-radial-gradient(ellipse at 50% 50%,transparent 0 45px,#91e2ef09 46px 47px,transparent 48px 90px)}
  body.sma-cosmetic-ali-rahalilo:after{border-image:linear-gradient(120deg,#a8d8ff77,#d5bfff44,#ead7a566) 1;background:linear-gradient(115deg,transparent 25%,#a8d8ff09 50%,transparent 75%)}
  body.sma-cosmetic-grail:after{border-image:linear-gradient(45deg,#fff0c977,transparent 40%,#ead7a566) 1;background:radial-gradient(ellipse at 50% 0,#ead7a512,transparent 58%)}
  @keyframes smaSiteAura{from{opacity:.11}to{opacity:.28}}
  @media(max-width:600px){
    .sma-panel{padding:18px 14px 28px!important}
    .sma-panel:before{inset:6px}
    .sma-head{padding-right:2px}
    .sma-title{font-size:27px}
    .sma-fragments{grid-template-columns:repeat(3,minmax(0,1fr))}
    .sma-forge-actions{flex-direction:column}
    .sma-clear{width:100%}
    .sma-wip-box{width:calc(100vw - 28px)}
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
          <button class="sma-close" id="smaAchievementsClose"
            type="button" aria-label="Close">×</button>
        </div>

        <div class="sma-progress">
          <span id="smaAchievementsBar"></span>
        </div>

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

        <h3 class="sma-section" data-sma="fragments"></h3>
        <div class="sma-fragments" id="smaFragmentsList"></div>\n        <div class="sma-fragment-talk" id="smaFragmentTalk" aria-live="polite"></div>

        <div class="sma-base">
          <strong data-sma="baseTitle"></strong>
          <span data-sma="baseHint"></span>
        </div>

        <section class="sma-workshop">

          <div class="sma-workshop-head">
            <div class="sma-workshop-kicker" data-sma="workshop"></div>
            <div class="sma-forge-mark">◇</div>
          </div>

          <h3 class="sma-workshop-title" data-sma="workshopTitle"></h3>
          <p class="sma-workshop-text" data-sma="workshopText"></p>

          <div class="sma-forge-status">
            <span data-sma="forgeStatus"></span>
            <strong id="smaForgeStatusValue"></strong>
          </div>

          <div class="sma-forge-actions">
            <button class="sma-assemble" id="smaAssemble" type="button"></button>
            <button class="sma-clear" id="smaClearSelection" type="button"></button>
          </div>

          <div class="sma-result" id="smaAssemblyResult"></div>

          <h3 class="sma-section" data-sma="forgeAvailable"></h3>
          <div class="sma-forge-list" id="smaForgeList"></div>

        </section>

        <h3 class="sma-section" data-sma="cosmetics"></h3>
        <div class="sma-cosmetics" id="smaCosmetics"></div>

        <button class="sma-sound" id="smaSound" type="button"></button>

        <p class="sma-hint" data-sma="hint"></p>

      </section>

      <button class="sma-toggle" id="smaAchievementsToggle"
        type="button" aria-expanded="false">

        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
          stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">

          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5z"/>
          <path d="M4 5.5v12M8 7h8M8 10h8M8 13h5"/>

        </svg>

        <span class="sma-count" id="smaAchievementsBadge">0</span>
      </button>
    `;

    document.body.appendChild(dock);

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

        if(state.sortChanges>=2){
          unlock('curator');
        }

        save();
        playSound('click');
        render();
      });

    document.getElementById('smaFragmentsList')
      .addEventListener('click',event=>{
        const button=event.target.closest('[data-fragment]');
        if(button)toggleFragment(button.dataset.fragment);
      });

    document.getElementById('smaAssemble')
      .addEventListener('click',transmute);

    document.getElementById('smaClearSelection')
      .addEventListener('click',clearSelection);

    document.getElementById('smaForgeList')
      .addEventListener('click',event=>{
        const lore=event.target.closest('[data-lore]');
        const prepare=event.target.closest('[data-prepare]');

        if(lore){
          openWip(lore.dataset.lore);
          return;
        }

        if(prepare){
          prepareRecipe(prepare.dataset.prepare);
        }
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

        if(state.sound)playSound('success');
      });

    document.getElementById('smaWipClose')
      .addEventListener('click',closeWip);

    document.getElementById('smaWipPopup')
      .addEventListener('click',event=>{
        if(event.target.id==='smaWipPopup')closeWip();
      });

    document.addEventListener('keydown',event=>{
      if(event.key==='Escape'){closeWip();setOpen(false);}
    });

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
    button.setAttribute('aria-expanded',String(open));
    document.body.classList.toggle('sma-register-open',open);
    document.body.style.overflow=open?'hidden':'';

    if(open){
      playSound('click');
      document.getElementById('smaAchievementsClose')?.focus({preventScroll:true});
    }else{
      button.focus({preventScroll:true});
    }
  }

  // ============================================================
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
  // FRAGMENTS
  // ============================================================

  function toggleFragment(id){
    if(!unlockedFragments().includes(id))return;

    const selected=state.selectedFragments||[];
    const index=selected.indexOf(id);

    if(index>=0){
      selected.splice(index,1);
    }else{
      if(selected.length>=6){
        toast(t().needFragments);
        playSound('error');
        return;
      }

      selected.push(id);
    }

    state.selectedFragments=selected;
    save();
    playSound('select');
    render();
  }

  function clearSelection(){
    state.selectedFragments=[];
    save();
    playSound('click');
    render();
  }

  // Prépare une recette depuis sa carte.
  function prepareRecipe(id){
    const recipe=getRecipe(id);
    if(!recipe)return;

    const missing=recipeMissing(recipe);

    if(missing.length){
      toast(t().missing);
      playSound('error');
      return;
    }

    if(state.crafted.includes(id)){
      toast(t().assembledDone);
      playSound('error');
      return;
    }

    state.selectedFragments=[...recipe.parts];
    save();
    playSound('select');
    render();

    document.getElementById('smaAssemble')
      .scrollIntoView({behavior:'smooth',block:'nearest'});
  }

  // ============================================================
  // CRISTALCHIMIE
  // ============================================================

  function transmute(){
    const selected=[...new Set(state.selectedFragments||[])].sort();

    if(!selected.length){
      toast(t().needFragments);
      playSound('error');
      return;
    }

    const recipe=RECIPES.find(r=>
      [...r.parts].sort().join('|')===selected.join('|')
    );

    if(!recipe){
      toast(t().incompatible);
      playSound('error');
      return;
    }

    if(!recipeKnown(recipe)){
      toast(t().missing);
      playSound('error');
      return;
    }

    if(state.crafted.includes(recipe.id)){
      toast(t().assembledDone);
      playSound('error');
      return;
    }

    state.crafted.push(recipe.id);
    state.selectedFragments=[];

    if(recipe.special==='nemon'){
      state.nemonCrystal=true;
    }

    save();

    // Une transmutation réussie ouvre Convergence.
    unlock('convergence');

    save();
    playSound('forge');
    render();

    const result=document.getElementById('smaAssemblyResult');

    result.classList.add('is-visible');
    result.innerHTML=`
      <h4>${escapeHTML(t().discovered)} — ${escapeHTML(recipe.name)}</h4>
      <p>${escapeHTML(recipe[language])}</p>
      <p>
        <strong>${escapeHTML(t().cosmetic)} :</strong>
        ${escapeHTML(recipe.cosmeticName)}
      </p>
      ${
        recipe.special==='nemon'
          ?`
            <p><strong>${escapeHTML(t().nemon)}</strong></p>
            <p>${escapeHTML(t().resultNemon)}</p>
          `
          :''
      }
    `;

    toast(`${recipe.name} — ${t().cosmetic}`);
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
    if(!state.equipped)return;

    const recipe=getRecipe(state.equipped);
    if(!recipe)return;

    body.classList.add('sma-cosmetic-'+recipe.id);
    body.dataset.smaCosmetic=recipe.effect;
  }

  function cursorTrail(){
    let last=0;

    document.addEventListener('pointermove',event=>{
      if(
        !state.equipped||
        matchMedia('(prefers-reduced-motion: reduce)').matches
      ){
        return;
      }

      const recipe=getRecipe(state.equipped);
      if(!recipe)return;

      const now=performance.now();

      // Pas besoin d'en semer cinquante par seconde.
      if(now-last<55)return;
      last=now;

      const particle=document.createElement('i');

      particle.className='sma-cursor-particle';
      particle.dataset.effect=recipe.effect;

      particle.style.left=event.clientX+'px';
      particle.style.top=event.clientY+'px';

      particle.style.setProperty(
        '--dx',
        (Math.random()*42-21)+'px'
      );

      particle.style.setProperty(
        '--dy',
        (Math.random()*-42-7)+'px'
      );

      document.body.appendChild(particle);

      setTimeout(()=>particle.remove(),850);
    },{passive:true});
  }

  // ============================================================
  // AFFICHAGE
  // ============================================================

  function render(){
    const panel=document.getElementById('smaAchievementsPanel');
    if(!panel)return;

    const c=t();

    panel.querySelectorAll('[data-sma]').forEach(element=>{
      const key=element.dataset.sma;

      if(c[key]!==undefined){
        element.textContent=c[key];
      }
    });

    // Filtres
    const labels={
      all:c.all,
      earned:c.earned,
      hidden:c.hidden
    };

    panel.querySelectorAll('[data-filter]').forEach(button=>{
      button.textContent=labels[button.dataset.filter];
      button.classList.toggle(
        'is-active',
        button.dataset.filter===currentFilter
      );
    });

    // Classement
    const sort=document.getElementById('smaAchievementSort');

    sort.options[0].textContent=c.original;
    sort.options[1].textContent=c.alphabetical;
    sort.options[2].textContent=c.recent;
    sort.value=currentSort;

    let items=[...ACHIEVEMENTS];

    if(currentFilter==='earned'){
      items=items.filter(a=>isUnlocked(a[0]));
    }

    if(currentFilter==='hidden'){
      items=items.filter(a=>!isUnlocked(a[0]));
    }

    if(currentSort==='alphabetical'){
      items.sort((a,b)=>
        a[language==='fr'?2:3][0].localeCompare(
          b[language==='fr'?2:3][0],
          language
        )
      );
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

    // Distinctions
    document.getElementById('smaAchievementsList').innerHTML=
      items.length
        ?items.map(a=>{
          const done=isUnlocked(a[0]);
          const details=language==='fr'?a[2]:a[3];

          return `
            <article class="sma-item ${done?'is-unlocked':''}">
              <span class="sma-icon">
                ${done?a[1]:'·'}
              </span>

              <div>
                <div class="sma-name">
                  ${done?escapeHTML(details[0]):c.unknown}
                </div>

                ${
                  done
                    ?`
                      <div class="sma-desc">
                        ${escapeHTML(details[1])}
                      </div>

                      <div class="sma-obtained">
                        <strong>${escapeHTML(c.obtained)}</strong>
                        ${escapeHTML(details[2])}
                      </div>
                    `
                    :''
                }
              </div>

              <span class="sma-state">
                ${done?c.unlocked:c.locked}
              </span>
            </article>
          `;
        }).join('')
        :`<div class="sma-empty">${escapeHTML(c.empty)}</div>`;

    // Fragments
    const fragments=unlockedFragments();

    document.getElementById('smaFragmentsList').innerHTML=
      Object.entries(FRAGMENTS).map(([id,fragment])=>{
        const done=fragments.includes(id);
        const selected=state.selectedFragments.includes(id);

        return `
          <button
            type="button"
            class="sma-fragment ${selected?'is-selected':''}"
            data-fragment="${id}"
            ${done?'':'disabled'}
            title="${done?escapeHTML(fragment[language==='fr'?'fr':'en']):escapeHTML(c.fragmentLocked)}"
          >
            ${done?escapeHTML(fragment.name):'· · ·'}

            <small>
              ${
                done
                  ?selected?c.fragmentSelected:c.fragmentAvailable
                  :c.fragmentLocked
              }
            </small>
          </button>
        `;
      }).join('');

    // Les fragments sélectionnés ont parfois une conversation en cours.
    const talk=document.getElementById('smaFragmentTalk');
    if(talk){
      const chosen=(state.selectedFragments||[]).filter(id=>FRAGMENT_VOICES[id]);
      if(!chosen.length){
        talk.textContent=language==='fr'
          ?'Sélectionnez un fragment. Il aura peut-être quelque chose à dire.'
          :'Select a fragment. It may have something to say.';
      }else if(chosen.length>=2){
        const pair=[...chosen.slice(0,2)].sort().join('|');
        const exchange=FRAGMENT_PAIR_LINES[pair];
        talk.textContent=exchange
          ?exchange[language==='fr'?0:1]
          :chosen.slice(0,3).map(id=>FRAGMENT_VOICES[id][language==='fr'?0:1]).join('  ');
      }else{
        talk.textContent=FRAGMENT_VOICES[chosen[0]][language==='fr'?0:1];
      }
    }

    // Cristalothèque status
    const selected=state.selectedFragments||[];
    const selectedRecipe=RECIPES.find(recipe=>
      [...recipe.parts].sort().join('|')===
      [...selected].sort().join('|')
    );

    const status=document.getElementById('smaForgeStatusValue');

    if(selectedRecipe){
      status.textContent=state.crafted.includes(selectedRecipe.id)
        ?c.forgeDone
        :c.forgeReady;
    }else if(selected.length){
      status.textContent=c.forgeMissing;
    }else{
      status.textContent=`${selected.length} ${c.selected}`;
    }

    document.getElementById('smaAssemble').textContent=
      `${c.assemble} (${selected.length})`;

    document.getElementById('smaClearSelection').textContent=c.forgeClear;
    document.getElementById('smaAssemble').disabled=!selected.length;

    // Résultat de la dernière création
    const result=document.getElementById('smaAssemblyResult');
    const latest=getRecipe(state.crafted[state.crafted.length-1]);

    if(latest){
      result.classList.add('is-visible');

      result.innerHTML=`
        <h4>${escapeHTML(c.discovered)} — ${escapeHTML(latest.name)}</h4>
        <p>${escapeHTML(latest[language])}</p>
        <p><strong>${escapeHTML(recipeType(latest))}</strong></p>
        <p>
          <strong>${escapeHTML(c.cosmetic)} :</strong>
          ${escapeHTML(latest.cosmeticName)}
        </p>
        ${
          latest.special==='nemon'
            ?`
              <p><strong>${escapeHTML(c.nemon)}</strong></p>
              <p>${escapeHTML(c.resultNemon)}</p>
            `
            :''
        }
      `;
    }else{
      result.classList.remove('is-visible');
      result.innerHTML='';
    }

    // Cartes de créations : le nom ouvre le dossier WIP.
    document.getElementById('smaForgeList').innerHTML=
      RECIPES.map(recipe=>{
        const done=state.crafted.includes(recipe.id);
        const missing=recipeMissing(recipe);
        const ready=missing.length===0&&!done;

        return `
          <article class="sma-recipe ${done?'is-crafted':ready?'is-ready':''}">

            <div class="sma-recipe-top">
              <span class="sma-recipe-kind">
                ${escapeHTML(recipeType(recipe))}
              </span>

              <span class="sma-recipe-state">
                ${done?c.forgeDone:ready?c.forgeReady:c.forgeMissing}
              </span>
            </div>

            <button
              type="button"
              class="sma-recipe-name"
              data-lore="${recipe.id}"
              title="${escapeHTML(c.wip)}"
            >
              ${escapeHTML(recipe.name)} ↗
            </button>

            <p class="sma-recipe-desc">
              ${escapeHTML(recipe[language])}
            </p>

            <div class="sma-recipe-parts">
              ${recipe.parts.map(part=>{
                const available=unlockedFragments().includes(part);

                return `
                  <span class="sma-recipe-part ${available?'':'is-missing'}">
                    ${available?escapeHTML(FRAGMENTS[part].name):'???'}
                  </span>
                `;
              }).join('')}
            </div>

            <button
              type="button"
              class="sma-recipe-action"
              data-prepare="${recipe.id}"
              ${done||!ready?'disabled':''}
            >
              ${done?c.forgeDone:c.forgeSelect}
            </button>

          </article>
        `;
      }).join('');

    // Effets : uniquement ceux qui ont réellement été obtenus.
    document.getElementById('smaCosmetics').innerHTML=
      state.crafted.length
        ?state.crafted.map(id=>{
          const recipe=getRecipe(id);
          if(!recipe)return '';

          const active=state.equipped===id;

          return `
            <div class="sma-cosmetic ${active?'is-active':''}">

              <div>
                <strong>
                  ${escapeHTML(recipe.cosmeticName)}
                  ${active?' — '+escapeHTML(c.equipped):''}
                </strong>

                <p>${escapeHTML(recipe.cosmeticDesc)}</p>
              </div>

              <button
                class="sma-equip"
                type="button"
                data-equip="${id}"
              >
                ${active?escapeHTML(c.unequip):escapeHTML(c.equip)}
              </button>

            </div>
          `;
        }).join('')
        :`<p class="sma-hint">${escapeHTML(c.noCosmetic)}</p>`;

    // Sons
    document.getElementById('smaSound').textContent=
      `${c.sound} : ${state.sound?c.soundOn:c.soundOff}`;

    // Archive MAAT : elle n'existe pas tant que le secret n'est pas gagné.
    let archive=document.getElementById('smaArchive');

    if(isUnlocked('secret')&&state.secret===true){
      if(!archive){
        archive=document.createElement('div');
        archive.id='smaArchive';
        archive.className='sma-archive';

        archive.innerHTML=`
          <strong data-sma-archive="title"></strong>
          <p data-sma-archive="text"></p>
        `;

        panel.insertBefore(
          archive,
          panel.querySelector('.sma-hint')
        );
      }

      archive.querySelector('[data-sma-archive="title"]').textContent=
        c.archiveTitle;

      archive.querySelector('[data-sma-archive="text"]').textContent=
        c.archiveText;
    }else if(archive){
      archive.remove();
    }

    // Progression
    const count=state.unlocked.length;

    document.getElementById('smaAchievementsCount').textContent=
      `${count} / ${ACHIEVEMENTS.length}`;

    document.getElementById('smaAchievementsBar').style.width=
      `${count/ACHIEVEMENTS.length*100}%`;

    document.getElementById('smaAchievementsBadge').textContent=
      String(count);

    // Boutons et petits libellés
    const toggle=document.getElementById('smaAchievementsToggle');

    toggle.title=c.open;
    toggle.setAttribute('aria-label',c.open);

    document.getElementById('smaAchievementsClose')
      .setAttribute('aria-label',c.close);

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

    if(state.pages.length>=3)unlock('wanderer');
    if(state.pages.length>=5)unlock('cartographer');
    if(state.pages.length>=8)unlock('archivist');
    if(state.pages.length>=10)unlock('explorer');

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

      // Séquence de test : DEVELOPPER débloque les 24 distinctions.
      developerBuffer=(developerBuffer+event.key.toUpperCase()).slice(-10);
      if(developerBuffer==='DEVELOPPER'){
        developerBuffer='';
        IDS.forEach(id=>unlock(id));
        state.secret=isUnlocked('secret');
        save();
        render();
        setOpen(true);
        toast(language==='fr'
          ?'Mode développeur : les 24 distinctions sont débloquées.'
          :'Developer mode: all 24 achievements are unlocked.');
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
    });
  }

  // ============================================================
  // INITIALISATION
  // ============================================================

  function init(){
    mount();

    trackVisits();
    recordPage(currentPageId());
    trackLinks();
    trackScroll();
    trackTime();
    listenForSecret();
    observeLanguageToggle();
    cursorTrail();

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
