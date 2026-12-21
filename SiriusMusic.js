
(() => {
  "use strict";

  // Évite de créer deux lecteurs si le module est chargé plusieurs fois.
  if (window.__SIRIUS_MUSIC_INITIALIZED__) return;
  window.__SIRIUS_MUSIC_INITIALIZED__ = true;

  const CONFIG = {
    owner: "SiriusMaat",
    repository: "SiriusMaat.github.io",
    branch: "main",
    storageKey: "siriusMusicPlayerState_v1",
    cacheKey: "siriusMusicTracksCache_v1",
    cacheDuration: 6 * 60 * 60 * 1000,
    buttonLabel: "Musique"
  };

  const state = {
    tracks: [],
    index: 0,
    isPlaying: false,
    isOpen: false,
    isLoading: true,
    audio: new Audio(),
    volume: 0.55,
    restorePosition: 0,
    restorePlayback: false
  };

  state.audio.preload = "metadata";
  state.audio.volume = state.volume;

  const saved = readStorage(CONFIG.storageKey);
  if (saved) {
    state.index = Number.isInteger(saved.index) ? saved.index : 0;
    state.volume = typeof saved.volume === "number" ? clamp(saved.volume, 0, 1) : 0.55;
    state.restorePosition = typeof saved.position === "number" ? Math.max(0, saved.position) : 0;
    state.restorePlayback = saved.wasPlaying === true;
    state.audio.volume = state.volume;
  }

  const style = document.createElement("style");
  style.textContent = `
    #sirius-music-root{position:fixed;left:16px;bottom:16px;z-index:2147483000;font-family:inherit;color:var(--sirius-music-text,#f4ead1)}
    #sirius-music-toggle{width:46px;height:46px;border:1px solid rgba(220,184,112,.48);border-radius:50%;background:rgba(20,20,25,.92);color:#e7c47d;box-shadow:0 5px 22px rgba(0,0,0,.28);cursor:pointer;display:grid;place-items:center;transition:transform .22s ease,background .22s ease,border-color .22s ease}
    #sirius-music-toggle:hover{transform:translateY(-3px);background:rgba(42,35,29,.98);border-color:#e7c47d}
    #sirius-music-toggle svg{width:20px;height:20px;fill:currentColor}
    #sirius-music-panel{position:absolute;left:0;bottom:58px;width:min(310px,calc(100vw - 32px));padding:15px;border:1px solid rgba(220,184,112,.35);border-radius:13px;background:rgba(22,21,25,.97);box-shadow:0 12px 38px rgba(0,0,0,.38);backdrop-filter:blur(12px);transform-origin:bottom left;animation:siriusMusicIn .2s ease both}
    #sirius-music-panel[hidden]{display:none}
    @keyframes siriusMusicIn{from{opacity:0;transform:translateY(8px) scale(.97)}to{opacity:1;transform:translateY(0) scale(1)}}
    .sm-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px}
    .sm-heading{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#d8b977;font-weight:700}
    .sm-close{border:0;background:transparent;color:#b9b1a4;font-size:20px;cursor:pointer;padding:0 3px;line-height:1}
    .sm-track{font-size:14px;font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin:4px 0 3px}
    .sm-subtitle{font-size:11px;color:#aaa19a;min-height:15px}
    .sm-controls{display:flex;align-items:center;justify-content:center;gap:13px;margin:13px 0}
    .sm-control{border:0;background:transparent;color:#e8d7b5;cursor:pointer;padding:6px;display:grid;place-items:center}
    .sm-control:hover{color:#fff;transform:scale(1.08)}
    .sm-control svg{width:18px;height:18px;fill:currentColor}
    .sm-control.main{width:40px;height:40px;border-radius:50%;background:#d8b977;color:#211d1a}
    .sm-control.main svg{width:17px;height:17px}
    .sm-progress{width:100%;accent-color:#d8b977;cursor:pointer}
    .sm-times{display:flex;justify-content:space-between;color:#aaa19a;font-size:10px;font-variant-numeric:tabular-nums;margin-top:2px}
    .sm-volume-row{display:flex;align-items:center;gap:9px;margin-top:11px;color:#bdb4a7;font-size:11px}
    .sm-volume-row svg{width:15px;height:15px;fill:currentColor;flex:none}
    .sm-volume{width:100%;accent-color:#d8b977;cursor:pointer}
    .sm-status{font-size:10px;color:#a99d8b;margin-top:10px;min-height:13px}
    #sirius-music-root button:focus-visible,#sirius-music-root input:focus-visible{outline:2px solid #e7c47d;outline-offset:3px}
    @media(max-width:480px){#sirius-music-root{left:12px;bottom:12px}#sirius-music-toggle{width:43px;height:43px}#sirius-music-panel{width:min(290px,calc(100vw - 24px));bottom:53px}}
    @media(prefers-reduced-motion:reduce){#sirius-music-root *{animation:none!important;transition:none!important}}
  `;
  document.head.appendChild(style);

  const root = document.createElement("div");
  root.id = "sirius-music-root";
  root.innerHTML = `
    <section id="sirius-music-panel" hidden aria-label="Lecteur musical Sirius'Maat">
      <div class="sm-head"><div class="sm-heading">Sirius'Maat · Musique</div><button class="sm-close" type="button" aria-label="Fermer">×</button></div>
      <div class="sm-track" id="sm-track" title="">Recherche des musiques…</div>
      <div class="sm-subtitle" id="sm-subtitle">Bibliothèque musicale du site</div>
      <div class="sm-controls">
        <button class="sm-control" id="sm-prev" type="button" aria-label="Morceau précédent"><svg viewBox="0 0 24 24"><path d="M6 5h2v14H6zm13 0v14L9 12z"/></svg></button>
        <button class="sm-control main" id="sm-play" type="button" aria-label="Lecture"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></button>
        <button class="sm-control" id="sm-next" type="button" aria-label="Morceau suivant"><svg viewBox="0 0 24 24"><path d="M16 5h2v14h-2zM5 5v14l10-7z"/></svg></button>
      </div>
      <input class="sm-progress" id="sm-progress" type="range" min="0" max="1000" value="0" aria-label="Position dans le morceau">
      <div class="sm-times"><span id="sm-current-time">0:00</span><span id="sm-duration">0:00</span></div>
      <div class="sm-volume-row"><svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9zm12.5 3a3.5 3.5 0 0 0-2-3.16v6.32a3.5 3.5 0 0 0 2-3.16M14 3.23v2.06a7 7 0 0 1 0 13.42v2.06a9 9 0 0 0 0-17.54"/></svg><input class="sm-volume" id="sm-volume" type="range" min="0" max="1" step="0.01" aria-label="Volume"></div>
      <div class="sm-status" id="sm-status" role="status" aria-live="polite">Chargement de la bibliothèque…</div>
    </section>
    <button id="sirius-music-toggle" type="button" aria-label="Ouvrir le lecteur musical" aria-expanded="false" title="Ouvrir le lecteur musical">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v11.2a3.5 3.5 0 1 1-2-3.16V6l10-2v10.2a3.5 3.5 0 1 1-2-3.16V2z"/></svg>
    </button>
  `;
  document.body.appendChild(root);

  const $ = (id) => root.querySelector(`#${id}`);
  const panel = $("sirius-music-panel");
  const toggle = $("sirius-music-toggle");
  const playButton = $("sm-play");
  const progress = $("sm-progress");
  const volume = $("sm-volume");
  volume.value = String(state.volume);

  toggle.addEventListener("click", () => setOpen(!state.isOpen));
  $(".sm-close").addEventListener("click", () => setOpen(false));
  $("sm-prev").addEventListener("click", () => changeTrack(-1, true));
  $("sm-next").addEventListener("click", () => changeTrack(1, true));
  playButton.addEventListener("click", togglePlayback);
  volume.addEventListener("input", () => {
    state.volume = clamp(Number(volume.value), 0, 1);
    state.audio.volume = state.volume;
    saveState();
  });
  progress.addEventListener("input", () => {
    if (Number.isFinite(state.audio.duration) && state.audio.duration > 0) {
      state.audio.currentTime = (Number(progress.value) / 1000) * state.audio.duration;
    }
  });

  state.audio.addEventListener("timeupdate", updateProgress);
  state.audio.addEventListener("loadedmetadata", updateProgress);
  state.audio.addEventListener("play", () => {
    state.isPlaying = true;
    updatePlayButton();
    saveState();
  });
  state.audio.addEventListener("pause", () => {
    state.isPlaying = false;
    updatePlayButton();
    saveState();
  });
  state.audio.addEventListener("ended", () => changeTrack(1, true));
  state.audio.addEventListener("error", () => {
    setStatus("Ce fichier n'a pas pu être lu. Passage au suivant…");
    window.setTimeout(() => changeTrack(1, true), 900);
  });
  window.addEventListener("pagehide", saveState);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") saveState();
  });

  function setOpen(open) {
    state.isOpen = open;
    panel.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fermer le lecteur musical" : "Ouvrir le lecteur musical");
    toggle.title = open ? "Fermer le lecteur musical" : "Ouvrir le lecteur musical";
  }

  function updatePlayButton() {
    playButton.innerHTML = state.isPlaying
      ? '<svg viewBox="0 0 24 24"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>'
      : '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
    playButton.setAttribute("aria-label", state.isPlaying ? "Pause" : "Lecture");
  }

  function updateTrackDisplay() {
    const track = state.tracks[state.index];
    $("sm-track").textContent = track ? track.name : "Aucune musique trouvée";
    $("sm-track").title = track ? track.name : "";
    $("sm-subtitle").textContent = state.tracks.length
      ? `${state.index + 1} / ${state.tracks.length} morceaux`
      : "Bibliothèque musicale du site";
  }

  function updateProgress() {
    const duration = state.audio.duration;
    const current = state.audio.currentTime || 0;
    progress.value = Number.isFinite(duration) && duration > 0
      ? String(Math.round((current / duration) * 1000))
      : "0";
    $("sm-current-time").textContent = formatTime(current);
    $("sm-duration").textContent = formatTime(duration);
  }

  function setStatus(message) {
    $("sm-status").textContent = message;
  }

  async function togglePlayback() {
    if (!state.tracks.length) {
      setStatus("Aucun MP3 disponible pour le moment.");
      return;
    }
    if (state.audio.paused) {
      if (!state.audio.src) loadTrack(state.index, false);
      try {
        await state.audio.play();
        setStatus("Lecture en cours");
      } catch (error) {
        setStatus("Appuie sur Lecture pour autoriser la musique.");
      }
    } else {
      state.audio.pause();
      setStatus("En pause");
    }
  }

  function loadTrack(index, autoplay, position = 0) {
    if (!state.tracks.length) return;
    state.index = (index + state.tracks.length) % state.tracks.length;
    const track = state.tracks[state.index];
    state.audio.pause();
    state.audio.src = track.url;
    state.audio.load();
    updateTrackDisplay();
    setStatus("Chargement du morceau…");
    if (position > 0) {
      state.audio.addEventListener("loadedmetadata", function restoreOnce() {
        state.audio.removeEventListener("loadedmetadata", restoreOnce);
        if (Number.isFinite(state.audio.duration)) {
          state.audio.currentTime = Math.min(position, Math.max(0, state.audio.duration - 0.5));
        }
        if (autoplay) tryPlay();
      });
    } else if (autoplay) {
      tryPlay();
    }
    saveState();
  }

  async function tryPlay() {
    try {
      await state.audio.play();
      setStatus("Lecture en cours");
    } catch (error) {
      setStatus("Prêt — appuie sur Lecture pour démarrer.");
    }
  }

  function changeTrack(direction, autoplay) {
    if (!state.tracks.length) return;
    loadTrack(state.index + direction, autoplay);
  }

  function saveState() {
    writeStorage(CONFIG.storageKey, {
      index: state.index,
      position: Number.isFinite(state.audio.currentTime) ? state.audio.currentTime : 0,
      volume: state.volume,
      wasPlaying: !state.audio.paused && !state.audio.ended
    });
  }

  async function discoverTracks() {
    const cached = readStorage(CONFIG.cacheKey);
    if (cached && Array.isArray(cached.tracks) && Date.now() - cached.savedAt < CONFIG.cacheDuration) {
      return cached.tracks;
    }

    const apiUrl = `https://api.github.com/repos/${CONFIG.owner}/${CONFIG.repository}/git/trees/${CONFIG.branch}?recursive=1`;
    const response = await fetch(apiUrl, { headers: { Accept: "application/vnd.github+json" } });
    if (!response.ok) throw new Error(`GitHub API (${response.status})`);
    const data = await response.json();
    if (data.truncated) throw new Error("L'arborescence GitHub est trop volumineuse pour être parcourue en une seule requête.");

    const tracks = (data.tree || [])
      .filter(item => item.type === "blob" && typeof item.path === "string" && item.path.toLowerCase().endsWith(".mp3"))
      .map(item => {
        const path = item.path;
        const encodedPath = path.split("/").map(encodeURIComponent).join("/");
        return {
          name: decodeURIComponent(path.split("/").pop().replace(/\.mp3$/i, "")).replace(/[_-]+/g, " "),
          url: `https://raw.githubusercontent.com/${CONFIG.owner}/${CONFIG.repository}/${CONFIG.branch}/${encodedPath}`,
          path
        };
      })
      .sort((a, b) => a.path.localeCompare(b.path, undefined, { sensitivity: "base", numeric: true }));

    writeStorage(CONFIG.cacheKey, { savedAt: Date.now(), tracks });
    return tracks;
  }

  async function initialize() {
    try {
      state.tracks = await discoverTracks();
      state.isLoading = false;
      if (!state.tracks.length) {
        updateTrackDisplay();
        setStatus("Aucun fichier MP3 trouvé dans le dépôt.");
        return;
      }

      state.index = ((state.index % state.tracks.length) + state.tracks.length) % state.tracks.length;
      updateTrackDisplay();
      const track = state.tracks[state.index];
      state.audio.src = track.url;
      state.audio.load();

      if (state.restorePlayback) {
        const position = state.restorePosition;
        state.audio.addEventListener("loadedmetadata", function resumeOnce() {
          state.audio.removeEventListener("loadedmetadata", resumeOnce);
          if (position > 0 && Number.isFinite(state.audio.duration)) {
            state.audio.currentTime = Math.min(position, Math.max(0, state.audio.duration - 0.5));
          }
          // Le navigateur peut bloquer cette reprise automatique après navigation.
          // Le lecteur reste alors prêt : l'utilisateur peut appuyer sur Lecture.
          tryPlay();
        });
      } else {
        setStatus(`${state.tracks.length} morceau${state.tracks.length > 1 ? "x" : ""} trouvé${state.tracks.length > 1 ? "s" : ""}.`);
      }
    } catch (error) {
      console.error("SiriusMusic : impossible de récupérer les MP3.", error);
      state.isLoading = false;
      updateTrackDisplay();
      setStatus("Impossible de charger la bibliothèque musicale. Réessaie plus tard.");
    }
  }

  function readStorage(key) {
    try {
      const value = sessionStorage.getItem(key);
      return value ? JSON.parse(value) : null;
    } catch (_) {
      return null;
    }
  }

  function writeStorage(key, value) {
    try { sessionStorage.setItem(key, JSON.stringify(value)); } catch (_) { /* stockage indisponible */ }
  }

  function clamp(value, min, max) { return Math.min(max, Math.max(min, value)); }
  function formatTime(value) {
    if (!Number.isFinite(value) || value < 0) return "0:00";
    const minutes = Math.floor(value / 60);
    const seconds = Math.floor(value % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;
  }

  updatePlayButton();
  initialize();
})();
