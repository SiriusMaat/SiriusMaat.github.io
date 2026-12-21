/* Sirius’Maat — complément LoreWindows pour les pages Crabb
   À charger APRÈS ../../LoreWindows.js.
   Complète les identifiants employés dans Crabbs.html et remplace
   l’ancienne interaction fragile par une fenêtre accessible. */
(() => {
  "use strict";
  const api = window.SiriusLoreWindows;
  if (!api || !api.data) {
    console.error("[SiriusLoreWindows] Le fichier LoreWindows.js principal doit être chargé avant ce complément.");
    return;
  }
  const EXTRA = {
    "ali-ila": ["Ali’Ila", "Philosophie auraan", "Courant parfois appelé Haut Auraan, qui accorde une grande importance à l’expression artistique, à la beauté et à la liberté individuelle.", "Ali’Ila", "Auraan philosophy", "A tradition sometimes called High Auraan, emphasizing artistic expression, beauty and individual freedom."],
    "ali-rahalilo": ["Ali-Rahalilo", "Divinité primordiale", "Présence diffuse du changement et de la métamorphose. Les Auraan le vénèrent notamment sous les noms d’Ali, Raha et Lilo.", "Ali-Rahalilo", "Primordial deity", "A diffuse presence of change and metamorphosis. The Auraan revere this being under names including Ali, Raha and Lilo."],
    "antilia-chanya": ["Antilia Chanya", "Personnage", "Crabb d’ascendance mêlée Roch-Arcanis, d’ascendance Stellarrian. Elle a grandi entre Stelaya, Parariye et Amarynthe et a contribué à des découvertes sur la Fortification innée.", "Antilia Chanya", "Character", "A Crabb of mixed Roch-Arcanis ancestry, with Stellarrian heritage. She grew up between Stelaya, Parariye and Amarynthe and contributed to discoveries concerning innate Fortification."],
    "aquaan": ["Aquaan", "Peuple Crabb", "L’une des six grandes lignées Crabb. Leur histoire, leurs caractéristiques et leurs cités sont distinctes de celles des autres peuples Crabb.", "Aquaan", "Crabb people", "One of the six great Crabb lineages. Their history, traits and cities differ from those of the other Crabb peoples."],
    "arcanis": ["Arcanis", "Peuple Crabb", "Le sixième grand peuple Crabb. Son histoire, sa nature et sa place parmi les Crabb restent entourées de mystère dans les notes de Chelyn.", "Arcanis", "Crabb people", "The sixth great Crabb people. Their history, nature and place among the Crabb remain mysterious in Chelyn’s notes."],
    "asharana": ["Asharana", "Nom alternatif", "Nom couramment employé pour désigner Ashararna.", "Asharana", "Alternate name", "A commonly used name for Ashararna."],
    "auraan": ["Auraan", "Peuple Crabb", "L’une des six grandes lignées Crabb. Les Auraan sont liés à la mobilité, aux cités flottantes et à la maîtrise de la gravité.", "Auraan", "Crabb people", "One of the six great Crabb lineages. The Auraan are associated with mobility, floating cities and the mastery of gravity."],
    "baiseurs-du-krackabraham": ["Baiseurs du Krackabraham", "Groupe / surnom", "Mentionné dans les notes de Chelyn. Description détaillée non établie dans cet article.", "Krackabraham’s [group]", "Group / nickname", "Mentioned in Chelyn’s notes. This article does not establish a detailed description."],
    "bouaan": ["Bouaan", "Branche Crabb", "Branche distincte de la famille Crabb. Les Bouaan sont notamment présents à Tar’Lenga’Am et participent à la défense de Santa’Epirre.", "Bouaan", "Crabb branch", "A distinct branch of the Crabb family. The Bouaan are notably present in Tar’Lenga’Am and take part in the defence of Santa’Epirre."],
    "brumaans": ["Brumaans", "Lignée métissée", "Population issue d’une ascendance mêlant Aquaan et Auraan. Hoolii Hilo’Ila est cité comme exemple de cette ascendance.", "Brumaans", "Mixed lineage", "A population with mixed Aquaan and Auraan ancestry. Hoolii Hilo’Ila is cited as an example."],
    "cendraan": ["Cendraan", "Lignée métissée", "Population issue des unions entre Auraan et Ignaan. Elle occupe une place importante dans l’identité de l’Alliance Cendrée et symbolise la coexistence entre les deux peuples.", "Cendraan", "Mixed lineage", "A population descended from unions between Auraan and Ignaan. It plays an important role in the identity of the Ashen Alliance and symbolizes coexistence between the two peoples."],
    "cendraan-vaporizers": ["Vaporisateurs Cendraan", "Objet / technologie", "Mentionné dans les notes de Chelyn. Les détails techniques ne sont pas précisés dans cet article.", "Cendraan Vaporizers", "Object / technology", "Mentioned in Chelyn’s notes. Technical details are not specified in this article."],
    "chelyn-dragand": ["Chelyn Dragand", "Personnage / autrice", "Autrice des notes consacrées aux peuples Crabb. Elle signe depuis Van’Essan, Tar’Amarynthe et le Stellarium.", "Chelyn Dragand", "Character / author", "Author of the notes on the Crabb peoples. The notes are signed from Van’Essan, Tar’Amarynthe and the Stellarium."],
    "chronologie": ["Chronologie", "Document / repère historique", "Document historique dans lequel sont notamment rapportés les exploits de Rog’Rog, premier individu à avoir reçu le titre de Gral’Terraan.", "Chronology", "Document / historical reference", "A historical record that includes the deeds of Rog’Rog, the first individual to receive the title Gral’Terraan."],
    "chronology": ["Chronologie", "Document / repère historique", "Document historique dans lequel sont notamment rapportés les exploits de Rog’Rog, premier individu à avoir reçu le titre de Gral’Terraan.", "Chronology", "Document / historical reference", "A historical record that includes the deeds of Rog’Rog, the first individual to receive the title Gral’Terraan."],
    "circus-freaks-d-ormene": ["Singuliers du Cirque d’Ormène", "Groupe", "Mentionné dans les notes de Chelyn. Description détaillée non établie dans cet article.", "Ormène Circus Freaks", "Group", "Mentioned in Chelyn’s notes. This article does not establish a detailed description."],
    "crackers-of-abraham": ["Crackers of Abraham", "Groupe", "Mentionné dans les notes de Chelyn. Description détaillée non établie dans cet article.", "Crackers of Abraham", "Group", "Mentioned in Chelyn’s notes. This article does not establish a detailed description."],
    "doon": ["Doon", "Individu / groupe", "Mentionné dans les notes de Chelyn. Description détaillée non établie dans cet article.", "Doon", "Individual / group", "Mentioned in Chelyn’s notes. This article does not establish a detailed description."],
    "ges-ganghar": ["Ges’Ganghar", "Groupe militaire", "Groupe dont les instruments transmettent des ordres à travers le champ de bataille. Leurs armées jouent littéralement de la musique pendant les combats.", "Ges’Ganghar", "Military group", "A group whose instruments transmit orders across the battlefield. Their armies literally play music while fighting."],
    "gral-terraans": ["Gral’Terraans", "Lignée / phénomène", "Nom donné aux Terraans qui connaissent une croissance exceptionnelle et deviennent beaucoup plus grands. L’origine du phénomène reste incertaine.", "Gral’Terraans", "Lineage / phenomenon", "Name given to Terraans who undergo exceptional growth and become much larger. The cause of the phenomenon remains uncertain."],
    "hak-abor": ["Hak’Abor", "Corps militaire terraan", "Surnommés les Bûcherons, ils s’attaquent aux jambes des Géants à coups de haches.", "Hak’Abor", "Terran military corps", "Nicknamed the Lumberjacks, they attack Giants’ legs with axes."],
    "hal-hory": ["Hal’Hory", "Corps de soutien terraan", "Soigneurs capables de se battre aussi bien qu’ils soignent.", "Hal’Hory", "Terran support corps", "Healers who are as capable in battle as they are at treating the wounded."],
    "hoolii-hilo-ila": ["Hoolii Hilo’Ila", "Personnage / Brumaan", "Individu issu d’une ascendance Aquaan-Auraan, parfois présent dans les cercles de la noblesse de Telola. Chelyn apprécie son talent pour se moquer des personnes trop fières d’elles-mêmes.", "Hoolii Hilo’Ila", "Character / Brumaan", "An individual of Aquaan-Auraan ancestry, sometimes found in Telola’s noble circles. Chelyn appreciates his talent for mocking people who take themselves too seriously."],
    "ignaan": ["Ignaan", "Peuple Crabb", "L’une des six grandes lignées Crabb. Les Ignaan sont notamment associés aux Auraan dans l’histoire des Cendraan.", "Ignaan", "Crabb people", "One of the six great Crabb lineages. The Ignaan are notably connected with the Auraan in the history of the Cendraan."],
    "klet-abor": ["Klet’Abor", "Corps militaire terraan", "Corps spécialisé dans l’immobilisation des Géants au moyen de grappins et de chaînes.", "Klet’Abor", "Terran military corps", "A corps specialized in immobilizing Giants with grappling hooks and chains."],
    "krack-akken": ["Krack’Akken", "Créature / terme", "Mentionné dans les notes de Chelyn. Description détaillée non établie dans cet article.", "Krack’Akken", "Creature / term", "Mentioned in Chelyn’s notes. This article does not establish a detailed description."],
    "krackabraham": ["Krackabraham", "Divinité primordiale", "Divinité associée au feu et aux explosions. Certaines communautés Ignaan du nord se tournent vers Saint Grail plutôt que vers Krackabraham.", "Krackabraham", "Primordial deity", "A deity associated with fire and explosions. Some northern Ignaan communities turn to Saint Grail rather than Krackabraham."],
    "lagaal-faldoon": ["Lagaal Faldoon", "Personnage / groupe", "Mentionné dans les notes de Chelyn. Description détaillée non établie dans cet article.", "Lagaal Faldoon", "Character / group", "Mentioned in Chelyn’s notes. This article does not establish a detailed description."],
    "lancers-de-lixe": ["Lanciers de Lixe", "Groupe militaire", "Mentionné dans les notes de Chelyn. Description détaillée non établie dans cet article.", "Lixe Lancers", "Military group", "Mentioned in Chelyn’s notes. This article does not establish a detailed description."],
    "mac-alheru": ["Mac’Alheru", "Personnage / groupe", "Mentionné dans les notes de Chelyn. Description détaillée non établie dans cet article.", "Mac’Alheru", "Character / group", "Mentioned in Chelyn’s notes. This article does not establish a detailed description."],
    "magmaan": ["Magmaan", "Lignée métissée", "Lignée issue du métissage entre Ignaan et Terraans.", "Magmaan", "Mixed lineage", "A lineage descended from Ignaan and Terraan ancestry."],
    "morgguh-morgguh": ["Morgguh", "Organisation sociale terraan", "Les Terraans vivent principalement en tribus appelées Morgguh. Ces groupes entretiennent des liens anciens et peuvent se réunir au sein d’ensembles plus vastes.", "Morgguh", "Terran social organization", "The Terraans mainly live in tribes called Morgguh. These groups maintain longstanding ties and may gather into larger groupings."],
    "morgguh-racham": ["Morgguh Racham", "Groupe terraan", "Groupe mentionné dans les notes de Chelyn. Les informations disponibles ici ne permettent pas d’en préciser davantage l’organisation.", "Morgguh Racham", "Terran group", "A group mentioned in Chelyn’s notes. The available information here does not establish further details about its organization."],
    "orc": ["Orc", "Peuple", "Peuple mentionné dans les notes de Chelyn. Description détaillée non établie dans cet article.", "Orc", "People", "A people mentioned in Chelyn’s notes. This article does not establish a detailed description."],
    "paumes-de-raha": ["Paumes de Raha", "Élément culturel", "Expression ou élément culturel cité dans les notes de Chelyn. Le contexte disponible ne permet pas d’en préciser le sens.", "Palms of Raha", "Cultural element", "An expression or cultural element mentioned in Chelyn’s notes. The available context does not establish its meaning."],
    "paumes-de-rahalilo": ["Paumes de Rahalilo", "Élément culturel", "Expression ou élément culturel cité dans les notes de Chelyn. Le contexte disponible ne permet pas d’en préciser le sens.", "Palms of Rahalilo", "Cultural element", "An expression or cultural element mentioned in Chelyn’s notes. The available context does not establish its meaning."],
    "parariye": ["Parariye", "Cité auraan", "Cité associée aux Auraan. Antilia Chanya a grandi entre Stelaya, Parariye et Amarynthe.", "Parariye", "Auraan city", "A city associated with the Auraan. Antilia Chanya grew up between Stelaya, Parariye and Amarynthe."],
    "roch": ["Roch", "Peuple Crabb", "L’une des six grandes lignées Crabb. Les Roch ont notamment accueilli des Arcanis après la chute de Tar Arcanis.", "Roch", "Crabb people", "One of the six great Crabb lineages. The Roch notably sheltered Arcanis after the fall of Tar Arcanis."],
    "rochs": ["Rochs", "Peuple Crabb", "Variante du nom Roch, employée dans certains contextes.", "Rochs", "Crabb people", "A variant of the name Roch, used in some contexts."],
    "shra-kreen": ["Shra-Kreen", "Humanoïdes corrompus", "Humanoïdes locaux corrompus par les Shrakrull. Ils doivent être distingués des Thri-Kreen, qui possèdent leur propre conscience et identité.", "Shra-Kreen", "Corrupted humanoids", "Local humanoids corrupted by the Shrakrull. They must be distinguished from the Thri-Kreen, who possess their own consciousness and identity."],
    "shrakrull": ["Shrakrull", "Puissance parasitaire", "Puissance parasitaire associée à la corruption des Shra-Kreen. Les révoltes contre les Shrakrull ont laissé des traces profondes dans les lignées Crabb.", "Shrakrull", "Parasitic power", "A parasitic power associated with the corruption of the Shra-Kreen. Rebellions against the Shrakrull left deep marks on Crabb lineages."],
    "singuliers-du-cirque-d-ormene": ["Singuliers du Cirque d’Ormène", "Groupe", "Mentionné dans les notes de Chelyn. Description détaillée non établie dans cet article.", "Singulars of the Ormène Circus", "Group", "Mentioned in Chelyn’s notes. This article does not establish a detailed description."],
    "sirius-maat": ["Sirius’Maat", "Monde", "Monde sur lequel se sont déroulés les événements historiques évoqués dans les notes de Chelyn.", "Sirius’Maat", "World", "The world on which the historical events discussed in Chelyn’s notes took place."],
    "sooraa": ["Sooraa", "Cité / civilisation", "Sooraa est citée parmi les grandes bibliothèques anciennes du continent, dont l’ancienneté est toutefois dépassée par le Pilier du Savoir de Poth Breter.", "Sooraa", "City / civilization", "Sooraa is mentioned among the continent’s great ancient libraries, though they are older still than the Pillar of Knowledge of Poth Breter."],
    "stelaya": ["Stelaya", "Cité auraan", "L’une des cités mobiles importantes des Auraan. Antilia Chanya a grandi entre Stelaya, Parariye et Amarynthe.", "Stelaya", "Auraan city", "One of the important mobile cities of the Auraan. Antilia Chanya grew up between Stelaya, Parariye and Amarynthe."],
    "stellarium": ["Stellarium", "Institution", "Institution associée notamment aux créations technomagiques présentes à Tar Amarynthe. Chelyn signe ses notes depuis le Stellarium.", "Stellarium", "Institution", "An institution associated notably with the technomagical creations found in Tar Amarynthe. Chelyn signs her notes from the Stellarium."],
    "tar-amarynthe": ["Tar Amarynthe", "Cité Roch", "Grande cité Roch, centre marchand et refuge occidental. Sa population est diverse et environ un Roch sur deux cents y possède des origines mixtes.", "Tar Amarynthe", "Roch city", "A major Roch city, western refuge and trading centre. Its population is diverse, and around one Roch in two hundred has mixed ancestry."],
    "tar-aquaan": ["Tar Aquaan", "Cité", "Cité mentionnée dans les notes de Chelyn.", "Tar Aquaan", "City", "A city mentioned in Chelyn’s notes."],
    "tar-aquapol": ["Tar Aquapol", "Cité", "Cité mentionnée dans les notes de Chelyn.", "Tar Aquapol", "City", "A city mentioned in Chelyn’s notes."],
    "tar-arcanis": ["Tar Arcanis", "Ancienne cité Arcanis", "Ancienne cité Arcanis dont la chute a conduit les Arcanis à trouver refuge parmi les Roch.", "Tar Arcanis", "Former Arcanis city", "Former Arcanis city whose fall led the Arcanis to seek refuge among the Roch."],
    "tar-auraan": ["Tar Auraan", "Ancienne cité auraan", "Ancienne cité construite dans une région où la gravité était presque inexistante. Elle fut détruite lors de l’arrivée des Géants.", "Tar Auraan", "Former Auraan city", "A former city built in a region where gravity was almost nonexistent. It was destroyed when the Giants arrived."],
    "tar-ignaan": ["Tar Ignaan", "Cité", "Cité mentionnée dans les notes de Chelyn.", "Tar Ignaan", "City", "A city mentioned in Chelyn’s notes."],
    "tar-la-calic": ["Tar La Calic", "Cité / lieu", "Lieu mentionné dans les notes de Chelyn.", "Tar La Calic", "City / place", "A place mentioned in Chelyn’s notes."],
    "tar-lenga-am": ["Tar’Lenga’Am", "Cité", "Cité où les Bouaan sont notamment présents.", "Tar’Lenga’Am", "City", "A city where the Bouaan are notably present."],
    "tar-lixe": ["Tar Lixe", "Ancienne cité / région", "Lieu autour duquel le rapprochement culturel entre Auraan et Ignaan s’est développé, environ mille ans avant la chute de Tar’Ormène.", "Tar Lixe", "Former city / region", "A place around which cultural rapprochement between the Auraan and Ignaan developed, about a thousand years before the fall of Tar’Ormène."],
    "tar-ormene": ["Tar’Ormène", "Cité / région historique", "Lieu dont la chute sert de repère chronologique dans l’histoire des premières générations Cendraan.", "Tar’Ormène", "City / historical region", "A place whose fall serves as a chronological reference in the history of the first Cendraan generations."],
    "tar-roch": ["Tar Roch", "Cité Roch", "Refuge historique pour les Crabb qui n’avaient plus d’endroit où vivre lorsque les autres peuples quittaient les anciennes cités ou fuyaient les invasions des Géants.", "Tar Roch", "Roch city", "A historical refuge for Crabb who had nowhere else to live as other peoples left the ancient cities or fled Giant invasions."],
    "tar-tichaubron": ["Tar Tichaubron", "Cité Roch", "Grande cité Roch traditionnelle et militariste, tournée vers la défense du nord, notamment face à Ropustopol. Ses habitants sont appelés Tichaubrans.", "Tar Tichaubron", "Roch city", "A major traditional and militaristic Roch city, focused on defending the north, particularly against Ropustopol. Its inhabitants are called Tichaubrans."],
    "targguh": ["Targguh", "Confédération tribale terraan", "Ensemble plus vaste pouvant réunir plusieurs Morgguh. Ses membres circulent, échangent leurs savoir-faire et entretiennent des liens anciens.", "Targguh", "Terran tribal grouping", "A larger grouping that may unite several Morgguh. Its members travel, exchange skills and maintain longstanding ties."],
    "tel-riod": ["Tel’Rhiod", "Lieu", "Lieu mentionné dans les notes de Chelyn.", "Tel’Rhiod", "Place", "A place mentioned in Chelyn’s notes."],
    "terraans": ["Terraans", "Peuple Crabb", "L’une des six grandes lignées Crabb. Les Terraans vivent principalement en tribus appelées Morgguh et sont réputés pour leur grande taille et leur sensibilité exceptionnelle aux vibrations.", "Terraans", "Crabb people", "One of the six great Crabb lineages. The Terraans mainly live in tribes called Morgguh and are known for their great height and exceptional sensitivity to vibrations."],
    "thri-kreen": ["Thri-Kreen", "Peuple", "Êtres ayant développé leur propre conscience et leur propre identité. Les héritages Thri-Kreen doivent être distingués des Shra-Kreen corrompus par les Shrakrull.", "Thri-Kreen", "People", "Beings who have developed their own consciousness and identity. Thri-Kreen heritage must be distinguished from the Shra-Kreen corrupted by the Shrakrull."],
    "to-ingar": ["To’Ingar", "Corps militaire terraan", "Corps militaire qui manie d’immenses arcs adaptés aux grandes silhouettes des Terraans.", "To’Ingar", "Terran military corps", "A military corps that wields immense bows designed for the large frames of the Terraans."],
    "van-essan": ["Van’Essan", "Lieu / institution", "Lieu ou institution depuis lequel Chelyn Dragand signe ses notes. L’article ne donne pas davantage de précisions.", "Van’Essan", "Place / institution", "A place or institution from which Chelyn Dragand signs her notes. The article provides no further details."],
    "amarynthien": ["Amarynthien", "Démonyme", "Habitants de Tar Amarynthe.", "Amarynthien", "Demonym", "The inhabitants of Tar Amarynthe."],
    "agyuu": ["Agyuu", "Lignée / groupe", "Mentionné dans les notes de Chelyn. Les informations disponibles ici ne permettent pas d’en préciser davantage la nature.", "Agyuu", "Lineage / group", "Mentioned in Chelyn’s notes. The available information here does not establish further details."]
  };

  const normalize = value => String(value || "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’‘`´]/g, "'")
    .replace(/[‐‑‒–—]/g, "-")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-");

  const alias = {
    "ali-ila": "ali-ila",
    "ali'ila": "ali-ila",
    "ali’ila": "ali-ila",
    "ali-rahililo": "alirahalilo",
    "ali-rahalilo": "alirahalilo",
    "aliha-rahilo": "alirahalilo",
    "amarynthians": "amarynthien",
    "tar-amarynthe": "tar-amarynthe",
    "tar-tichaubron": "tar-tichaubron",
    "tichaubran": "tar-tichaubron",
    "tichaubrans": "tar-tichaubron",
    "sha-thri": "sha-thri",
    "shathri": "sha-thri",
    "thri-kreen": "thri-kreen",
    "thri kreen": "thri-kreen",
    "shra-kreen": "shra-kreen",
    "crabb": "crabbs",
    "crabb-terrans": "terraans",
    "terrans": "terraans",
    "morgguh-morgguh": "morgguh-morgguh",
    "morgguh-racham": "morgguh-racham",
    "paumes-de-raha": "paumes-de-raha",
    "paumes-de-rahalilo": "paumes-de-rahalilo",
    "tel-rhiod": "tel-riod",
    "tel'rhiod": "tel-riod",
    "tel’rhiod": "tel-riod",
    "siriusmaat": "sirius-maat",
    "sirius-maat": "sirius-maat"
  };

  for (const [key, values] of Object.entries(EXTRA)) {
    const [ft, fc, fd, et, ec, ed] = values;

    if (!api.data[key]) {
      api.data[key] = {
        fr: {
          title: ft,
          category: fc,
          description: fd,
          url: "",
          linkLabel: "Consulter la page"
        },
        en: {
          title: et,
          category: ec,
          description: ed,
          url: "",
          linkLabel: "Visit the page"
        }
      };
    } else {
      // Complète les fiches déjà présentes mais laissées vides dans l'ancien fichier.
      for (const [lang, title, category, description, label] of [
        ["fr", ft, fc, fd, "Consulter la page"],
        ["en", et, ec, ed, "Visit the page"]
      ]) {
        const current = api.data[key][lang] || {};
        api.data[key][lang] = {
          ...current,
          title: current.title || title,
          category: current.category || category,
          description: current.description || description,
          url: current.url === "https://siriusmaat.github.io/" ? "" : (current.url || ""),
          linkLabel: current.linkLabel || label
        };
      }
    }
  }

  Object.assign(api.aliases || {}, alias);

  // Les anciennes fiches sans URL dédiée pointaient toutes vers l’accueil :
  // on retire ce faux lien plutôt que de conduire le lecteur au mauvais endroit.
  for (const entry of Object.values(api.data)) {
    for (const lang of ["fr", "en"]) {
      if (entry[lang]?.url === "https://siriusmaat.github.io/") {
        entry[lang].url = "";
      }
    }
  }

  const resolve = key => {
    const n = normalize(key);
    if (api.data[n]) return n;
    if (alias[n] && api.data[alias[n]]) return alias[n];

    if (api.aliases) {
      for (const [a, target] of Object.entries(api.aliases)) {
        if (normalize(a) === n && api.data[target]) return target;
      }
    }

    return null;
  };

  const STYLE_ID = "sirius-lore-card-v3-style";

  if (!document.getElementById(STYLE_ID)) {
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      .sirius-lore-link {
        color: inherit;
        text-decoration: underline;
        text-decoration-style: dotted;
        text-decoration-color: #c9a96a;
        text-underline-offset: 3px;
        cursor: pointer;
      }

      .sirius-lore-link:hover,
      .sirius-lore-link:focus-visible {
        color: #f4d99e;
        text-decoration-style: solid;
        outline-offset: 3px;
      }

      #sirius-lore-card-v3 {
        position: fixed;
        z-index: 2147483000;
        left: 0;
        top: 0;
        width: min(430px, calc(100vw - 28px));
        max-height: min(70vh, 560px);
        overflow: auto;
        box-sizing: border-box;
        padding: 23px 25px 19px;
        color: #eee9dc;
        background: linear-gradient(145deg, rgba(20,31,49,.99), rgba(7,13,25,.995));
        border: 1px solid rgba(201,169,106,.72);
        box-shadow: 0 18px 60px rgba(0,0,0,.65), inset 0 0 28px rgba(201,169,106,.045);
        border-radius: 5px;
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
        transform: translateY(7px);
        transition: opacity .16s ease, transform .16s ease, visibility .16s;
      }

      #sirius-lore-card-v3.is-visible {
        opacity: 1;
        visibility: visible;
        pointer-events: auto;
        transform: translateY(0);
      }

      #sirius-lore-card-v3 .lore-v3-kicker {
        margin: 0 34px 8px 0;
        color: #c9a96a;
        font: 700 9px/1.5 Montserrat, Arial, sans-serif;
        letter-spacing: .2em;
        text-transform: uppercase;
      }

      #sirius-lore-card-v3 .lore-v3-title {
        margin: 0 34px 12px 0;
        color: #f1dfb7;
        font: 500 23px/1.25 Cinzel, Georgia, serif;
      }

      #sirius-lore-card-v3 .lore-v3-description {
        margin: 0;
        color: #d6d2c8;
        font: 15px/1.65 'Crimson Pro', Georgia, serif;
        white-space: pre-line;
      }

      #sirius-lore-card-v3 .lore-v3-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        margin-top: 18px;
        padding-top: 12px;
        border-top: 1px solid rgba(201,169,106,.25);
      }

      #sirius-lore-card-v3 .lore-v3-url {
        color: #d8bc7e;
        font: 11px Montserrat, Arial, sans-serif;
        text-decoration: none;
      }

      #sirius-lore-card-v3 .lore-v3-url:hover {
        text-decoration: underline;
        color: #fff0c9;
      }

      #sirius-lore-card-v3 .lore-v3-close {
        position: absolute;
        right: 12px;
        top: 10px;
        width: 28px;
        height: 28px;
        border: 0;
        background: transparent;
        color: #bdb39f;
        font-size: 22px;
        cursor: pointer;
      }

      #sirius-lore-card-v3 .lore-v3-close:hover {
        color: white;
      }

      @media (max-width: 600px) {
        #sirius-lore-card-v3 {
          left: 14px !important;
          right: 14px !important;
          top: auto !important;
          bottom: 14px !important;
          width: auto;
          max-height: 65vh;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        #sirius-lore-card-v3 {
          transition: none;
        }
      }
    `;
    document.head.appendChild(style);
  }

  // Neutralise l’ancienne fenêtre : les anciennes fonctions restent en mémoire,
  // mais ne peuvent plus afficher une seconde carte par-dessus la nouvelle.
  document.getElementById("sirius-lore-window")?.remove();

  let card = document.getElementById("sirius-lore-card-v3");

  if (!card) {
    card = document.createElement("aside");
    card.id = "sirius-lore-card-v3";
    card.setAttribute("role", "dialog");
    card.setAttribute("aria-live", "polite");
    card.setAttribute("aria-label", "Fiche de lore");
    card.innerHTML = `
      <button class="lore-v3-close" type="button" aria-label="Fermer">×</button>
      <p class="lore-v3-kicker"></p>
      <h3 class="lore-v3-title"></h3>
      <p class="lore-v3-description"></p>
      <div class="lore-v3-footer">
        <a class="lore-v3-url" target="_blank" rel="noopener noreferrer"></a>
        <span></span>
      </div>
    `;
    document.body.appendChild(card);
  }

  let activeLink = null;
  let hideTimer = 0;

  const cancelHide = () => {
    if (hideTimer) clearTimeout(hideTimer);
    hideTimer = 0;
  };

  const hideCard = () => {
    cancelHide();
    card.classList.remove("is-visible");
    activeLink = null;
  };

  const scheduleHide = () => {
    cancelHide();
    hideTimer = setTimeout(() => {
      if (!card.matches(":hover")) hideCard();
    }, 260);
  };

  const position = link => {
    if (window.matchMedia("(max-width: 600px)").matches) return;

    const r = link.getBoundingClientRect();
    const w = card.offsetWidth;
    const h = card.offsetHeight;
    const gap = 12;
    const pad = 12;

    let left = r.left + r.width / 2 - w / 2;
    let top = r.bottom + gap;

    if (top + h > innerHeight - pad) {
      top = r.top - h - gap;
    }

    if (top < pad) {
      top = Math.max(
        pad,
        Math.min(innerHeight - h - pad, r.top + r.height / 2 - h / 2)
      );
    }

    left = Math.max(pad, Math.min(left, innerWidth - w - pad));

    card.style.left = `${left}px`;
    card.style.top = `${top}px`;
  };

  const showCard = (key, link, pinned = false) => {
    const canonical = resolve(key);

    if (!canonical) {
      console.warn(`[SiriusLoreWindows] Identifiant lore inconnu : ${key}`);
      return;
    }

    const entry = api.data[canonical];
    const lang = document.documentElement.lang?.toLowerCase().startsWith("en") ? "en" : "fr";
    const data = entry[lang] || entry.fr || entry.en;

    if (!data) return;

    cancelHide();

    card.querySelector(".lore-v3-kicker").textContent = data.category || "Lore";
    card.querySelector(".lore-v3-title").textContent = data.title || canonical;
    card.querySelector(".lore-v3-description").textContent = data.description || "";

    const a = card.querySelector(".lore-v3-url");

    if (data.url && data.url !== "#") {
      a.href = data.url;
      a.textContent = data.linkLabel || (lang === "en" ? "Visit the page" : "Consulter la page");
      a.hidden = false;
    } else {
      a.hidden = true;
      a.removeAttribute("href");
    }

    activeLink = link || null;
    card.classList.add("is-visible");

    if (link) requestAnimationFrame(() => position(link));

    card.dataset.pinned = pinned ? "true" : "false";
  };

  card.addEventListener("pointerenter", cancelHide);

  card.addEventListener("pointerleave", () => {
    if (card.dataset.pinned !== "true") scheduleHide();
  });

  card.querySelector(".lore-v3-close").addEventListener("click", hideCard);

  document.addEventListener("pointerover", event => {
    const link = event.target.closest?.("[data-lore]");

    if (!link || card.contains(event.target)) return;
    if (event.relatedTarget && link.contains(event.relatedTarget)) return;

    if (resolve(link.dataset.lore)) {
      showCard(link.dataset.lore, link, false);
    }
  });

  document.addEventListener("pointerout", event => {
    const link = event.target.closest?.("[data-lore]");

    if (!link || card.contains(event.target)) return;

    if (event.relatedTarget && (
      link.contains(event.relatedTarget) ||
      card.contains(event.relatedTarget)
    )) return;

    if (card.dataset.pinned !== "true") scheduleHide();
  });

  document.addEventListener("click", event => {
    const link = event.target.closest?.("[data-lore]");

    if (link && !card.contains(link)) {
      const canonical = resolve(link.dataset.lore);

      if (!canonical) return;

      event.preventDefault();
      showCard(canonical, link, true);
      return;
    }

    if (card.classList.contains("is-visible") && !card.contains(event.target)) {
      hideCard();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && card.classList.contains("is-visible")) {
      hideCard();
    }

    if (
      (event.key === "Enter" || event.key === " ") &&
      event.target.matches?.("[data-lore]")
    ) {
      const canonical = resolve(event.target.dataset.lore);

      if (canonical) {
        event.preventDefault();
        showCard(canonical, event.target, true);
      }
    }
  });

  document.addEventListener("focusin", event => {
    const link = event.target.closest?.("[data-lore]");

    if (link && resolve(link.dataset.lore)) {
      showCard(link.dataset.lore, link, true);
    }
  });

  document.addEventListener("focusout", event => {
    if (
      event.target.closest?.("[data-lore]") &&
      !card.contains(event.relatedTarget)
    ) {
      scheduleHide();
    }
  });

  const init = (root = document) => {
    root.querySelectorAll?.("[data-lore]").forEach(link => {
      if (resolve(link.dataset.lore)) {
        link.classList.add("sirius-lore-link");

        if (
          !link.hasAttribute("tabindex") &&
          link.tagName !== "A" &&
          link.tagName !== "BUTTON"
        ) {
          link.tabIndex = 0;
        }
      } else {
        link.classList.remove("sirius-lore-link");
        console.warn(
          `[SiriusLoreWindows] Lien sans fiche : ${link.dataset.lore}`,
          link
        );
      }
    });
  };

  api.version = "3.0.0";
  api.init = init;
  api.show = (key, element) => showCard(key, element, true);
  api.hide = hideCard;
  api.getCanonicalKey = resolve;
  api.refreshLanguage = () => {
    if (activeLink?.isConnected) {
      showCard(
        activeLink.dataset.lore,
        activeLink,
        card.dataset.pinned === "true"
      );
    }
  };
  api.getEntries = () => Object.keys(api.data);

  init();

  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("sirius-lore-window")?.remove();
    init();
  }, { once: true });

  window.addEventListener("load", () => init());
  window.addEventListener("sirius:lore-ready", () => init());
})();
