/* ============================================================
   SIRIUS'MAAT — SIRIUS GRAPH
   Automatic Lore Knowledge Graph
   Version: 1.0.0

   Rôle :
   - Détecter les noms connus de Sirius'Maat dans les articles.
   - Reconnaître leurs variantes typographiques et linguistiques.
   - Identifier les articles présents dans le DOM.
   - Construire automatiquement les connexions entre articles.
   - Générer des données compatibles avec Cytoscape.js.
   - Observer les articles ajoutés dynamiquement.

   Aucun mode édition.
   Aucune modification du contenu des articles.
   Aucune dépendance externe.

   API :
   window.SiriusGraph.refresh()
   window.SiriusGraph.getData()
   window.SiriusGraph.getElements()
   window.SiriusGraph.getStats()
   window.SiriusGraph.getEntities()
   window.SiriusGraph.onUpdate(callback)

   ============================================================ */

(function () {
  "use strict";

  if (window.__SIRIUS_GRAPH__) return;
  window.__SIRIUS_GRAPH__ = true;


  /* ============================================================
     1. CONFIGURATION
     ============================================================ */

  const CONFIG = {

    // Sélecteurs des articles à analyser.
    articleSelectors: [
      "[data-lore-article]",
      "[data-lore-id]",
      ".lore-article",
      ".lore-content",
      ".article-content",
      ".article-content-container",
      ".worldanvil-article",
      "article"
    ],

    // Zones qui ne doivent jamais être analysées.
    ignoredSelectors: [
      "script",
      "style",
      "noscript",
      "template",
      "svg",
      "canvas",
      "iframe",
      "textarea",
      "input",
      "button",
      "select",
      "nav",
      "header",
      "footer",
      "[data-lore-ignore]",
      ".lore-window",
      ".lore-tooltip",
      ".lore-navigation",
      ".breadcrumb",
      ".article-footer",
      ".article-header-navigation"
    ],

    // Observer les modifications du site.
    observeDOM: true,

    // Délai de regroupement des modifications.
    debounceDelay: 350,

    // Nombre maximal de caractères analysés par article.
    // 0 = aucune limite.
    maxArticleLength: 0,

    // Les articles sans correspondance restent dans le graphe.
    keepUnconnectedArticles: true,

    // Une mention doit être présente au moins une fois.
    minimumMentions: 1,

    // Fusionner les articles ayant le même identifiant.
    deduplicateArticles: true,

    // Utiliser les titres comme identifiants de secours.
    generateIdFromTitle: true,

    // Afficher les avertissements dans la console.
    debug: false
  };


  /* ============================================================
     2. REGISTRE DES ENTITÉS DE SIRIUS'MAAT

     Chaque clé est un identifiant permanent.
     name = nom canonique.
     aliases = variantes reconnues.
     type = catégorie de l'entité.

     Les variantes ne créent jamais de doublons.
     ============================================================ */

  const ENTITIES = {

    /* --------------------------------------------------------
       MONDE ET COSMOLOGIE
       -------------------------------------------------------- */

    "sirius-maat": {
      name: "Sirius’Maat",
      type: "world",
      aliases: [
        "Sirius Maat",
        "Sirius'Maat",
        "Sirius’ Mat",
        "Sirius Mat",
        "Sirius-Maat",
        "Sirius Maat"
      ]
    },

    "maat": {
      name: "Maat",
      type: "concept",
      aliases: [
        "Maat"
      ]
    },

    "crabborea": {
      name: "Crabborea",
      type: "place",
      aliases: []
    },

    "shatrium": {
      name: "Shatrium",
      type: "place",
      aliases: [
        "Shatrium"
      ]
    },

    "zone-pivotage": {
      name: "Zone de Pivotage",
      type: "place",
      aliases: [
        "Zone du Pivotage"
      ]
    },

    "calendrier-gravitationnel": {
      name: "Calendrier Gravitationnel",
      type: "concept",
      aliases: []
    },

    "champ-accelerateur": {
      name: "Champ Accélérateur",
      type: "concept",
      aliases: [
        "Champ Accelerateur"
      ]
    },

    "anneaux": {
      name: "Anneaux",
      type: "concept",
      aliases: []
    },

    "couronne-rahalilo": {
      name: "Couronne de Rahalilo",
      type: "object",
      aliases: []
    },

    "alium-rahalium": {
      name: "Alium-Rahalium",
      type: "concept",
      aliases: [
        "Alium Rahalium"
      ]
    },


    /* --------------------------------------------------------
       DIVINITÉS ET ESPRITS
       -------------------------------------------------------- */

    "grail": {
      name: "Grail",
      type: "deity",
      aliases: [
        "Saint Grail",
        "l'Esprit de Grail",
        "Esprit de Grail"
      ]
    },

    "asharana": {
      name: "Asharana",
      type: "deity",
      aliases: []
    },

    "ali-rahalilo": {
      name: "Ali-Rahalilo",
      type: "deity",
      aliases: [
        "Ali Rahalilo",
        "Rahalilo"
      ]
    },

    "krackabraham": {
      name: "Krackabraham",
      type: "deity",
      aliases: [
        "Krakabraham",
        "Krak-Abraham",
        "Krack-Abraham",
        "Krak Abraham",
        "Krack Abraham"
      ]
    },

    "o-nace": {
      name: "O’Nacé",
      type: "deity",
      aliases: [
        "O'Nacé",
        "O Nacé",
        "O-Nacé",
        "O'Nace",
        "O Nace",
        "O-Nace"
      ]
    },

    "sha-thri": {
      name: "Sha-Thri",
      type: "deity",
      aliases: [
        "Sha Thri",
        "Sha'Thri",
        "Sha’Thri",
        "Shathri"
      ]
    },

    "haleine-sha-thri": {
      name: "Haleine de Sha-Thri",
      type: "concept",
      aliases: [
        "Haleine de Sha Thri",
        "Haleine de Sha'Thri",
        "Haleine de Sha’Thri"
      ]
    },


    /* --------------------------------------------------------
       PERSONNAGES ET INDIVIDUS
       -------------------------------------------------------- */

    "doc-rogar": {
      name: "Doc’Rogar",
      type: "person",
      aliases: [
        "Doc'Rogar",
        "Doc Rogar",
        "Doc-Rogar",
        "DocRogar",
        "le Doc’Rogar",
        "le Frère du Ciel",
        "Frère du Ciel"
      ]
    },

    "oshycawe": {
      name: "Oshycawe",
      type: "person",
      aliases: []
    },

    "rabaram": {
      name: "Rabaram",
      type: "person",
      aliases: [
        "Gag’Némon Rabaram",
        "Gag'Némon Rabaram",
        "Gag Némon Rabaram",
        "Gag-Némon Rabaram"
      ]
    },

    "poth-breter": {
      name: "Poth Breter",
      type: "person",
      aliases: [
        "Poth’Breter",
        "Poth-Breter"
      ]
    },

    "bhenlac": {
      name: "Bhenlac",
      type: "person",
      aliases: [
        "Archidruide Bhenlac"
      ]
    },


    /* --------------------------------------------------------
       PEUPLES ET CIVILISATIONS
       -------------------------------------------------------- */

    "granians": {
      name: "Granians",
      type: "people",
      aliases: [
        "Granian",
        "Graniane",
        "Granianes",
        "Granien",
        "Graniens"
      ]
    },

    "crabbs": {
      name: "Crabbs",
      type: "people",
      aliases: [
        "Crabb",
        "Crabbs"
      ]
    },

    "crabbs-terrans": {
      name: "Crabbs Terrans",
      type: "people",
      aliases: [
        "Crabb Terran",
        "Terrans",
        "Terran"
      ]
    },

    "tabaxis": {
      name: "Tabaxis",
      type: "people",
      aliases: [
        "Tabaxi",
        "Tabaxis"
      ]
    },

    "thri-kreen": {
      name: "Thri-Kreen",
      type: "people",
      aliases: [
        "Thri Kreen",
        "Thri’Kreen",
        "Shra-Kreen",
        "Shra Kreen"
      ]
    },

    "aquaan": {
      name: "Aquaan",
      type: "people",
      aliases: [
        "Aquaan"
      ]
    },

    "aquaan-soraa": {
      name: "Aquaan Sooraa",
      type: "people",
      aliases: [
        "Aquaan-Sooraa"
      ]
    },

    "auraan": {
      name: "Auraan",
      type: "people",
      aliases: []
    },

    "tar-auraan": {
      name: "Tar Auraan",
      type: "place",
      aliases: [
        "Tar-Auraan"
      ]
    },

    "tar-manawaa": {
      name: "Tar Manawaa",
      type: "place",
      aliases: [
        "Tar-Manawaa"
      ]
    },

    "at ah-nam": {
      name: "Atah’Nam",
      type: "place",
      aliases: [
        "Atah'Nam",
        "Atah Nam",
        "Atah-Nam"
      ]
    },

    "altiens": {
      name: "Altiens",
      type: "people",
      aliases: [
        "Altien"
      ]
    },

    "gnomes-hauteurs": {
      name: "Gnomes des hauteurs",
      type: "people",
      aliases: [
        "Gnome des hauteurs",
        "Gnomes de hauteur"
      ]
    },

    "freres-ciel": {
      name: "Frères du Ciel",
      type: "people",
      aliases: [
        "Frère du Ciel",
        "Freres du Ciel",
        "Frere du Ciel"
      ]
    },

    "geants": {
      name: "Géants",
      type: "people",
      aliases: [
        "Géant",
        "Geants",
        "Geant",
        "Géante",
        "Géantes",
        "Geante",
        "Geantes"
      ]
    },

    "shaman-geant": {
      name: "Shaman Géant",
      type: "person",
      aliases: [
        "Shaman Geant",
        "Shamane Géant",
        "Shamane Geant",
        "Shamans Géants",
        "Shamans Geants"
      ]
    },


    /* --------------------------------------------------------
       CRÉATURES
       -------------------------------------------------------- */

    "beniela": {
      name: "Bénie’La",
      type: "creature",
      aliases: [
        "Bénie'La",
        "Bénie-La",
        "Bénie La",
        "Benie'La",
        "Benie-La",
        "Benie La",
        "Bénie’Las",
        "Bénie'Las",
        "Benie'Las"
      ]
    },

    "aluines-pequel": {
      name: "Aluines-Pêquel",
      type: "creature",
      aliases: [
        "Aluine-Pêquel",
        "Aluines Pequel",
        "Aluine Pequel",
        "Aluines-Pequel",
        "Aluine-Pequel",
        "Aluines de Pêluqê",
        "Aluine de Pêluqê",
        "Aluines de Peluque",
        "Aluine de Peluque"
      ]
    },


    /* --------------------------------------------------------
       RÉGIONS, VILLES ET LIEUX
       -------------------------------------------------------- */

    "nu-reyu": {
      name: "Nu’Reyu",
      type: "place",
      aliases: [
        "Nu'Reyu",
        "Nu Reyu",
        "Nu-Reyu"
      ]
    },

    "irodeus": {
      name: "Irodeus",
      type: "place",
      aliases: []
    },

    "rachamel": {
      name: "Rachamel",
      type: "place",
      aliases: []
    },

    "manarier": {
      name: "Manarier",
      type: "place",
      aliases: [
        "Manarien"
      ]
    },

    "tel-rhiod": {
      name: "Tel’Rhiod",
      type: "place",
      aliases: [
        "Tel'Rhiod",
        "Tel Rhiod",
        "Tel-Rhiod"
      ]
    },

    "ropustopol": {
      name: "Ropustopol",
      type: "place",
      aliases: []
    },

    "santa-epirre": {
      name: "Santa’Epirre",
      type: "place",
      aliases: [
        "Santa'Epirre",
        "Santa Epirre",
        "Santa-Epirre"
      ]
    },

    "tar-lenga-am": {
      name: "Tar’Lenga’Am",
      type: "place",
      aliases: [
        "Tar'Lenga'Am",
        "Tar Lenga Am",
        "Tar-Lenga-Am"
      ]
    },

    "tar-pararyie": {
      name: "Tar’Pararyie",
      type: "place",
      aliases: [
        "Tar'Pararyie",
        "Tar Pararyie",
        "Tar-Pararyie"
      ]
    },

    "papurika": {
      name: "Papurika",
      type: "place",
      aliases: []
    },

    "rabaram-montagne": {
      name: "Montagne de Rabaram",
      type: "place",
      aliases: [
        "Montagne Rabaram"
      ]
    },

    "amarynthe": {
      name: "Amarynthe",
      type: "place",
      aliases: []
    },

    "rabaram-cite": {
      name: "Rabaram",
      type: "place",
      aliases: []
    },


    /* --------------------------------------------------------
       ORGANISATIONS ET INSTITUTIONS
       -------------------------------------------------------- */

    "stellarium": {
      name: "Stellarium",
      type: "organization",
      aliases: []
    },

    "conseil-chanym": {
      name: "Conseil de Chanym",
      type: "organization",
      aliases: [
        "Conseil des Chanym"
      ]
    },

    "manarisme": {
      name: "Manarisme",
      type: "concept",
      aliases: [
        "Manariste",
        "Manariérisme"
      ]
    },


    /* --------------------------------------------------------
       CALENDRIER ET HISTOIRE
       -------------------------------------------------------- */

    "calendrier-amarynthien": {
      name: "Calendrier Amarynthien",
      type: "concept",
      aliases: [
        "Calendrier Amarynthien",
        "Calendrier Amarynthien"
      ]
    },

    "chute-tar-ormene": {
      name: "Chute de Tar’Ormène",
      type: "event",
      aliases: [
        "Chute de Tar'Ormène",
        "Chute de Tar Ormène",
        "Chute de Tar-Ormène",
        "Chute de Tar Ormene"
      ]
    },

    "crp": {
      name: "CRP",
      type: "concept",
      aliases: []
    }

  };


  /* ============================================================
     3. UTILITAIRES DE NORMALISATION
     ============================================================ */

  function normalizeText(value) {

    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[’‘`´]/g, "'")
      .replace(/[‐‑‒–—]/g, "-")
      .toLowerCase()
      .trim();

  }


  function escapeRegex(value) {

    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  }


  function aliasToRegex(alias) {

    let value = normalizeText(alias);

    value = escapeRegex(value);

    // Apostrophes interchangeables.
    value = value.replace(/'/g, "['’‘`]");

    // Tirets et espaces interchangeables.
    value = value.replace(/[- ]+/g, "[-‐‑‒–—\\s]+");

    // Frontières de mots Unicode.
    return new RegExp(
      "(^|[^\\p{L}\\p{N}])(" +
      value +
      ")(?=$|[^\\p{L}\\p{N}])",
      "giu"
    );

  }


  /* ============================================================
     4. INDEXATION DES ALIAS
     ============================================================ */

  const ALIAS_INDEX = [];

  Object.entries(ENTITIES).forEach(([id, entity]) => {

    const aliases = new Set([
      entity.name,
      ...(entity.aliases || [])
    ]);

    aliases.forEach(alias => {

      if (!alias || alias.length < 2) return;

      ALIAS_INDEX.push({
        id,
        name: entity.name,
        alias,
        type: entity.type,
        regex: aliasToRegex(alias),
        priority: normalizeText(alias).length
      });

    });

  });

  // Les noms les plus longs passent avant les noms courts.
  ALIAS_INDEX.sort((a, b) => b.priority - a.priority);


  /* ============================================================
     5. DÉTECTION DES MENTIONS
     ============================================================ */

  function detectMentions(text) {

    const mentions = new Map();

    if (!text) return mentions;

    const occupied = [];

    for (const entry of ALIAS_INDEX) {

      entry.regex.lastIndex = 0;

      let match;

      while ((match = entry.regex.exec(text)) !== null) {

        const start = match.index + match[1].length;
        const end = start + match[2].length;

        // Évite qu'un alias court soit détecté dans un alias long.
        const overlaps = occupied.some(range =>
          start < range.end && end > range.start
        );

        if (overlaps) continue;

        occupied.push({ start, end });

        if (!mentions.has(entry.id)) {
          mentions.set(entry.id, {
            id: entry.id,
            name: entry.name,
            type: entry.type,
            count: 0,
            variants: new Set()
          });
        }

        const item = mentions.get(entry.id);

        item.count++;
        item.variants.add(match[2]);

      }

    }

    return mentions;

  }


  /* ============================================================
     6. IDENTIFICATION DES ARTICLES
     ============================================================ */

  function getArticleRoots() {

    const selector = CONFIG.articleSelectors.join(",");

    let roots = Array.from(
      document.querySelectorAll(selector)
    );

    // Évite d'analyser plusieurs fois un article imbriqué.
    roots = roots.filter(root => {

      return !roots.some(other =>
        other !== root && other.contains(root)
      );

    });

    if (!roots.length) {

      const main = document.querySelector("main");

      if (main) {
        roots = [main];
      } else if (document.body) {
        roots = [document.body];
      }

    }

    return roots;

  }


  function getCleanText(root) {

    const clone = root.cloneNode(true);

    CONFIG.ignoredSelectors.forEach(selector => {

      clone.querySelectorAll(selector).forEach(element => {
        element.remove();
      });

    });

    let text = clone.textContent || "";

    if (CONFIG.maxArticleLength > 0) {
      text = text.slice(0, CONFIG.maxArticleLength);
    }

    return text.replace(/\s+/g, " ").trim();

  }


  function slugify(value) {

    return normalizeText(value)
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

  }


  function getArticleTitle(root) {

    const explicit =
      root.getAttribute("data-lore-title") ||
      root.getAttribute("data-title");

    if (explicit) return explicit.trim();

    const heading = root.querySelector(
      "h1, .article-title, .lore-title, [data-lore-title]"
    );

    if (heading) return heading.textContent.trim();

    const title = document.title
      .replace(/\s*[|–—-]\s*Sirius.*/i, "")
      .trim();

    return title || "Article sans titre";

  }


  function getArticleId(root, title) {

    const explicit =
      root.getAttribute("data-lore-id") ||
      root.getAttribute("data-article-id") ||
      root.id;

    if (explicit) return slugify(explicit);

    if (CONFIG.generateIdFromTitle) {
      return slugify(title);
    }

    return "article-" + Math.random().toString(36).slice(2);

  }


  /* ============================================================
     7. CORRESPONDANCE ENTRE ARTICLES ET ENTITÉS
     ============================================================ */

  function findEntityForTitle(title) {

    const normalizedTitle = normalizeText(title);

    for (const entry of ALIAS_INDEX) {

      if (normalizeText(entry.alias) === normalizedTitle) {
        return entry.id;
      }

    }

    return null;

  }


  /* ============================================================
     8. CONSTRUCTION DU GRAPHE
     ============================================================ */

  let graphData = {
    nodes: [],
    edges: [],
    elements: []
  };

  let articleCache = new Map();

  let updateCallbacks = new Set();


  function buildGraph() {

    const roots = getArticleRoots();

    const articles = [];
    const articleByEntity = new Map();

    roots.forEach(root => {

      const title = getArticleTitle(root);
      const id = getArticleId(root, title);

      if (!id) return;

      const text = getCleanText(root);
      const mentions = detectMentions(text);

      const article = {
        id,
        title,
        textLength: text.length,
        mentions,
        root
      };

      articles.push(article);

      const matchingEntity = findEntityForTitle(title);

      if (matchingEntity) {
        articleByEntity.set(matchingEntity, article);
      }

    });


    const nodes = [];
    const edges = [];

    const articleIds = new Set();
    const entityIds = new Set();


    // Première passe : créer tous les nœuds d'articles.
    articles.forEach(article => {

      if (articleIds.has(article.id)) return;

      articleIds.add(article.id);

      nodes.push({
        data: {
          id: "article:" + article.id,
          name: article.title,
          type: "article",
          articleId: article.id,
          textLength: article.textLength
        }
      });

    });


    // Deuxième passe : créer les entités mentionnées.
    articles.forEach(article => {

      article.mentions.forEach((mention, entityId) => {

        if (!entityIds.has(entityId)) {

          entityIds.add(entityId);

          const entity = ENTITIES[entityId];

          nodes.push({
            data: {
              id: "entity:" + entityId,
              name: entity.name,
              type: entity.type,
              entityId,
              articleAvailable: articleByEntity.has(entityId)
            }
          });

        }

        if (mention.count < CONFIG.minimumMentions) return;

        const source = "article:" + article.id;
        const target = "entity:" + entityId;

        const edgeId = source + "->" + target;

        edges.push({
          data: {
            id: edgeId,
            source,
            target,
            type: "mention",
            count: mention.count,
            variants: Array.from(mention.variants)
          }
        });

      });

    });


    // Troisième passe : relier les entités à leurs articles.
    articleByEntity.forEach((article, entityId) => {

      const source = "entity:" + entityId;
      const target = "article:" + article.id;

      const exists = edges.some(edge =>
        edge.data.source === source &&
        edge.data.target === target
      );

      if (!exists) {

        edges.push({
          data: {
            id: source + "->" + target,
            source,
            target,
            type: "article-reference",
            count: 0
          }
        });

      }

    });


    // Retirer les articles isolés si demandé.
    let finalNodes = nodes;

    if (!CONFIG.keepUnconnectedArticles) {

      const connected = new Set();

      edges.forEach(edge => {
        connected.add(edge.data.source);
        connected.add(edge.data.target);
      });

      finalNodes = nodes.filter(node =>
        connected.has(node.data.id)
      );

    }


    const elements = [
      ...finalNodes,
      ...edges
    ];

    graphData = {
      nodes: finalNodes,
      edges,
      elements
    };

    articleCache = new Map(
      articles.map(article => [article.id, article])
    );

    if (CONFIG.debug) {
      console.log("[SiriusGraph] Graphe reconstruit :", {
        articles: articles.length,
        nodes: finalNodes.length,
        edges: edges.length
      });
    }

    notifyUpdate();

    return graphData;

  }


  /* ============================================================
     9. MISE À JOUR ET OBSERVATION DU DOM
     ============================================================ */

  let observer = null;
  let debounceTimer = null;


  function scheduleRefresh() {

    clearTimeout(debounceTimer);

    debounceTimer = setTimeout(() => {
      buildGraph();
    }, CONFIG.debounceDelay);

  }


  function startObserver() {

    if (!CONFIG.observeDOM || observer) return;

    observer = new MutationObserver(mutations => {

      const relevant = mutations.some(mutation => {

        if (mutation.type === "childList") {
          return mutation.addedNodes.length > 0 ||
                 mutation.removedNodes.length > 0;
        }

        return mutation.type === "characterData";

      });

      if (relevant) {
        scheduleRefresh();
      }

    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true
    });

  }


  /* ============================================================
     10. API CYTOSCAPE
     ============================================================ */

  function getData() {

    return {
      nodes: graphData.nodes.map(node => ({
        ...node.data
      })),

      edges: graphData.edges.map(edge => ({
        ...edge.data
      }))
    };

  }


  function getElements() {

    return graphData.elements.map(element => ({
      data: {
        ...element.data
      }
    }));

  }


  function getStats() {

    return {
      articles: articleCache.size,
      nodes: graphData.nodes.length,
      edges: graphData.edges.length,
      entitiesDetected: new Set(
        graphData.edges
          .filter(edge => edge.data.type === "mention")
          .map(edge => edge.data.target)
      ).size
    };

  }


  function getEntities() {

    return Object.entries(ENTITIES).map(([id, entity]) => ({
      id,
      name: entity.name,
      type: entity.type,
      aliases: [...(entity.aliases || [])]
    }));

  }


  function getArticleMentions(articleId) {

    const article = articleCache.get(slugify(articleId));

    if (!article) return [];

    return Array.from(article.mentions.values()).map(item => ({
      id: item.id,
      name: item.name,
      type: item.type,
      count: item.count,
      variants: Array.from(item.variants)
    }));

  }


  function onUpdate(callback) {

    if (typeof callback !== "function") return;

    updateCallbacks.add(callback);

    return function unsubscribe() {
      updateCallbacks.delete(callback);
    };

  }


  function notifyUpdate() {

    const data = getElements();
    const stats = getStats();

    updateCallbacks.forEach(callback => {

      try {
        callback(data, stats);
      } catch (error) {
        console.error("[SiriusGraph] Erreur callback :", error);
      }

    });

    window.dispatchEvent(
      new CustomEvent("siriusgraph:update", {
        detail: {
          elements: data,
          stats
        }
      })
    );

  }


  /* ============================================================
     11. INITIALISATION
     ============================================================ */

  function init() {

    buildGraph();
    startObserver();

    console.info(
      "[SiriusGraph] Initialisé.",
      getStats()
    );

  }


  /* ============================================================
     12. API PUBLIQUE
     ============================================================ */

  window.SiriusGraph = {

    version: "1.0.0",

    refresh: buildGraph,

    getData,

    getElements,

    getStats,

    getEntities,

    getArticleMentions,

    onUpdate,

    detectMentions,

    normalizeText,

    destroy: function () {

      if (observer) {
        observer.disconnect();
        observer = null;
      }

      clearTimeout(debounceTimer);
      updateCallbacks.clear();

      window.__SIRIUS_GRAPH__ = false;

    }

  };


  // Attendre que le DOM soit disponible.
  if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", init, {
      once: true
    });

  } else {

    init();

  }

})();
