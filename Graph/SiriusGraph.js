
/* ============================================================
   SIRIUS'MAAT — SIRIUS GRAPH
   Automatic Lore Knowledge Graph
   Version: 2.0.0

   SOURCE CANONIQUE :
   - LoreWindows.js

   RÔLE :
   - Lire automatiquement les entrées de SiriusLoreWindows.
   - Construire les entités depuis les titres FR / EN.
   - Reconnaître les variantes et les noms composés.
   - Détecter les mentions dans les articles.
   - Lire les liens explicites [data-lore].
   - Relier les articles aux entités correspondantes.
   - Identifier les articles présents dans le DOM.
   - Observer les modifications pertinentes du contenu.
   - Produire des données compatibles avec Cytoscape.js.

   Aucun registre d'entités indépendant.
   Aucune modification du contenu des articles.
   Aucune dépendance externe.

   API :
   window.SiriusGraph.refresh()
   window.SiriusGraph.getData()
   window.SiriusGraph.getElements()
   window.SiriusGraph.getStats()
   window.SiriusGraph.getEntities()
   window.SiriusGraph.getArticleMentions(id)
   window.SiriusGraph.getArticle(id)
   window.SiriusGraph.onUpdate(callback)
   window.SiriusGraph.detectMentions(text)
   window.SiriusGraph.destroy()

   ============================================================ */

