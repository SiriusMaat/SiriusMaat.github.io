
/* =========================================================
   SIRIUS'MAAT — SIRIUS MUSIC V4
   Recherche dans tout le dépôt GitHub
   ========================================================= */

const CONFIG = {
    owner: "SiriusMaat",
    repository: "SiriusMaat.github.io",
    branch: "main",

    cacheKey: "siriusMusicTracksCache_v4",
    stateKey: "siriusMusicPlayerState_v1",

    cacheDuration: 1000 * 60 * 30,
    requestTimeout: 15000,

    // Formats audio courants
    audioExtensions: [
        ".mp3",
        ".wav",
        ".ogg",
        ".oga",
        ".m4a",
        ".aac",
        ".opus",
        ".webm",
        ".flac"
    ]
};

/* =========================================================
   ÉTAT
   ========================================================= */

const state = {
    tracks: [],
    currentIndex: 0,
    isOpen: false,
    isLoading: true,
    language: "fr",
    audio: null,
    observer: null
};

/* =========================================================
   OUTILS
   ========================================================= */

function normalizeName(value) {
    return String(value || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
}

function getLanguage() {
    const lang = (
        document.documentElement.lang ||
        document.body?.lang ||
        "fr"
    ).toLowerCase();

    return lang.startsWith("en") ? "en" : "fr";
}

function t(fr, en) {
    return state.language === "en" ? en : fr;
}

function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";

    const minutes = Math.floor(seconds / 60);
    const remaining = Math.floor(seconds % 60);

    return `${minutes}:${String(remaining).padStart(2, "0")}`;
}

function saveState() {
    try {
        sessionStorage.setItem(CONFIG.stateKey, JSON.stringify({
            currentPath: state.tracks[state.currentIndex]?.path || null,
            currentTime: state.audio?.currentTime || 0,
            volume: state.audio?.volume ?? 0.7,
            wasPlaying: state.audio ? !state.audio.paused : false
        }));
    } catch (error) {
        console.warn("[SiriusMusic] Sauvegarde impossible :", error);
    }
}

function loadSavedState() {
    try {
        return JSON.parse(
            sessionStorage.getItem(CONFIG.stateKey) || "null"
        );
    } catch {
        return null;
    }
}

/* =========================================================
   REQUÊTES GITHUB AVEC DÉLAI MAXIMAL
   ========================================================= */

async function fetchJSON(url) {
    const controller = new AbortController();

    const timeout = setTimeout(
        () => controller.abort(),
        CONFIG.requestTimeout
    );

    try {
        const response = await fetch(url, {
            method: "GET",
            headers: {
                Accept: "application/vnd.github+json"
            },
            signal: controller.signal,
            cache: "no-store"
        });

        const text = await response.text();

        let data;

        try {
            data = JSON.parse(text);
        } catch {
            throw new Error(
                `Réponse GitHub invalide (HTTP ${response.status}).`
            );
        }

        if (!response.ok) {
            const message = data.message || "Erreur inconnue";

            if (response.status === 403 || response.status === 429) {
                throw new Error(
                    "GitHub limite temporairement les requêtes. " +
                    "Réessaie plus tard. Détail : " + message
                );
            }

            throw new Error(
                `GitHub HTTP ${response.status} : ${message}`
            );
        }

        return data;

    } catch (error) {
        if (error.name === "AbortError") {
            throw new Error(
                "GitHub ne répond pas. La recherche a dépassé 15 secondes."
            );
        }

        throw error;

    } finally {
        clearTimeout(timeout);
    }
}

/* =========================================================
   CACHE
   ========================================================= */

function getCachedTracks() {
    try {
        const cache = JSON.parse(
            localStorage.getItem(CONFIG.cacheKey) || "null"
        );

        if (!cache || !Array.isArray(cache.tracks)) {
            return null;
        }

        return cache;
    } catch {
        return null;
    }
}

