
/* ============================================================
   SIRIUS'MAAT — SIRIUS GRAPH VIEW
   Interactive Lore Graph powered by Cytoscape.js

   Version: 2.0.0

   Dépendances :
   - SiriusGraph.js
   - Cytoscape.js

   Intégration :
   - SiriusLoreWindows.js (facultatif, mais recommandé)

   API :
   window.SiriusGraphView.open()
   window.SiriusGraphView.close()
   window.SiriusGraphView.refresh()
   window.SiriusGraphView.fit()
   window.SiriusGraphView.destroy()

   ============================================================ */

(function () {
  "use strict";

  if (window.__SIRIUS_GRAPH_VIEW__) return;
  window.__SIRIUS_GRAPH_VIEW__ = true;


  /* ============================================================
     1. CONFIGURATION
     ============================================================ */

  const CONFIG = {
    cytoscapeURL:
      "https://unpkg.com/cytoscape@3.30.4/dist/cytoscape.min.js",

    graphTitle: "Sirius’Maat",
    graphSubtitle: "Réseau des connaissances",

    // Lanceur discret.
    buttonText: "◈",
    buttonPosition: "top-right",

    background: "#080f20",
    panelBackground: "#0d1729",

    searchLimit: 12,

    // Placement initial uniquement.
    layout: "cose",

    // Paramètres du placement initial.
    layoutOptions: {
      padding: 75,
      nodeRepulsion: 8500,
      idealEdgeLength: 115,
      edgeElasticity: 80,
      nestingFactor: 1.2,
      gravity: 0.25,
      numIter: 1000,
      componentSpacing: 130
    }
  };


  /* ============================================================
     2. ÉTAT
     ============================================================ */

  let cy = null;
  let initialized = false;
  let isOpen = false;

  let cytoscapePromise = null;
  let updateUnsubscribe = null;

  let previousBodyOverflow = "";
  let previousFocus = null;

  let escapeHandler = null;
  let resizeHandler = null;


  /* ============================================================
     3. OUTILS
     ============================================================ */

  function normalize(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[’‘`´]/g, "'")
      .trim();
  }


  function getElement(id) {
    return document.getElementById(id);
  }


  function setStatus(message) {
    const status = getElement("sirius-graph-status");

    if (status) {
      status.textContent = message;
    }
  }


  function showLoading(message) {
    const loading = getElement("sirius-graph-loading");

    if (!loading) return;

    loading.textContent = message;
    loading.hidden = false;
  }


  function hideLoading() {
    const loading = getElement("sirius-graph-loading");

    if (loading) {
      loading.hidden = true;
    }
  }


  /* ============================================================
     4. CHARGEMENT DE CYTOSCAPE
     ============================================================ */

  function loadCytoscape() {

    if (window.cytoscape) {
      return Promise.resolve(window.cytoscape);
    }

    if (cytoscapePromise) {
      return cytoscapePromise;
    }

    cytoscapePromise = new Promise((resolve, reject) => {

      const existingScript = document.querySelector(
        'script[src="' + CONFIG.cytoscapeURL + '"]'
      );

      const script = existingScript || document.createElement("script");

      function success() {

        if (window.cytoscape) {
          resolve(window.cytoscape);
        } else {
          cytoscapePromise = null;

          reject(
            new Error("Cytoscape.js n'a pas été initialisé.")
          );
        }

      }

      function failure() {
        cytoscapePromise = null;

        reject(
          new Error("Impossible de charger Cytoscape.js.")
        );
      }

      script.addEventListener("load", success, { once: true });
      script.addEventListener("error", failure, { once: true });

      if (!existingScript) {
        script.src = CONFIG.cytoscapeURL;
        script.async = true;
        document.head.appendChild(script);
      }

    });

    return cytoscapePromise;
  }


  /* ============================================================
     5. STYLES DE L'INTERFACE
     ============================================================ */

  function injectStyles() {

    if (getElement("sirius-graph-view-styles")) return;

    const style = document.createElement("style");

    style.id = "sirius-graph-view-styles";

    style.textContent = `

      /* --------------------------------------------------------
         LANCEUR
         -------------------------------------------------------- */

      #sirius-graph-launcher {
        position: fixed;
        z-index: 99990;

        top: 18px;
        right: 18px;

        display: flex;
        align-items: center;
        justify-content: center;

        width: 34px;
        height: 34px;

        padding: 0;

        border: 1px solid rgba(173, 157, 207, .24);
        border-radius: 50%;

        background: rgba(12, 22, 41, .78);
        color: #b9a9dc;

        font-family: inherit;
        font-size: 17px;
        line-height: 1;

        cursor: pointer;

        opacity: .48;

        box-shadow: 0 3px 14px rgba(0,0,0,.18);

        transition:
          opacity .2s ease,
          background .2s ease,
          border-color .2s ease,
          transform .2s ease;
      }

      #sirius-graph-launcher:hover,
      #sirius-graph-launcher:focus-visible {
        opacity: 1;
        background: #182641;
        border-color: rgba(185, 169, 220, .65);
        transform: scale(1.07);
        outline: none;
      }


      /* --------------------------------------------------------
         FOND
         -------------------------------------------------------- */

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


      /* --------------------------------------------------------
         EN-TÊTE
         -------------------------------------------------------- */

      #sirius-graph-header {
        position: relative;
        z-index: 5;

        display: flex;
        align-items: center;
        justify-content: space-between;

        gap: 18px;

        min-height: 62px;
        padding: 10px 20px;

        background: #0c172b;

        border-bottom: 1px solid rgba(180,190,220,.11);
      }

      #sirius-graph-heading {
        display: flex;
        flex-direction: column;
        gap: 3px;

        min-width: 0;
      }

      #sirius-graph-heading strong {
        color: #eee9ff;

        font-size: 16px;
        font-weight: 650;
        letter-spacing: .035em;
      }

      #sirius-graph-heading span {
        color: #8291ad;

        font-size: 10px;
        letter-spacing: .11em;
        text-transform: uppercase;
      }


      /* --------------------------------------------------------
         COMMANDES
         -------------------------------------------------------- */

      #sirius-graph-controls {
        display: flex;
        align-items: center;
        gap: 7px;
      }

      #sirius-graph-search {
        width: min(280px, 30vw);

        padding: 9px 12px;

        outline: none;

        border: 1px solid #34425e;
        border-radius: 6px;

        background: #111e35;
        color: #f1efff;

        font: inherit;
        font-size: 12px;

        transition:
          border-color .2s,
          box-shadow .2s;
      }

      #sirius-graph-search:focus {
        border-color: #9b88d4;
        box-shadow: 0 0 0 2px rgba(155,136,212,.12);
      }

      #sirius-graph-search::placeholder {
        color: #7886a2;
      }

      .sg-header-button {
        padding: 8px 11px;

        border: 1px solid #34425e;
        border-radius: 6px;

        background: #15233c;
        color: #dce3f5;

        cursor: pointer;

        font: inherit;
        font-size: 11px;

        transition: background .2s, border-color .2s;
      }

      .sg-header-button:hover {
        background: #263958;
        border-color: #596b8b;
      }

      #sirius-graph-close {
        min-width: 32px;

        padding: 6px 9px;

        font-size: 19px;
        line-height: 1;
      }


      /* --------------------------------------------------------
         CORPS
         -------------------------------------------------------- */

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

        overflow: hidden;

        background:
          radial-gradient(
            ellipse at center,
            rgba(34,48,79,.25) 0%,
            rgba(8,15,32,0) 72%
          );
      }

      #sirius-graph-canvas::before {
        content: "";

        position: absolute;
        inset: 0;

        pointer-events: none;

        opacity: .12;

        background-image:
          radial-gradient(#7181a0 1px, transparent 1px);

        background-size: 30px 30px;
      }

      #sirius-graph-cytoscape {
        position: absolute;
        inset: 0;
        z-index: 1;
      }


      /* --------------------------------------------------------
         PANNEAU LATÉRAL
         -------------------------------------------------------- */

      #sirius-graph-info {
        display: none;

        flex: 0 0 290px;
        width: 290px;

        overflow-y: auto;

        padding: 22px;

        background: ${CONFIG.panelBackground};

        border-left: 1px solid rgba(180,190,220,.11);
      }

      #sirius-graph-info.sg-visible {
        display: block;
      }

      .sg-info-type {
        margin-bottom: 11px;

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
        margin: 0;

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

        transition:
          background .15s,
          border-color .15s;
      }

      .sg-info-item:hover {
        background: rgba(150,130,210,.12);
        border-color: rgba(150,130,210,.35);
      }

      .sg-info-open {
        display: inline-block;

        margin-top: 18px;
        padding: 9px 12px;

        border: 1px solid rgba(169,148,215,.35);
        border-radius: 6px;

        background: rgba(169,148,215,.09);
        color: #d9cafa;

        font: inherit;
        font-size: 11px;

        cursor: pointer;
      }

      .sg-info-open:hover {
        background: rgba(169,148,215,.19);
      }


      /* --------------------------------------------------------
         RECHERCHE
         -------------------------------------------------------- */

      #sirius-graph-search-results {
        position: absolute;

        z-index: 10;

        top: 55px;
        right: 144px;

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


      /* --------------------------------------------------------
         CHARGEMENT
         -------------------------------------------------------- */

      #sirius-graph-loading {
        position: absolute;
        inset: 0;

        z-index: 3;

        display: flex;
        align-items: center;
        justify-content: center;

        padding: 25px;

        background: rgba(8,15,32,.86);
        color: #c5cce0;

        text-align: center;
        font-size: 13px;
      }

      #sirius-graph-loading[hidden] {
        display: none;
      }


      /* --------------------------------------------------------
         PIED DE PAGE
         -------------------------------------------------------- */

      #sirius-graph-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;

        gap: 12px;

        padding: 9px 18px;

        background: #0c172b;

        border-top: 1px solid rgba(180,190,220,.11);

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
        width: 7px;
        height: 7px;

        border-radius: 50%;
      }

      #sirius-graph-status {
        white-space: nowrap;
      }


      /* --------------------------------------------------------
         MOBILE
         -------------------------------------------------------- */

      @media (max-width: 700px) {

        #sirius-graph-header {
          align-items: stretch;
          flex-direction: column;
          gap: 10px;

          padding: 12px;
        }

        #sirius-graph-controls {
          width: 100%;
        }

        #sirius-graph-search {
          flex: 1;
          width: auto;
          min-width: 0;
        }

        #sirius-graph-search-results {
          top: 105px;
          right: 12px;

          width: calc(100% - 24px);
        }

        #sirius-graph-info {
          position: absolute;

          z-index: 8;

          top: 0;
          right: 0;
          bottom: 0;

          width: min(290px, 85vw);
          max-width: 85vw;

          box-shadow: -10px 0 30px rgba(0,0,0,.35);
        }

        #sirius-graph-footer {
          align-items: flex-start;
          flex-direction: column;

          padding: 8px 12px;
        }

        #sirius-graph-legend {
          gap: 9px;
        }

        #sirius-graph-launcher {
          top: 12px;
          right: 12px;
        }

      }

      @media (prefers-reduced-motion: reduce) {
        #sirius-graph-launcher,
        .sg-header-button,
        .sg-info-item {
          transition: none !important;
        }
      }

    `;

    document.head.appendChild(style);
  }


  /* ============================================================
     6. CONSTRUCTION DE L'INTERFACE
     ============================================================ */

  function createInterface() {

    if (getElement("sirius-graph-overlay")) return;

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
            aria-label="Rechercher dans le graphe"
          >

          <button
            class="sg-header-button"
            id="sirius-graph-reset"
            type="button"
            title="Afficher l'ensemble du réseau"
          >Tout voir</button>

          <button
            class="sg-header-button"
            id="sirius-graph-close"
            type="button"
            aria-label="Fermer le graphe"
            title="Fermer"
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

        <aside
          id="sirius-graph-info"
          aria-label="Informations sur l'élément sélectionné"
        ></aside>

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

        <div id="sirius-graph-status">
          En attente...
        </div>

      </div>

    `;

    document.body.appendChild(overlay);


    // Lanceur discret.

    const launcher = document.createElement("button");

    launcher.id = "sirius-graph-launcher";
    launcher.type = "button";
    launcher.textContent = CONFIG.buttonText;
    launcher.title = "Explorer le réseau de Sirius’Maat";
    launcher.setAttribute(
      "aria-label",
      "Ouvrir le graphe de Sirius’Maat"
    );

    launcher.addEventListener("click", open);

    document.body.appendChild(launcher);


    // Commandes.

    getElement("sirius-graph-close")
      .addEventListener("click", close);

    getElement("sirius-graph-reset")
      .addEventListener("click", fitGraph);

    getElement("sirius-graph-search")
      .addEventListener("input", handleSearch);


    // Fermeture avec Escape.

    escapeHandler = event => {

      if (
        event.key === "Escape" &&
        isOpen
      ) {
        close();
      }

    };

    document.addEventListener("keydown", escapeHandler);


    // Redimensionnement.

    resizeHandler = () => {

      if (!cy || !isOpen) return;

      cy.resize();

    };

    window.addEventListener("resize", resizeHandler);

  }


  /* ============================================================
     7. RÉCUPÉRATION DES DONNÉES
     ============================================================ */

  function getGraphElements() {

    if (!window.SiriusGraph) {
      throw new Error(
        "SiriusGraph.js doit être chargé avant SiriusGraphView.js."
      );
    }

    const raw = window.SiriusGraph.getElements();

    if (!Array.isArray(raw)) {
      throw new Error(
        "SiriusGraph.getElements() n'a pas retourné un tableau."
      );
    }


    // On retire les nœuds techniques.
    // Ils ne doivent pas apparaître comme des entités visibles.

    const nodes = raw.filter(item => {

      if (!item || !item.data) return false;

      return (
        item.data.source === undefined &&
        item.data.target === undefined &&
        item.data.type !== "mention" &&
        item.data.type !== "article-reference"
      );

    });


    const rawEdges = raw.filter(item => {

      return (
        item &&
        item.data &&
        item.data.source &&
        item.data.target
      );

    });


    // Fusion des connexions inversées.
    // Une relation A-B et B-A ne produit qu'une seule ligne.

    const edgeMap = new Map();

    rawEdges.forEach(edge => {

      const a = String(edge.data.source);
      const b = String(edge.data.target);

      if (a === b) return;

      const ordered = [a, b].sort();
      const key = ordered.join("::");

      const count = Number(edge.data.count) || 0;

      if (!edgeMap.has(key)) {

        edgeMap.set(key, {
          data: {
            id: "connection:" + key,
            source: ordered[0],
            target: ordered[1],
            count,
            type: "mention"
          }
        });

      } else {

        const existing = edgeMap.get(key);

        existing.data.count = Math.max(
          existing.data.count,
          count
        );

      }

    });


    return [
      ...nodes,
      ...Array.from(edgeMap.values())
    ];

  }


  /* ============================================================
     8. APPARENCE DES NŒUDS ET CONNEXIONS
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
        "text-halign": "center",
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
     9. POSITION DES NOUVEAUX NŒUDS
     ============================================================ */

  function positionNewNodes(elements) {

    if (!cy) return;

    const existingIds = new Set(
      cy.nodes().map(node => node.id())
    );

    const nodeElements = elements.filter(item => {
      return item.data && !item.data.source;
    });

    const edgeElements = elements.filter(item => {
      return item.data && item.data.source && item.data.target;
    });


    const newNodes = nodeElements.filter(item => {
      return !existingIds.has(String(item.data.id));
    });


    if (!newNodes.length) return;


    const center = cy.extent();

    const centerX = (center.x1 + center.x2) / 2;
    const centerY = (center.y1 + center.y2) / 2;


    newNodes.forEach((item, index) => {

      const id = String(item.data.id);

      // Cherche un voisin déjà présent dans le graphe.

      const relatedEdge = edgeElements.find(edge => {

        return (
          String(edge.data.source) === id &&
          existingIds.has(String(edge.data.target))
        ) || (
          String(edge.data.target) === id &&
          existingIds.has(String(edge.data.source))
        );

      });


      let anchor = null;

      if (relatedEdge) {

        const neighborId =
          String(relatedEdge.data.source) === id
            ? String(relatedEdge.data.target)
            : String(relatedEdge.data.source);

        anchor = cy.getElementById(neighborId);

      }


      let x = centerX;
      let y = centerY;

      if (anchor && anchor.length) {

        const position = anchor.position();

        const angle = index * 2.399963229728653;
        const radius = 65 + (index % 4) * 16;

        x = position.x + Math.cos(angle) * radius;
        y = position.y + Math.sin(angle) * radius;

      } else {

        const angle = index * 2.399963229728653;
        const radius = 90 + (index % 5) * 22;

        x = centerX + Math.cos(angle) * radius;
        y = centerY + Math.sin(angle) * radius;

      }

      item.position = { x, y };

    });

  }


  /* ============================================================
     10. ACTUALISATION SANS RECONSTRUIRE LE GRAPHE
     ============================================================ */

  function synchronizeGraph(elements) {

    if (!cy) return;


    const incoming = new Map();

    elements.forEach(item => {

      if (!item || !item.data || !item.data.id) return;

      incoming.set(String(item.data.id), item);

    });


    // Supprime uniquement les éléments qui n'existent plus.

    cy.elements().forEach(existing => {

      if (!incoming.has(existing.id())) {
        existing.remove();
      }

    });


    // Place les nouveaux nœuds sans déplacer les anciens.

    positionNewNodes(elements);


    // Ajoute les nouveaux éléments ou actualise leurs données.

    elements.forEach(item => {

      if (!item || !item.data || !item.data.id) return;

      const id = String(item.data.id);
      const existing = cy.getElementById(id);

      if (existing.length) {

        existing.data(item.data);

      } else {

        cy.add(item);

      }

    });


    updateStatus();

  }


  /* ============================================================
     11. INITIALISATION DU GRAPHE
     ============================================================ */

  async function initializeGraph() {

    if (initialized && cy) {
      return;
    }

    const loading = getElement("sirius-graph-loading");

    try {

      showLoading("Chargement de Cytoscape.js...");

      await loadCytoscape();


      if (!window.SiriusGraph) {
        throw new Error("SiriusGraph.js est introuvable.");
      }


      showLoading("Construction du réseau...");

      const elements = getGraphElements();


      cy = window.cytoscape({

        container: getElement("sirius-graph-cytoscape"),

        elements,

        style: CYTOSCAPE_STYLE,


        // IMPORTANT :
        // Le layout est exécuté une seule fois.
        // Les actualisations suivantes conservent les positions.

        layout: {
          name: CONFIG.layout,

          animate: false,
          randomize: true,

          fit: true,

          ...CONFIG.layoutOptions
        },


        minZoom: .08,
        maxZoom: 4,

        wheelSensitivity: .18,

        boxSelectionEnabled: false,

        autoungrabify: false,

        hideEdgesOnViewport: true,

        textureOnViewport: false,

        motionBlur: false

      });


      attachGraphEvents();

      initialized = true;

      hideLoading();

      updateStatus();


      // Écoute les modifications du graphe source.

      if (!updateUnsubscribe && window.SiriusGraph.onUpdate) {

        updateUnsubscribe = window.SiriusGraph.onUpdate(() => {

          if (!cy) return;

          try {

            const updatedElements = getGraphElements();

            synchronizeGraph(updatedElements);

          } catch (error) {

            console.error(
              "[SiriusGraphView] Erreur d'actualisation :",
              error
            );

          }

        });

      }


    } catch (error) {

      console.error("[SiriusGraphView]", error);

      if (loading) {
        loading.hidden = false;

        loading.textContent =
          "Impossible de construire le graphe : " + error.message;
      }

      setStatus("Erreur de chargement.");

    }

  }


  /* ============================================================
     12. INTERACTIONS AVEC LES NŒUDS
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

        const info = getElement("sirius-graph-info");

        if (info) {
          info.classList.remove("sg-visible");
        }

      }

    });


    cy.on("mouseover", "node", () => {

      getElement("sirius-graph-cytoscape").style.cursor = "pointer";

    });


    cy.on("mouseout", "node", () => {

      getElement("sirius-graph-cytoscape").style.cursor = "grab";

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

    if (!cy) return;

    clearSelection();

    const neighborhood = node.closedNeighborhood();

    cy.elements().addClass("sg-dimmed");

    neighborhood.removeClass("sg-dimmed");
    neighborhood.addClass("sg-highlight");

    node.select();

  }


  /* ============================================================
     13. INTÉGRATION LOREWINDOWS
     ============================================================ */

  function findLoreEntry(data) {

    const lore = window.SiriusLoreWindows;

    if (!lore || typeof lore.getEntries !== "function") {
      return null;
    }

    const entries = lore.getEntries();

    if (!Array.isArray(entries)) {
      return null;
    }


    // Priorité à une clé explicitement fournie par le graphe.

    const possibleKeys = [
      data.loreKey,
      data.key,
      data.name
    ].filter(Boolean);


    for (const candidate of possibleKeys) {

      const exact = entries.find(entry => {
        return entry === candidate;
      });

      if (exact) return exact;

    }


    // Sinon, comparaison normalisée.

    for (const candidate of possibleKeys) {

      const normalized = normalize(candidate);

      const match = entries.find(entry => {
        return normalize(entry) === normalized;
      });

      if (match) return match;

    }

    return null;

  }


  function openLoreEntry(data) {

    const lore = window.SiriusLoreWindows;

    if (!lore || typeof lore.show !== "function") {
      return false;
    }

    const key = findLoreEntry(data);

    if (!key) {
      return false;
    }

    close();

    lore.show(key);

    return true;

  }


  /* ============================================================
     14. PANNEAU D'INFORMATIONS
     ============================================================ */

  function showNodeInfo(node) {

    const info = getElement("sirius-graph-info");

    if (!info) return;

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


    if (data.description) {

      description.textContent = data.description;

    } else if (isArticle) {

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


    // Bouton d'ouverture de la fiche LoreWindows.

    const loreKey = findLoreEntry(data);

    if (loreKey) {

      const openButton = document.createElement("button");

      openButton.type = "button";
      openButton.className = "sg-info-open";
      openButton.textContent = "Ouvrir la fiche";

      openButton.addEventListener("click", () => {
        openLoreEntry(data);
      });

      info.appendChild(openButton);

    }


    // Connexions.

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

      button.textContent =
        neighbor.data("name") || "Entité sans nom";


      button.addEventListener("click", () => {

        focusNode(neighbor);

      });

      section.appendChild(button);

    });


    info.appendChild(section);

    info.classList.add("sg-visible");

  }


  /* ============================================================
     15. RECHERCHE
     ============================================================ */

  function handleSearch(event) {

    const query = normalize(event.target.value);

    const resultsContainer = getElement(
      "sirius-graph-search-results"
    );

    if (!resultsContainer) return;

    resultsContainer.replaceChildren();


    if (!query || !cy) {

      resultsContainer.classList.remove("sg-visible");

      clearSelection();

      return;

    }


    const matches = cy.nodes()
      .filter(node => {

        const name = normalize(node.data("name"));

        return name.includes(query);

      })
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

      small.textContent =
        node.data("type") || "Entité";

      button.appendChild(small);


      button.addEventListener("click", () => {

        resultsContainer.classList.remove("sg-visible");

        getElement("sirius-graph-search").value =
          node.data("name");

        focusNode(node);

      });


      resultsContainer.appendChild(button);

    });


    resultsContainer.classList.add("sg-visible");

  }


  function focusNode(node) {

    if (!cy || !node || !node.length) return;

    highlightNeighborhood(node);

    cy.animate({

      center: {
        eles: node
      },

      zoom: Math.max(cy.zoom(), 1.15),

      duration: 350

    });

    showNodeInfo(node);

  }


  /* ============================================================
     16. ACTUALISATION PUBLIQUE
     ============================================================ */

  function refresh() {

    if (!cy) {

      if (isOpen) {
        initializeGraph();
      }

      return;

    }


    try {

      const elements = getGraphElements();

      synchronizeGraph(elements);

    } catch (error) {

      console.error(
        "[SiriusGraphView] Actualisation impossible :",
        error
      );

    }

  }


  /* ============================================================
     17. RECENTRAGE
     ============================================================ */

  function fitGraph() {

    if (!cy) return;

    clearSelection();


    const info = getElement("sirius-graph-info");

    if (info) {
      info.classList.remove("sg-visible");
    }


    const search = getElement("sirius-graph-search");

    if (search) {
      search.value = "";
    }


    const results = getElement("sirius-graph-search-results");

    if (results) {
      results.classList.remove("sg-visible");
    }


    cy.animate({

      fit: {
        eles: cy.elements(),
        padding: 65
      },

      duration: 250

    });

  }


  /* ============================================================
     18. STATISTIQUES
     ============================================================ */

  function updateStatus() {

    if (!cy) return;

    const nodes = cy.nodes().length;
    const edges = cy.edges().length;

    setStatus(
      nodes + " nœuds · " + edges + " connexions"
    );

  }


  /* ============================================================
     19. OUVERTURE
     ============================================================ */

  async function open() {

    if (isOpen) return;

    isOpen = true;

    previousFocus = document.activeElement;

    const overlay = getElement("sirius-graph-overlay");

    if (!overlay) return;

    previousBodyOverflow = document.body.style.overflow;

    overlay.classList.add("sg-open");

    document.body.style.overflow = "hidden";


    await initializeGraph();


    requestAnimationFrame(() => {

      if (!cy || !isOpen) return;

      cy.resize();

    });


    const search = getElement("sirius-graph-search");

    if (search) {
      search.focus({ preventScroll: true });
    }

  }


  /* ============================================================
     20. FERMETURE
     ============================================================ */

  function close() {

    if (!isOpen) return;

    isOpen = false;

    const overlay = getElement("sirius-graph-overlay");

    if (overlay) {
      overlay.classList.remove("sg-open");
    }

    document.body.style.overflow = previousBodyOverflow;


    if (previousFocus && typeof previousFocus.focus === "function") {

      previousFocus.focus({
        preventScroll: true
      });

    }

  }


  /* ============================================================
     21. DESTRUCTION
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


    if (escapeHandler) {

      document.removeEventListener(
        "keydown",
        escapeHandler
      );

      escapeHandler = null;

    }


    if (resizeHandler) {

      window.removeEventListener(
        "resize",
        resizeHandler
      );

      resizeHandler = null;

    }


    getElement("sirius-graph-overlay")?.remove();

    getElement("sirius-graph-launcher")?.remove();

    getElement("sirius-graph-view-styles")?.remove();


    initialized = false;

    isOpen = false;

    window.__SIRIUS_GRAPH_VIEW__ = false;

  }


  /* ============================================================
     22. API PUBLIQUE
     ============================================================ */

  window.SiriusGraphView = {

    version: "2.0.0",

    open,
    close,

    refresh,

    fit: fitGraph,

    destroy,

    getCy: function () {
      return cy;
    },

    isOpen: function () {
      return isOpen;
    },

    isInitialized: function () {
      return initialized;
    }

  };


  /* ============================================================
     23. INITIALISATION
     ============================================================ */

  function init() {

    injectStyles();

    createInterface();

    console.info(
      "[SiriusGraphView] Interface 2.0.0 prête."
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
