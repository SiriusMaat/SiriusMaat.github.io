/*
 * SIRIUS'MAAT — CHARGEUR CENTRAL DE MODULES
 * Fichier : SiriusMaat.js
 * Emplacement : racine du dépôt
 *
 * Chaque page HTML charge uniquement ce fichier :
 * <script type="module" src="./SiriusMaat.js"></script>
 *
 * Les modules du portail sont importés individuellement.
 * Une erreur dans un module optionnel ne bloque plus les autres.
 */

"use strict";

// ─────────────────────────────────────────────────────────────
// 1. MODULES NATIFS DU PORTAIL
// ─────────────────────────────────────────────────────────────

const SIRIUS_NATIVE_MODULES = [
  {
    name: "Bomkrackabraham",
    src: "./Bomkrackabraham.js"
  },
  {
    name: "Achievements",
    src: "./Achievements.js"
  },
  {
    name: "SiriusMusic",
    src: "./SiriusMusic.js?v=4"
  },
  {
    name: "LoreWindows",
    src: "./LoreWindows.js"
  },
  {
    name: "SiriusGlobalEditor",
    src: "./Utilities/SiriusGlobalEditor.js"
  }
];

/*
 * Les imports dynamiques isolent chaque erreur : un module qui
 * échoue ne bloque pas le chargement des autres.
 */
async function loadNativeModules() {
  const results = [];

  for (const module of SIRIUS_NATIVE_MODULES) {
    try {
      const url = new URL(module.src, import.meta.url).href;
      await import(url);

      results.push({ name: module.name, loaded: true });
      console.info(`[Sirius'Maat] Module natif chargé : ${module.name}`);
    } catch (error) {
      results.push({ name: module.name, loaded: false, error });
      console.error(
        `[Sirius'Maat] Échec du module natif : ${module.name}. ` +
        `Vérifie le chemin "${module.src}".`,
        error
      );
    }
  }

  return results;
}


// ─────────────────────────────────────────────────────────────
// 2. CONFIGURATION DES SCRIPTS EXTERNES
// ─────────────────────────────────────────────────────────────

const SIRIUS_SCRIPTS = [
  {
    name: "Cytoscape.js",
    src: "https://unpkg.com/cytoscape@3.30.4/dist/cytoscape.min.js"
  },
  {
    name: "SiriusGraph",
    src: "./Graph/SiriusGraph.js"
  },
  {
    name: "SiriusGraphView",
    src: "./Graph/SiriusGraphView.js"
  }
];


// ─────────────────────────────────────────────────────────────
// 3. CHARGEMENT SÉQUENTIEL DES SCRIPTS
// ─────────────────────────────────────────────────────────────

const siriusScriptPromises = new Map();

function loadScript(name, source) {
  const url = new URL(source, import.meta.url).href;

  // Réutilise une promesse déjà en cours ou terminée.
  if (siriusScriptPromises.has(url)) {
    return siriusScriptPromises.get(url);
  }

  const promise = new Promise((resolve, reject) => {
    const existingScript = [...document.scripts].find(
      script => script.dataset.siriusModule === url
    );

    if (existingScript?.dataset.siriusState === "loaded" ||
        existingScript?.dataset.loaded === "true") {
      resolve();
      return;
    }

    const script = existingScript || document.createElement("script");

    const cleanup = () => {
      script.removeEventListener("load", onLoad);
      script.removeEventListener("error", onError);
    };

    const onLoad = () => {
      cleanup();
      script.dataset.siriusState = "loaded";
      script.dataset.loaded = "true";
      console.info(`[Sirius'Maat] Script chargé : ${name}`);
      resolve();
    };

    const onError = () => {
      cleanup();
      script.dataset.siriusState = "failed";

      const error = new Error(
        `[Sirius'Maat] Impossible de charger ${name} : ${url}`
      );

      console.error(error);
      reject(error);
    };

    script.addEventListener("load", onLoad, { once: true });
    script.addEventListener("error", onError, { once: true });

    if (!existingScript) {
      script.src = url;
      script.async = false;
      script.dataset.siriusModule = url;
      script.dataset.siriusState = "loading";
      document.head.appendChild(script);
    } else if (script.dataset.siriusState === "failed") {
      cleanup();
      reject(new Error(`[Sirius'Maat] Le script ${name} a déjà échoué.`));
    }
  });

  siriusScriptPromises.set(url, promise);

  // Autorise une nouvelle tentative après un échec.
  promise.catch(() => {
    siriusScriptPromises.delete(url);
  });

  return promise;
}


// ─────────────────────────────────────────────────────────────
// 4. INITIALISATION DU GRAPHE
// ─────────────────────────────────────────────────────────────

async function loadSiriusGraph() {
  console.info("[Sirius'Maat] Initialisation du graphe...");

  for (const module of SIRIUS_SCRIPTS) {
    await loadScript(module.name, module.src);
  }

  if (typeof window.cytoscape !== "function") {
    throw new Error(
      "[Sirius'Maat] Cytoscape.js n'a pas été correctement initialisé."
    );
  }

  if (!window.SiriusGraph) {
    throw new Error(
      "[Sirius'Maat] SiriusGraph.js n'a pas exposé son API."
    );
  }

  if (!window.SiriusGraphView) {
    throw new Error(
      "[Sirius'Maat] SiriusGraphView.js n'a pas exposé son interface."
    );
  }

  console.info("[Sirius'Maat] Graphe chargé et prêt.");
}


// ─────────────────────────────────────────────────────────────
// 5. INITIALISATION GÉNÉRALE
// ─────────────────────────────────────────────────────────────

async function initialiseSiriusMaat() {
  console.info("────────────────────────────────────────");
  console.info(" SIRIUS'MAAT — INITIALISATION DU PORTAIL ");
  console.info("────────────────────────────────────────");

  // Les modules natifs sont indépendants : un échec n'empêche
  // pas le chargement des autres modules ni celui du graphe.
  const nativeResults = await loadNativeModules();

  try {
    await loadSiriusGraph();

    console.info("[Sirius'Maat] Tous les modules disponibles sont chargés.");

    window.dispatchEvent(
      new CustomEvent("sirius:ready", {
        detail: {
          graph: window.SiriusGraph,
          graphView: window.SiriusGraphView,
          nativeModules: nativeResults
        }
      })
    );
  } catch (error) {
    console.error(
      "[Sirius'Maat] Le portail est partiellement initialisé : " +
      "le graphe n'a pas pu être chargé.",
      error
    );

    // Les modules natifs peuvent tout de même être utilisés.
    window.dispatchEvent(
      new CustomEvent("sirius:modules-ready", {
        detail: { nativeModules: nativeResults }
      })
    );
  }
}


// ─────────────────────────────────────────────────────────────
// 6. LANCEMENT
// ─────────────────────────────────────────────────────────────

// Un script type="module" est différé automatiquement.
// Le DOM est donc normalement disponible ici.
initialiseSiriusMaat();