function saveCachedTracks(tracks) {
    try {
        localStorage.setItem(CONFIG.cacheKey, JSON.stringify({
            timestamp: Date.now(),
            tracks
        }));
    } catch (error) {
        console.warn("[SiriusMusic] Cache indisponible :", error);
    }
}

/* =========================================================
   RECHERCHE DE L'ARBORESCENCE DU DÉPÔT
   ========================================================= */

async function getRepositoryTree() {
    const base =
        `https://api.github.com/repos/` +
        `${CONFIG.owner}/${CONFIG.repository}`;

    // Première tentative : branche configurée.
    const branchURL =
        `${base}/git/trees/` +
        `${encodeURIComponent(CONFIG.branch)}?recursive=1`;

    try {
        const data = await fetchJSON(branchURL);

        if (!Array.isArray(data.tree)) {
            throw new Error("GitHub n'a pas renvoyé d'arborescence valide.");
        }

        if (data.truncated) {
            throw new Error(
                "L'arborescence GitHub est tronquée. " +
                "Le dépôt contient trop d'éléments pour cette recherche."
            );
        }

        return data.tree;

    } catch (error) {
        // Si main n'existe pas, on tente la branche par défaut.
        if (!String(error.message).includes("HTTP 404")) {
            throw error;
        }
    }

    const repositoryInfo = await fetchJSON(base);

    if (!repositoryInfo.default_branch) {
        throw new Error(
            "Impossible de déterminer la branche principale du dépôt."
        );
    }

    const defaultBranch = repositoryInfo.default_branch;

    const fallbackURL =
        `${base}/git/trees/` +
        `${encodeURIComponent(defaultBranch)}?recursive=1`;

    const data = await fetchJSON(fallbackURL);

    if (!Array.isArray(data.tree)) {
        throw new Error("Arborescence GitHub invalide.");
    }

    if (data.truncated) {
        throw new Error(
            "L'arborescence du dépôt est trop volumineuse et a été tronquée."
        );
    }

    return data.tree;
}

/* =========================================================
   DÉTECTION DE TOUS LES FICHIERS AUDIO
   ========================================================= */

function isAudioFile(path) {
    const normalizedPath = normalizeName(path);

    // Le mot "theme" peut être dans :
    // - le nom du fichier
    // - le nom d'un dossier
    // - n'importe quelle partie du chemin

    if (!normalizedPath.includes("theme")) {
        return false;
    }

    const extension = (
        "." + String(path).split(".").pop()
    ).toLowerCase();

    return CONFIG.audioExtensions.includes(extension);
}

function makeRawURL(path, branch = CONFIG.branch) {
    const encodedPath = path
        .split("/")
        .map(part => encodeURIComponent(part))
        .join("/");

    return (
        `https://raw.githubusercontent.com/` +
        `${CONFIG.owner}/${CONFIG.repository}/` +
        `${encodeURIComponent(branch)}/${encodedPath}`
    );
}

/* =========================================================
   DÉCOUVERTE DE LA BIBLIOTHÈQUE
   ========================================================= */

async function discoverTracks() {
    const cache = getCachedTracks();

    // Cache récent : chargement immédiat.
    if (
        cache &&
        Date.now() - cache.timestamp < CONFIG.cacheDuration
    ) {
        console.info(
            "[SiriusMusic] Bibliothèque chargée depuis le cache."
        );

        return cache.tracks;
    }

    try {
        updateStatus(t(
            "Connexion à GitHub...",
            "Connecting to GitHub..."
        ));

        const tree = await getRepositoryTree();

        updateStatus(t(
            "Recherche de tous les fichiers Thème...",
            "Searching all Theme files..."
        ));

        const tracks = tree
            .filter(item => {
                return (
                    item.type === "blob" &&
                    typeof item.path === "string" &&
                    isAudioFile(item.path)
                );
            })
            .map(item => {
                const filename = item.path.split("/").pop();

                return {
                    name: filename.replace(/\.[^.]+$/, ""),
                    path: item.path,
                    url: makeRawURL(item.path)
                };
            })
            .sort((a, b) =>
                a.name.localeCompare(b.name, undefined, {
                    sensitivity: "base"
                })
            );

        saveCachedTracks(tracks);

        console.info(
            `[SiriusMusic] ${tracks.length} fichier(s) audio trouvé(s).`,
            tracks
        );

        return tracks;

    } catch (error) {
        console.error("[SiriusMusic] Recherche GitHub échouée :", error);

        // Si GitHub ne répond pas, on essaie l'ancien cache.
        if (cache && Array.isArray(cache.tracks)) {
            console.warn(
                "[SiriusMusic] Utilisation du cache précédent."
            );

            updateStatus(t(
                "GitHub indisponible : ancienne bibliothèque utilisée.",
                "GitHub unavailable: using previous library."
            ));

            return cache.tracks;
        }

        throw error;
    }
}

