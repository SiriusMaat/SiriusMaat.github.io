/*
 * SIRIUS'MAAT — DISCOVERY & ACHIEVEMENTS
 *
 * À charger sur chaque page :
 * <script src="Achievements.js" defer></script>
 *
 * Sauvegarde locale :
 * siriusmaat-discovery-v1
 *
 * Sons :
 * Web Audio API — aucun fichier externe nécessaire.
 */

(() => {
  'use strict';

  if (window.SiriusMaatAchievements) return;

  const STORAGE_KEY = 'siriusmaat-discovery-v1';
  const LANGUAGE_KEY = 'siriusmaat-language';

  // ============================================================
  // ACHIEVEMENTS
  // [ID, icône, FR, EN, fragment]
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
      ['Convergence','Des fragments dispersés peuvent former une seule vérité.','Tu as réussi une transmutation de métal primordial.'],
      ['Convergence','Scattered fragments can form one truth.','You completed a primordial-metal transmutation.'],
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
  // ============================================================

  const FRAGMENTS = {
    ium: {
      name:'Ium',
      fr:'Le métal primordial. À l’origine de tous les autres métaux divins, il constitue leur matière première et leur point d’équilibre.',
      en:'The primordial metal. The origin of all other divine metals, it is their base substance and point of balance.'
    },
    rog: {
      name:'Rog',
      fr:'Une particule vive, liée au mouvement et à la précision.',
      en:'A lively particle, bound to movement and precision.'
    },
    gar: {
      name:'Gar',
      fr:'Une particule stable, qui donne forme et cohésion.',
      en:'A stable particle that grants form and cohesion.'
    },
    brut: {
      name:'Brut',
      fr:'Une matière dense, porteuse de structure.',
      en:'A dense matter, carrying structure.'
    },
    ettor: {
      name:'Ettor',
      fr:'Une essence subtile, liée à la connaissance.',
      en:'A subtle essence, bound to knowledge.'
    },
    li: {
      name:'Li',
      fr:'Une étincelle calme, attentive aux équilibres.',
      en:'A quiet spark, attentive to balance.'
    },
    noio: {
      name:'Noio',
      fr:'Une essence fluide, capable de relier les pensées.',
      en:'A fluid essence, able to connect thoughts.'
    },
    rab: {
      name:'Rab',
      fr:'Une braise de volonté et de présence.',
      en:'An ember of will and presence.'
    },
    aram: {
      name:'Aram',
      fr:'Une force intérieure qui donne de l’élan.',
      en:'An inner force that grants momentum.'
    },
    gong: {
      name:'Gong',
      fr:'Une matière puissante, marquée par une résonance sombre.',
      en:'A powerful matter marked by a dark resonance.'
    },
    bhen: {
      name:'Bhen',
      fr:'Une essence protectrice, dense et résistante.',
      en:'A protective, dense and resilient essence.'
    },
    laka: {
      name:'Laka',
      fr:'Une matière d’ancrage et de stabilité.',
      en:'A matter of anchoring and stability.'
    },
    ash: {
      name:'Ash',
      fr:'Une cendre ancienne qui conserve la mémoire du feu.',
      en:'An ancient ash that preserves the memory of fire.'
    },
    rarna: {
      name:'Rarna',
      fr:'Une braise rare, dont la chaleur ne s’éteint pas.',
      en:'A rare ember whose warmth never fades.'
    },
    krack: {
      name:'Krack',
      fr:'Une impulsion explosive, vive et imprévisible.',
      en:'An explosive, lively and unpredictable impulse.'
    },
    braham: {
      name:'Braham',
      fr:'Une matière ardente qui transforme ce qu’elle touche.',
      en:'A fiery matter that transforms what it touches.'
    },
    sha: {
      name:'Sha',
      fr:'Une essence ancienne, silencieuse et profonde.',
      en:'An ancient, silent and profound essence.'
    },
    ttrik: {
      name:'Ttrik',
      fr:'Une vibration qui relie les forces opposées.',
      en:'A vibration connecting opposing forces.'
    },
    ali: {
      name:'Ali',
      fr:'Un souffle de changement.',
      en:'A breath of change.'
    },
    lilo: {
      name:'Lilo',
      fr:'Une lueur qui guide sans contraindre.',
      en:'A light that guides without imposing.'
    },
    raha: {
      name:'Raha',
      fr:'Une essence d’accueil et d’ouverture.',
      en:'An essence of welcome and openness.'
    },
    liloha: {
      name:'Liloha',
      fr:'Une résonance qui rassemble les différences.',
      en:'A resonance that gathers differences.'
    },
    rilola: {
      name:'Rilola',
      fr:'Une force d’harmonie et de transformation.',
      en:'A force of harmony and transformation.'
    },
    grail: {
      name:'Grail',
      fr:'Une trace de création ancienne.',
      en:'A trace of ancient creation.'
    }
  };

  // ============================================================
  // CRISTALCHIMIE — RECETTES
  // L'ordre des fragments n'a aucune importance.
  // ============================================================

  const RECIPES = [
    {
      id:'rogarium',
      parts:['ium','rog','gar'],
      name:'Rogarium',
      fr:'Métal divin de la précision et du mouvement.',
      en:'Divine metal of precision and movement.',
      cosmetic:'rogarium',
      cosmeticName:'Traînée Rogarium',
      cosmeticDesc:'Une traînée blanche et nette, traversée de fines étincelles.'
    },
    {
      id:'bretium',
      parts:['ium','brut','ettor'],
      name:'Bretium',
      fr:'Métal divin du savoir et de l’intelligence.',
      en:'Divine metal of knowledge and intelligence.',
      cosmetic:'bretium',
      cosmeticName:'Étoile de Bretium',
      cosmeticDesc:'Une constellation miniature suit le curseur.'
    },
    {
      id:'linium',
      parts:['ium','li','noio'],
      name:'Linium',
      fr:'Métal divin de la sagesse et de la perception.',
      en:'Divine metal of wisdom and perception.',
      cosmetic:'linium',
      cosmeticName:'Halo de Linium',
      cosmeticDesc:'Un halo doux se déploie autour du curseur.'
    },
    {
      id:'rabarium',
      parts:['ium','rab','aram'],
      name:'Rabarium',
      fr:'Métal divin de la volonté et du charisme.',
      en:'Divine metal of will and charisma.',
      cosmetic:'rabarium',
      cosmeticName:'Flamme de Rabarium',
      cosmeticDesc:'De petites braises dorées apparaissent au passage.'
    },
    {
      id:'gongium',
      parts:['ium','gong'],
      name:'Gongium',
      fr:'Métal divin de la force, ici marqué par une résonance corrompue.',
      en:'Divine metal of strength, marked here by a corrupted resonance.',
      cosmetic:'gongium',
      cosmeticName:'Corruption de Gongium',
      cosmeticDesc:'Une brume sombre et des éclats violets suivent le curseur.',
      special:'nemon'
    },
    {
      id:'bhenlium',
      parts:['ium','bhen','laka'],
      name:'Bhenlium',
      fr:'Métal divin de la constitution et de la protection.',
      en:'Divine metal of constitution and protection.',
      cosmetic:'bhenlium',
      cosmeticName:'Égide de Bhenlium',
      cosmeticDesc:'Des fragments géométriques protecteurs apparaissent brièvement.'
    },
    {
      id:'asharium',
      parts:['ium','ash','rarna'],
      name:'Asharium',
      fr:'Métal rare né de la cendre et d’une braise qui refuse de mourir.',
      en:'Rare metal born from ash and an ember that refuses to die.',
      cosmetic:'asharium',
      cosmeticName:'Cendres d’Asharium',
      cosmeticDesc:'Une traînée de cendres lumineuses et de braises persistantes.'
    },
    {
      id:'krackabrium',
      parts:['ium','krack','braham'],
      name:'Krackabrium',
      fr:'Métal instable, forgé par l’invention et l’explosion.',
      en:'Unstable metal forged by invention and explosion.',
      cosmetic:'krackabrium',
      cosmeticName:'Détonation de Krackabrium',
      cosmeticDesc:'De minuscules éclats lumineux éclatent à chaque mouvement.'
    },
    {
      id:'shatrium',
      parts:['ium','sha','ttrik'],
      name:'Shatrium',
      fr:'Métal de résonance, où les forces contraires trouvent un accord.',
      en:'Resonant metal where opposing forces find accord.',
      cosmetic:'shatrium',
      cosmeticName:'Onde de Shatrium',
      cosmeticDesc:'Des anneaux concentriques se propagent autour du curseur.'
    },
    {
      id:'rahalium',
      parts:['ium','ali','lilo','raha','liloha','rilola'],
      name:'Ali Rahalilium — Rahalium',
      fr:'Métal exceptionnel de l’air, du changement et de l’acceptation.',
      en:'Exceptional metal of air, change and acceptance.',
      cosmetic:'rahalium',
      cosmeticName:'Souffle de Rahalium',
      cosmeticDesc:'Un ruban aérien doré et bleu accompagne le curseur.'
    },
    {
      id:'grailium',
      parts:['ium','grail'],
      name:'Grail ium — Grailium',
      fr:'Métal de création ancienne, porteur d’une mémoire singulière.',
      en:'Metal of ancient creation, bearing a singular memory.',
      cosmetic:'grailium',
      cosmeticName:'Sceau de Grailium',
      cosmeticDesc:'Un sceau lumineux apparaît sous le curseur.'
    }
  ];

  // ============================================================
  // TRANSLATIONS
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
      fragments:'FRAGMENTS DE MÉTAUX PRIMORDIAUX',
      fragmentLocked:'Fragment non découvert',
      hint:'Progression enregistrée sur ce navigateur.',
      toast:'Distinction obtenue : ',
      secretToast:'La Voix de Maat a répondu.',
      archiveTitle:'Archive scellée — Voix de Maat',
      archiveText:'La Voix de Maat a reconnu le mot. Une partie de ses archives vous est désormais accessible.',
      all:'Toutes',
      earned:'Obtenues',
      hidden:'Non découvertes',
      order:'ORDRE',
      original:'Ordre initial',
      alphabetical:'Ordre alphabétique',
      recent:'Dernières obtenues',
      empty:'Aucune distinction dans cette catégorie.',
      unknown:'Distinction inconnue',
      obtained:'Obtenu en : ',
      workshop:'ATELIER DE CRISTALCHIMIE',
      workshopTitle:'Transmutation des métaux primordiaux',
      workshopText:'Sélectionnez les fragments d’une recette exacte, puis lancez la transmutation. Ium est nécessaire à chaque opération.',
      selected:'sélectionnés',
      assemble:'Transmuter',
      needFragments:'Sélectionnez les fragments d’une recette.',
      assembledDone:'Cette transmutation est déjà connue.',
      fragmentSelected:'SÉLECTIONNÉ',
      fragmentAvailable:'DISPONIBLE',
      fragmentCount:'Fragments disponibles',
      incompatible:'Réaction incompatible. Les fragments n’ont pas été consommés.',
      missing:'Il vous manque un ou plusieurs fragments de cette recette.',
      discovered:'TRANSMUTATION RÉUSSIE',
      cosmetic:'COSMÉTIQUE DÉBLOQUÉ',
      equip:'Équiper',
      equipped:'ÉQUIPÉ',
      unequip:'Retirer',
      nemon:'CRISTAL DE NÉMON RÉVÉLÉ',
      soundOn:'Sons activés',
      soundOff:'Sons désactivés',
      sound:'SON',
      cosmetics:'COSMÉTIQUES',
      baseTitle:'Ium — métal primordial',
      baseHint:'Ium est requis pour toutes les transmutations. Les autres mélanges ne correspondent à aucune recette connue.',
      resultNemon:'La transmutation a révélé un cristal de Némon. Sa surface semble retenir une présence consciente.',
      noCosmetic:'Aucun cosmétique obtenu pour le moment.'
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
      fragments:'PRIMORDIAL METAL FRAGMENTS',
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
      workshop:'CRYSTALCHEMY WORKSHOP',
      workshopTitle:'Primordial Metal Transmutation',
      workshopText:'Select the fragments of an exact recipe, then begin the transmutation. Ium is required for every operation.',
      selected:'selected',
      assemble:'Transmute',
      needFragments:'Select the fragments of a recipe.',
      assembledDone:'This transmutation is already known.',
      fragmentSelected:'SELECTED',
      fragmentAvailable:'AVAILABLE',
      fragmentCount:'Available fragments',
      incompatible:'Incompatible reaction. No fragments were consumed.',
      missing:'One or more fragments for this recipe are missing.',
      discovered:'TRANSMUTATION SUCCESSFUL',
      cosmetic:'COSMETIC UNLOCKED',
      equip:'Equip',
      equipped:'EQUIPPED',
      unequip:'Unequip',
      nemon:'NÉMON CRYSTAL REVEALED',
      soundOn:'Sound on',
      soundOff:'Sound off',
      sound:'SOUND',
      cosmetics:'COSMETICS',
      baseTitle:'Ium — primordial metal',
      baseHint:'Ium is required for every transmutation. Other mixtures do not match any known recipe.',
      resultNemon:'The transmutation revealed a Némon crystal. Its surface seems to hold a conscious presence.',
      noCosmetic:'No cosmetics have been discovered yet.'
    }
  };

  // ============================================================
  // SAVE DATA
  // ============================================================

  const defaults = {
    version:5,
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
      const value=JSON.parse(localStorage.getItem(STORAGE_KEY)||'null')||{};

      const unlocked=Array.isArray(value.unlocked)
        ? [...new Set(value.unlocked.filter(id=>IDS.includes(id)))]
        : [];

      const validFragments=Object.keys(FRAGMENTS);

      const selectedFragments=Array.isArray(value.selectedFragments)
        ? [...new Set(value.selectedFragments.filter(id=>validFragments.includes(id)))]
        : [];

      const crafted=Array.isArray(value.crafted)
        ? [...new Set(value.crafted.filter(id=>RECIPES.some(r=>r.id===id)))]
        : [];

      return {
        ...defaults,
        ...value,
        version:5,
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
  let audio=null;

  // ============================================================
  // UTILITIES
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

  // ============================================================
  // SOUND SYSTEM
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

      const notes=
        kind==='success'?[523.25,659.25,783.99,1046.5]:
        kind==='error'?[190,145]:
        kind==='unlock'?[440,660,880]:
        [kind==='select'?620:360];

      notes.forEach((frequency,index)=>{
        const oscillator=audio.createOscillator();
        const gain=audio.createGain();
        const start=now+index*.095;

        oscillator.type=kind==='error'?'triangle':'sine';
        oscillator.frequency.setValueAtTime(frequency,start);

        gain.gain.setValueAtTime(.0001,start);
        gain.gain.exponentialRampToValueAtTime(
          kind==='success'?.075:.035,
          start+.018
        );
        gain.gain.exponentialRampToValueAtTime(.0001,start+.24);

        oscillator.connect(gain);
        gain.connect(audio.destination);

        oscillator.start(start);
        oscillator.stop(start+.26);
      });
    }catch(_){}
  }

  // ============================================================
  // TOAST
  // ============================================================

  function toast(message){
    const element=document.getElementById('smaAchievementsToast');
    if(!element)return;

    element.textContent=message;
    element.classList.add('is-visible');

    clearTimeout(toastTimer);

    toastTimer=setTimeout(()=>{
      element.classList.remove('is-visible');
    },3400);
  }

  // ============================================================
  // ACHIEVEMENT UNLOCKING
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
      toast(t().toast+item[language==='fr'?2:3][0]);
    }

    playSound('unlock');

    // Collectionneur : huit autres distinctions.
    if(
      id!=='collector'&&
      state.unlocked.filter(x=>x!=='collector').length>=8
    ){
      unlock('collector');
    }

    // Œil dissimulé : secret + chronologie.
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
  // CSS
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
    transition:.2s
  }

  .sma-toggle:hover{
    transform:translateY(-3px);
    border-color:#ead7a5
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
    width:min(440px,calc(100vw - 28px));
    max-height:min(790px,calc(100svh - 100px));
    overflow:auto;
    padding:22px;
    border:1px solid #c9a96a77;
    background:linear-gradient(150deg,#13233cf7,#070e1cfb);
    color:#eee9dc;
    box-shadow:0 22px 75px #0009;
    backdrop-filter:blur(18px);
    opacity:0;
    visibility:hidden;
    transform:translateY(12px) scale(.985);
    transform-origin:bottom right;
    transition:.22s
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

  .sma-section{margin:20px 0 10px}

  .sma-fragments{
    display:grid;
    grid-template-columns:repeat(3,minmax(0,1fr));
    gap:7px
  }

  .sma-fragment{
    min-height:57px;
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
    opacity:.32;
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

  .sma-workshop{
    margin-top:17px;
    padding:14px;
    border:1px solid #c9a96a55;
    background:
      radial-gradient(ellipse at 50% 0%,#c9a96a19,transparent 70%),
      #040a1533
  }

  .sma-workshop-title{
    margin:7px 0 5px;
    color:#ead7a5;
    font:500 17px Cinzel,Georgia,serif
  }

  .sma-workshop-text{
    margin:0 0 12px;
    color:#aeb8c7;
    font:14px/1.45 'Crimson Pro',Georgia,serif
  }

  .sma-assemble,.sma-equip{
    width:100%;
    padding:10px;
    border:1px solid #c9a96a88;
    background:#c9a96a17;
    color:#ead7a5;
    font:9px Montserrat;
    letter-spacing:.1em;
    cursor:pointer
  }

  .sma-assemble:hover:not(:disabled),.sma-equip:hover{
    background:#c9a96a30
  }

  .sma-assemble:disabled{
    opacity:.35;
    cursor:not-allowed
  }

  .sma-result{
    display:none;
    margin-top:12px;
    padding:14px;
    border:1px dashed #c9a96a88;
    background:#c9a96a0b;
    animation:smaReveal .6s ease both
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

  .sma-cosmetics{display:grid;gap:7px}

  .sma-cosmetic{
    padding:10px;
    border:1px solid #c9a96a33;
    background:#ffffff06
  }

  .sma-cosmetic strong{
    display:block;
    color:#ead7a5;
    font:11px Montserrat
  }

  .sma-cosmetic p{
    margin:5px 0 9px;
    color:#aeb8c7;
    font:13px 'Crimson Pro',Georgia,serif
  }

  .sma-sound{
    margin-top:13px;
    width:100%;
    padding:8px;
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

  .sma-cursor-particle{
    position:fixed;
    z-index:9997;
    pointer-events:none;
    width:7px;
    height:7px;
    border-radius:50%;
    animation:smaParticle .75s ease-out forwards
  }

  @keyframes smaReveal{
    from{opacity:0;transform:translateY(7px)}
    to{opacity:1;transform:none}
  }

  @keyframes smaParticle{
    to{
      opacity:0;
      transform:translate(var(--dx),var(--dy)) scale(.1)
    }
  }

  body.sma-cosmetic-rogarium .sma-cursor-particle{
    background:#fff;
    box-shadow:0 0 9px #fff
  }

  body.sma-cosmetic-bretium .sma-cursor-particle{
    background:#dceaff;
    box-shadow:0 0 9px #9ec8ff
  }

  body.sma-cosmetic-linium .sma-cursor-particle{
    background:#b9a7ff;
    box-shadow:0 0 12px #b9a7ff
  }

  body.sma-cosmetic-rabarium .sma-cursor-particle{
    background:#ffc36a;
    box-shadow:0 0 10px #ff8a36
  }

  body.sma-cosmetic-gongium .sma-cursor-particle{
    background:#8c54ad;
    box-shadow:0 0 12px #8c54ad
  }

  body.sma-cosmetic-bhenlium .sma-cursor-particle{
    background:#d5e8d8;
    box-shadow:0 0 9px #a5d7bd
  }

  body.sma-cosmetic-asharium .sma-cursor-particle{
    background:#d6b4a0;
    box-shadow:0 0 10px #ff9a61
  }

  body.sma-cosmetic-krackabrium .sma-cursor-particle{
    background:#ffe6a1;
    box-shadow:0 0 13px #ffb32e
  }

  body.sma-cosmetic-shatrium .sma-cursor-particle{
    background:#91e2ef;
    box-shadow:0 0 10px #91e2ef
  }

  body.sma-cosmetic-rahalium .sma-cursor-particle{
    background:#a8d8ff;
    box-shadow:0 0 12px #d5bfff
  }

  body.sma-cosmetic-grailium .sma-cursor-particle{
    background:#fff0c9;
    box-shadow:0 0 12px #ead7a5
  }

  @media(max-width:560px){
    .sma-dock{right:12px;bottom:12px}
    .sma-toggle{width:44px;height:44px}
    .sma-panel{padding:18px 15px}
    .sma-fragments{grid-template-columns:repeat(3,minmax(0,1fr))}
  }

  @media(prefers-reduced-motion:reduce){
    .sma-panel,.sma-toggle,.sma-fragment,.sma-toast{transition:none}
    .sma-cursor-particle{display:none}
  }
  `;

  // ============================================================
  // MOUNT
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
        <div class="sma-fragments" id="smaFragmentsList"></div>

        <div class="sma-base">
          <strong data-sma="baseTitle"></strong>
          <span data-sma="baseHint"></span>
        </div>

        <section class="sma-workshop">
          <div class="sma-workshop-kicker" data-sma="workshop"></div>
          <h3 class="sma-workshop-title" data-sma="workshopTitle"></h3>
          <p class="sma-workshop-text" data-sma="workshopText"></p>
          <button class="sma-assemble" id="smaAssemble" type="button"></button>
          <div class="sma-result" id="smaAssemblyResult"></div>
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
        playSound();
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
        playSound();
        render();
      });

    document.getElementById('smaFragmentsList')
      .addEventListener('click',event=>{
        const button=event.target.closest('[data-fragment]');
        if(button)toggleFragment(button.dataset.fragment);
      });

    document.getElementById('smaAssemble')
      .addEventListener('click',transmute);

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

    render();
  }

  // ============================================================
  // OPEN / CLOSE
  // ============================================================

  function setOpen(open){
    const panel=document.getElementById('smaAchievementsPanel');
    const button=document.getElementById('smaAchievementsToggle');

    if(!panel||!button)return;

    panel.classList.toggle('is-open',open);
    panel.setAttribute('aria-hidden',String(!open));
    button.setAttribute('aria-expanded',String(open));

    if(open)playSound('click');
  }

  // ============================================================
  // FRAGMENT SELECTION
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

    if(!recipe.parts.every(id=>unlockedFragments().includes(id))){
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

    // Une transmutation réussie débloque Convergence.
    unlock('convergence');

    save();
    playSound('success');
    render();

    const result=document.getElementById('smaAssemblyResult');

    result.classList.add('is-visible');

    result.innerHTML=`
      <h4>${escapeHTML(t().discovered)} — ${escapeHTML(recipe.name)}</h4>
      <p>${escapeHTML(recipe[language])}</p>
      <p><strong>${escapeHTML(t().cosmetic)} :</strong>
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
  // COSMETICS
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
    document.querySelectorAll('body').forEach(body=>{
      [...body.classList].forEach(className=>{
        if(className.startsWith('sma-cosmetic-')){
          body.classList.remove(className);
        }
      });

      if(state.equipped){
        body.classList.add('sma-cosmetic-'+state.equipped);
      }
    });
  }

  // ============================================================
  // RENDER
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

    // Filters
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

    // Sorting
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

    // Achievements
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

    // Workshop button
    document.getElementById('smaAssemble').textContent=
      `${c.assemble} (${state.selectedFragments.length})`;

    // Result
    const result=document.getElementById('smaAssemblyResult');
    const latest=RECIPES.find(
      r=>r.id===state.crafted[state.crafted.length-1]
    );

    if(latest){
      result.classList.add('is-visible');

      result.innerHTML=`
        <h4>${escapeHTML(c.discovered)} — ${escapeHTML(latest.name)}</h4>
        <p>${escapeHTML(latest[language])}</p>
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

    // Cosmetics
    document.getElementById('smaCosmetics').innerHTML=
      state.crafted.length
        ?state.crafted.map(id=>{
          const recipe=RECIPES.find(r=>r.id===id);
          if(!recipe)return '';

          const active=state.equipped===id;

          return `
            <div class="sma-cosmetic">

              <strong>
                ${escapeHTML(recipe.cosmeticName)}
                ${active?' — '+escapeHTML(c.equipped):''}
              </strong>

              <p>${escapeHTML(recipe.cosmeticDesc)}</p>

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

    // Sound
    document.getElementById('smaSound').textContent=
      `${c.sound} : ${state.sound?c.soundOn:c.soundOff}`;

    // MAAT ARCHIVE FIX
    // L'archive n'existe pas dans le DOM avant le déblocage.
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

    // Progress
    const count=state.unlocked.length;

    document.getElementById('smaAchievementsCount').textContent=
      `${count} / ${ACHIEVEMENTS.length}`;

    document.getElementById('smaAchievementsBar').style.width=
      `${count/ACHIEVEMENTS.length*100}%`;

    document.getElementById('smaAchievementsBadge').textContent=
      String(count);

    // Toggle labels
    const toggle=document.getElementById('smaAchievementsToggle');

    toggle.title=c.open;
    toggle.setAttribute('aria-label',c.open);

    document.getElementById('smaAchievementsClose')
      .setAttribute('aria-label',c.close);

    applyCosmetic();
  }

  // ============================================================
  // CURRENT PAGE
  // ============================================================

  function currentPageId(){
    const explicit=document.body&&document.body.dataset.progressPage;

    if(explicit)return explicit.toLowerCase();

    const file=(location.pathname.split('/').pop()||'').toLowerCase();

    if(!file||file==='index.html')return 'index';

    return file.replace(/\.html?$/,'');
  }

  // ============================================================
  // PAGE TRACKING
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
  // LINK TRACKING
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
  // SCROLL TRACKING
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
  // TIME TRACKING
  // ============================================================

  function trackTime(){
    setTimeout(()=>unlock('patient'),120000);
    setTimeout(()=>unlock('deep-reader'),240000);
    setTimeout(()=>unlock('reader'),480000);
  }

  // ============================================================
  // VISIT TRACKING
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
  // SECRET WORD — MAAT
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
    });
  }

  // ============================================================
  // LANGUAGE TRACKING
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
    });
  }

  // ============================================================
  // CURSOR COSMETICS
  // ============================================================

  function cursorTrail(){
    let last=0;

    document.addEventListener('pointermove',event=>{
      if(
        !state.equipped||
        matchMedia('(prefers-reduced-motion: reduce)').matches
      ){
        return;
      }

      const now=performance.now();

      if(now-last<48)return;
      last=now;

      const particle=document.createElement('i');

      particle.className='sma-cursor-particle';
      particle.style.left=event.clientX+'px';
      particle.style.top=event.clientY+'px';

      particle.style.setProperty(
        '--dx',
        (Math.random()*34-17)+'px'
      );

      particle.style.setProperty(
        '--dy',
        (Math.random()*-35-8)+'px'
      );

      document.body.appendChild(particle);

      setTimeout(()=>particle.remove(),800);
    },{passive:true});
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
  // PUBLIC API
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
        crafted:state.crafted.includes(recipe.id)
      }));
    },

    equip
  };

  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded',init,{once:true});
  }else{
    init();
  }

})();