(function () {
  "use strict";

  if (window.__SIRIUS_GRAPH__) return;
  window.__SIRIUS_GRAPH__ = true;


  /* ============================================================
     1. CONFIGURATION
     ============================================================ */

  const CONFIG = {

    /*
     * Sélecteurs des zones contenant les articles.
     *
     * On privilégie les sélecteurs explicites du site.
     * "article" reste accepté comme solution générale.
     */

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

    /*
     * Zones ignorées pendant l'analyse textuelle.
     */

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
      ".article-header-navigation",
      ".sirius-lore-window",
      ".sirius-lore-tooltip",
      "#sirius-lore-window",
      "#sirius-lore-tooltip",
      "#sirius-graph-overlay"
    ],

    /*
     * Observer les modifications pertinentes du DOM.
     */

    observeDOM: true,

    debounceDelay: 450,

    /*
     * 0 = aucune limite.
     */

    maxArticleLength: 0,

    /*
     * Conserver les articles même s'ils n'ont
     * aucune connexion avec une entité.
     */

    keepUnconnectedArticles: true,

    minimumMentions: 1,

    /*
     * Les articles sans identifiant explicite
     * utilisent leur titre comme base d'identifiant.
     */

    generateIdFromTitle: true,

    /*
     * Un alias court peut produire beaucoup de faux positifs.
     * Les alias d'une seule lettre ne sont jamais utilisés.
     */

    minimumAliasLength: 2,

    /*
     * Afficher les informations de diagnostic.
     */

    debug: false
  };


  /* ============================================================
     2. NORMALISATION
     ============================================================ */

  function normalizeText(value) {

    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[’‘`´]/g, "'")
      .replace(/[‐‑‒–—]/g, "-")
      .replace(/\s+/g, " ")
      .toLowerCase()
      .trim();

  }


  function slugify(value) {

    return normalizeText(value)
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

  }


  function escapeRegex(value) {

    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  }


  /*
   * Produit une expression régulière qui accepte :
   * - les variantes d'apostrophes ;
   * - les variantes de tirets ;
   * - les espaces à la place des tirets ;
   * - les accents ou leur absence.
   */

  function aliasToRegex(alias) {

    let value = normalizeText(alias);

    value = escapeRegex(value);

    value = value.replace(
      /'/g,
      "['’‘`´]"
    );

    value = value.replace(
      /-/g,
      "[-‐‑‒–—\\s]+"
    );

    return new RegExp(
      "(^|[^\\p{L}\\p{N}])(" +
      value +
      ")(?=$|[^\\p{L}\\p{N}])",
      "giu"
    );

  }


  /*
   * Identifiant déterministe utilisé lorsque plusieurs
   * articles possèdent le même titre.
   */

  function hashString(value) {

    let hash = 2166136261;

    for (let i = 0; i < value.length; i++) {
      hash ^= value.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }

    return (hash >>> 0).toString(36);

  }


  /* ============================================================
     3. LECTURE DE LOREWINDOWS
     ============================================================ */

  /*
   * LoreWindows est l'unique registre canonique.
   *
   * Chaque entrée peut contenir :
   *
   * {
   *   fr: {
   *     title,
   *     category,
   *     description
   *   },
   *   en: {
   *     title,
   *     category,
   *     description
   *   },
   *   aliases: [],
   *   type: ""
   * }
   *
   * Les propriétés facultatives sont tolérées.
   */

  function getLoreAPI() {

    return window.SiriusLoreWindows || null;

  }


  function getLoreData() {

    const api = getLoreAPI();

    if (!api || !api.data || typeof api.data !== "object") {
      return null;
    }

    return api.data;

  }


  /*
   * Transforme les catégories de LoreWindows
   * en types compréhensibles par le graphe.
   *
   * Les catégories originales restent conservées
   * dans les données du nœud.
   */

  function inferEntityType(entry, fr, en) {

    const explicitType =
      entry.type ||
      entry.entityType ||
      entry.graphType;

    if (explicitType) {
      return normalizeText(explicitType);
    }

    const category = normalizeText(
      (fr && fr.category) ||
      (en && en.category) ||
      entry.category ||
      ""
    );

    const combined = category + " " +
      normalizeText(fr && fr.title) + " " +
      normalizeText(en && en.title);

    if (
      /divinit|dieu|deesse|deity|god|goddess|gag'nemon|gagnemon/.test(combined)
    ) {
      return "deity";
    }

    if (
      /personnage|individu|person|character|heros|hero/.test(category)
    ) {
      return "person";
    }

    if (
      /peuple|civilisation|race|people|species|peoples/.test(category)
    ) {
      return "people";
    }

    if (
      /creature|animal|bete|faune|monstre|creatures/.test(category)
    ) {
      return "creature";
    }

    if (
      /lieu|ville|cite|region|pays|territoire|montagne|place|location|region/.test(category)
    ) {
      return "place";
    }

    if (
      /organisation|institution|conseil|faction|guild|organization/.test(category)
    ) {
      return "organization";
    }

    if (
      /evenement|histoire|historique|event|history/.test(category)
    ) {
      return "event";
    }

    if (
      /objet|artefact|relique|equipement|object|artifact/.test(category)
    ) {
      return "object";
    }

    if (
      /concept|notion|mecanisme|systeme|calendar|calendrier/.test(category)
    ) {
      return "concept";
    }

    if (
      /monde|cosmologie|world|cosmology/.test(category)
    ) {
      return "world";
    }

    return "entity";

  }


  /*
   * Extrait les noms, variantes et informations
   * d'une entrée LoreWindows.
   */

  function parseLoreEntry(key, entry) {

    if (!entry || typeof entry !== "object") {
      return null;
    }

    const fr = entry.fr || {};
    const en = entry.en || {};

    const frenchTitle =
      fr.title ||
      entry.title ||
      entry.name ||
      "";

    const englishTitle =
      en.title ||
      entry.englishTitle ||
      "";

    const canonicalName =
      frenchTitle ||
      englishTitle ||
      key;

    const aliases = new Set();

    [
      key,
      canonicalName,
      frenchTitle,
      englishTitle,
      ...(Array.isArray(entry.aliases) ? entry.aliases : []),
      ...(Array.isArray(entry.alternatives) ? entry.alternatives : []),
      ...(Array.isArray(entry.names) ? entry.names : [])
    ].forEach(value => {

      if (typeof value !== "string") return;

      const cleaned = value.trim();

      if (cleaned.length < CONFIG.minimumAliasLength) return;

      aliases.add(cleaned);

    });

    /*
     * Si la clé est un slug, on ne l'ajoute pas
     * comme variante textuelle artificielle.
     *
     * Exemple :
     * "aluine-de-peluqe" ne devient pas automatiquement
     * un alias "aluine de peluque".
     */

    if (
      key &&
      key.includes("-") &&
      !frenchTitle &&
      !englishTitle
    ) {
      aliases.delete(key);
    }

    const category =
      fr.category ||
      en.category ||
      entry.category ||
      "";

    const description =
      fr.description ||
      en.description ||
      entry.description ||
      "";

    return {
      id: slugify(key),
      key,
      name: canonicalName,
      frenchTitle,
      englishTitle,
      category,
      description,
      type: inferEntityType(entry, fr, en),
      aliases: Array.from(aliases),
      url:
        fr.url ||
        en.url ||
        entry.url ||
        null,
      raw: entry
    };

  }


  /*
   * Construit le registre à partir de LoreWindows.
   * Il est relu à chaque reconstruction du graphe :
   * aucune copie permanente du registre n'est conservée.
   */

  function getEntityRegistry() {

    const data = getLoreData();

    if (!data) return [];

    const entities = [];

    Object.entries(data).forEach(([key, entry]) => {

      const parsed = parseLoreEntry(key, entry);

      if (!parsed || !parsed.id || !parsed.name) return;

      entities.push(parsed);

    });

    return entities;

  }


  /* ============================================================
     4. INDEX DES ALIAS
     ============================================================ */

  function buildAliasIndex(entities) {

    const index = [];

    entities.forEach(entity => {

      entity.aliases.forEach(alias => {

        if (!alias || alias.length < CONFIG.minimumAliasLength) {
          return;
        }

        index.push({
          id: entity.id,
          key: entity.key,
          name: entity.name,
          type: entity.type,
          alias,
          normalizedAlias: normalizeText(alias),
          regex: aliasToRegex(alias),
          priority: normalizeText(alias).length
        });

      });

    });

    /*
     * Les noms les plus longs sont traités en premier.
     * Cela évite de détecter un nom court à l'intérieur
     * d'un nom composé.
     */

    index.sort((a, b) => {
      return b.priority - a.priority;
    });

    return index;

  }


  /* ============================================================
     5. DÉTECTION DES MENTIONS
     ============================================================ */

  /*
   * Détecte les mentions en donnant la priorité :
   * 1. aux alias les plus longs ;
   * 2. aux correspondances non ambiguës ;
   * 3. à une seule entité par portion de texte.
   *
   * Si deux entités possèdent exactement le même alias,
   * la mention textuelle est ignorée plutôt que d'être
   * attribuée arbitrairement à l'une d'elles.
   */

  function detectMentionsWithIndex(text, aliasIndex) {

    const mentions = new Map();

    if (!text || !aliasIndex.length) {
      return mentions;
    }

    const occupied = [];

    for (const entry of aliasIndex) {

      entry.regex.lastIndex = 0;

      let match;

      while ((match = entry.regex.exec(text)) !== null) {

        const start = match.index + match[1].length;
        const end = start + match[2].length;

        const overlaps = occupied.some(range => {
          return start < range.end && end > range.start;
        });

        if (overlaps) continue;

        /*
         * Recherche les autres entités qui possèdent
         * exactement le même alias normalisé.
         */

        const conflictingEntries = aliasIndex.filter(candidate => {
          return (
            candidate.normalizedAlias === entry.normalizedAlias &&
            candidate.id !== entry.id
          );
        });

        if (conflictingEntries.length > 0) {
          continue;
        }

        occupied.push({
          start,
          end
        });

        if (!mentions.has(entry.id)) {

          mentions.set(entry.id, {
            id: entry.id,
            key: entry.key,
            name: entry.name,
            type: entry.type,
            count: 0,
            variants: new Set(),
            positions: []
          });

        }

        const item = mentions.get(entry.id);

        item.count++;
        item.variants.add(match[2]);

        item.positions.push({
          start,
          end
        });

      }

    }

    return mentions;

  }


  function detectMentions(text) {

    const entities = getEntityRegistry();
    const index = buildAliasIndex(entities);

    return detectMentionsWithIndex(text, index);

  }


  /* ============================================================
     6. IDENTIFICATION DES ARTICLES
     ============================================================ */

  function getArticleSelector() {

    return CONFIG.articleSelectors.join(",");

  }


  function getArticleRoots() {

    const selector = getArticleSelector();

    let roots = Array.from(
      document.querySelectorAll(selector)
    );

    /*
     * On conserve uniquement les racines les plus hautes.
     * Un article ne doit pas être analysé plusieurs fois
     * à cause de ses conteneurs internes.
     */

    roots = roots.filter(root => {

      return !roots.some(other => {
        return (
          other !== root &&
          other.contains(root)
        );
      });

    });

    /*
     * Fallback limité à <main>.
     *
     * On n'utilise volontairement jamais document.body :
     * cela risquerait de transformer toute la page,
     * ses menus et ses fenêtres flottantes en un seul article.
     */

    if (!roots.length) {

      const main = document.querySelector("main");

      if (main) {
        roots = [main];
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

    return text
      .replace(/\s+/g, " ")
      .trim();

  }


  function getArticleTitle(root) {

    const explicit =
      root.getAttribute("data-lore-title") ||
      root.getAttribute("data-title") ||
      root.getAttribute("data-article-title");

    if (explicit) return explicit.trim();

    const heading = root.querySelector(
      "h1, .article-title, .lore-title, [data-lore-title]"
    );

    if (heading && heading.textContent.trim()) {
      return heading.textContent.trim();
    }

    const documentTitle = document.title
      .replace(/\s*[|–—-]\s*Sirius.*/i, "")
      .trim();

    return documentTitle || "Article sans titre";

  }


  function getArticleId(root, title, text) {

    const explicit =
      root.getAttribute("data-lore-id") ||
      root.getAttribute("data-article-id") ||
      root.id;

    if (explicit) {
      return slugify(explicit);
    }

    if (CONFIG.generateIdFromTitle) {

      const base = slugify(title) || "article";

      /*
       * Le hash évite les collisions entre deux articles
       * ayant le même titre, sans utiliser de valeur aléatoire.
       */

      return base + "-" + hashString(
        text.slice(0, 1200)
      );

    }

    return "article-" + hashString(text);

  }


  /*
   * Les liens [data-lore] sont des relations explicites.
   * Ils sont collectés avant le nettoyage du texte.
   */

  function getExplicitLoreReferences(root) {

    const references = new Set();

    root.querySelectorAll("[data-lore]").forEach(link => {

      const key = link.getAttribute("data-lore");

      if (key) {
        references.add(String(key));
      }

    });

    return references;

  }


  /* ============================================================
     7. CORRESPONDANCE ARTICLE / ENTITÉ
     ============================================================ */

  function findEntityForTitle(title, entities) {

    const normalizedTitle = normalizeText(title);

    if (!normalizedTitle) return null;

    const matches = [];

    entities.forEach(entity => {

      const found = entity.aliases.some(alias => {
        return normalizeText(alias) === normalizedTitle;
      });

      if (found) {
        matches.push(entity);
      }

    });

    /*
     * Un titre correspondant à plusieurs entités
     * n'est pas associé automatiquement.
     */

    if (matches.length !== 1) {
      return null;
    }

    return matches[0];

  }


  /* ============================================================
     8. CONSTRUCTION DES ARTICLES
     ============================================================ */

  function collectArticles(entities, aliasIndex) {

    const roots = getArticleRoots();

    const articles = [];
    const usedIds = new Set();

    roots.forEach(root => {

      const title = getArticleTitle(root);
      const text = getCleanText(root);

      let id = getArticleId(root, title, text);

      if (!id) return;

      /*
       * Sécurité supplémentaire en cas de collision
       * entre identifiants explicitement fournis.
       */

      if (usedIds.has(id)) {
        id += "-" + hashString(
          title + text.slice(0, 500)
        );
      }

      usedIds.add(id);

      const mentions = detectMentionsWithIndex(
        text,
        aliasIndex
      );

      const explicitReferences =
        getExplicitLoreReferences(root);

      const matchingEntity =
        findEntityForTitle(title, entities);

      articles.push({
        id,
        title,
        textLength: text.length,
        mentions,
        explicitReferences,
        matchingEntityId: matchingEntity
          ? matchingEntity.id
          : null,
        root
      });

    });

    return articles;

  }


  /* ============================================================
     9. CONSTRUCTION DU GRAPHE
     ============================================================ */

  let graphData = {
    nodes: [],
    edges: [],
    elements: []
  };

  let articleCache = new Map();
  let entityCache = new Map();

  let updateCallbacks = new Set();


  function buildGraph() {

    const entities = getEntityRegistry();

    if (!getLoreData()) {

      graphData = {
        nodes: [],
        edges: [],
        elements: []
      };

      articleCache.clear();
      entityCache.clear();

      if (CONFIG.debug) {
        console.warn(
          "[SiriusGraph] SiriusLoreWindows n'est pas encore disponible."
        );
      }

      notifyUpdate();

      return graphData;

    }

    const aliasIndex = buildAliasIndex(entities);

    const articles = collectArticles(
      entities,
      aliasIndex
    );

    const nodes = [];
    const edges = [];

    const articleByEntity = new Map();
    const articleIds = new Set();


    /* --------------------------------------------------------
       A. INDEXER LES ARTICLES CORRESPONDANT À UNE FICHE
       -------------------------------------------------------- */

    articles.forEach(article => {

      if (article.matchingEntityId) {

        articleByEntity.set(
          article.matchingEntityId,
          article
        );

      }

    });


    /* --------------------------------------------------------
       B. CRÉER TOUS LES NŒUDS D'ENTITÉS
       -------------------------------------------------------- */

    const nextEntityCache = new Map();

    entities.forEach(entity => {

      nextEntityCache.set(entity.id, entity);

      nodes.push({
        data: {
          id: "entity:" + entity.id,
          name: entity.name,
          type: entity.type,
          entityId: entity.id,
          loreKey: entity.key,
          category: entity.category,
          description: entity.description,
          url: entity.url,
          aliases: entity.aliases,
          articleAvailable: articleByEntity.has(entity.id)
        }
      });

    });


    /* --------------------------------------------------------
       C. CRÉER LES NŒUDS D'ARTICLES
       -------------------------------------------------------- */

    articles.forEach(article => {

      if (articleIds.has(article.id)) return;

      articleIds.add(article.id);

      nodes.push({
        data: {
          id: "article:" + article.id,
          name: article.title,
          type: "article",
          articleId: article.id,
          textLength: article.textLength,
          matchingEntityId: article.matchingEntityId
        }
      });

    });


    /* --------------------------------------------------------
       D. RELIER LES MENTIONS AUX ENTITÉS
       -------------------------------------------------------- */

    articles.forEach(article => {

      article.mentions.forEach((mention, entityId) => {

        if (mention.count < CONFIG.minimumMentions) {
          return;
        }

        const source = "article:" + article.id;
        const target = "entity:" + entityId;

        edges.push({
          data: {
            id: source + "->" + target,
            source,
            target,
            type: "mention",
            count: mention.count,
            variants: Array.from(mention.variants)
          }
        });

      });

    });


    /* --------------------------------------------------------
       E. RELIER LES DATA-LORE EXPLICITES
       -------------------------------------------------------- */

    articles.forEach(article => {

      article.explicitReferences.forEach(key => {

        const entity = entities.find(item => {
          return item.key === key;
        });

        if (!entity) return;

        const source = "article:" + article.id;
        const target = "entity:" + entity.id;

        const existing = edges.find(edge => {
          return (
            edge.data.source === source &&
            edge.data.target === target
          );
        });

        if (existing) {

          existing.data.explicit = true;

          return;

        }

        edges.push({
          data: {
            id: source + "->" + target,
            source,
            target,
            type: "mention",
            count: 0,
            variants: [],
            explicit: true
          }
        });

      });

    });


    /* --------------------------------------------------------
       F. RELIER CHAQUE FICHE À SON ARTICLE
       -------------------------------------------------------- */

    articleByEntity.forEach((article, entityId) => {

      const source = "entity:" + entityId;
      const target = "article:" + article.id;

      const exists = edges.some(edge => {

        return (
          (
            edge.data.source === source &&
            edge.data.target === target
          ) ||
          (
            edge.data.source === target &&
            edge.data.target === source
          )
        );

      });

      if (exists) return;

      edges.push({
        data: {
          id: source + "->" + target,
          source,
          target,
          type: "article-reference",
          count: 0
        }
      });

    });


    /* --------------------------------------------------------
       G. RETIRER LES ARTICLES ISOLÉS SI DEMANDÉ
       -------------------------------------------------------- */

    let finalNodes = nodes;

    if (!CONFIG.keepUnconnectedArticles) {

      const connected = new Set();

      edges.forEach(edge => {
        connected.add(edge.data.source);
        connected.add(edge.data.target);
      });

      finalNodes = nodes.filter(node => {

        if (node.data.type !== "article") {
          return true;
        }

        return connected.has(node.data.id);

      });

    }


    /* --------------------------------------------------------
       H. FINALISER LES DONNÉES
       -------------------------------------------------------- */

    const finalNodeIds = new Set(
      finalNodes.map(node => node.data.id)
    );

    const finalEdges = edges.filter(edge => {

      return (
        finalNodeIds.has(edge.data.source) &&
        finalNodeIds.has(edge.data.target)
      );

    });

    const elements = [
      ...finalNodes,
      ...finalEdges
    ];

    graphData = {
      nodes: finalNodes,
      edges: finalEdges,
      elements
    };

    articleCache = new Map(
      articles.map(article => [
        article.id,
        article
      ])
    );

    entityCache = nextEntityCache;

    if (CONFIG.debug) {

      console.info(
        "[SiriusGraph] Graphe reconstruit :",
        getStats()
      );

    }

    notifyUpdate();

    return graphData;

  }


  /* ============================================================
     10. OBSERVATION DU DOM
     ============================================================ */

  let observer = null;
  let debounceTimer = null;


  function isIgnoredMutationTarget(target) {

    if (!target || target.nodeType !== Node.ELEMENT_NODE) {

      target = target
        ? target.parentElement
        : null;

    }

    if (!target || !target.closest) return true;

    return CONFIG.ignoredSelectors.some(selector => {

      try {
        return Boolean(target.closest(selector));
      } catch (_) {
        return false;
      }

    });

  }


  function isInsideArticle(target) {

    if (!target) return false;

    const element = target.nodeType === Node.ELEMENT_NODE
      ? target
      : target.parentElement;

    if (!element) return false;

    const selector = getArticleSelector();

    return Boolean(
      element.closest(selector)
    );

  }


  function mutationContainsArticle(node) {

    if (!node || node.nodeType !== Node.ELEMENT_NODE) {
      return false;
    }

    const selector = getArticleSelector();

    if (node.matches && node.matches(selector)) {
      return true;
    }

    return Boolean(
      node.querySelector &&
      node.querySelector(selector)
    );

  }


  function shouldRefreshForMutation(mutation) {

    if (isIgnoredMutationTarget(mutation.target)) {
      return false;
    }

    if (mutation.type === "characterData") {
      return isInsideArticle(mutation.target);
    }

    if (mutation.type === "childList") {

      /*
       * Une modification à l'intérieur d'un article
       * peut modifier ses mentions.
       */

      if (isInsideArticle(mutation.target)) {
        return true;
      }

      /*
       * Un article peut être ajouté ou retiré.
       */

      const changedNodes = [
        ...mutation.addedNodes,
        ...mutation.removedNodes
      ];

      return changedNodes.some(mutationContainsArticle);

    }

    return false;

  }


  function scheduleRefresh() {

    if (debounceTimer) {
      window.clearTimeout(debounceTimer);
    }

    debounceTimer = window.setTimeout(() => {

      debounceTimer = null;

      buildGraph();

    }, CONFIG.debounceDelay);

  }


  function startObserver() {

    if (!CONFIG.observeDOM || observer) return;

    if (!document.body) return;

    observer = new MutationObserver(mutations => {

      const relevant = mutations.some(
        shouldRefreshForMutation
      );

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
     11. DONNÉES POUR CYTOSCAPE
     ============================================================ */

  function cloneData(data) {

    return Object.assign({}, data);

  }


  function getData() {

    return {

      nodes: graphData.nodes.map(node => {
        return cloneData(node.data);
      }),

      edges: graphData.edges.map(edge => {
        return cloneData(edge.data);
      })

    };

  }


  function getElements() {

    return graphData.elements.map(element => {

      return {
        data: cloneData(element.data)
      };

    });

  }


  /* ============================================================
     12. STATISTIQUES
     ============================================================ */

  function getStats() {

    const entityNodes = graphData.nodes.filter(node => {
      return node.data.type !== "article";
    });

    const articleNodes = graphData.nodes.filter(node => {
      return node.data.type === "article";
    });

    const mentionEdges = graphData.edges.filter(edge => {
      return edge.data.type === "mention";
    });

    const referenceEdges = graphData.edges.filter(edge => {
      return edge.data.type === "article-reference";
    });

    return {

      articles: articleNodes.length,

      entities: entityNodes.length,

      nodes: graphData.nodes.length,

      edges: graphData.edges.length,

      mentions: mentionEdges.length,

      articleReferences: referenceEdges.length,

      entitiesDetected: new Set(
        mentionEdges.map(edge => edge.data.target)
      ).size,

      loreEntries: entityCache.size

    };

  }


  /* ============================================================
     13. ACCÈS AUX ENTITÉS
     ============================================================ */

  function getEntities() {

    return Array.from(entityCache.values()).map(entity => {

      return {

        id: entity.id,

        key: entity.key,

        name: entity.name,

        frenchTitle: entity.frenchTitle,

        englishTitle: entity.englishTitle,

        type: entity.type,

        category: entity.category,

        description: entity.description,

        aliases: [...entity.aliases],

        url: entity.url

      };

    });

  }


  function getEntity(entityId) {

    const id = slugify(entityId);

    const entity = entityCache.get(id);

    if (!entity) return null;

    return {

      id: entity.id,

      key: entity.key,

      name: entity.name,

      type: entity.type,

      category: entity.category,

      description: entity.description,

      aliases: [...entity.aliases],

      url: entity.url

    };

  }


  /* ============================================================
     14. ACCÈS AUX ARTICLES
     ============================================================ */

  function getArticle(articleId) {

    if (!articleId) return null;

    const id = slugify(articleId);

    const article = articleCache.get(id);

    if (!article) return null;

    return {

      id: article.id,

      title: article.title,

      textLength: article.textLength,

      matchingEntityId: article.matchingEntityId,

      mentions: Array.from(
        article.mentions.values()
      ).map(item => {

        return {

          id: item.id,

          key: item.key,

          name: item.name,

          type: item.type,

          count: item.count,

          variants: Array.from(item.variants)

        };

      }),

      explicitReferences: Array.from(
        article.explicitReferences
      )

    };

  }


  function getArticleMentions(articleId) {

    const article = articleCache.get(
      slugify(articleId)
    );

    if (!article) return [];

    return Array.from(
      article.mentions.values()
    ).map(item => {

      return {

        id: item.id,

        key: item.key,

        name: item.name,

        type: item.type,

        count: item.count,

        variants: Array.from(item.variants)

      };

    });

  }


  /* ============================================================
     15. ÉVÉNEMENTS DE MISE À JOUR
     ============================================================ */

  function onUpdate(callback) {

    if (typeof callback !== "function") {
      return function () {};
    }

    updateCallbacks.add(callback);

    return function unsubscribe() {
      updateCallbacks.delete(callback);
    };

  }


  function notifyUpdate() {

    const elements = getElements();
    const stats = getStats();

    updateCallbacks.forEach(callback => {

      try {

        callback(elements, stats);

      } catch (error) {

        console.error(
          "[SiriusGraph] Erreur dans un callback :",
          error
        );

      }

    });

    window.dispatchEvent(
      new CustomEvent("siriusgraph:update", {
        detail: {
          elements,
          stats
        }
      })
    );

  }


  /* ============================================================
     16. INITIALISATION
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
     17. API PUBLIQUE
     ============================================================ */

  window.SiriusGraph = {

    version: "2.0.0",

    refresh: buildGraph,

    getData,

    getElements,

    getStats,

    getEntities,

    getEntity,

    getArticle,

    getArticleMentions,

    onUpdate,

    detectMentions,

    normalizeText,

    destroy: function () {

      if (observer) {
        observer.disconnect();
        observer = null;
      }

      if (debounceTimer) {
        window.clearTimeout(debounceTimer);
        debounceTimer = null;
      }

      updateCallbacks.clear();

      articleCache.clear();
      entityCache.clear();

      graphData = {
        nodes: [],
        edges: [],
        elements: []
      };

      window.__SIRIUS_GRAPH__ = false;

      delete window.SiriusGraph;

    }

  };


  /* ============================================================
     18. DÉMARRAGE
     ============================================================ */

  function start() {

    init();

  }


  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      start,
      { once: true }
    );

  } else {

    start();

  }

})();