/* =========================================================
   CRÉATION DE L'INTERFACE
   ========================================================= */

function createInterface() {
    if (document.getElementById("sirius-music")) return;

    const style = document.createElement("style");

    style.id = "sirius-music-style";

    style.textContent = `
        #sirius-music {
            position: fixed;
            left: 22px;
            bottom: 22px;
            z-index: 99999;
            font-family: inherit;
            color: #eee;
        }

        #sm-toggle {
            width: 48px;
            height: 48px;
            border: 1px solid rgba(255,255,255,.18);
            border-radius: 50%;
            background: #171717;
            color: white;
            cursor: pointer;
            font-size: 19px;
            box-shadow: 0 4px 18px rgba(0,0,0,.35);
            transition: transform .2s, background .2s;
        }

        #sm-toggle:hover {
            transform: scale(1.08);
            background: #292929;
        }

        #sm-panel {
            position: absolute;
            left: 0;
            bottom: 60px;
            width: 290px;
            padding: 17px;
            border: 1px solid rgba(255,255,255,.13);
            border-radius: 13px;
            background: #171717;
            box-shadow: 0 8px 35px rgba(0,0,0,.45);
            opacity: 0;
            visibility: hidden;
            transform: translateY(8px);
            transition: opacity .2s, transform .2s, visibility .2s;
        }

        #sm-panel.sm-visible {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
        }

        #sm-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 15px;
        }

        #sm-heading {
            font-size: 13px;
            font-weight: 700;
            letter-spacing: .5px;
        }

        #sm-close {
            border: 0;
            background: none;
            color: #aaa;
            cursor: pointer;
            font-size: 18px;
        }

        #sm-track-name {
            overflow: hidden;
            margin: 8px 0 4px;
            font-size: 14px;
            font-weight: 600;
            text-overflow: ellipsis;
            white-space: nowrap;
        }

        #sm-subtitle {
            color: #999;
            font-size: 11px;
            margin-bottom: 15px;
        }

        #sm-controls {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 20px;
            margin: 12px 0;
        }

        #sm-controls button {
            border: 0;
            background: none;
            color: white;
            cursor: pointer;
            font-size: 17px;
        }

        #sm-controls button:hover {
            color: #c9a66b;
        }

        #sm-play {
            width: 38px;
            height: 38px;
            border-radius: 50% !important;
            background: #eee !important;
            color: #171717 !important;
            font-size: 16px !important;
        }

        #sm-progress-row {
            display: flex;
            align-items: center;
            gap: 8px;
            color: #999;
            font-size: 10px;
        }

        #sm-progress {
            flex: 1;
            min-width: 0;
            accent-color: #c9a66b;
            cursor: pointer;
        }

        #sm-volume-row {
            display: flex;
            align-items: center;
            gap: 9px;
            margin-top: 14px;
            color: #aaa;
            font-size: 12px;
        }

        #sm-volume {
            flex: 1;
            min-width: 0;
            accent-color: #c9a66b;
            cursor: pointer;
        }

        #sm-status {
            min-height: 15px;
            margin-top: 12px;
            color: #aaa;
            font-size: 10px;
            line-height: 1.5;
            overflow-wrap: anywhere;
        }

        #sm-audio {
            display: none;
        }

        @media (max-width: 480px) {
            #sirius-music {
                left: 14px;
                bottom: 14px;
            }

            #sm-panel {
                width: min(290px, calc(100vw - 40px));
            }
        }
    `;

    document.head.appendChild(style);

    const root = document.createElement("div");
    root.id = "sirius-music";

    root.innerHTML = `
        <button id="sm-toggle" type="button"
            aria-label="Ouvrir le lecteur musical"
            title="Sirius'Maat Music">♪</button>

        <div id="sm-panel">
            <div id="sm-header">
                <div id="sm-heading">Sirius'Maat · Thème</div>
                <button id="sm-close" type="button"
                    aria-label="Fermer">×</button>
            </div>

            <div id="sm-track-name">Sirius'Maat</div>
            <div id="sm-subtitle">Chargement...</div>

            <div id="sm-controls">
                <button id="sm-prev" type="button"
                    aria-label="Piste précédente">⏮</button>

                <button id="sm-play" type="button"
                    aria-label="Lire">▶</button>

                <button id="sm-next" type="button"
                    aria-label="Piste suivante">⏭</button>
            </div>

            <div id="sm-progress-row">
                <span id="sm-current-time">0:00</span>
                <input id="sm-progress" type="range"
                    min="0" max="100" value="0"
                    aria-label="Progression">
                <span id="sm-duration">0:00</span>
            </div>

            <div id="sm-volume-row">
                <span>♪</span>
                <input id="sm-volume" type="range"
                    min="0" max="1" step="0.01" value="0.7"
                    aria-label="Volume">
            </div>

            <div id="sm-status">
                Chargement de la bibliothèque...
            </div>
        </div>

        <audio id="sm-audio" preload="metadata"></audio>
    `;

    document.body.appendChild(root);

    state.audio = document.getElementById("sm-audio");

    connectControls();
    translateInterface();
}

