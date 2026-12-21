
/* =========================================================
   SIRIUS'MAAT — SIRIUS MUSIC
   Lecteur musical global du site
   ========================================================= */

const CONFIG = {
    owner: "SiriusMaat",
    repository: "SiriusMaat.github.io",
    branch: "main",

    cacheKey: "siriusMusicTracksCache_v2",
    stateKey: "siriusMusicPlayerState_v1",

    cacheDuration: 1000 * 60 * 30
};

/* =========================================================
   ÉTAT DU LECTEUR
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
        sessionStorage.setItem(
            CONFIG.stateKey,
            JSON.stringify({
                currentPath: state.tracks[state.currentIndex]?.path || null,
                currentTime: state.audio?.currentTime || 0,
                volume: state.audio?.volume ?? 0.7,
                wasPlaying: state.audio ? !state.audio.paused : false
            })
        );
    } catch (error) {
        console.warn("[SiriusMusic] Impossible de sauvegarder :", error);
    }
}

function loadSavedState() {
    try {
        const saved = sessionStorage.getItem(CONFIG.stateKey);
        return saved ? JSON.parse(saved) : null;
    } catch {
        return null;
    }
}

/* =========================================================
   DÉTECTION DES THÈMES SUR GITHUB
   ========================================================= */

async function discoverTracks() {
    const cache = (() => {
        try {
            return JSON.parse(sessionStorage.getItem(CONFIG.cacheKey));
        } catch {
            return null;
        }
    })();

    if (
        cache &&
        Array.isArray(cache.tracks) &&
        Date.now() - cache.timestamp < CONFIG.cacheDuration
    ) {
        return cache.tracks;
    }

    const apiURL =
        `https://api.github.com/repos/${CONFIG.owner}/` +
        `${CONFIG.repository}/git/trees/${CONFIG.branch}?recursive=1`;

    const response = await fetch(apiURL, {
        headers: {
            Accept: "application/vnd.github+json"
        }
    });

    if (!response.ok) {
        throw new Error(
            `GitHub a répondu avec le statut ${response.status}.`
        );
    }

    const data = await response.json();

    if (data.truncated) {
        throw new Error(
            "L'arborescence GitHub est trop volumineuse pour être parcourue entièrement."
        );
    }

    const tracks = data.tree
        .filter(item => {
            if (item.type !== "blob") return false;

            const filename = item.path.split("/").pop();
            const normalizedFilename = normalizeName(filename);

            return (
                normalizedFilename.endsWith(".mp3") &&
                normalizedFilename.includes("theme")
            );
        })
        .map(item => {
            const filename = item.path.split("/").pop();

            const name = filename.replace(/\.mp3$/i, "");

            const encodedPath = item.path
                .split("/")
                .map(part => encodeURIComponent(part))
                .join("/");

            return {
                name,
                path: item.path,
                url:
                    `https://raw.githubusercontent.com/` +
                    `${CONFIG.owner}/${CONFIG.repository}/` +
                    `${CONFIG.branch}/${encodedPath}`
            };
        })
        .sort((a, b) => a.name.localeCompare(b.name, undefined, {
            sensitivity: "base"
        }));

    try {
        sessionStorage.setItem(
            CONFIG.cacheKey,
            JSON.stringify({
                timestamp: Date.now(),
                tracks
            })
        );
    } catch (error) {
        console.warn("[SiriusMusic] Cache indisponible :", error);
    }

    return tracks;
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
            color: #999;
            font-size: 10px;
            line-height: 1.4;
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
            title="Sirius'Maat Music">
            ♪
        </button>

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
                <span id="sm-volume-icon">♪</span>
                <input id="sm-volume" type="range"
                    min="0" max="1" step="0.01" value="0.7"
                    aria-label="Volume">
            </div>

            <div id="sm-status">Chargement des thèmes...</div>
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

    const elements = {
        heading: document.getElementById("sm-heading"),
        toggle: document.getElementById("sm-toggle"),
        close: document.getElementById("sm-close"),
        previous: document.getElementById("sm-prev"),
        next: document.getElementById("sm-next"),
        play: document.getElementById("sm-play"),
        progress: document.getElementById("sm-progress"),
        volume: document.getElementById("sm-volume")
    };

    if (!elements.heading) return;

    elements.heading.textContent =
        state.language === "en"
            ? "Sirius'Maat · Theme"
            : "Sirius'Maat · Thème";

    elements.toggle.setAttribute(
        "aria-label",
        t("Ouvrir le lecteur musical", "Open music player")
    );

    elements.close.setAttribute(
        "aria-label",
        t("Fermer", "Close")
    );

    elements.previous.setAttribute(
        "aria-label",
        t("Piste précédente", "Previous track")
    );

    elements.next.setAttribute(
        "aria-label",
        t("Piste suivante", "Next track")
    );

    elements.progress.setAttribute(
        "aria-label",
        t("Progression", "Progress")
    );

    elements.volume.setAttribute(
        "aria-label",
        t("Volume", "Volume")
    );

    updatePlayButton();
    updateTrackDisplay();
    updateStatus();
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
            "Chargement des thèmes...",
            "Loading themes..."
        );
        return;
    }

    if (state.tracks.length === 0) {
        name.textContent = t("Aucun thème trouvé", "No theme found");
        subtitle.textContent = t(
            "Aucun fichier MP3 correspondant.",
            "No matching MP3 files."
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
            "Recherche des thèmes...",
            "Searching for themes..."
        );
    } else if (state.tracks.length === 0) {
        status.textContent = t(
            "Aucun fichier Thème.mp3 ou Theme.mp3 trouvé.",
            "No Thème.mp3 or Theme.mp3 files found."
        );
    } else {
        status.textContent = t(
            "Bibliothèque musicale chargée.",
            "Music library loaded."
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
   LECTURE
   ========================================================= */

async function playTrack(index, startTime = 0, shouldPlay = true) {
    if (!state.tracks.length) return;

    if (index < 0) index = state.tracks.length - 1;
    if (index >= state.tracks.length) index = 0;

    state.currentIndex = index;

    const track = state.tracks[index];

    state.audio.pause();
    state.audio.src = track.url;
    state.audio.load();

    updateTrackDisplay();
    updatePlayButton();

    state.audio.addEventListener("loadedmetadata", function restorePosition() {
        state.audio.removeEventListener(
            "loadedmetadata",
            restorePosition
        );

        if (Number.isFinite(startTime) && startTime > 0) {
            state.audio.currentTime = Math.min(
                startTime,
                Math.max(0, state.audio.duration - 1)
            );
        }

        updateProgress();

        if (shouldPlay) {
            state.audio.play()
                .then(() => {
                    updatePlayButton();
                    updateStatus();
                    saveState();
                })
                .catch(() => {
                    updatePlayButton();
                    updateStatus(t(
                        "Cliquez sur Lecture pour démarrer.",
                        "Click Play to start playback."
                    ));
                });
        } else {
            updateStatus();
            updatePlayButton();
        }
    });

    state.audio.addEventListener("error", function handleError() {
        updateStatus(t(
            "Impossible de lire ce fichier audio.",
            "Unable to play this audio file."
        ));
        updatePlayButton();
    }, { once: true });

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
            await playTrack(state.currentIndex);
            return;
        }

        state.audio.play()
            .then(() => {
                updatePlayButton();
                updateStatus();
                saveState();
            })
            .catch(() => {
                updateStatus(t(
                    "La lecture n'a pas pu démarrer.",
                    "Playback could not start."
                ));
            });
    } else {
        state.audio.pause();
        updatePlayButton();
        saveState();
    }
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
   PROGRESSION ET VOLUME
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
   COMMANDES ET ÉVÉNEMENTS
   ========================================================= */

function connectControls() {
    const audio = state.audio;

    document.getElementById("sm-toggle")
        .addEventListener("click", () => {
            const panel = document.getElementById("sm-panel");

            state.isOpen = !state.isOpen;

            panel.classList.toggle("sm-visible", state.isOpen);
        });

    document.getElementById("sm-close")
        .addEventListener("click", () => {
            state.isOpen = false;
            document.getElementById("sm-panel")
                .classList.remove("sm-visible");
        });

    document.getElementById("sm-play")
        .addEventListener("click", togglePlayback);

    document.getElementById("sm-next")
        .addEventListener("click", nextTrack);

    document.getElementById("sm-prev")
        .addEventListener("click", previousTrack);

    document.getElementById("sm-progress")
        .addEventListener("input", event => {
            if (!Number.isFinite(audio.duration)) return;

            audio.currentTime =
                (Number(event.target.value) / 100) * audio.duration;

            updateProgress();
        });

    document.getElementById("sm-volume")
        .addEventListener("input", event => {
            audio.volume = Number(event.target.value);
            saveState();
        });

    audio.addEventListener("timeupdate", () => {
        updateProgress();
    });

    audio.addEventListener("play", () => {
        updatePlayButton();
        saveState();
    });

    audio.addEventListener("pause", () => {
        updatePlayButton();
        saveState();
    });

    audio.addEventListener("ended", nextTrack);

    audio.addEventListener("loadedmetadata", updateProgress);

    window.addEventListener("pagehide", saveState);
}

/* =========================================================
   INITIALISATION
   ========================================================= */

async function initSiriusMusic() {
    createInterface();

    const saved = loadSavedState();

    if (saved && Number.isFinite(saved.volume)) {
        state.audio.volume = Math.max(0, Math.min(1, saved.volume));
        document.getElementById("sm-volume").value = state.audio.volume;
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

        if (saved?.wasPlaying) {
            await playTrack(
                savedIndex,
                Number(saved.currentTime) || 0,
                true
            );
        } else {
            await playTrack(savedIndex, 0, false);
        }

    } catch (error) {
        console.error("[SiriusMusic]", error);

        state.isLoading = false;

        updateTrackDisplay();

        updateStatus(t(
            "Erreur lors du chargement. Vérifiez le dépôt GitHub.",
            "Loading error. Check the GitHub repository."
        ));
    }

    translateInterface();
}

/* =========================================================
   SURVEILLANCE DE LA LANGUE DU SITE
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
