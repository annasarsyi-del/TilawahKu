(function () {
  "use strict";

  const SURAHS = window.SURAHS_DATA || [];
  const QARIS = window.QARIS_DATA || [];
  const STORIES = window.AUDIO_STORIES || [];
  const CURATED_PLAYLISTS = window.CURATED_PLAYLISTS || [];
  const AMBIENT_MODES = window.AMBIENT_MODES || [];
  const THEMES = window.PLAYER_THEMES || [];

  const STORAGE_KEY = "tilawahku_free_state_v1";

  const ICONS = {
    starFill: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.85 5.78 6.38.93-4.61 4.5 1.09 6.35L12 17.06l-5.71 3 1.09-6.35-4.61-4.5 6.38-.93L12 2.5z"/></svg>',
    starLine: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 3.3l2.55 5.18 5.72.83-4.14 4.03.98 5.7L12 16.35l-5.11 2.69.98-5.7-4.14-4.03 5.72-.83L12 3.3z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>',
    play: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M6.5 4.5l13.5 7.5-13.5 7.5v-15z"/></svg>',
    playLarge: '<path d="M7 4.5l13 7.5-13 7.5v-15z"/>',
    pauseLarge: '<rect x="6" y="4.5" width="4.3" height="15" rx="1.6"/><rect x="13.7" y="4.5" width="4.3" height="15" rx="1.6"/>',
    stop: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><rect x="5.5" y="5.5" width="13" height="13" rx="2.6"/></svg>',
    speaker: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M3 9.5v5h3.8l4.7 4.5V5L6.8 9.5H3zm13.2 2.5a4.2 4.2 0 0 0-2.2-3.7v7.4c1.35-.68 2.2-2.08 2.2-3.7zM14 3.6v2c2.75.82 4.75 3.38 4.75 6.4s-2 5.58-4.75 6.4v2c3.85-.88 6.75-4.3 6.75-8.4S17.85 4.48 14 3.6z"/></svg>',
    mute: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M3 9.5v5h3.8l4.7 4.5V5L6.8 9.5H3z" fill="currentColor"/><path d="M16 9.5l5 5m0-5l-5 5" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>',
    shuffle: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bars: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M5 8h14M5 12h14M5 16h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    download: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M12 4v11m0 0l-4-4m4 4l4-4M5 19h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    mic: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    plus: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/><path d="M12 8v8M8 12h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M20 6.5L9.5 17 4.5 12" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    close: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/></svg>',
    chevronRight: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M9.5 6.5l5.5 5.5-5.5 5.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    moon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.2 14.8A8.5 8.5 0 0 1 9.2 3.8a8.5 8.5 0 1 0 11 11z"/></svg>',
    leaf: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19.5 4.5c-6.5 0-12 3.8-13.5 10.2-.3 1.3.1 2.5.8 3.5l4.9-4.9a1 1 0 0 1 1.4 1.4l-4.9 4.9c1 .7 2.2 1.1 3.5.8C18.1 18.9 21 13.4 21 6c0-.8-.7-1.5-1.5-1.5z"/></svg>',
    sparkles: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.1 5.4 5.4 2.1-5.4 2.1L12 17.5l-2.1-5.4-5.4-2.1 5.4-2.1L12 2.5zm6.5 12l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1 1-2.5z"/></svg>',
    sun: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><path d="M12 2.5v2.3M12 19.2v2.3M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.3M19.2 12h2.3M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>',
    book: '<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M6 3.5h11A2.5 2.5 0 0 1 19.5 6v13.5a1 1 0 0 1-1 1H7.2a2.7 2.7 0 0 1-2.7-2.7V5A1.5 1.5 0 0 1 6 3.5zm1.5 13a1.2 1.2 0 0 0 0 2.4h10v-2.4h-10z"/></svg>',
    music: '<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M9 17.5a2.5 2.5 0 1 1-2-2.45V6.2a1.5 1.5 0 0 1 1.18-1.46l9-2A1.5 1.5 0 0 1 19 4.2v9.85a2.5 2.5 0 1 1-2-2.45V6.47l-8 1.78v9.25z"/></svg>'
  };

  const AMBIENT_SVGS = {
    off: ICONS.mute,
    rain: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M17.5 15.5H7a4.3 4.3 0 0 1-.4-8.58A5.8 5.8 0 0 1 18.2 8a3.8 3.8 0 0 1-.7 7.5z" fill="currentColor"/><path d="M8.5 18l-1.1 2.4m4.6-2.4l-1.1 2.4m4.6-2.4l-1.1 2.4" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
    storm: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M17.5 15H7a4.3 4.3 0 0 1-.4-8.58A5.8 5.8 0 0 1 18.2 7.5a3.8 3.8 0 0 1-.7 7.5z" fill="currentColor"/><path d="M13 13.5l-2.4 3.8h2.6l-1.4 3.7" stroke="#fde047" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    ocean: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M3 10c2.2 0 2.8-2 5-2s2.8 2 5 2 2.8-2 5-2 2.8 2 3 2M3 15.5c2.2 0 2.8-2 5-2s2.8 2 5 2 2.8-2 5-2 2.8 2 3 2" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>',
    wind: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M4 9.5h11.5a2.5 2.5 0 1 0-2.4-3.2M3 13.5h14.5a2.5 2.5 0 1 1-2.4 3.2M5 17.5h6.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    night: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M19.8 14.6A8 8 0 0 1 9.4 4.2a8 8 0 1 0 10.4 10.4z"/></svg>'
  };

  const PLAYLIST_ICON_MAP = {
    tidur: { svg: ICONS.moon, cls: "blue-tone" },
    tenang: { svg: ICONS.leaf, cls: "emerald-tone" },
    jumat: { svg: ICONS.sparkles, cls: "violet-tone" },
    pagi: { svg: ICONS.sun, cls: "amber-tone" },
    juzamma: { svg: ICONS.book, cls: "blue-tone" }
  };

  const ARAB_SIZE_OPTIONS = [
    { id: "24px", label: "Sedang", desc: "Ukuran ringkas & padat" },
    { id: "28px", label: "Besar", desc: "Proporsional & nyaman dibaca" },
    { id: "34px", label: "Sangat Besar", desc: "Huruf jelas untuk jarak jauh" }
  ];

  const SLEEP_OPTIONS = [
    { id: "0", label: "Mati", desc: "Putar terus tanpa batas waktu" },
    { id: "15", label: "15 Menit", desc: "Hentikan otomatis setelah 15 menit" },
    { id: "30", label: "30 Menit", desc: "Hentikan otomatis setelah 30 menit" },
    { id: "45", label: "45 Menit", desc: "Hentikan otomatis setelah 45 menit" },
    { id: "60", label: "60 Menit", desc: "Hentikan otomatis setelah 1 jam" }
  ];

  const defaultState = {
    currentQariId: "husary",
    currentSurah: 67,
    favQaris: QARIS.filter((q) => q.defaultFav).map((q) => q.id),
    favSurahs: [1, 18, 36, 55, 56, 67],
    customPlaylists: [],
    autoNext: true,
    shuffle: false,
    repeatOne: false,
    playbackRate: 1,
    qariVolume: 1.0,
    ambientMode: "off",
    ambientVolume: 0.38,
    themeId: "highlands",
    showTranslation: true,
    showLatin: false,
    arabFontSize: "28px",
    stats: {
      secondsListened: 0,
      surahsPlayed: 1,
      storiesOpened: 0
    }
  };

  let state = loadState();
  let activeQueueSurahs = null;
  let activeNpPanel = null;
  let mushafCache = {};
  let isSeeking = false;
  let usedBackupServer = false;
  let sleepRemainingSec = 0;
  let sleepSelectedMins = 0;
  let sleepIntervalId = null;
  let currentSearchFilter = "all";
  let storyNarrationActive = false;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaultState));
      const parsed = JSON.parse(raw);
      return {
        ...defaultState,
        ...parsed,
        stats: { ...defaultState.stats, ...(parsed.stats || {}) }
      };
    } catch (_) {
      return JSON.parse(JSON.stringify(defaultState));
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function pad3(n) {
    return String(n).padStart(3, "0");
  }

  function getSurah(num) {
    return SURAHS.find((s) => s.n === Number(num)) || SURAHS[0];
  }

  function getQari(id) {
    return QARIS.find((q) => q.id === id) || QARIS[0];
  }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const total = Math.floor(sec);
    const hrs = Math.floor(total / 3600);
    const mins = Math.floor((total % 3600) / 60);
    const secs = total % 60;
    if (hrs > 0) {
      return `${hrs}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    }
    return `${mins}:${String(secs).padStart(2, "0")}`;
  }

  function updateRangeFill(inputEl) {
    if (!inputEl) return;
    const min = Number(inputEl.min) || 0;
    const max = Number(inputEl.max) || 100;
    const val = Number(inputEl.value) || 0;
    const pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
    inputEl.style.setProperty("--fill-pct", `${Math.max(0, Math.min(100, pct))}%`);
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toastPill");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function syncStageDepth() {
    const npOpen = document.getElementById("nowPlayingSheet").classList.contains("open");
    const dtOpen = document.getElementById("detailSheet").classList.contains("open");
    const stOpen = document.getElementById("storySheet").classList.contains("open");
    const mdOpen = !document.getElementById("modalBackdrop").hidden;
    document.getElementById("appShell").classList.toggle("sheet-active", npOpen || dtOpen || stOpen || mdOpen);
  }

  // ==================== WEB AUDIO PROCEDURAL AMBIENT SYNTH ====================
  const AmbientEngine = (function () {
    let ctx = null;
    let masterGain = null;
    let currentNodes = [];
    let activeType = "off";

    function ensureContext() {
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        ctx = new AudioCtx();
        masterGain = ctx.createGain();
        masterGain.gain.value = 0.0001;
        masterGain.connect(ctx.destination);
      }
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    function createNoiseBuffer(context, type) {
      const bufferSize = context.sampleRate * 4;
      const buffer = context.createBuffer(1, bufferSize, context.sampleRate);
      const data = buffer.getChannelData(0);
      if (type === "brown") {
        let lastOut = 0.0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          data[i] = (lastOut + 0.02 * white) / 1.02;
          lastOut = data[i];
          data[i] *= 3.2;
        }
      } else {
        let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          b3 = 0.86650 * b3 + white * 0.3104856;
          b4 = 0.55000 * b4 + white * 0.5329522;
          b5 = -0.7616 * b5 - white * 0.0168980;
          data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
          b6 = white * 0.115926;
        }
      }
      return buffer;
    }

    function cleanupNodes() {
      currentNodes.forEach((n) => {
        try {
          if (n.stop) n.stop();
          if (n.disconnect) n.disconnect();
        } catch (_) {}
      });
      currentNodes = [];
    }

    function setMode(mode, targetVolume) {
      if (mode === "off") {
        activeType = "off";
        if (ctx && masterGain) {
          masterGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.25);
          setTimeout(() => {
            if (activeType === "off") cleanupNodes();
          }, 500);
        }
        return;
      }

      const context = ensureContext();
      if (!context) return;

      cleanupNodes();
      activeType = mode;

      const pinkBuf = createNoiseBuffer(context, "pink");
      const brownBuf = createNoiseBuffer(context, "brown");

      if (mode === "rain" || mode === "storm") {
        const src1 = context.createBufferSource();
        src1.buffer = pinkBuf;
        src1.loop = true;
        const lp1 = context.createBiquadFilter();
        lp1.type = "lowpass";
        lp1.frequency.value = mode === "storm" ? 1550 : 1150;
        const g1 = context.createGain();
        g1.gain.value = mode === "storm" ? 0.55 : 0.42;
        src1.connect(lp1).connect(g1).connect(masterGain);
        src1.start();

        const src2 = context.createBufferSource();
        src2.buffer = brownBuf;
        src2.loop = true;
        const bp2 = context.createBiquadFilter();
        bp2.type = "bandpass";
        bp2.frequency.value = 2200;
        bp2.Q.value = 0.8;
        const g2 = context.createGain();
        g2.gain.value = mode === "storm" ? 0.26 : 0.16;
        src2.connect(bp2).connect(g2).connect(masterGain);
        src2.start();

        currentNodes.push(src1, lp1, g1, src2, bp2, g2);

        if (mode === "storm") {
          const rumble = context.createBufferSource();
          rumble.buffer = brownBuf;
          rumble.loop = true;
          const rLp = context.createBiquadFilter();
          rLp.type = "lowpass";
          rLp.frequency.value = 95;
          const rGain = context.createGain();
          rGain.gain.value = 0.35;
          const lfo = context.createOscillator();
          lfo.frequency.value = 0.09;
          const lfoGain = context.createGain();
          lfoGain.gain.value = 0.28;
          lfo.connect(lfoGain).connect(rGain.gain);
          rumble.connect(rLp).connect(rGain).connect(masterGain);
          rumble.start();
          lfo.start();
          currentNodes.push(rumble, rLp, rGain, lfo, lfoGain);
        }
      } else if (mode === "ocean") {
        const src = context.createBufferSource();
        src.buffer = brownBuf;
        src.loop = true;
        const lp = context.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.value = 460;

        const waveLfo = context.createOscillator();
        waveLfo.frequency.value = 0.11;
        const waveDepth = context.createGain();
        waveDepth.gain.value = 340;
        waveLfo.connect(waveDepth).connect(lp.frequency);

        const g = context.createGain();
        g.gain.value = 0.48;
        src.connect(lp).connect(g).connect(masterGain);
        src.start();
        waveLfo.start();
        currentNodes.push(src, lp, waveLfo, waveDepth, g);
      } else if (mode === "wind") {
        const src = context.createBufferSource();
        src.buffer = pinkBuf;
        src.loop = true;
        const bp = context.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.value = 420;
        bp.Q.value = 2.6;

        const lfo = context.createOscillator();
        lfo.frequency.value = 0.07;
        const lfoDepth = context.createGain();
        lfoDepth.gain.value = 180;
        lfo.connect(lfoDepth).connect(bp.frequency);

        const g = context.createGain();
        g.gain.value = 0.5;
        src.connect(bp).connect(g).connect(masterGain);
        src.start();
        lfo.start();
        currentNodes.push(src, bp, lfo, lfoDepth, g);
      } else if (mode === "night") {
        const src = context.createBufferSource();
        src.buffer = brownBuf;
        src.loop = true;
        const lp = context.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.value = 260;
        const g = context.createGain();
        g.gain.value = 0.4;
        src.connect(lp).connect(g).connect(masterGain);
        src.start();
        currentNodes.push(src, lp, g);
      }

      setVolume(targetVolume);
    }

    function setVolume(v) {
      if (!ctx || !masterGain) return;
      const safe = Math.max(0.001, Math.min(1, Number(v) || 0.35)) * 0.55;
      masterGain.gain.setTargetAtTime(safe, ctx.currentTime, 0.15);
    }

    return { setMode, setVolume, ensureContext };
  })();

  // ==================== AUDIO PLAYER CORE ====================
  const audio = document.getElementById("quranAudio");

  function getAudioUrl(qari, surahNum, useBackup) {
    const base = useBackup && qari.backupServer ? qari.backupServer : qari.server;
    return `${base}${pad3(surahNum)}.mp3`;
  }

  function loadCurrentTrack(autoPlay) {
    const qari = getQari(state.currentQariId);
    const surah = getSurah(state.currentSurah);
    usedBackupServer = false;

    const targetUrl = getAudioUrl(qari, surah.n, false);
    if (audio.src !== targetUrl) {
      audio.src = targetUrl;
      audio.load();
    }
    audio.playbackRate = state.playbackRate || 1;
    audio.volume = state.qariVolume;

    updateAllPlayerUI();
    updateMediaSession();

    if (activeNpPanel === "mushaf") renderMushafForCurrentSurah();
    if (activeNpPanel === "queue") renderNpQueueList();

    if (autoPlay) {
      const p = audio.play();
      if (p && p.catch) {
        p.catch(() => showToast("Ketuk tombol Putar untuk memulai audio"));
      }
    }
  }

  function playSurah(surahNum, qariId, openFullSheet) {
    if (qariId) state.currentQariId = qariId;
    state.currentSurah = Number(surahNum);
    state.stats.surahsPlayed = (state.stats.surahsPlayed || 0) + 1;
    saveState();

    stopStorySpeech();
    loadCurrentTrack(true);
    if (openFullSheet) openNowPlaying();
  }

  function togglePlayPause() {
    stopStorySpeech();
    if (!audio.src) {
      loadCurrentTrack(true);
      return;
    }
    if (audio.paused) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }

  function getOrderedList() {
    if (Array.isArray(activeQueueSurahs) && activeQueueSurahs.length > 0) {
      return activeQueueSurahs;
    }
    return SURAHS.map((s) => s.n);
  }

  function playNextSurah() {
    const list = getOrderedList();
    if (state.shuffle && list.length > 1) {
      const candidates = list.filter((n) => n !== state.currentSurah);
      const pick = candidates[Math.floor(Math.random() * candidates.length)];
      playSurah(pick, null, false);
      return;
    }
    const idx = list.indexOf(state.currentSurah);
    const nextIdx = idx >= 0 ? (idx + 1) % list.length : 0;
    playSurah(list[nextIdx], null, false);
  }

  function playPrevSurah() {
    if (audio.currentTime > 5) {
      audio.currentTime = 0;
      return;
    }
    const list = getOrderedList();
    const idx = list.indexOf(state.currentSurah);
    const prevIdx = idx > 0 ? idx - 1 : list.length - 1;
    playSurah(list[prevIdx], null, false);
  }

  audio.addEventListener("play", () => {
    document.body.classList.add("is-playing");
    updatePlayIcons(true);
  });

  audio.addEventListener("pause", () => {
    document.body.classList.remove("is-playing");
    updatePlayIcons(false);
  });

  let lastStatTick = 0;
  audio.addEventListener("timeupdate", () => {
    const now = Date.now();
    if (!audio.paused && now - lastStatTick >= 5000) {
      lastStatTick = now;
      state.stats.secondsListened = (state.stats.secondsListened || 0) + 5;
      saveState();
    }

    if (isSeeking) return;
    const cur = audio.currentTime || 0;
    const dur = audio.duration || 0;
    const pct = dur > 0 ? Math.min(100, (cur / dur) * 100) : 0;

    document.getElementById("miniProgressFill").style.width = `${pct}%`;
    const seekEl = document.getElementById("npSeekSlider");
    seekEl.value = dur > 0 ? Math.round((cur / dur) * 1000) : 0;
    updateRangeFill(seekEl);
    document.getElementById("npTimeCurrent").textContent = formatTime(cur);
    document.getElementById("npTimeRemaining").textContent = dur > 0 ? `-${formatTime(Math.max(0, dur - cur))}` : "-0:00";
  });

  audio.addEventListener("loadedmetadata", () => {
    const dur = audio.duration || 0;
    document.getElementById("npTimeCurrent").textContent = formatTime(audio.currentTime || 0);
    document.getElementById("npTimeRemaining").textContent = `-${formatTime(dur)}`;
    updateRangeFill(document.getElementById("npSeekSlider"));
  });

  audio.addEventListener("ended", () => {
    if (state.repeatOne) {
      audio.currentTime = 0;
      audio.play().catch(() => {});
    } else if (state.autoNext) {
      playNextSurah();
    } else {
      document.body.classList.remove("is-playing");
      updatePlayIcons(false);
    }
  });

  audio.addEventListener("error", () => {
    const qari = getQari(state.currentQariId);
    if (!usedBackupServer && qari.backupServer) {
      usedBackupServer = true;
      audio.src = getAudioUrl(qari, state.currentSurah, true);
      audio.load();
      audio.play().catch(() => {});
    } else {
      showToast("Mencoba jalur server audio cadangan...");
    }
  });

  function updatePlayIcons(playing) {
    document.getElementById("miniPlayIcon").innerHTML = playing ? ICONS.pauseLarge : ICONS.playLarge;
    document.getElementById("npMainPlayIcon").innerHTML = playing ? ICONS.pauseLarge : ICONS.playLarge;
  }

  function updateMediaSession() {
    if (!("mediaSession" in navigator)) return;
    const surah = getSurah(state.currentSurah);
    const qari = getQari(state.currentQariId);
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: `${surah.n}. ${surah.latin} (${surah.ar})`,
        artist: qari.name,
        album: "TilawahKu Gratis",
        artwork: [{ src: qari.avatar, sizes: "300x300", type: "image/jpeg" }]
      });
      navigator.mediaSession.setActionHandler("play", () => audio.play());
      navigator.mediaSession.setActionHandler("pause", () => audio.pause());
      navigator.mediaSession.setActionHandler("previoustrack", playPrevSurah);
      navigator.mediaSession.setActionHandler("nexttrack", playNextSurah);
    } catch (_) {}
  }

  // ==================== UI RENDERERS ====================
  function updateAllPlayerUI() {
    const surah = getSurah(state.currentSurah);
    const qari = getQari(state.currentQariId);

    document.getElementById("miniAvatar").src = qari.avatar;
    document.getElementById("miniTitle").textContent = `${surah.n}. ${surah.latin} (${surah.ar})`;
    document.getElementById("miniSubtitle").textContent = qari.name;

    document.getElementById("recentQariImg").src = qari.avatar;
    document.getElementById("recentQariImg").alt = qari.name;
    document.getElementById("recentQariName").textContent = qari.name;
    document.getElementById("recentSurahHint").textContent = `${surah.n}. ${surah.latin} (${surah.ar}) • ${surah.arti}`;

    document.getElementById("npQariAvatar").src = qari.avatar;
    document.getElementById("npSurahTitle").textContent = surah.latin;
    document.getElementById("npQariSubtitle").textContent = qari.name;
    document.getElementById("btnPlaybackSpeed").textContent = `${state.playbackRate}x`;

    const isStarred = state.favSurahs.includes(surah.n);
    const starEl = document.getElementById("npBookmarkStar");
    starEl.innerHTML = isStarred ? ICONS.starFill : ICONS.starLine;
    starEl.classList.toggle("starred", isStarred);
    document.getElementById("btnBookmarkSurah").classList.toggle("active", isStarred);

    document.getElementById("btnShuffle").classList.toggle("active", !!state.shuffle);
    document.getElementById("btnRepeat").classList.toggle("active", !!state.repeatOne);
  }

  function renderStoriesCarousel() {
    const wrap = document.getElementById("storiesCarousel");
    wrap.innerHTML = STORIES.map((st, i) => `
      <article class="story-card lg-pressable stagger-item" style="background:${st.cardBg};--stagger:${i};" data-story-id="${st.id}">
        <div class="story-cover-frame">
          <img src="${st.cover}" alt="${escapeHtml(st.title)}" loading="lazy" />
        </div>
        <h3 class="story-card-title">${escapeHtml(st.title)}</h3>
        <p class="story-card-desc">${escapeHtml(st.subtitle)}</p>
        <div class="story-card-footer">
          <span class="story-meta-tag">${escapeHtml(st.duration)}</span>
          <span class="lg-btn lg-btn-xs lg-btn-luminous">
            ${ICONS.play}
            <span>Mulai</span>
          </span>
        </div>
      </article>
    `).join("");

    wrap.querySelectorAll(".story-card").forEach((card) => {
      card.addEventListener("click", () => openStorySheet(card.dataset.storyId));
    });
  }

  function renderQariCircles() {
    const favQarisList = QARIS.filter((q) => state.favQaris.includes(q.id));
    const displayFavs = favQarisList.length > 0 ? favQarisList : QARIS.slice(0, 4);

    const makeCircleHtml = (q, showNewBadge, i) => `
      <div class="qari-circle-item stagger-item" style="--stagger:${Math.min(i, 8)};" data-qari-id="${q.id}">
        ${showNewBadge && q.isNew ? '<span class="badge-baru">BARU</span>' : ""}
        <div class="qari-circle-thumb">
          <img src="${q.avatar}" alt="${escapeHtml(q.name)}" class="qari-studio-img" loading="lazy" />
        </div>
        <div class="qari-circle-name">${escapeHtml(q.name)}</div>
      </div>
    `;

    const berandaFav = document.getElementById("berandaFavRow");
    const qariFav = document.getElementById("qariFavRow");
    const qariNew = document.getElementById("qariNewRow");

    berandaFav.innerHTML = displayFavs.map((q, i) => makeCircleHtml(q, false, i)).join("");
    qariFav.innerHTML = displayFavs.map((q, i) => makeCircleHtml(q, false, i)).join("");
    qariNew.innerHTML = QARIS.filter((q) => q.isNew).map((q, i) => makeCircleHtml(q, true, i)).join("");

    [berandaFav, qariFav, qariNew].forEach((container) => {
      container.querySelectorAll(".qari-circle-item").forEach((el) => {
        el.addEventListener("click", () => openQariDetail(el.dataset.qariId));
      });
    });

    const leftQ = getQari("alafasy");
    const centerQ = getQari("dosari");
    const rightQ = getQari("qatami");
    document.getElementById("popularTrio").innerHTML = `
      <div class="pop-avatar side"><img src="${leftQ.avatar}" alt="${escapeHtml(leftQ.name)}" class="qari-studio-img"/></div>
      <div class="pop-avatar center"><img src="${centerQ.avatar}" alt="${escapeHtml(centerQ.name)}" class="qari-studio-img"/></div>
      <div class="pop-avatar side"><img src="${rightQ.avatar}" alt="${escapeHtml(rightQ.name)}" class="qari-studio-img"/></div>
    `;
  }

  function renderQuickSurahs() {
    const picks = [67, 18, 36, 55, 56, 2];
    const grid = document.getElementById("quickSurahGrid");
    grid.innerHTML = picks.map((n, i) => {
      const s = getSurah(n);
      return `
        <button class="quick-surah-card lg-card lg-pressable stagger-item" style="--stagger:${i};" data-surah="${s.n}" type="button">
          <div class="qs-num">${s.n}</div>
          <div class="qs-info">
            <div class="qs-title">${escapeHtml(s.latin)}</div>
            <div class="qs-sub">${escapeHtml(s.arti)} • ${s.ayat} Ayat</div>
          </div>
        </button>
      `;
    }).join("");

    grid.querySelectorAll(".quick-surah-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeQueueSurahs = null;
        playSurah(Number(btn.dataset.surah), null, true);
      });
    });
  }

  function renderAllQarisList(filterQuery) {
    const q = (filterQuery || "").trim().toLowerCase();
    const defaultSections = document.getElementById("qariDefaultSections");
    defaultSections.style.display = q ? "none" : "block";

    const filtered = q
      ? QARIS.filter((item) => item.name.toLowerCase().includes(q) || item.origin.toLowerCase().includes(q))
      : QARIS;

    document.getElementById("allQariSectionTitle").textContent = q ? "Hasil Pencarian Qari" : "Semua Qari Dunia";
    document.getElementById("qariCountBadge").textContent = `${filtered.length} Qari`;

    const listEl = document.getElementById("allQariList");
    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="mushaf-loading">Qari tidak ditemukan.</div>`;
      return;
    }

    listEl.innerHTML = filtered.map((item, i) => {
      const starred = state.favQaris.includes(item.id);
      return `
        <div class="qari-list-row lg-card lg-pressable stagger-item" style="--stagger:${Math.min(i, 10)};" data-qari-id="${item.id}">
          <div class="ql-avatar">
            <img src="${item.avatar}" alt="${escapeHtml(item.name)}" class="qari-studio-img" loading="lazy" />
          </div>
          <div class="ql-info">
            <div class="ql-name">${escapeHtml(item.name)}</div>
            <div class="ql-origin">${escapeHtml(item.origin)}</div>
          </div>
          <button class="lg-orb-btn sm-orb ql-fav-btn lg-pressable ${starred ? "starred" : ""}" data-fav-qari="${item.id}" type="button" aria-label="Favorit">
            ${starred ? ICONS.starFill : ICONS.starLine}
          </button>
        </div>
      `;
    }).join("");

    listEl.querySelectorAll(".qari-list-row").forEach((row) => {
      row.addEventListener("click", (e) => {
        if (e.target.closest("[data-fav-qari]")) return;
        openQariDetail(row.dataset.qariId);
      });
    });

    listEl.querySelectorAll("[data-fav-qari]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleFavQari(btn.dataset.favQari);
      });
    });
  }

  function toggleFavQari(qariId) {
    const idx = state.favQaris.indexOf(qariId);
    if (idx >= 0) {
      state.favQaris.splice(idx, 1);
      showToast("Dihapus dari Qari Favorit");
    } else {
      state.favQaris.unshift(qariId);
      showToast("Ditambahkan ke Qari Favorit");
    }
    saveState();
    renderQariCircles();
    renderAllQarisList(document.getElementById("qariSearchInput").value);
  }

  // ==================== PLAYLISTS TAB ====================
  function renderPlaylistsTab() {
    document.getElementById("savedSurahsCount").textContent = `${state.favSurahs.length} surah tersimpan • 100% Gratis`;

    const curatedEl = document.getElementById("curatedPlaylistsGrid");
    curatedEl.innerHTML = CURATED_PLAYLISTS.map((pl, i) => {
      const qari = getQari(pl.qariId);
      const metaIcon = PLAYLIST_ICON_MAP[pl.id] || { svg: ICONS.book, cls: "blue-tone" };
      return `
        <div class="playlist-card lg-card lg-pressable stagger-item" style="background:${pl.gradient};--stagger:${i};" data-curated-id="${pl.id}">
          <div class="lg-squircle-icon ${metaIcon.cls}">${metaIcon.svg}</div>
          <div class="pl-info">
            <div class="pl-title">${escapeHtml(pl.title)}</div>
            <div class="pl-sub">${escapeHtml(pl.subtitle)}</div>
            <div class="pl-meta">${pl.surahs.length} Surah • ${escapeHtml(qari.shortName)}</div>
          </div>
          <button class="lg-orb-btn sm-orb lg-btn-luminous lg-pressable" data-play-curated="${pl.id}" type="button" aria-label="Putar Koleksi">
            ${ICONS.play}
          </button>
        </div>
      `;
    }).join("");

    curatedEl.querySelectorAll(".playlist-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        const pl = CURATED_PLAYLISTS.find((p) => p.id === card.dataset.curatedId);
        if (!pl) return;
        if (e.target.closest("[data-play-curated]")) {
          activeQueueSurahs = [...pl.surahs];
          playSurah(pl.surahs[0], pl.qariId, true);
        } else {
          openPlaylistDetail(pl.title, pl.subtitle, pl.surahs, pl.qariId);
        }
      });
    });

    const customBlock = document.getElementById("customPlaylistsBlock");
    const customGrid = document.getElementById("customPlaylistsGrid");
    if (state.customPlaylists.length > 0) {
      customBlock.style.display = "block";
      customGrid.innerHTML = state.customPlaylists.map((pl, i) => `
        <div class="playlist-card lg-card sapphire-card lg-pressable stagger-item" style="--stagger:${i};" data-custom-id="${pl.id}">
          <div class="lg-squircle-icon blue-tone">${ICONS.music}</div>
          <div class="pl-info">
            <div class="pl-title">${escapeHtml(pl.title)}</div>
            <div class="pl-sub">${pl.surahs.length} Surah pilihan Anda</div>
          </div>
          <span class="lg-orb-btn sm-orb lg-btn-luminous">${ICONS.play}</span>
        </div>
      `).join("");

      customGrid.querySelectorAll(".playlist-card").forEach((card) => {
        card.addEventListener("click", () => {
          const pl = state.customPlaylists.find((p) => p.id === card.dataset.customId);
          if (!pl) return;
          openPlaylistDetail(pl.title, "Daftar putar pribadi Anda", pl.surahs, state.currentQariId);
        });
      });
    } else {
      customBlock.style.display = "none";
    }
  }

  // ==================== GLOBAL SEARCH TAB ====================
  function renderGlobalSearch() {
    const q = (document.getElementById("globalSearchInput").value || "").trim().toLowerCase();
    const wrap = document.getElementById("globalSearchResults");
    let html = "";

    const showSurah = currentSearchFilter === "all" || currentSearchFilter === "surah";
    const showQari = currentSearchFilter === "all" || currentSearchFilter === "qari";
    const showStory = currentSearchFilter === "all" || currentSearchFilter === "story";

    if (showQari) {
      const qMatches = q
        ? QARIS.filter((item) => item.name.toLowerCase().includes(q) || item.origin.toLowerCase().includes(q))
        : (currentSearchFilter === "qari" ? QARIS : []);
      if (qMatches.length > 0) {
        html += `<div class="section-header" style="margin-top:6px;"><h3 class="section-title" style="font-size:16px;">Qari (${qMatches.length})</h3></div>`;
        html += qMatches.map((item, i) => `
          <div class="qari-list-row lg-card lg-pressable stagger-item" style="margin-bottom:8px;--stagger:${Math.min(i, 8)};" data-search-qari="${item.id}">
            <div class="ql-avatar"><img src="${item.avatar}" alt="${escapeHtml(item.name)}" class="qari-studio-img"/></div>
            <div class="ql-info">
              <div class="ql-name">${escapeHtml(item.name)}</div>
              <div class="ql-origin">${escapeHtml(item.origin)}</div>
            </div>
            <span class="lg-mini-orb">${ICONS.chevronRight}</span>
          </div>
        `).join("");
      }
    }

    if (showStory) {
      const stMatches = q
        ? STORIES.filter((st) => st.title.toLowerCase().includes(q) || st.subtitle.toLowerCase().includes(q))
        : (currentSearchFilter === "story" ? STORIES : []);
      if (stMatches.length > 0) {
        html += `<div class="section-header" style="margin-top:10px;"><h3 class="section-title" style="font-size:16px;">Cerita Audio (${stMatches.length})</h3></div>`;
        html += stMatches.map((st, i) => `
          <div class="surah-row-item lg-card lg-pressable stagger-item" style="--stagger:${Math.min(i, 8)};" data-search-story="${st.id}">
            <div class="surah-num-box" style="color:#93c5fd;">${ICONS.book}</div>
            <div class="surah-row-main">
              <div class="surah-row-title">${escapeHtml(st.title)}</div>
              <div class="surah-row-sub">${escapeHtml(st.duration)}</div>
            </div>
            <span class="lg-mini-orb">${ICONS.play}</span>
          </div>
        `).join("");
      }
    }

    if (showSurah) {
      const sMatches = q
        ? SURAHS.filter((s) =>
            String(s.n) === q ||
            s.latin.toLowerCase().includes(q) ||
            s.arti.toLowerCase().includes(q) ||
            s.ar.includes(q)
          )
        : SURAHS;

      html += `<div class="section-header" style="margin-top:10px;"><h3 class="section-title" style="font-size:16px;">Surah Al-Qur'an (${sMatches.length})</h3></div>`;
      html += sMatches.map((s, i) => `
        <div class="surah-row-item lg-card lg-pressable ${i < 12 ? "stagger-item" : ""}" style="${i < 12 ? `--stagger:${i};` : ""}" data-search-surah="${s.n}">
          <div class="surah-num-box">${s.n}</div>
          <div class="surah-row-main">
            <div class="surah-row-title">${escapeHtml(s.latin)}</div>
            <div class="surah-row-sub">${escapeHtml(s.arti)} • ${s.ayat} Ayat</div>
          </div>
          <div class="surah-row-arab">${s.ar}</div>
        </div>
      `).join("");
    }

    wrap.innerHTML = html || `<div class="mushaf-loading">Tidak ada hasil ditemukan.</div>`;

    wrap.querySelectorAll("[data-search-qari]").forEach((el) => {
      el.addEventListener("click", () => openQariDetail(el.dataset.searchQari));
    });
    wrap.querySelectorAll("[data-search-story]").forEach((el) => {
      el.addEventListener("click", () => openStorySheet(el.dataset.searchStory));
    });
    wrap.querySelectorAll("[data-search-surah]").forEach((el) => {
      el.addEventListener("click", () => {
        activeQueueSurahs = null;
        playSurah(Number(el.dataset.searchSurah), null, true);
      });
    });
  }

  // ==================== DETAIL SHEETS (QARI / PLAYLIST) ====================
  function openQariDetail(qariId) {
    const qari = getQari(qariId);
    const sheet = document.getElementById("detailSheet");
    document.getElementById("detailSheetTitle").textContent = qari.shortName;

    const favBtn = document.getElementById("btnDetailFavQari");
    favBtn.style.display = "inline-flex";
    const updateStar = () => {
      const starred = state.favQaris.includes(qari.id);
      const iconSpan = document.getElementById("detailFavIcon");
      iconSpan.innerHTML = starred ? ICONS.starFill : ICONS.starLine;
      iconSpan.classList.toggle("starred", starred);
      favBtn.classList.toggle("active", starred);
    };
    updateStar();
    favBtn.onclick = () => {
      toggleFavQari(qari.id);
      updateStar();
    };

    const body = document.getElementById("detailSheetBody");
    body.innerHTML = `
      <div class="qari-detail-hero lg-card">
        <div class="qd-avatar"><img src="${qari.avatar}" alt="${escapeHtml(qari.name)}" class="qari-studio-img"/></div>
        <h2 class="qd-name">${escapeHtml(qari.name)}</h2>
        <p class="qd-origin">${escapeHtml(qari.origin)} • 114 Surah Gratis</p>
        <div class="qd-actions">
          <button class="lg-btn lg-btn-luminous lg-pressable" id="btnPlayQariNow" type="button">
            ${ICONS.play}
            <span>Putar Sekarang</span>
          </button>
          <button class="lg-btn lg-pressable" id="btnShuffleQari" type="button">
            ${ICONS.shuffle}
            <span>Acak Surah</span>
          </button>
        </div>
      </div>
      <div class="lg-search-bar">
        <svg class="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none">
          <circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2.2"/>
          <path d="M16.5 16.5L21 21" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
        </svg>
        <input type="search" id="qdSurahFilter" class="search-pill-input" placeholder="Cari surah bersama ${escapeHtml(qari.shortName)}..." />
      </div>
      <div id="qdSurahList"></div>
    `;

    const renderList = (filterText) => {
      const ft = (filterText || "").trim().toLowerCase();
      const items = ft
        ? SURAHS.filter((s) => String(s.n) === ft || s.latin.toLowerCase().includes(ft) || s.arti.toLowerCase().includes(ft))
        : SURAHS;
      const listEl = document.getElementById("qdSurahList");
      listEl.innerHTML = items.map((s, i) => `
        <div class="surah-row-item lg-card lg-pressable ${i < 10 ? "stagger-item" : ""}" style="${i < 10 ? `--stagger:${i};` : ""}" data-qd-surah="${s.n}">
          <div class="surah-num-box">${s.n}</div>
          <div class="surah-row-main">
            <div class="surah-row-title">${escapeHtml(s.latin)} (${s.ar})</div>
            <div class="surah-row-sub">${escapeHtml(s.arti)} • ${s.ayat} Ayat</div>
          </div>
          <span class="lg-mini-orb">${ICONS.play}</span>
        </div>
      `).join("");

      listEl.querySelectorAll("[data-qd-surah]").forEach((row) => {
        row.addEventListener("click", () => {
          activeQueueSurahs = null;
          playSurah(Number(row.dataset.qdSurah), qari.id, true);
        });
      });
    };

    renderList("");
    document.getElementById("qdSurahFilter").addEventListener("input", (e) => renderList(e.target.value));
    document.getElementById("btnPlayQariNow").addEventListener("click", () => {
      activeQueueSurahs = null;
      playSurah(state.currentSurah || 67, qari.id, true);
    });
    document.getElementById("btnShuffleQari").addEventListener("click", () => {
      activeQueueSurahs = null;
      state.shuffle = true;
      const rnd = SURAHS[Math.floor(Math.random() * SURAHS.length)].n;
      playSurah(rnd, qari.id, true);
    });

    sheet.classList.add("open");
    sheet.setAttribute("aria-hidden", "false");
    syncStageDepth();
  }

  function openPlaylistDetail(title, subtitle, surahNums, qariId) {
    const sheet = document.getElementById("detailSheet");
    document.getElementById("detailSheetTitle").textContent = title;
    document.getElementById("btnDetailFavQari").style.display = "none";

    const qari = getQari(qariId || state.currentQariId);
    const body = document.getElementById("detailSheetBody");

    body.innerHTML = `
      <div class="qari-detail-hero lg-card">
        <h2 class="qd-name">${escapeHtml(title)}</h2>
        <p class="qd-origin">${escapeHtml(subtitle)} • ${surahNums.length} Surah</p>
        <div class="qd-actions">
          <button class="lg-btn lg-btn-luminous lg-pressable" id="btnPlayAllPl" type="button">
            ${ICONS.play}
            <span>Putar Koleksi Ini</span>
          </button>
        </div>
      </div>
      <div id="plDetailRows">
        ${surahNums.length === 0 ? '<div class="mushaf-loading">Belum ada surah disimpan. Ketuk ikon bintang pada pemutar untuk menambahkan!</div>' : surahNums.map((n, i) => {
          const s = getSurah(n);
          return `
            <div class="surah-row-item lg-card lg-pressable ${i < 12 ? "stagger-item" : ""}" style="${i < 12 ? `--stagger:${i};` : ""}" data-pl-surah="${s.n}">
              <div class="surah-num-box">${s.n}</div>
              <div class="surah-row-main">
                <div class="surah-row-title">${escapeHtml(s.latin)} (${s.ar})</div>
                <div class="surah-row-sub">${escapeHtml(s.arti)} • ${escapeHtml(qari.shortName)}</div>
              </div>
              <span class="lg-mini-orb">${ICONS.play}</span>
            </div>
          `;
        }).join("")}
      </div>
    `;

    const btnAll = document.getElementById("btnPlayAllPl");
    if (btnAll && surahNums.length > 0) {
      btnAll.addEventListener("click", () => {
        activeQueueSurahs = [...surahNums];
        playSurah(surahNums[0], qari.id, true);
      });
    }

    body.querySelectorAll("[data-pl-surah]").forEach((row) => {
      row.addEventListener("click", () => {
        activeQueueSurahs = [...surahNums];
        playSurah(Number(row.dataset.plSurah), qari.id, true);
      });
    });

    sheet.classList.add("open");
    sheet.setAttribute("aria-hidden", "false");
    syncStageDepth();
  }

  // ==================== CERITA AUDIO SHEET & SPEECH NARRATION ====================
  function stopStorySpeech() {
    storyNarrationActive = false;
    if ("speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
    document.querySelectorAll(".story-chapter-card.speaking").forEach((el) => el.classList.remove("speaking"));
    const narrBtn = document.getElementById("btnNarrateStory");
    if (narrBtn) narrBtn.innerHTML = `${ICONS.speaker}<span>Narasi Suara</span>`;
  }

  function startStoryNarration(story) {
    if (!("speechSynthesis" in window)) {
      showToast("Memutar tilawah surah kisah...");
      playSurah(story.surahNum, story.qariId, true);
      return;
    }

    if (storyNarrationActive) {
      stopStorySpeech();
      return;
    }

    if (!audio.paused) audio.pause();
    storyNarrationActive = true;

    const narrBtn = document.getElementById("btnNarrateStory");
    if (narrBtn) narrBtn.innerHTML = `${ICONS.stop}<span>Hentikan</span>`;

    let idx = 0;
    const speakChapter = () => {
      if (!storyNarrationActive || idx >= story.chapters.length) {
        stopStorySpeech();
        return;
      }
      const ch = story.chapters[idx];
      document.querySelectorAll(".story-chapter-card").forEach((el, i) => {
        el.classList.toggle("speaking", i === idx);
        if (i === idx) el.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });

      const utter = new SpeechSynthesisUtterance(`${ch.heading}. ${ch.body}`);
      utter.lang = "id-ID";
      utter.rate = 0.96;
      const voices = window.speechSynthesis.getVoices();
      const idVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("id"));
      if (idVoice) utter.voice = idVoice;

      utter.onend = () => {
        idx += 1;
        speakChapter();
      };
      utter.onerror = () => stopStorySpeech();
      window.speechSynthesis.speak(utter);
    };

    speakChapter();
  }

  function openStorySheet(storyId) {
    const story = STORIES.find((s) => s.id === storyId);
    if (!story) return;
    state.stats.storiesOpened = (state.stats.storiesOpened || 0) + 1;
    saveState();

    setAmbientMode(story.ambient, false);

    const sheet = document.getElementById("storySheet");
    document.getElementById("storySheetTopTitle").textContent = story.title;
    const ambToggleBtn = document.getElementById("btnStoryAmbientToggle");
    const updateAmbBtn = () => {
      const m = AMBIENT_MODES.find((x) => x.id === state.ambientMode) || AMBIENT_MODES[0];
      const svg = AMBIENT_SVGS[state.ambientMode] || AMBIENT_SVGS.off;
      ambToggleBtn.classList.toggle("active", state.ambientMode !== "off");
      ambToggleBtn.innerHTML = state.ambientMode === "off"
        ? `${AMBIENT_SVGS.off}<span>Mati</span>`
        : `${svg}<span>${escapeHtml(m.pillLabel)}</span>`;
    };
    updateAmbBtn();
    ambToggleBtn.onclick = () => {
      setAmbientMode(state.ambientMode === "off" ? story.ambient : "off", true);
      updateAmbBtn();
    };

    const surah = getSurah(story.surahNum);
    const qari = getQari(story.qariId);

    const body = document.getElementById("storySheetBody");
    body.innerHTML = `
      <div class="story-hero-box" style="background:${story.cardBg}">
        <div class="story-hero-cover">
          <img src="${story.cover}" alt="${escapeHtml(story.title)}" />
        </div>
        <h2 class="qd-name">${escapeHtml(story.title)}</h2>
        <p class="qd-origin" style="margin-bottom:4px;">${escapeHtml(story.subtitle)}</p>
        <div class="story-narration-bar">
          <button class="lg-btn lg-btn-sm lg-btn-luminous lg-pressable" id="btnNarrateStory" type="button">
            ${ICONS.speaker}
            <span>Narasi Suara</span>
          </button>
          <button class="lg-btn lg-btn-sm lg-pressable" id="btnPlayStorySurah" type="button">
            ${ICONS.play}
            <span>QS. ${escapeHtml(surah.latin)}</span>
          </button>
        </div>
      </div>

      <div class="story-verse-card">
        <div class="story-verse-arab">${story.verseArab}</div>
        <div class="story-verse-trans">"${escapeHtml(story.verseTrans)}"</div>
        <div class="story-verse-ref">${escapeHtml(story.verseRef)} • Qari ${escapeHtml(qari.shortName)}</div>
      </div>

      ${story.chapters.map((ch, i) => `
        <article class="story-chapter-card lg-card stagger-item" style="--stagger:${i};">
          <h4 class="story-ch-title">${escapeHtml(ch.heading)}</h4>
          <p class="story-ch-body">${escapeHtml(ch.body)}</p>
        </article>
      `).join("")}
    `;

    document.getElementById("btnNarrateStory").addEventListener("click", () => startStoryNarration(story));
    document.getElementById("btnPlayStorySurah").addEventListener("click", () => {
      stopStorySpeech();
      sheet.classList.remove("open");
      playSurah(story.surahNum, story.qariId, true);
    });

    sheet.classList.add("open");
    sheet.setAttribute("aria-hidden", "false");
    syncStageDepth();
  }

  // ==================== FULLSCREEN NOW PLAYING & PROPORTIONAL PANELS ====================
  function openNowPlaying() {
    const sheet = document.getElementById("nowPlayingSheet");
    sheet.style.transform = "";
    sheet.classList.add("open");
    sheet.setAttribute("aria-hidden", "false");
    applyPlayerTheme();
    syncStageDepth();
  }

  function closeNowPlaying() {
    const sheet = document.getElementById("nowPlayingSheet");
    sheet.style.transform = "";
    sheet.classList.remove("open");
    sheet.setAttribute("aria-hidden", "true");
    syncStageDepth();
  }

  function toggleNpPanel(panelName) {
    activeNpPanel = activeNpPanel === panelName ? null : panelName;

    const sheet = document.getElementById("nowPlayingSheet");
    sheet.classList.toggle("panel-open", activeNpPanel !== null);

    const mapping = {
      queue: "npPanelQueue",
      mushaf: "npPanelMushaf",
      mixer: "npPanelMixer",
      sleep: "npPanelSleep"
    };

    Object.entries(mapping).forEach(([key, id]) => {
      const el = document.getElementById(id);
      if (el) el.hidden = activeNpPanel !== key;
    });

    document.querySelectorAll(".np-foot-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.panel === activeNpPanel);
    });

    if (activeNpPanel === "queue") renderNpQueueList();
    if (activeNpPanel === "mushaf") renderMushafForCurrentSurah();
    if (activeNpPanel === "mixer") renderMixerPanel();
    if (activeNpPanel === "sleep") renderSleepAndThemePanel();
  }

  function renderNpQueueList() {
    const query = (document.getElementById("npQueueSearchInput").value || "").trim().toLowerCase();
    const sourceNums = getOrderedList();
    const items = sourceNums
      .map((n) => getSurah(n))
      .filter((s) =>
        !query ||
        String(s.n) === query ||
        s.latin.toLowerCase().includes(query) ||
        s.arti.toLowerCase().includes(query) ||
        s.ar.includes(query)
      );

    const listEl = document.getElementById("npQueueList");
    listEl.innerHTML = items.map((s) => {
      const isCurrent = s.n === state.currentSurah;
      return `
        <div class="np-q-item ${isCurrent ? "playing" : ""}" data-np-surah="${s.n}">
          <div class="np-q-num">${s.n}</div>
          <div class="np-q-info">
            <div class="np-q-title">${escapeHtml(s.latin)} (${s.ar})</div>
            <div class="np-q-sub">${escapeHtml(s.arti)} • ${s.ayat} Ayat</div>
          </div>
          <div class="np-q-bars">${ICONS.bars}</div>
        </div>
      `;
    }).join("");

    listEl.querySelectorAll("[data-np-surah]").forEach((el) => {
      el.addEventListener("click", () => {
        playSurah(Number(el.dataset.npSurah), null, false);
      });
    });

    if (!query) {
      const activeRow = listEl.querySelector(".np-q-item.playing");
      if (activeRow) activeRow.scrollIntoView({ block: "center" });
    }
  }

  async function renderMushafForCurrentSurah() {
    const surah = getSurah(state.currentSurah);
    document.getElementById("mushafHeaderTitle").textContent = `${surah.latin} • ${surah.ayat} Ayat`;
    document.documentElement.style.setProperty("--arab-font-size", state.arabFontSize || "28px");
    document.getElementById("btnToggleTransQuick").classList.toggle("active", !!state.showTranslation);

    const listEl = document.getElementById("npMushafList");
    if (!mushafCache[surah.n]) {
      listEl.innerHTML = `<div class="mushaf-loading">Memuat ayat &amp; terjemahan QS. ${escapeHtml(surah.latin)}...</div>`;
      try {
        const res = await fetch(`https://equran.id/api/v2/surat/${surah.n}`);
        const json = await res.json();
        if (json && json.data && Array.isArray(json.data.ayat)) {
          mushafCache[surah.n] = json.data.ayat;
        }
      } catch (_) {
        listEl.innerHTML = `<div class="mushaf-loading">Gagal memuat teks ayat. Pastikan koneksi internet aktif.</div>`;
        return;
      }
    }

    const ayatList = mushafCache[surah.n] || [];
    const bismillahHeader = surah.n !== 1 && surah.n !== 9
      ? `<div class="mushaf-ayat-item" style="text-align:center;"><div class="mushaf-arab" style="text-align:center;">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</div></div>`
      : "";

    listEl.innerHTML = bismillahHeader + ayatList.map((a) => `
      <div class="mushaf-ayat-item">
        <div class="mushaf-ayat-top">
          <span class="mushaf-ayat-num">${surah.n}:${a.nomorAyat}</span>
          <div class="mushaf-arab">${a.teksArab}</div>
        </div>
        ${state.showLatin ? `<div class="mushaf-latin">${escapeHtml(a.teksLatin)}</div>` : ""}
        ${state.showTranslation ? `<div class="mushaf-trans">${escapeHtml(a.teksIndonesia)}</div>` : ""}
      </div>
    `).join("");
  }

  function setAmbientMode(modeId, notify) {
    state.ambientMode = modeId;
    saveState();
    AmbientEngine.setMode(modeId, state.ambientVolume);

    const pill = document.getElementById("btnAmbientPill");
    const iconEl = document.getElementById("ambientPillIcon");
    const lblEl = document.getElementById("ambientPillLabel");
    const modeObj = AMBIENT_MODES.find((m) => m.id === modeId) || AMBIENT_MODES[0];

    if (modeId === "off") {
      pill.classList.remove("active-ambient");
      iconEl.innerHTML = AMBIENT_SVGS.rain;
      lblEl.textContent = "Hujan";
      if (notify) showToast("Suara alam dimatikan");
    } else {
      pill.classList.add("active-ambient");
      iconEl.innerHTML = AMBIENT_SVGS[modeId] || AMBIENT_SVGS.rain;
      lblEl.textContent = modeObj.pillLabel;
      if (notify) showToast(`Suara ${modeObj.label} aktif`);
    }

    const settingLbl = document.getElementById("lblAmbientSetting");
    if (settingLbl) settingLbl.textContent = modeObj.label;

    if (activeNpPanel === "mixer") renderMixerPanel();
  }

  function renderMixerPanel() {
    const qSlider = document.getElementById("qariVolSlider");
    const aSlider = document.getElementById("ambientVolSlider");
    qSlider.value = Math.round(state.qariVolume * 100);
    aSlider.value = Math.round(state.ambientVolume * 100);
    updateRangeFill(qSlider);
    updateRangeFill(aSlider);

    document.getElementById("qariVolValue").textContent = `${qSlider.value}%`;
    document.getElementById("ambientVolValue").textContent = `${aSlider.value}%`;

    const grid = document.getElementById("ambientChipsGrid");
    grid.innerHTML = AMBIENT_MODES.map((m) => `
      <button class="lg-btn lg-btn-xs np-option-chip lg-pressable ${state.ambientMode === m.id ? "active" : ""}" data-amb="${m.id}" type="button">
        ${AMBIENT_SVGS[m.id] || AMBIENT_SVGS.rain}
        <span>${escapeHtml(m.label)}</span>
      </button>
    `).join("");

    grid.querySelectorAll("[data-amb]").forEach((btn) => {
      btn.addEventListener("click", () => setAmbientMode(btn.dataset.amb, true));
    });
  }

  function setSleepTimer(minutes) {
    clearInterval(sleepIntervalId);
    const mins = Number(minutes) || 0;
    sleepSelectedMins = mins;

    document.querySelectorAll("#sleepChipsRow [data-sleep]").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.sleep) === mins);
    });

    const sleepOpt = SLEEP_OPTIONS.find((o) => Number(o.id) === mins) || SLEEP_OPTIONS[0];
    const lblSleep = document.getElementById("lblSleepSetting");
    if (lblSleep) lblSleep.textContent = sleepOpt.label;

    if (mins <= 0) {
      sleepRemainingSec = 0;
      updateSleepUI();
      showToast("Pengatur waktu tidur dimatikan");
      return;
    }

    sleepRemainingSec = mins * 60;
    updateSleepUI();
    showToast(`Audio berhenti otomatis dalam ${mins} menit`);

    sleepIntervalId = setInterval(() => {
      sleepRemainingSec -= 1;
      if (sleepRemainingSec <= 0) {
        clearInterval(sleepIntervalId);
        sleepRemainingSec = 0;
        sleepSelectedMins = 0;
        audio.pause();
        setAmbientMode("off", false);
        stopStorySpeech();
        updateSleepUI();
        if (lblSleep) lblSleep.textContent = "Mati";
        showToast("Waktu tidur selesai, audio dihentikan");
      } else {
        updateSleepUI();
      }
    }, 1000);
  }

  function updateSleepUI() {
    const label = sleepRemainingSec > 0 ? formatTime(sleepRemainingSec) : "Mati";
    document.getElementById("npSleepBadge").textContent = label;
    document.getElementById("sleepTimerStatusText").textContent =
      sleepRemainingSec > 0 ? `Sisa waktu ${label}` : "Tidak aktif";
  }

  function applyPlayerTheme() {
    const theme = THEMES.find((t) => t.id === state.themeId) || THEMES[0];
    const backdrop = document.getElementById("npBackdrop");
    if (theme.image) {
      backdrop.style.backgroundImage = `url("${theme.image}")`;
    } else {
      backdrop.style.backgroundImage = theme.fallbackBg;
    }
    const lblTheme = document.getElementById("lblThemeSetting");
    if (lblTheme) lblTheme.textContent = theme.name;
  }

  function renderSleepAndThemePanel() {
    updateSleepUI();
    const themeRow = document.getElementById("themeChipsRow");
    themeRow.innerHTML = THEMES.map((t) => `
      <button class="lg-btn lg-btn-xs np-option-chip lg-pressable ${state.themeId === t.id ? "active" : ""}" data-theme-pick="${t.id}" type="button">
        <span>${escapeHtml(t.name)}</span>
      </button>
    `).join("");

    themeRow.querySelectorAll("[data-theme-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.themeId = btn.dataset.themePick;
        saveState();
        applyPlayerTheme();
        renderSleepAndThemePanel();
      });
    });
  }

  // ==================== PROPORTIONAL LIQUID GLASS MODALS & PICKERS ====================
  function openModal(html) {
    const bd = document.getElementById("modalBackdrop");
    const card = document.getElementById("modalCard");
    card.innerHTML = html;
    bd.hidden = false;
    card.querySelectorAll("[data-close-modal]").forEach((b) => {
      b.onclick = closeModal;
    });
    syncStageDepth();
  }

  function closeModal() {
    document.getElementById("modalBackdrop").hidden = true;
    syncStageDepth();
  }

  // Neat iOS Liquid Glass Action Picker for Setelan
  function openLiquidPicker(title, subtitle, items, selectedId, onPick) {
    openModal(`
      <div class="modal-header-bar">
        <div>
          <h3 class="modal-title">${escapeHtml(title)}</h3>
          <p class="modal-sub">${escapeHtml(subtitle)}</p>
        </div>
        <button class="lg-orb-btn xs-orb lg-pressable" data-close-modal type="button" aria-label="Tutup">${ICONS.close}</button>
      </div>
      <div class="modal-scroll-list">
        ${items.map((it) => {
          const isSel = String(it.id) === String(selectedId);
          return `
            <button class="action-menu-btn lg-pressable ${isSel ? "selected" : ""}" data-pick-val="${escapeHtml(it.id)}" type="button">
              <div class="action-left">
                ${it.iconSvg ? `<span class="lg-mini-orb">${it.iconSvg}</span>` : ""}
                <div class="action-text-wrap">
                  <div class="action-main-lbl">${escapeHtml(it.label)}</div>
                  ${it.desc ? `<div class="action-sub-lbl">${escapeHtml(it.desc)}</div>` : ""}
                </div>
              </div>
              <span style="color:#93c5fd;">${isSel ? ICONS.check : ""}</span>
            </button>
          `;
        }).join("")}
      </div>
    `);

    document.querySelectorAll("[data-pick-val]").forEach((btn) => {
      btn.onclick = () => {
        const val = btn.dataset.pickVal;
        closeModal();
        onPick(val);
      };
    });
  }

  function showStatsModal() {
    const mins = Math.max(1, Math.round((state.stats.secondsListened || 0) / 60));
    openModal(`
      <div class="modal-header-bar">
        <div>
          <h3 class="modal-title">Statistik Tilawah Anda</h3>
          <p class="modal-sub">Semua fitur terbuka gratis tanpa Pro</p>
        </div>
        <button class="lg-orb-btn xs-orb lg-pressable" data-close-modal type="button" aria-label="Tutup">${ICONS.close}</button>
      </div>
      <div class="stats-grid">
        <div class="stat-box">
          <div class="stat-val">${mins} mnt</div>
          <div class="stat-lbl">Total Mendengarkan</div>
        </div>
        <div class="stat-box">
          <div class="stat-val">${state.stats.surahsPlayed || 1}</div>
          <div class="stat-lbl">Surah Diputar</div>
        </div>
        <div class="stat-box">
          <div class="stat-val">${state.favQaris.length}</div>
          <div class="stat-lbl">Qari Favorit</div>
        </div>
        <div class="stat-box">
          <div class="stat-val">${state.favSurahs.length}</div>
          <div class="stat-lbl">Surah Disukai</div>
        </div>
      </div>
      <button class="lg-btn lg-btn-luminous lg-pressable" style="width:100%;" data-close-modal type="button">Selesai</button>
    `);
  }

  function showMoreActionsModal() {
    const surah = getSurah(state.currentSurah);
    const qari = getQari(state.currentQariId);
    const mp3Url = getAudioUrl(qari, surah.n, usedBackupServer);

    openModal(`
      <div class="modal-header-bar">
        <div>
          <h3 class="modal-title">${escapeHtml(surah.latin)} (${surah.ar})</h3>
          <p class="modal-sub">${escapeHtml(qari.name)} • ${surah.ayat} Ayat</p>
        </div>
        <button class="lg-orb-btn xs-orb lg-pressable" data-close-modal type="button" aria-label="Tutup">${ICONS.close}</button>
      </div>
      <div class="action-menu-list">
        <a class="action-menu-btn lg-pressable" href="${mp3Url}" download="${pad3(surah.n)}-${surah.latin}-${qari.id}.mp3" target="_blank" rel="noopener">
          <div class="action-left">
            <span class="lg-mini-orb">${ICONS.download}</span>
            <div class="action-text-wrap">
              <div class="action-main-lbl">Unduh Audio MP3</div>
              <div class="action-sub-lbl">Simpan berkas murattal gratis</div>
            </div>
          </div>
          <span class="lg-tag-pill">MP3</span>
        </a>
        <button class="action-menu-btn lg-pressable" id="actSwitchQari" type="button">
          <div class="action-left">
            <span class="lg-mini-orb">${ICONS.mic}</span>
            <div class="action-text-wrap">
              <div class="action-main-lbl">Ganti Qari Surah Ini</div>
              <div class="action-sub-lbl">Pilih dari 15 Qari dunia</div>
            </div>
          </div>
          <span class="lg-mini-orb">${ICONS.chevronRight}</span>
        </button>
        <button class="action-menu-btn lg-pressable" id="actAddToPlaylist" type="button">
          <div class="action-left">
            <span class="lg-mini-orb">${ICONS.plus}</span>
            <div class="action-text-wrap">
              <div class="action-main-lbl">Simpan ke Koleksi Saya</div>
              <div class="action-sub-lbl">Tambahkan ke daftar putar pribadi</div>
            </div>
          </div>
          <span class="lg-mini-orb">${ICONS.chevronRight}</span>
        </button>
      </div>
    `);

    document.getElementById("actSwitchQari").onclick = () => {
      openModal(`
        <div class="modal-header-bar">
          <div>
            <h3 class="modal-title">Pilih Qari (${escapeHtml(surah.latin)})</h3>
            <p class="modal-sub">15 Qari lengkap tanpa kunci Pro</p>
          </div>
          <button class="lg-orb-btn xs-orb lg-pressable" data-close-modal type="button" aria-label="Tutup">${ICONS.close}</button>
        </div>
        <div class="modal-scroll-list">
          ${QARIS.map((q) => {
            const isCur = q.id === state.currentQariId;
            return `
              <button class="action-menu-btn lg-pressable ${isCur ? "selected" : ""}" data-pick-qari="${q.id}" type="button">
                <div class="action-left">
                  <img src="${q.avatar}" alt="${escapeHtml(q.name)}" class="action-qari-thumb" loading="lazy" />
                  <div class="action-text-wrap">
                    <div class="action-main-lbl">${escapeHtml(q.name)}</div>
                    <div class="action-sub-lbl">${escapeHtml(q.origin)}</div>
                  </div>
                </div>
                <span style="color:#93c5fd;">${isCur ? ICONS.check : ""}</span>
              </button>
            `;
          }).join("")}
        </div>
      `);
      document.querySelectorAll("[data-pick-qari]").forEach((b) => {
        b.onclick = () => {
          closeModal();
          playSurah(state.currentSurah, b.dataset.pickQari, false);
          showToast(`Beralih ke ${getQari(b.dataset.pickQari).shortName}`);
        };
      });
    };

    document.getElementById("actAddToPlaylist").onclick = () => {
      if (state.customPlaylists.length === 0) {
        showCreatePlaylistModal(surah.n);
        return;
      }
      openModal(`
        <div class="modal-header-bar">
          <div>
            <h3 class="modal-title">Simpan ke Koleksi Saya</h3>
            <p class="modal-sub">Pilih daftar putar tujuan</p>
          </div>
          <button class="lg-orb-btn xs-orb lg-pressable" data-close-modal type="button" aria-label="Tutup">${ICONS.close}</button>
        </div>
        <div class="modal-scroll-list">
          ${state.customPlaylists.map((pl) => `
            <button class="action-menu-btn lg-pressable" data-add-pl="${pl.id}" type="button">
              <div class="action-left">
                <span class="lg-mini-orb">${ICONS.music}</span>
                <div class="action-text-wrap">
                  <div class="action-main-lbl">${escapeHtml(pl.title)}</div>
                  <div class="action-sub-lbl">${pl.surahs.length} surah tersimpan</div>
                </div>
              </div>
              <span class="lg-mini-orb">${ICONS.plus}</span>
            </button>
          `).join("")}
          <button class="lg-btn lg-btn-luminous lg-pressable" style="width:100%;margin-top:4px;" id="btnNewPlInline" type="button">
            <span>+ Buat Daftar Putar Baru</span>
          </button>
        </div>
      `);
      document.querySelectorAll("[data-add-pl]").forEach((b) => {
        b.onclick = () => {
          const target = state.customPlaylists.find((p) => p.id === b.dataset.addPl);
          if (target && !target.surahs.includes(surah.n)) {
            target.surahs.push(surah.n);
            saveState();
            renderPlaylistsTab();
          }
          closeModal();
          showToast(`Ditambahkan ke ${target.title}`);
        };
      });
      document.getElementById("btnNewPlInline").onclick = () => showCreatePlaylistModal(surah.n);
    };
  }

  function showCreatePlaylistModal(initialSurahNum) {
    openModal(`
      <div class="modal-header-bar">
        <div>
          <h3 class="modal-title">Buat Daftar Putar Baru</h3>
          <p class="modal-sub">Susun surah favorit sesuai waktu tilawah Anda</p>
        </div>
        <button class="lg-orb-btn xs-orb lg-pressable" data-close-modal type="button" aria-label="Tutup">${ICONS.close}</button>
      </div>
      <input type="text" id="newPlaylistNameInput" class="modal-input" placeholder="Contoh: Murajaah Subuh" maxlength="40" />
      <div style="display:flex;gap:10px;">
        <button class="lg-btn lg-pressable" style="flex:1;" data-close-modal type="button">Batal</button>
        <button class="lg-btn lg-btn-luminous lg-pressable" style="flex:1;" id="btnSavePl" type="button">Simpan</button>
      </div>
    `);
    const inp = document.getElementById("newPlaylistNameInput");
    setTimeout(() => inp.focus(), 60);
    document.getElementById("btnSavePl").onclick = () => {
      const name = inp.value.trim();
      if (!name) {
        showToast("Masukkan nama daftar putar");
        return;
      }
      state.customPlaylists.unshift({
        id: "pl_" + Date.now(),
        title: name,
        surahs: initialSurahNum ? [initialSurahNum] : [state.currentSurah || 67]
      });
      saveState();
      renderPlaylistsTab();
      closeModal();
      showToast(`Daftar putar "${name}" dibuat`);
    };
  }

  // ==================== ELASTIC LIQUID GLASS TAB NAVIGATION ====================
  let currentTabIndex = 0;
  let gliderResetTimer = null;

  function switchTab(tabId) {
    const tabOrder = ["beranda", "qari", "playlist", "settings", "search"];
    const nextIdx = Math.max(0, tabOrder.indexOf(tabId));
    const glider = document.getElementById("navLiquidGlider");

    if (glider) {
      const dist = Math.abs(nextIdx - currentTabIndex);
      glider.style.setProperty("--nav-idx", nextIdx);
      if (dist > 0) {
        glider.style.setProperty("--glider-scale-x", "1.1");
        glider.style.setProperty("--glider-scale-y", "0.94");
        clearTimeout(gliderResetTimer);
        gliderResetTimer = setTimeout(() => {
          glider.style.setProperty("--glider-scale-x", "1");
          glider.style.setProperty("--glider-scale-y", "1");
        }, 200);
      }
      currentTabIndex = nextIdx;
    }

    document.querySelectorAll(".nav-item").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === tabId);
    });

    const viewMap = {
      beranda: "view-beranda",
      qari: "view-qari",
      playlist: "view-playlist",
      settings: "view-settings",
      search: "view-search"
    };
    Object.entries(viewMap).forEach(([k, v]) => {
      const el = document.getElementById(v);
      if (el) el.classList.toggle("active", k === tabId);
    });
    document.getElementById("viewsContainer").scrollTop = 0;

    document.getElementById("detailSheet").classList.remove("open");
    syncStageDepth();
  }

  function initSettingsControls() {
    // Sync initial picker labels
    const curAmb = AMBIENT_MODES.find((m) => m.id === state.ambientMode) || AMBIENT_MODES[0];
    document.getElementById("lblAmbientSetting").textContent = curAmb.label;

    const curTheme = THEMES.find((t) => t.id === state.themeId) || THEMES[0];
    document.getElementById("lblThemeSetting").textContent = curTheme.name;

    const curSize = ARAB_SIZE_OPTIONS.find((s) => s.id === state.arabFontSize) || ARAB_SIZE_OPTIONS[1];
    document.getElementById("lblArabSize").textContent = curSize.label;

    document.getElementById("btnPickAmbientSetting").addEventListener("click", () => {
      openLiquidPicker(
        "Suara Alam Latar",
        "Pilih suasana pendamping tilawah",
        AMBIENT_MODES.map((m) => ({
          id: m.id,
          label: m.label,
          desc: m.desc,
          iconSvg: AMBIENT_SVGS[m.id]
        })),
        state.ambientMode,
        (val) => setAmbientMode(val, true)
      );
    });

    document.getElementById("btnPickSleepSetting").addEventListener("click", () => {
      openLiquidPicker(
        "Pengatur Waktu Tidur",
        "Hentikan tilawah & suara alam secara otomatis",
        SLEEP_OPTIONS,
        String(sleepSelectedMins),
        (val) => setSleepTimer(Number(val))
      );
    });

    document.getElementById("btnPickThemeSetting").addEventListener("click", () => {
      openLiquidPicker(
        "Tema Latar Pemutar",
        "Pilih pemandangan layar putar penuh",
        THEMES.map((t) => ({ id: t.id, label: t.name, desc: "Latar atmosferik kualitas tinggi" })),
        state.themeId,
        (val) => {
          state.themeId = val;
          saveState();
          applyPlayerTheme();
          showToast("Tema latar diperbarui");
        }
      );
    });

    document.getElementById("btnPickArabSize").addEventListener("click", () => {
      openLiquidPicker(
        "Ukuran Huruf Arab",
        "Sesuaikan tampilan teks mushaf (ق)",
        ARAB_SIZE_OPTIONS,
        state.arabFontSize || "28px",
        (val) => {
          state.arabFontSize = val;
          const found = ARAB_SIZE_OPTIONS.find((x) => x.id === val) || ARAB_SIZE_OPTIONS[1];
          document.getElementById("lblArabSize").textContent = found.label;
          saveState();
          if (activeNpPanel === "mushaf") renderMushafForCurrentSurah();
          showToast(`Ukuran huruf Arab: ${found.label}`);
        }
      );
    });

    const autoNextEl = document.getElementById("toggleAutoNext");
    autoNextEl.checked = !!state.autoNext;
    autoNextEl.addEventListener("change", (e) => {
      state.autoNext = e.target.checked;
      saveState();
    });

    const transEl = document.getElementById("toggleShowTranslation");
    transEl.checked = !!state.showTranslation;
    transEl.addEventListener("change", (e) => {
      state.showTranslation = e.target.checked;
      saveState();
      if (activeNpPanel === "mushaf") renderMushafForCurrentSurah();
    });

    const latinEl = document.getElementById("toggleShowLatin");
    latinEl.checked = !!state.showLatin;
    latinEl.addEventListener("change", (e) => {
      state.showLatin = e.target.checked;
      saveState();
      if (activeNpPanel === "mushaf") renderMushafForCurrentSurah();
    });
  }

  function initLiquidPointerPhysics() {
    document.addEventListener("pointerdown", (e) => {
      const target = e.target.closest(".lg-pressable");
      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty("--rx", `${e.clientX - rect.left}px`);
      target.style.setProperty("--ry", `${e.clientY - rect.top}px`);
    }, { passive: true });

    document.addEventListener("pointermove", (e) => {
      const target = e.target.closest(".lg-pressable");
      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty("--rx", `${e.clientX - rect.left}px`);
      target.style.setProperty("--ry", `${e.clientY - rect.top}px`);
    }, { passive: true });

    const npSheet = document.getElementById("nowPlayingSheet");
    const grabber = document.getElementById("btnMinimizePlayer");
    let dragStartY = 0;
    let dragging = false;

    grabber.addEventListener("touchstart", (e) => {
      dragStartY = e.touches[0].clientY;
      dragging = true;
      npSheet.style.transition = "none";
    }, { passive: true });

    grabber.addEventListener("touchmove", (e) => {
      if (!dragging) return;
      const dy = Math.max(0, e.touches[0].clientY - dragStartY);
      npSheet.style.transform = `translate3d(0, ${dy}px, 0)`;
    }, { passive: true });

    grabber.addEventListener("touchend", (e) => {
      if (!dragging) return;
      dragging = false;
      npSheet.style.transition = "";
      const dy = e.changedTouches[0].clientY - dragStartY;
      if (dy > 65) {
        closeNowPlaying();
      } else {
        npSheet.style.transform = "";
      }
    }, { passive: true });
  }

  function wireEvents() {
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.querySelectorAll("[data-goto-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.gotoTab === "cari" ? "search" : btn.dataset.gotoTab;
        switchTab(target);
      });
    });

    document.getElementById("btnStats").addEventListener("click", showStatsModal);
    document.getElementById("btnExploreQariBanner").addEventListener("click", () => switchTab("qari"));
    document.getElementById("btnRecentAvatar").addEventListener("click", () => openQariDetail(state.currentQariId));
    document.getElementById("btnResumePlay").addEventListener("click", () => {
      openNowPlaying();
      if (audio.paused) audio.play().catch(() => {});
    });

    document.getElementById("qariSearchInput").addEventListener("input", (e) => renderAllQarisList(e.target.value));
    document.getElementById("btnPopularQariCard").addEventListener("click", () => openQariDetail("dosari"));
    document.getElementById("btnRandomQari").addEventListener("click", () => {
      const randomQari = QARIS[Math.floor(Math.random() * QARIS.length)];
      const picks = [1, 18, 19, 36, 55, 56, 67, 78, 87, 93];
      const randomSurah = picks[Math.floor(Math.random() * picks.length)];
      playSurah(randomSurah, randomQari.id, true);
      showToast(`Qari Acak: ${randomQari.shortName}`);
    });
    document.getElementById("btnSeeAllFavQari").addEventListener("click", () => {
      document.getElementById("allQariSectionTitle").scrollIntoView({ behavior: "smooth" });
    });
    document.getElementById("btnSeeAllNewQari").addEventListener("click", () => {
      document.getElementById("allQariSectionTitle").scrollIntoView({ behavior: "smooth" });
    });

    document.getElementById("btnOpenSavedSurahs").addEventListener("click", () => {
      openPlaylistDetail("Surah Disukai", "Daftar surah favorit Anda", state.favSurahs, state.currentQariId);
    });
    document.getElementById("btnNewPlaylist").addEventListener("click", () => showCreatePlaylistModal());

    document.getElementById("globalSearchInput").addEventListener("input", renderGlobalSearch);
    document.querySelectorAll("#searchFilterChips .lg-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        currentSearchFilter = chip.dataset.filter;
        document.querySelectorAll("#searchFilterChips .lg-chip").forEach((c) => c.classList.toggle("active", c === chip));
        renderGlobalSearch();
      });
    });

    document.getElementById("miniPlayerOpenArea").addEventListener("click", openNowPlaying);
    document.getElementById("miniPlayBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      togglePlayPause();
    });
    document.getElementById("miniNextBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      playNextSurah();
    });

    document.getElementById("btnMinimizePlayer").addEventListener("click", closeNowPlaying);
    document.getElementById("btnAmbientPill").addEventListener("click", () => {
      setAmbientMode(state.ambientMode === "off" ? "rain" : "off", true);
    });
    document.getElementById("btnPlayerThemeQuick").addEventListener("click", () => toggleNpPanel("sleep"));

    document.querySelectorAll("[data-close-np-panel]").forEach((btn) => {
      btn.addEventListener("click", () => toggleNpPanel(activeNpPanel));
    });

    document.getElementById("btnMainPlay").addEventListener("click", togglePlayPause);
    document.getElementById("btnPrevSurah").addEventListener("click", playPrevSurah);
    document.getElementById("btnNextSurah").addEventListener("click", playNextSurah);

    document.getElementById("btnPlaybackSpeed").addEventListener("click", () => {
      const rates = [0.75, 1, 1.25, 1.5, 2];
      const next = rates[(rates.indexOf(state.playbackRate) + 1) % rates.length] || 1;
      state.playbackRate = next;
      audio.playbackRate = next;
      saveState();
      document.getElementById("btnPlaybackSpeed").textContent = `${next}x`;
      showToast(`Kecepatan putar ${next}x`);
    });

    document.getElementById("btnBookmarkSurah").addEventListener("click", () => {
      const n = state.currentSurah;
      const idx = state.favSurahs.indexOf(n);
      if (idx >= 0) {
        state.favSurahs.splice(idx, 1);
        showToast("Dihapus dari Surah Disukai");
      } else {
        state.favSurahs.unshift(n);
        showToast("Disimpan ke Surah Disukai");
      }
      saveState();
      updateAllPlayerUI();
      renderPlaylistsTab();
    });

    document.getElementById("btnShareTrack").addEventListener("click", async () => {
      const surah = getSurah(state.currentSurah);
      const qari = getQari(state.currentQariId);
      const text = `Mendengarkan QS. ${surah.latin} (${surah.ar}) oleh ${qari.name} gratis di TilawahKu`;
      if (navigator.share) {
        try {
          await navigator.share({ title: "TilawahKu Gratis", text, url: window.location.href });
          return;
        } catch (_) {}
      }
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).catch(() => {});
      }
      showToast("Info surah disalin ke papan klip");
    });

    document.getElementById("btnMoreActions").addEventListener("click", showMoreActionsModal);

    const seekEl = document.getElementById("npSeekSlider");
    seekEl.addEventListener("input", () => {
      isSeeking = true;
      updateRangeFill(seekEl);
      const dur = audio.duration || 0;
      if (dur > 0) {
        const preview = (Number(seekEl.value) / 1000) * dur;
        document.getElementById("npTimeCurrent").textContent = formatTime(preview);
        document.getElementById("npTimeRemaining").textContent = `-${formatTime(Math.max(0, dur - preview))}`;
      }
    });
    seekEl.addEventListener("change", () => {
      const dur = audio.duration || 0;
      if (dur > 0) {
        audio.currentTime = (Number(seekEl.value) / 1000) * dur;
      }
      updateRangeFill(seekEl);
      isSeeking = false;
    });

    document.querySelectorAll(".np-foot-btn").forEach((btn) => {
      btn.addEventListener("click", () => toggleNpPanel(btn.dataset.panel));
    });

    document.getElementById("npQueueSearchInput").addEventListener("input", renderNpQueueList);
    document.getElementById("btnShuffle").addEventListener("click", () => {
      state.shuffle = !state.shuffle;
      saveState();
      updateAllPlayerUI();
      showToast(state.shuffle ? "Mode acak aktif" : "Mode acak dimatikan");
    });
    document.getElementById("btnRepeat").addEventListener("click", () => {
      state.repeatOne = !state.repeatOne;
      saveState();
      updateAllPlayerUI();
      showToast(state.repeatOne ? "Ulangi surah ini aktif" : "Ulangi surah dimatikan");
    });

    document.getElementById("btnToggleTransQuick").addEventListener("click", () => {
      state.showTranslation = !state.showTranslation;
      document.getElementById("toggleShowTranslation").checked = state.showTranslation;
      saveState();
      renderMushafForCurrentSurah();
    });

    document.getElementById("qariVolSlider").addEventListener("input", (e) => {
      state.qariVolume = Number(e.target.value) / 100;
      audio.volume = state.qariVolume;
      updateRangeFill(e.target);
      document.getElementById("qariVolValue").textContent = `${e.target.value}%`;
      saveState();
    });
    document.getElementById("ambientVolSlider").addEventListener("input", (e) => {
      state.ambientVolume = Number(e.target.value) / 100;
      AmbientEngine.setVolume(state.ambientVolume);
      updateRangeFill(e.target);
      document.getElementById("ambientVolValue").textContent = `${e.target.value}%`;
      saveState();
    });

    document.querySelectorAll("#sleepChipsRow [data-sleep]").forEach((btn) => {
      btn.addEventListener("click", () => setSleepTimer(Number(btn.dataset.sleep)));
    });

    document.getElementById("btnCloseDetailSheet").addEventListener("click", () => {
      document.getElementById("detailSheet").classList.remove("open");
      syncStageDepth();
    });
    document.getElementById("btnCloseStorySheet").addEventListener("click", () => {
      stopStorySpeech();
      document.getElementById("storySheet").classList.remove("open");
      syncStageDepth();
    });
    document.getElementById("modalBackdrop").addEventListener("click", (e) => {
      if (e.target.id === "modalBackdrop") closeModal();
    });
  }

  function init() {
    // Initialize top-left ambient pill icon immediately
    document.getElementById("ambientPillIcon").innerHTML = AMBIENT_SVGS.rain;
    if (state.ambientMode !== "off") {
      const m = AMBIENT_MODES.find((x) => x.id === state.ambientMode) || AMBIENT_MODES[1];
      document.getElementById("btnAmbientPill").classList.add("active-ambient");
      document.getElementById("ambientPillIcon").innerHTML = AMBIENT_SVGS[state.ambientMode] || AMBIENT_SVGS.rain;
      document.getElementById("ambientPillLabel").textContent = m.pillLabel;
    }

    renderStoriesCarousel();
    renderQariCircles();
    renderQuickSurahs();
    renderAllQarisList("");
    renderPlaylistsTab();
    renderGlobalSearch();
    initSettingsControls();
    applyPlayerTheme();
    wireEvents();
    initLiquidPointerPhysics();

    updateRangeFill(document.getElementById("npSeekSlider"));
    updateRangeFill(document.getElementById("qariVolSlider"));
    updateRangeFill(document.getElementById("ambientVolSlider"));

    loadCurrentTrack(false);

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("sw.js").then((reg) => reg.update()).catch(() => {});
    }
  }

  init();
})();