/* =========================================================
   TRADUCTION FR / EN
   ========================================================= */

function translateInterface() {
    state.language = getLanguage();

    const heading = document.getElementById("sm-heading");

    if (!heading) return;

    heading.textContent = state.language === "en"
        ? "Sirius'Maat · Theme"
        : "Sirius'Maat · Thème";

    document.getElementById("sm-toggle").setAttribute(
        "aria-label",
        t("Ouvrir le lecteur musical", "Open music player")
    );

    document.getElementById("sm-close").setAttribute(
        "aria-label",
        t("Fermer", "Close")
    );

    document.getElementById("sm-prev").setAttribute(
        "aria-label",
        t("Piste précédente", "Previous track")
    );

    document.getElementById("sm-next").setAttribute(
        "aria-label",
        t("Piste suivante", "Next track")
    );

    document.getElementById("sm-progress").setAttribute(
        "aria-label",
        t("Progression", "Progress")
    );

    document.getElementById("sm-volume").setAttribute(
        "aria-label",
        t("Volume", "Volume")
    );

    updatePlayButton();
    updateTrackDisplay();
}

/* =========================================================
   AFFICHAGE
   ========================================================= */

function updateTrackDisplay() {
    const name = document.getElementById("sm-track-name");
    const subtitle = document.getElementById("sm-subtitle");

    if (!name || !subtitle) return;

    if (state.isLoading) {
        name.textContent = "Sirius'Maat";
        subtitle.textContent = t(
            "Recherche des thèmes...",
            "Searching for themes..."
        );
        return;
    }

    if (!state.tracks.length) {
        name.textContent = t(
            "Aucun thème trouvé",
            "No theme found"
        );

        subtitle.textContent = t(
            "Aucun fichier audio correspondant.",
            "No matching audio files."
        );

        return;
    }

    const track = state.tracks[state.currentIndex];

    name.textContent = track?.name || "Sirius'Maat";

    subtitle.textContent = t(
        `${state.currentIndex + 1} / ${state.tracks.length} thèmes`,
        `${state.currentIndex + 1} / ${state.tracks.length} themes`
    );
}

