
/* ============================================================
   SIRIUS'MAAT — SIRIUS GRAPH VIEW
   Interactive Lore Graph powered by Cytoscape.js

   Version: 1.0.0

   Dépendances :
   - SiriusGraph.js
   - Cytoscape.js

   API :
   window.SiriusGraphView.open()
   window.SiriusGraphView.close()
   window.SiriusGraphView.refresh()
   window.SiriusGraphView.destroy()

   ============================================================ */

(function () {
  "use strict";

  if (window.__SIRIUS_GRAPH_VIEW__) return;
  window.__SIRIUS_GRAPH_VIEW__ = true;

  const CONFIG = {
    cytoscapeURL:
      "https://unpkg.com/cytoscape@3.30.4/dist/cytoscape.min.js",

    buttonText: "Graphe",
    buttonPosition: "top-right",

    graphTitle: "Sirius’Maat",
    graphSubtitle: "Réseau des connaissances",

    layout: "cose",

    background: "#080f20",
    panelBackground: "#0c1629",

    showLauncher: true,

    // Nombre maximum de résultats de recherche.
    searchLimit: 12
  };


  /* ============================================================
     1. CHARGEMENT DE CYTOSCAPE
     ============================================================ */

  let cytoscapePromise = null;

  function loadCytoscape() {

    if (window.cytoscape) {
      return Promise.resolve(window.cytoscape);
    }

    if (cytoscapePromise) {
      return cytoscapePromise;
    }

    cytoscapePromise = new Promise((resolve, reject) => {

      const script = document.createElement("script");

      script.src = CONFIG.cytoscapeURL;
      script.async = true;

      script.onload = () => {

        if (window.cytoscape) {
          resolve(window.cytoscape);
        } else {
          reject(new Error("Cytoscape.js n'a pas été initialisé."));
        }

      };

      script.onerror = () => {
        cytoscapePromise = null;
        reject(new Error("Impossible de charger Cytoscape.js."));
      };

      document.head.appendChild(script);

    });

    return cytoscapePromise;

  }


  /* ============================================================
     2. STYLES
     ============================================================ */

  function injectStyles() {

    if (document.getElementById("sirius-graph-view-styles")) return;

    const style = document.createElement("style");

    style.id = "sirius-graph-view-styles";

    style.textContent = `
      #sirius-graph-launcher {
        position: fixed;
        z-index: 99990;
        top: 22px;
        right: 22px;
        padding: 11px 17px;
        border: 1px solid rgba(180, 165, 220, .35);
        border-radius: 9px;
        background: #111d34;
        color: #e8e0fa;
        font: 600 13px/1.2 inherit;
        letter-spacing: .04em;
        cursor: pointer;
        box-shadow: 0 5px 25px rgba(0,0,0,.35);
        transition: background .2s, border-color .2s, transform .2s;
      }

      #sirius-graph-launcher:hover {
        background: #263454;
        border-color: #a997d8;
        transform: translateY(-2px);
      }

      #sirius-graph-overlay {
        position: fixed;
        inset: 0;
        z-index: 999999;
        display: none;
        flex-direction: column;
        overflow: hidden;
        background: ${CONFIG.background};
        color: #e5e8f0;
        font-family: inherit;
      }

      #sirius-graph-overlay.sg-open {
        display: flex;
      }

      #sirius-graph-header {
        position: relative;
        z-index: 5;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        min-height: 66px;
        padding: 12px 22px;
        background: #0c172b;
        border-bottom: 1px solid rgba(180,190,220,.13);
      }

      #sirius-graph-heading {
        display: flex;
        flex-direction: column;
        gap: 3px;
        min-width: 0;
      }

      #sirius-graph-heading strong {
        font-size: 17px;
        letter-spacing: .04em;
        color: #eee9ff;
      }

      #sirius-graph-heading span {
        font-size: 11px;
        color: #8f9db9;
        letter-spacing: .08em;
        text-transform: uppercase;
      }

      #sirius-graph-controls {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      #sirius-graph-search {
        width: min(280px, 30vw);
        padding: 10px 13px;
        outline: none;
        border: 1px solid #34425e;
        border-radius: 7px;
        background: #111e35;
        color: #f1efff;
        font: inherit;
        font-size: 13px;
      }

      #sirius-graph-search:focus {
        border-color: #9b88d4;
        box-shadow: 0 0 0 2px rgba(155,136,212,.13);
      }

      #sirius-graph-search::placeholder {
        color: #7886a2;
      }

      .sg-header-button {
        padding: 9px 12px;
        border: 1px solid #34425e;
        border-radius: 7px;
        background: #15233c;
        color: #dce3f5;
        cursor: pointer;
        font: inherit;
        font-size: 12px;
        transition: background .2s;
      }

      .sg-header-button:hover {
        background: #263958;
      }

      #sirius-graph-close {
        font-size: 19px;
        line-height: 1;
        padding: 7px 12px;
      }

      #sirius-graph-body {
        position: relative;
        display: flex;
        flex: 1;
        min-height: 0;
        overflow: hidden;
      }

      #sirius-graph-canvas {
        position: relative;
        flex: 1;
        min-width: 0;
        min-height: 0;
        background:
          radial-gradient(
            ellipse at center,
            rgba(34,48,79,.23) 0%,
            rgba(8,15,32,0) 70%
          );
      }

      #sirius-graph-canvas::before {
        content: "";
        position: absolute;
        inset: 0;
        pointer-events: none;
        opacity: .16;
        background-image: radial-gradient(#7181a0 1px, transparent 1px);
        background-size: 28px 28px;
      }

      #sirius-graph-cytoscape {
        position: absolute;
        inset: 0;
        z-index: 1;
      }

      #sirius-graph-info {
        display: none;
        flex: 0 0 300px;
        width: 300px;
        overflow-y: auto;
        padding: 22px;
        background: ${CONFIG.panelBackground};
        border-left: 1px solid rgba(180,190,220,.13);
      }

      #sirius-graph-info.sg-visible {
        display: block;
      }

      .sg-info-type {
        margin-bottom: 12px;
        color: #a994d8;
        font-size: 10px;
        letter-spacing: .13em;
        text-transform: uppercase;
      }

      .sg-info-title {
        margin: 0 0 12px;
        color: #f1edff;
        font-size: 21px;
        line-height: 1.3;
        overflow-wrap: anywhere;
      }

      .sg-info-description {
        color: #a5b1c9;
        font-size: 12px;
        line-height: 1.7;
      }

      .sg-info-section {
        margin-top: 24px;
      }

      .sg-info-section h4 {
        margin: 0 0 10px;
        color: #8998b6;
        font-size: 10px;
        letter-spacing: .12em;
        text-transform: uppercase;
      }

      .sg-info-item {
        display: block;
        width: 100%;
        margin: 5px 0;
        padding: 9px 10px;
        border: 1px solid rgba(140,155,190,.13);
        border-radius: 6px;
        background: rgba(255,255,255,.025);
        color: #d7def0;
        text-align: left;
        font: inherit;
        font-size: 12px;
        cursor: pointer;
      }

      .sg-info-item:hover {
        background: rgba(150,130,210,.12);
        border-color: rgba(150,130,210,.35);
      }

      #sirius-graph-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
        padding: 9px 18px;
        background: #0c172b;
        border-top: 1px solid rgba(180,190,220,.13);
        color: #8190ad;
        font-size: 10px;
      }

      #sirius-graph-legend {
        display: flex;
        flex-wrap: wrap;
        gap: 13px;
      }

      .sg-legend-item {
        display: flex;
        align-items: center;
        gap: 5px;
      }

      .sg-legend-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
      }

      #sirius-graph-status {
        white-space: nowrap;
      }

      #sirius-graph-search-results {
        position: absolute;
        z-index: 10;
        top: 58px;
        right: 142px;
        display: none;
        width: min(280px, 40vw);
        max-height: 320px;
        overflow-y: auto;
        border: 1px solid #34425e;
        border-radius: 7px;
        background: #101d34;
        box-shadow: 0 12px 35px rgba(0,0,0,.4);
      }

      #sirius-graph-search-results.sg-visible {
        display: block;
      }

      .sg-search-result {
        display: block;
        width: 100%;
        padding: 11px 13px;
        border: 0;
        border-bottom: 1px solid rgba(180,190,220,.08);
        background: transparent;
        color: #e1e5f2;
        text-align: left;
        cursor: pointer;
        font: inherit;
        font-size: 12px;
      }

      .sg-search-result:hover {
        background: rgba(155,136,212,.13);
      }

      .sg-search-result small {
        display: block;
        margin-top: 4px;
        color: #8291ae;
        font-size: 10px;
      }

      #sirius-graph-loading {
        position: absolute;
        inset: 0;
        z-index: 3;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 25px;
        background: rgba(8,15,32,.85);
        color: #c5cce0;
        text-align: center;
        font-size: 13px;
      }

      #sirius-graph-loading[hidden] {
        display: none;
      }

      @media (max-width: 700px) {
        #sirius-graph-header {
          align-items: flex-start;
          flex-direction: column;
        }

        #sirius-graph-controls {
          width: 100%;
        }

        #sirius-graph-search {
          flex: 1;
          width: auto;
        }

        #sirius-graph-info {
          position: absolute;
          z-index: 8;
          right: 0;
          top: 0;
          bottom: 0;
          width: min(300px, 85vw);
          box-shadow: -10px 0 30px rgba(0,0,0,.35);
        }

        #sirius-graph-search-results {
          top: 112px;
          right: 20px;
          width: calc(100% - 40px);
        }

        #sirius-graph-footer {
          align-items: flex-start;
          flex-direction: column;
        }

        #sirius-graph-launcher {
          top: 12px;
          right: 12px;
        }
      }
    `;

    document.head.appendChild(style);

  }


  /* ============================================================
     3. INTERFACE HTML
     ============================================================ */

  function createInterface() {

    if (document.getElementById("sirius-graph-overlay")) return;

    const overlay = document.createElement("div");

    overlay.id = "sirius-graph-overlay";

    overlay.innerHTML = `
      <div id="sirius-graph-header">

        <div id="sirius-graph-heading">
          <strong>${CONFIG.graphTitle}</strong>
          <span>${CONFIG.graphSubtitle}</span>
        </div>

        <div id="sirius-graph-controls">

          <input
            id="sirius-graph-search"
            type="search"
            placeholder="Rechercher dans le lore..."
            autocomplete="off"
          >

          <button
            class="sg-header-button"
            id="sirius-graph-reset"
            type="button"
            title="Recentrer le graphe"
          >Recentrer</button>

          <button
            class="sg-header-button"
            id="sirius-graph-close"
            type="button"
            aria-label="Fermer le graphe"
          >×</button>

        </div>

        <div id="sirius-graph-search-results"></div>

      </div>

      <div id="sirius-graph-body">

        <div id="sirius-graph-canvas">
          <div id="sirius-graph-cytoscape"></div>

          <div id="sirius-graph-loading">
            Préparation du réseau de Sirius’Maat...
          </div>
        </div>

        <aside id="sirius-graph-info"></aside>

      </div>

      <div id="sirius-graph-footer">

        <div id="sirius-graph-legend">

          <span class="sg-legend-item">
            <i class="sg-legend-dot" style="background:#a88ad9"></i>
            Personnages
          </span>

          <span class="sg-legend-item">
            <i class="sg-legend-dot" style="background:#d1a46e"></i>
            Lieux
          </span>

          <span class="sg-legend-item">
            <i class="sg-legend-dot" style="background:#76a9bd"></i>
            Peuples
          </span>

          <span class="sg-legend-item">
            <i class="sg-legend-dot" style="background:#d18d82"></i>
            Divinités
          </span>

          <span class="sg-legend-item">
            <i class="sg-legend-dot" style="background:#86b994"></i>
            Créatures
          </span>

          <span class="sg-legend-item">
            <i class="sg-legend-dot" style="background:#9baccb"></i>
            Articles
          </span>

        </div>

        <div id="sirius-graph-status">Chargement...</div>

      </div>
    `;

    document.body.appendChild(overlay);


    if (CONFIG.showLauncher) {

      const launcher = document.createElement("button");

      launcher.id = "sirius-graph-launcher";
      launcher.type = "button";
      launcher.textContent = CONFIG.buttonText;

      launcher.addEventListener("click", open);

      document.body.appendChild(launcher);

    }

    document
      .getElementById("sirius-graph-close")
      .addEventListener("click", close);

    document
      .getElementById("sirius-graph-reset")
      .addEventListener("click", fitGraph);

    document
      .getElementById("sirius-graph-search")
      .addEventListener("input", handleSearch);

    document.addEventListener("keydown", event => {

      if (
        event.key === "Escape" &&
        overlay.classList.contains("sg-open")
      ) {
        close();
      }

    });

  }


  /* ============================================================
     4. DONNÉES DU GRAPHE
     ============================================================ */

  let cy = null;
  let initialized = false;
  let isOpen = false;
  let updateUnsubscribe = null;


  function normalize(value) {

    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[’‘`´]/g, "'")
      .trim();

  }


  function getGraphElements() {

    if (!window.SiriusGraph) {
      throw new Error(
        "SiriusGraph.js doit être chargé avant SiriusGraphView.js."
      );
    }

    const raw = window.SiriusGraph.getElements();

    const nodes = raw.filter(item => item.data.type !== "mention" &&
      item.data.type !== "article-reference");

    const rawEdges = raw.filter(item =>
      item.data.source && item.data.target
    );

    // Fusionne les liens inversés entre deux mêmes nœuds.
    // Cela évite les doubles connexions visuelles.
    const edgeMap = new Map();

    rawEdges.forEach(edge => {

      const a = edge.data.source;
      const b = edge.data.target;

      const key = [a, b].sort().join("::");

      if (!edgeMap.has(key)) {

        edgeMap.set(key, {
          data: {
            id: "connection:" + key,
            source: a,
            target: b,
            count: edge.data.count || 0,
            type: "mention"
          }
        });

      } else {

        const existing = edgeMap.get(key);

        existing.data.count = Math.max(
          existing.data.count,
          edge.data.count || 0
        );

      }

    });

    return [
      ...nodes,
      ...Array.from(edgeMap.values())
    ];

  }


  /* ============================================================
     5. STYLE DES NŒUDS
     ============================================================ */

  const CYTOSCAPE_STYLE = [

    {
      selector: "node",
      style: {
        "label": "data(name)",
        "color": "#dce4f5",
        "font-size": 11,
        "font-family": "Arial, sans-serif",
        "text-wrap": "wrap",
        "text-max-width": 115,
        "text-valign": "bottom",
        "text-margin-y": 8,
        "background-color": "#7185aa",
        "border-width": 1,
        "border-color": "#a3b0cc",
        "width": 18,
        "height": 18,
        "overlay-opacity": 0
      }
    },

    {
      selector: 'node[type = "article"]',
      style: {
        "background-color": "#9baccb",
        "border-color": "#c4d0e8",
        "shape": "round-rectangle",
        "width": 23,
        "height": 23,
        "font-size": 10
      }
    },

    {
      selector: 'node[type = "person"]',
      style: {
        "background-color": "#a88ad9",
        "border-color": "#d4c0fa",
        "width": 24,
        "height": 24
      }
    },

    {
      selector: 'node[type = "deity"]',
      style: {
        "background-color": "#d18d82",
        "border-color": "#f0b5a8",
        "width": 30,
        "height": 30
      }
    },

    {
      selector: 'node[type = "place"]',
      style: {
        "background-color": "#d1a46e",
        "border-color": "#f1c995",
        "width": 24,
        "height": 24
      }
    },

    {
      selector: 'node[type = "people"]',
      style: {
        "background-color": "#76a9bd",
        "border-color": "#a6d7e7",
        "width": 26,
        "height": 26
      }
    },

    {
      selector: 'node[type = "creature"]',
      style: {
        "background-color": "#86b994",
        "border-color": "#b7e1c2",
        "width": 23,
        "height": 23
      }
    },

    {
      selector: 'node[type = "organization"]',
      style: {
        "background-color": "#c4a7d9",
        "border-color": "#e0c9f2",
        "shape": "diamond",
        "width": 24,
        "height": 24
      }
    },

    {
      selector: 'node[type = "event"]',
      style: {
        "background-color": "#d2bd75",
        "border-color": "#f0dda0",
        "shape": "hexagon",
        "width": 25,
        "height": 25
      }
    },

    {
      selector: 'node[type = "concept"]',
      style: {
        "background-color": "#7c9fbd",
        "border-color": "#b2d0ec",
        "width": 20,
        "height": 20
      }
    },

    {
      selector: 'node[type = "object"]',
      style: {
        "background-color": "#b59b77",
        "border-color": "#e3c99d"
      }
    },

    {
      selector: "node:selected",
      style: {
        "border-width": 4,
        "border-color": "#f0e3ff",
        "shadow-blur": 18,
        "shadow-color": "#b89be8",
        "shadow-opacity": .8
      }
    },

    {
      selector: "node.sg-dimmed",
      style: {
        "opacity": .12
      }
    },

    {
      selector: "edge",
      style: {
        "width": "mapData(count, 0, 10, 1, 4)",
        "line-color": "#536685",
        "curve-style": "bezier",
        "opacity": .48,
        "target-arrow-shape": "none"
      }
    },

    {
      selector: "edge.sg-dimmed",
      style: {
        "opacity": .035
      }
    },

    {
      selector: "node.sg-highlight",
      style: {
        "border-width": 3,
        "border-color": "#eee2ff",
        "z-index": 999
      }
    },

    {
      selector: "edge.sg-highlight",
      style: {
        "line-color": "#b49bdf",
        "width": 3,
        "opacity": .95,
        "z-index": 999
      }
    }

  ];


  /* ============================================================
     6. CRÉATION DU GRAPHE
     ============================================================ */

  async function initializeGraph() {

    if (initialized && cy) {
      refresh();
      return;
    }

    const loading = document.getElementById(
      "sirius-graph-loading"
    );

    try {

      loading.hidden = false;
      loading.textContent = "Chargement de Cytoscape.js...";

      await loadCytoscape();

      if (!window.SiriusGraph) {
        throw new Error("SiriusGraph.js est introuvable.");
      }

      loading.textContent = "Construction du réseau...";

      const elements = getGraphElements();

      cy = window.cytoscape({

        container: document.getElementById(
          "sirius-graph-cytoscape"
        ),

        elements,

        style: CYTOSCAPE_STYLE,

        layout: {
          name: CONFIG.layout,
          animate: false,
          randomize: true,
          fit: true,
          padding: 65,
          nodeRepulsion: 8500,
          idealEdgeLength: 115,
          edgeElasticity: 80,
          nestingFactor: 1.2,
          gravity: .25,
          numIter: 1000,
          componentSpacing: 130
        },

        minZoom: .08,
        maxZoom: 4,

        wheelSensitivity: .18,

        boxSelectionEnabled: false,

        autoungrabify: false

      });

      attachGraphEvents();

      initialized = true;

      loading.hidden = true;

      updateStatus();

      if (!updateUnsubscribe) {

        updateUnsubscribe = window.SiriusGraph.onUpdate(() => {
          refresh();
        });

      }

    } catch (error) {

      console.error("[SiriusGraphView]", error);

      loading.hidden = false;
      loading.textContent =
        "Impossible de construire le graphe : " + error.message;

    }

  }


  /* ============================================================
     7. INTERACTIONS
     ============================================================ */

  function attachGraphEvents() {

    cy.on("tap", "node", event => {

      const node = event.target;

      showNodeInfo(node);

      highlightNeighborhood(node);

    });

    cy.on("tap", event => {

      if (event.target === cy) {

        clearSelection();

        const info = document.getElementById(
          "sirius-graph-info"
        );

        info.classList.remove("sg-visible");

      }

    });

    cy.on("mouseover", "node", event => {

      document.getElementById("sirius-graph-cytoscape")
        .style.cursor = "pointer";

    });

    cy.on("mouseout", "node", () => {

      document.getElementById("sirius-graph-cytoscape")
        .style.cursor = "grab";

    });

  }


  function clearSelection() {

    if (!cy) return;

    cy.elements().removeClass(
      "sg-dimmed sg-highlight"
    );

    cy.nodes().unselect();

  }


  function highlightNeighborhood(node) {

    clearSelection();

    const neighborhood = node.closedNeighborhood();

    cy.elements().addClass("sg-dimmed");

    neighborhood.removeClass("sg-dimmed");
    neighborhood.addClass("sg-highlight");

    node.select();

  }


  /* ============================================================
     8. PANNEAU D'INFORMATIONS
     ============================================================ */

  function showNodeInfo(node) {

    const info = document.getElementById(
      "sirius-graph-info"
    );

    const data = node.data();

    const isArticle = data.type === "article";

    const neighbors = node.neighborhood("node");

    const typeNames = {
      article: "Article",
      person: "Personnage",
      deity: "Divinité",
      place: "Lieu",
      people: "Peuple",
      creature: "Créature",
      organization: "Organisation",
      event: "Événement",
      concept: "Concept",
      object: "Objet",
      world: "Monde"
    };

    const typeLabel = typeNames[data.type] || "Entité";

    info.replaceChildren();

    const type = document.createElement("div");
    type.className = "sg-info-type";
    type.textContent = typeLabel;

    const title = document.createElement("h2");
    title.className = "sg-info-title";
    title.textContent = data.name || "Sans nom";

    const description = document.createElement("p");
    description.className = "sg-info-description";

    if (isArticle) {

      description.textContent =
        "Article présent dans le réseau de Sirius’Maat.";

    } else if (data.articleAvailable) {

      description.textContent =
        "Une fiche correspondant à cette entité a été détectée.";

    } else {

      description.textContent =
        "Cette entité est mentionnée dans le lore, mais aucune fiche correspondante n'a encore été identifiée.";

    }

    info.append(type, title, description);

    const section = document.createElement("div");
    section.className = "sg-info-section";

    const sectionTitle = document.createElement("h4");
    sectionTitle.textContent =
      "Connexions (" + neighbors.length + ")";

    section.appendChild(sectionTitle);

    neighbors.forEach(neighbor => {

      const button = document.createElement("button");

      button.type = "button";
      button.className = "sg-info-item";
      button.textContent = neighbor.data("name");

      button.addEventListener("click", () => {

        cy.animate({
          center: {
            eles: neighbor
          },
          zoom: Math.max(cy.zoom(), 1.15),
          duration: 350
        });

        neighbor.emit("tap");

      });

      section.appendChild(button);

    });

    info.appendChild(section);
    info.classList.add("sg-visible");

  }


  /* ============================================================
     9. RECHERCHE
     ============================================================ */

  function handleSearch(event) {

    const query = normalize(event.target.value);

    const resultsContainer = document.getElementById(
      "sirius-graph-search-results"
    );

    resultsContainer.replaceChildren();

    if (!query || !cy) {
      resultsContainer.classList.remove("sg-visible");
      clearSelection();
      return;
    }

    const matches = cy.nodes()
      .filter(node =>
        normalize(node.data("name")).includes(query)
      )
      .slice(0, CONFIG.searchLimit);

    if (!matches.length) {

      const empty = document.createElement("div");
      empty.className = "sg-search-result";
      empty.textContent = "Aucun résultat.";
      resultsContainer.appendChild(empty);

    }

    matches.forEach(node => {

      const button = document.createElement("button");

      button.type = "button";
      button.className = "sg-search-result";
      button.textContent = node.data("name");

      const small = document.createElement("small");
      small.textContent = node.data("type") || "Entité";

      button.appendChild(small);

      button.addEventListener("click", () => {

        resultsContainer.classList.remove("sg-visible");

        document.getElementById(
          "sirius-graph-search"
        ).value = node.data("name");

        focusNode(node);

      });

      resultsContainer.appendChild(button);

    });

    resultsContainer.classList.add("sg-visible");

  }


  function focusNode(node) {

    if (!cy) return;

    highlightNeighborhood(node);

    cy.animate({
      center: {
        eles: node
      },
      zoom: Math.max(cy.zoom(), 1.25),
      duration: 500
    });

    showNodeInfo(node);

  }


  /* ============================================================
     10. RAFRAÎCHISSEMENT
     ============================================================ */

  function refresh() {

    if (!cy) {
      if (isOpen) initializeGraph();
      return;
    }

    const elements = getGraphElements();

    cy.elements().remove();
    cy.add(elements);

    cy.layout({
      name: CONFIG.layout,
      animate: false,
      randomize: true,
      fit: true,
      padding: 65,
      nodeRepulsion: 8500,
      idealEdgeLength: 115,
      edgeElasticity: 80,
      gravity: .25,
      numIter: 1000,
      componentSpacing: 130
    }).run();

    updateStatus();

  }


  function fitGraph() {

    if (!cy) return;

    clearSelection();

    document.getElementById(
      "sirius-graph-info"
    ).classList.remove("sg-visible");

    cy.fit(undefined, 65);

  }


  function updateStatus() {

    if (!cy) return;

    const nodes = cy.nodes().length;
    const edges = cy.edges().length;

    document.getElementById(
      "sirius-graph-status"
    ).textContent =
      nodes + " nœuds · " + edges + " connexions";

  }


  /* ============================================================
     11. OUVERTURE / FERMETURE
     ============================================================ */

  async function open() {

    isOpen = true;

    const overlay = document.getElementById(
      "sirius-graph-overlay"
    );

    overlay.classList.add("sg-open");

    document.body.style.overflow = "hidden";

    await initializeGraph();

    requestAnimationFrame(() => {

      if (cy) {
        cy.resize();
        cy.fit(undefined, 65);
      }

    });

  }


  function close() {

    isOpen = false;

    document.getElementById(
      "sirius-graph-overlay"
    ).classList.remove("sg-open");

    document.body.style.overflow = "";

  }


  /* ============================================================
     12. DESTRUCTION
     ============================================================ */

  function destroy() {

    close();

    if (cy) {
      cy.destroy();
      cy = null;
    }

    if (updateUnsubscribe) {
      updateUnsubscribe();
      updateUnsubscribe = null;
    }

    document.getElementById(
      "sirius-graph-overlay"
    )?.remove();

    document.getElementById(
      "sirius-graph-launcher"
    )?.remove();

    document.getElementById(
      "sirius-graph-view-styles"
    )?.remove();

    initialized = false;
    window.__SIRIUS_GRAPH_VIEW__ = false;

  }


  /* ============================================================
     13. API PUBLIQUE
     ============================================================ */

  window.SiriusGraphView = {

    version: "1.0.0",

    open,
    close,
    refresh,
    fit: fitGraph,
    destroy,

    getCy: function () {
      return cy;
    }

  };


  /* ============================================================
     14. INITIALISATION
     ============================================================ */

  function init() {

    injectStyles();
    createInterface();

    console.info(
      "[SiriusGraphView] Interface prête."
    );

  }


  if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", init, {
      once: true
    });

  } else {

    init();

  }

})();