function updateStatus(message = null) {
    const status = document.getElementById("sm-status");

    if (!status) return;

    if (message !== null) {
        status.textContent = message;
        return;
    }

    if (state.isLoading) {
        status.textContent = t(
            "Chargement de la bibliothèque...",
            "Loading library..."
        );
    } else if (state.tracks.length === 0) {
        status.textContent = t(
            "Aucun fichier audio avec « Thème » dans son chemin.",
            "No audio file with 'Theme' in its path."
        );
    } else {
        status.textContent = t(
            `${state.tracks.length} fichier(s) audio trouvé(s).`,
            `${state.tracks.length} audio file(s) found.`
        );
    }
}

function updatePlayButton() {
    const button = document.getElementById("sm-play");

    if (!button || !state.audio) return;

    button.textContent = state.audio.paused ? "▶" : "Ⅱ";

    button.setAttribute(
        "aria-label",
        state.audio.paused
            ? t("Lire", "Play")
            : t("Mettre en pause", "Pause")
    );
}

/* =========================================================
   LECTURE AUDIO
   ========================================================= */

function playTrack(index, startTime = 0, shouldPlay = true) {
    if (!state.tracks.length) return;

    if (index < 0) index = state.tracks.length - 1;
    if (index >= state.tracks.length) index = 0;

    state.currentIndex = index;

    const track = state.tracks[index];
    const audio = state.audio;

    audio.pause();

    // Les événements sont préparés avant de charger le fichier.
    audio.onloadedmetadata = async () => {
        if (Number.isFinite(startTime) && startTime > 0) {
            audio.currentTime = Math.min(
                startTime,
                Math.max(0, audio.duration - 1)
            );
        }

        updateProgress();

        if (shouldPlay) {
            try {
                await audio.play();
                updateStatus();
            } catch (error) {
                console.warn("[SiriusMusic] Lecture bloquée :", error);

                updateStatus(t(
                    "Clique sur Lecture pour démarrer.",
                    "Click Play to start."
                ));
            }
        } else {
            updateStatus();
        }

        updatePlayButton();
        saveState();
    };

    audio.onerror = () => {
        console.error(
            "[SiriusMusic] Erreur audio :",
            track.url,
            audio.error
        );

        updateStatus(t(
            "Fichier introuvable ou format non lisible : " + track.name,
            "File missing or unsupported format: " + track.name
        ));

        updatePlayButton();
    };

    audio.src = track.url;
    audio.load();

    updateTrackDisplay();
    updatePlayButton();
    saveState();
}

async function togglePlayback() {
    if (!state.tracks.length) {
        updateStatus(t(
            "Aucun thème disponible.",
            "No theme available."
        ));
        return;
    }

    if (state.audio.paused) {
        if (!state.audio.src) {
            playTrack(state.currentIndex);
            return;
        }

        try {
            await state.audio.play();
            updateStatus();
        } catch (error) {
            console.warn("[SiriusMusic] Lecture impossible :", error);

            updateStatus(t(
                "La lecture a été bloquée. Réessaie avec Lecture.",
                "Playback was blocked. Try pressing Play again."
            ));
        }
    } else {
        state.audio.pause();
        saveState();
    }

    updatePlayButton();
}

function nextTrack() {
    if (!state.tracks.length) return;

    playTrack(state.currentIndex + 1);
}

function previousTrack() {
    if (!state.tracks.length) return;

    if (state.audio.currentTime > 3) {
        state.audio.currentTime = 0;
        return;
    }

    playTrack(state.currentIndex - 1);
}

/* =========================================================
   PROGRESSION
   ========================================================= */

function updateProgress() {
    const audio = state.audio;

    if (!audio) return;

    const progress = document.getElementById("sm-progress");
    const current = document.getElementById("sm-current-time");
    const duration = document.getElementById("sm-duration");

    if (!progress || !current || !duration) return;

    const total = Number.isFinite(audio.duration)
        ? audio.duration
        : 0;

    progress.value = total > 0
        ? (audio.currentTime / total) * 100
        : 0;

    current.textContent = formatTime(audio.currentTime);
    duration.textContent = formatTime(total);
}

/* =========================================================
   COMMANDES
   ========================================================= */

function connectControls() {
    const audio = state.audio;

    document.getElementById("sm-toggle").addEventListener(
        "click",
        () => {
            state.isOpen = !state.isOpen;

            document.getElementById("sm-panel")
                .classList.toggle("sm-visible", state.isOpen);
        }
    );

    document.getElementById("sm-close").addEventListener(
        "click",
        () => {
            state.isOpen = false;

            document.getElementById("sm-panel")
                .classList.remove("sm-visible");
        }
    );

    document.getElementById("sm-play").addEventListener(
        "click",
        togglePlayback
    );

    document.getElementById("sm-next").addEventListener(
        "click",
        nextTrack
    );

    document.getElementById("sm-prev").addEventListener(
        "click",
        previousTrack
    );

    document.getElementById("sm-progress").addEventListener(
        "input",
        event => {
            if (!Number.isFinite(audio.duration)) return;

            audio.currentTime =
                (Number(event.target.value) / 100) * audio.duration;

            updateProgress();
        }
    );

    document.getElementById("sm-volume").addEventListener(
        "input",
        event => {
            audio.volume = Number(event.target.value);
            saveState();
        }
    );

    audio.addEventListener("timeupdate", updateProgress);

    audio.addEventListener("play", () => {
        updatePlayButton();
        saveState();
    });

    audio.addEventListener("pause", () => {
        updatePlayButton();
        saveState();
    });

    audio.addEventListener("ended", nextTrack);

    window.addEventListener("pagehide", saveState);
}

/* =========================================================
   INITIALISATION
   ========================================================= */

async function initSiriusMusic() {
    createInterface();

    const saved = loadSavedState();

    if (saved && Number.isFinite(saved.volume)) {
        state.audio.volume = Math.max(
            0,
            Math.min(1, saved.volume)
        );

        document.getElementById("sm-volume").value =
            state.audio.volume;
    } else {
        state.audio.volume = 0.7;
    }

    state.isLoading = true;

    updateTrackDisplay();
    updateStatus();

    try {
        state.tracks = await discoverTracks();

        state.isLoading = false;

        if (!state.tracks.length) {
            updateTrackDisplay();
            updateStatus();
            return;
        }

        let savedIndex = 0;

        if (saved?.currentPath) {
            const foundIndex = state.tracks.findIndex(
                track => track.path === saved.currentPath
            );

            if (foundIndex !== -1) {
                savedIndex = foundIndex;
            }
        }

        state.currentIndex = savedIndex;

        updateTrackDisplay();
        updateStatus();

        // On restaure la piste et la position.
        // Le navigateur peut demander un clic pour relancer l'audio.
        playTrack(
            savedIndex,
            Number(saved?.currentTime) || 0,
            Boolean(saved?.wasPlaying)
        );

    } catch (error) {
        console.error("[SiriusMusic] ERREUR FATALE :", error);

        state.isLoading = false;

        updateTrackDisplay();

        updateStatus(
            t("Erreur : ", "Error: ") + error.message
        );
    }
}

/* =========================================================
   TRADUCTION AUTOMATIQUE
   ========================================================= */

function watchLanguage() {
    if (state.observer) return;

    state.observer = new MutationObserver(() => {
        const newLanguage = getLanguage();

        if (newLanguage !== state.language) {
            translateInterface();
        }
    });

    state.observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["lang"]
    });
}

/* =========================================================
   LANCEMENT
   ========================================================= */

if (!window.__SIRIUS_MUSIC_INITIALIZED__) {
    window.__SIRIUS_MUSIC_INITIALIZED__ = true;

    const start = () => {
        initSiriusMusic();
        watchLanguage();
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", start, {
            once: true
        });
    } else {
        start();
    }
}
