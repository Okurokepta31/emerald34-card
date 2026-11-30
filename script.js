(() => {
  "use strict";

  const tracks = [
    {
      artist: "Mayanari",
      title: "I Should Kill Myself",
      src: "assets/background.mp3",
      theme: "mayanari",
      themeColor: "#050807",
      color: [104, 245, 168],
      mode: "network",
      speed: 0.82
    },
    {
      artist: "Deadflowers",
      title: "Wherever You Are I Miss You",
      src: "assets/deadflowers-wherever-you-are-i-miss-you.mp3",
      theme: "deadflowers",
      themeColor: "#070305",
      color: [255, 104, 145],
      mode: "petals",
      speed: 0.68
    },
    {
      artist: "Mabisyo",
      title: "The Breeze Freezes My Ideas",
      src: "assets/mabisyo-the-breeze-freezes-my-ideas.mp3",
      theme: "mabisyo",
      themeColor: "#02070a",
      color: [112, 222, 255],
      mode: "frost",
      speed: 0.58
    },
    {
      artist: "Sintecta",
      title: "Becoming",
      src: "assets/sintecta-becoming.mp3",
      theme: "becoming",
      themeColor: "#080502",
      color: [255, 183, 82],
      mode: "pulse",
      speed: 1.28
    },
    {
      artist: "TV Girl",
      title: "Taking What's Not Yours",
      src: "assets/tv-girl-taking-whats-not-yours.mp3",
      theme: "tv-girl",
      themeColor: "#080411",
      color: [182, 145, 255],
      mode: "network",
      speed: 0.94
    },
    {
      artist: "Panchiko & Mei Semones",
      title: "One Car Hits Another",
      src: "assets/panchiko-one-car-hits-another.mp3",
      theme: "one-car-hits-another",
      themeColor: "#020907",
      color: [73, 228, 206],
      mode: "network",
      speed: 0.74
    },
    {
      artist: "Panchiko",
      title: "Portraits",
      src: "assets/panchiko-portraits.mp3",
      theme: "portraits",
      themeColor: "#060709",
      color: [188, 200, 219],
      mode: "frost",
      speed: 0.64
    },
    {
      artist: "Макулатура",
      title: "нейт диаз",
      src: "assets/makulatura-neyt-diaz.ogg",
      theme: "neyt-diaz",
      themeColor: "#0b0403",
      color: [255, 98, 84],
      mode: "pulse",
      speed: 1.05
    },
    {
      artist: "Panchiko",
      title: "D E A T H M E T A L",
      src: "assets/panchiko-deathmetal.mp3",
      theme: "deathmetal",
      themeColor: "#050802",
      color: [199, 239, 91],
      mode: "petals",
      speed: 0.62
    },
    {
      artist: "Radiohead",
      title: "Creep",
      src: "assets/radiohead-creep.mp3",
      theme: "creep",
      themeColor: "#04060e",
      color: [118, 151, 255],
      mode: "pulse",
      speed: 0.86
    },
    {
      artist: "Щенки",
      title: "Никаких таблеток",
      src: "assets/shchenki-nikakikh-tabletok.mp3",
      theme: "nikakikh-tabletok",
      themeColor: "#0a0309",
      color: [240, 109, 217],
      mode: "pulse",
      speed: 1.09
    },
    {
      artist: "Найтивыход",
      title: "не теряй меня никогда",
      src: "assets/naytivykhod-ne-teryay-menya-nikogda.mp3",
      theme: "ne-teryay-menya-nikogda",
      themeColor: "#090804",
      color: [232, 210, 147],
      mode: "petals",
      speed: 0.66
    },
    {
      artist: "Найтивыход",
      title: "капилляры",
      src: "assets/naytivykhod-kapillyary.mp3",
      theme: "kapillyary",
      themeColor: "#0b0306",
      color: [248, 76, 88],
      mode: "pulse",
      speed: 1.02
    }
  ];
  const trackCountLabel = String(tracks.length).padStart(2, "0");

  const body = document.body;
  const gate = document.getElementById("gate");
  const gateTrackText = document.getElementById("gateTrackText");
  const enterButton = document.getElementById("enterButton");
  const site = document.getElementById("site");
  const audio = document.getElementById("backgroundMusic");
  const player = document.getElementById("musicPlayer");
  const musicToggle = document.getElementById("musicToggle");
  const musicMute = document.getElementById("musicMute");
  const previousTrack = document.getElementById("previousTrack");
  const nextTrack = document.getElementById("nextTrack");
  const playlistToggle = document.getElementById("playlistToggle");
  const playlistPanel = document.getElementById("playlistPanel");
  const playlistTrackCount = document.getElementById("playlistTrackCount");
  const trackOptions = [...document.querySelectorAll(".track-option")];
  const trackArtist = document.getElementById("trackArtist");
  const trackTitle = document.getElementById("trackTitle");
  const trackCounter = document.getElementById("trackCounter");
  const visualizerBars = [...document.querySelectorAll("#musicVisualizer i")];
  const progress = document.getElementById("musicProgress");
  const currentTime = document.getElementById("currentTime");
  const duration = document.getElementById("duration");
  const copyDiscord = document.getElementById("copyDiscord");
  const toast = document.getElementById("toast");
  const cursorAura = document.getElementById("cursorAura");
  const identityName = document.querySelector(".identity__name");
  const identityCode = document.getElementById("identityCode");
  const identityWord = identityName.querySelector(".identity__word").textContent;
  const defaultIdentityCode = identityCode.textContent;
  const revealedIdentityCode = `R${defaultIdentityCode}`;
  const identityMetrics = document.createElement("canvas").getContext("2d");
  const easterTrigger = document.getElementById("easterTrigger");
  const easterLayer = document.getElementById("easterLayer");
  const easterGalleryTrigger = document.getElementById("easterGalleryTrigger");
  const easterGallery = document.getElementById("easterGallery");
  const easterGalleryGrid = document.getElementById("easterGalleryGrid");
  const easterPeek = document.getElementById("easterPeek");
  const easterPeekAnnouncement = document.getElementById("easterPeekAnnouncement");
  const easterHotspots = document.querySelectorAll("[data-easter-peek]");
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  const favicon = document.querySelector('link[rel="icon"]');
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const easterAssets = [
    { src: "boykisser-main.png", alt: "Бойкиссер с хитрой улыбкой", size: 210, ratio: "1", rotation: -7 },
    { src: "boykisser-tall.png", alt: "Бойкиссер пьёт газировку", size: 155, ratio: "184 / 274", rotation: 6 },
    { src: "boykisser-wave.gif", staticSrc: "boykisser-wave.png", alt: "Пиксельный бойкиссер машет лапой", size: 104, ratio: "1", rotation: -3, pixel: true },
    { src: "boykisser-meme.png", alt: "Бойкиссер с подписью «You like kissing boys, don't you?»", size: 180, ratio: "242 / 307", rotation: 4 },
    { src: "boykisser-blush.png", alt: "Бойкиссер прячет покрасневшую мордочку в лапах", size: 180, ratio: "1", rotation: -5 },
    { src: "boykisser-love.png", alt: "Пиксельный влюблённый бойкиссер", size: 112, ratio: "1", rotation: 7, pixel: true },
    { src: "boykisser-shark.webp", alt: "Бойкиссер обнимает плюшевую акулу", size: 148, ratio: "108 / 128", rotation: -4 },
    { src: "boykisser-gold.png", alt: "Золотой бойкиссер с белыми усами", size: 148, ratio: "1", rotation: 5 },
    { src: "boykisser-pride.png", alt: "Пиксельный бойкиссер в радужных цветах", size: 112, ratio: "1", rotation: -5, pixel: true }
  ];
  const easterPeekAssets = [
    ...easterAssets,
    { src: "boykisser-clear.png", alt: "Бойкиссер с хитрой улыбкой на прозрачном фоне" }
  ];
  const easterSlots = [0, 1, 2, 3];
  const easterTimers = new Map();
  const easterSequence = "boykisser";

  let currentTrackIndex = 0;
  let toastTimer = 0;
  let themeTimer = 0;
  let siteEntered = false;
  let wasMutedByUser = false;
  let isSeeking = false;
  let pendingSeek = null;
  let sourceToken = 0;
  let codeToggleCount = 0;
  let nextEasterIndex = 0;
  let easterPeekAnchor = null;
  let easterPeekTimer = 0;
  let secretBuffer = "";

  const blobSources = new Map();
  const blobRequests = new Map();

  let audioContext = null;
  let analyser = null;
  let mediaSource = null;
  let frequencyData = null;
  let audioGraphUnavailable = false;
  let audioEnergy = 0;
  let bassEnergy = 0;

  audio.volume = 0.48;
  site.inert = true;

  function showToast(message) {
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("is-visible");
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2600);
  }

  function fitIdentityName() {
    const safeWidth = identityName.parentElement.clientWidth - 8;
    if (safeWidth <= 0 || !identityMetrics) return;

    // Measure the longer name offscreen so only one name ever exists in the page.
    const style = getComputedStyle(identityName);
    const fontSize = parseFloat(style.fontSize);
    const referenceSize = 100;
    const tracking = parseFloat(style.letterSpacing) || 0;
    const gap = parseFloat(getComputedStyle(identityCode).marginLeft) || 0;
    identityMetrics.font = `${style.fontWeight} ${referenceSize}px ${style.fontFamily}`;
    identityMetrics.fontKerning = style.fontKerning;
    const measureWidth = identityMetrics.measureText(identityWord).width
      + identityMetrics.measureText(revealedIdentityCode).width
      + (tracking * (identityWord.length + revealedIdentityCode.length) + gap) * referenceSize / fontSize;
    if (measureWidth > 0) {
      identityName.style.setProperty("--identity-fit", `${safeWidth * referenceSize / measureWidth}px`);
    }
  }

  if ("ResizeObserver" in window) {
    const identityResize = new ResizeObserver(fitIdentityName);
    identityResize.observe(identityName.parentElement);
  } else {
    window.addEventListener("resize", fitIdentityName, { passive: true });
  }
  fitIdentityName();
  document.fonts?.ready.then(fitIdentityName);

  function dismissEasterSticker(sticker) {
    window.clearTimeout(easterTimers.get(sticker));
    easterTimers.delete(sticker);
    sticker.classList.add("is-leaving");
    window.setTimeout(() => sticker.remove(), reducedMotion.matches ? 20 : 400);
  }

  function clearEasterEggs() {
    easterTimers.forEach((_, sticker) => dismissEasterSticker(sticker));
  }

  function createEasterImage(asset, alt = "") {
    const image = document.createElement("img");
    image.alt = alt;
    image.draggable = false;
    image.decoding = "async";
    if (asset.pixel) image.className = "easter-image--pixel";

    const folder = "assets/easter-eggs/";
    if (asset.staticSrc) {
      const picture = document.createElement("picture");
      const source = document.createElement("source");
      source.media = "(prefers-reduced-motion: reduce)";
      source.srcset = folder + asset.staticSrc;
      picture.append(source, image);
      image.src = folder + asset.src;
      return picture;
    }

    image.src = folder + asset.src;
    return image;
  }

  function positionEasterPeek() {
    if (!easterPeekAnchor) return;
    const edge = 10;
    const gap = 9;
    const { clientWidth, clientHeight } = document.documentElement;
    const { left, top, right, bottom, width } = easterPeekAnchor.getBoundingClientRect();
    if (bottom <= 0 || top >= clientHeight) {
      hideEasterPeek();
      return;
    }
    if (playlistPanel.contains(easterPeekAnchor)) {
      const panel = playlistPanel.getBoundingClientRect();
      if (bottom <= panel.top || top >= panel.bottom) {
        hideEasterPeek();
        return;
      }
    }

    const { offsetWidth, offsetHeight } = easterPeek;
    const center = left + width / 2;
    const x = Math.max(edge, Math.min(center - offsetWidth / 2, clientWidth - offsetWidth - edge));
    const playerRect = siteEntered ? player.getBoundingClientRect() : null;
    if (playerRect && !player.contains(easterPeekAnchor) && left >= playerRect.left && right <= playerRect.right
        && top >= playerRect.top && bottom <= playerRect.bottom) {
      hideEasterPeek();
      return;
    }

    // Leave the fixed player clear, including when the visualizer is the anchor.
    const overlapsPlayer = playerRect && x < playerRect.right && x + offsetWidth > playerRect.left;
    const lowerEdge = overlapsPlayer ? Math.min(playerRect.top, clientHeight) : clientHeight;
    const aboveEdge = Math.min(top, lowerEdge);
    const roomAbove = aboveEdge - gap - edge;
    const roomBelow = lowerEdge - bottom - gap - edge;
    const preferAbove = easterPeekAnchor.dataset.peekSide === "above";
    const above = (preferAbove ? roomAbove : roomBelow) >= offsetHeight ? preferAbove : roomAbove > roomBelow;
    const y = above ? aboveEdge - gap - offsetHeight : bottom + gap;

    easterPeek.dataset.side = above ? "above" : "below";
    easterPeek.style.left = `${x}px`;
    easterPeek.style.top = `${Math.max(edge, Math.min(y, lowerEdge - offsetHeight - edge))}px`;
    easterPeek.style.setProperty("--peek-pin", `${Math.max(9, Math.min(center - x, offsetWidth - 9))}px`);
  }

  function hideEasterPeek() {
    if (!easterPeekAnchor) return false;
    window.clearTimeout(easterPeekTimer);
    easterPeekAnchor.setAttribute("aria-expanded", "false");
    easterPeekAnchor = null;
    easterPeek.hidden = true;
    easterPeek.replaceChildren();
    easterPeekAnnouncement.textContent = "";
    return true;
  }

  function toggleEasterPeek(anchor) {
    if (easterGallery.open || anchor.closest("[inert]")) return;
    const alreadyOpen = easterPeekAnchor === anchor;
    hideEasterPeek();
    if (alreadyOpen) return;

    const asset = easterPeekAssets.find(item => item.src === anchor.dataset.easterPeek);
    if (!asset) return;
    easterPeekAnchor = anchor;
    easterPeek.append(createEasterImage(asset));
    easterPeek.hidden = false;
    anchor.setAttribute("aria-expanded", "true");
    positionEasterPeek();
    if (easterPeek.hidden) return;
    easterPeekAnnouncement.textContent = `Пасхалка: ${asset.alt}`;
    easterPeekTimer = window.setTimeout(hideEasterPeek, 7200);
  }

  function spawnEasterEgg() {
    if (!siteEntered || easterGallery.open) return;
    const asset = easterAssets[nextEasterIndex];
    nextEasterIndex = (nextEasterIndex + 1) % easterAssets.length;
    const occupied = new Set([...easterTimers.keys()].map(sticker => Number(sticker.dataset.slot)));
    let slot = easterSlots.find(position => !occupied.has(position));
    if (slot === undefined) {
      const oldest = easterTimers.keys().next().value;
      slot = Number(oldest.dataset.slot);
      dismissEasterSticker(oldest);
    }

    const sticker = document.createElement("div");
    sticker.className = "easter-sticker";
    sticker.dataset.slot = String(slot);
    sticker.style.setProperty("--sticker-size", `${asset.size}px`);
    sticker.style.setProperty("--sticker-ratio", asset.ratio);
    sticker.style.setProperty("--sticker-rotation", `${asset.rotation}deg`);

    sticker.appendChild(createEasterImage(asset));
    easterLayer.appendChild(sticker);

    easterTimers.set(sticker, window.setTimeout(() => dismissEasterSticker(sticker), 8200));
    sticker.addEventListener("click", () => dismissEasterSticker(sticker), { once: true });
  }

  function openEasterGallery() {
    if (!siteEntered || easterGallery.open) return;
    hideEasterPeek();
    clearEasterEggs();
    if (!easterGalleryGrid.firstElementChild) {
      easterGalleryGrid.append(...easterAssets.map(asset => {
        const tile = document.createElement("div");
        tile.className = "easter-gallery__tile";
        tile.appendChild(createEasterImage(asset, asset.alt));
        return tile;
      }));
    }
    easterGallery.scrollTop = 0;
    easterGallery.showModal();
  }

  function formatTime(value) {
    if (!Number.isFinite(value) || value < 0) return "0:00";
    const minutes = Math.floor(value / 60);
    const seconds = Math.floor(value % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;
  }

  function setProgressVisual(percent, previewTime = audio.currentTime) {
    const safePercent = Math.max(0, Math.min(100, Number(percent) || 0));
    progress.value = safePercent;
    progress.style.setProperty("--progress", `${safePercent}%`);
    currentTime.textContent = formatTime(previewTime);
    progress.setAttribute(
      "aria-valuetext",
      `${formatTime(previewTime)} из ${formatTime(audio.duration)}`
    );
  }

  function syncProgressFromAudio() {
    if (isSeeking) return;
    const percent = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
    setProgressVisual(percent, audio.currentTime);
    duration.textContent = formatTime(audio.duration);
  }

  function previewSeek() {
    if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
    const target = (Number(progress.value) / 100) * audio.duration;
    setProgressVisual(progress.value, target);
  }

  function commitSeek() {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      const target = (Number(progress.value) / 100) * audio.duration;
      const safeTarget = Math.max(0, Math.min(audio.duration, target));
      const seekableEnd = audio.seekable.length ? audio.seekable.end(audio.seekable.length - 1) : 0;

      if (seekableEnd + 0.25 >= safeTarget) {
        pendingSeek = null;
        audio.currentTime = safeTarget;
        setProgressVisual(progress.value, safeTarget);
      } else {
        pendingSeek = {
          index: currentTrackIndex,
          time: safeTarget,
          resume: !audio.paused
        };
        player.classList.add("is-preparing-seek");
        setProgressVisual(progress.value, safeTarget);
        primeTrackSource(currentTrackIndex, true).then((blobUrl) => {
          if (blobUrl || !pendingSeek || pendingSeek.index !== currentTrackIndex) return;
          pendingSeek = null;
          isSeeking = false;
          player.classList.remove("is-preparing-seek");
          syncProgressFromAudio();
          showToast("Перемотка недоступна для этого источника");
        });
        return;
      }
    }
    isSeeking = false;
  }

  function syncPlayer() {
    const playing = !audio.paused && !audio.ended;
    player.classList.toggle("is-playing", playing);
    player.classList.toggle("is-muted", audio.muted || audio.volume === 0);
    musicToggle.setAttribute("aria-label", playing ? "Поставить музыку на паузу" : "Воспроизвести музыку");
    musicMute.setAttribute("aria-label", audio.muted ? "Включить звук" : "Выключить звук");
  }

  function upgradeCurrentSource(index, blobUrl) {
    if (currentTrackIndex !== index || audio.currentSrc === blobUrl) return;

    const queuedSeek = pendingSeek?.index === index ? pendingSeek : null;
    const restorePosition = queuedSeek?.time ?? (Number.isFinite(audio.currentTime) ? audio.currentTime : 0);
    const shouldResume = queuedSeek?.resume ?? (!audio.paused && siteEntered);
    const token = ++sourceToken;

    audio.src = blobUrl;
    audio.dataset.trackIndex = String(index);
    audio.load();

    const restore = () => {
      if (token !== sourceToken || currentTrackIndex !== index) return;
      const safePosition = Math.min(restorePosition, Math.max(0, audio.duration - 0.05));
      if (safePosition > 0) audio.currentTime = safePosition;
      if (queuedSeek && pendingSeek?.index === index) pendingSeek = null;
      isSeeking = false;
      player.classList.remove("is-preparing-seek");
      const percent = audio.duration ? (safePosition / audio.duration) * 100 : 0;
      setProgressVisual(percent, safePosition);
      if (shouldResume) playAudio(false);
    };

    if (audio.readyState >= 1) restore();
    else audio.addEventListener("loadedmetadata", restore, { once: true });
  }

  function primeTrackSource(index, upgradeWhenReady = false) {
    if (window.location.protocol === "file:") return Promise.resolve(null);
    if (blobSources.has(index)) {
      const blobUrl = blobSources.get(index);
      if (upgradeWhenReady) upgradeCurrentSource(index, blobUrl);
      return Promise.resolve(blobUrl);
    }
    if (blobRequests.has(index)) {
      const pending = blobRequests.get(index);
      if (!upgradeWhenReady) return pending;
      return pending.then((blobUrl) => {
        if (blobUrl && currentTrackIndex === index) upgradeCurrentSource(index, blobUrl);
        return blobUrl;
      });
    }

    const request = fetch(tracks[index].src, { cache: "force-cache" })
      .then((response) => {
        if (!response.ok) throw new Error(`Audio request failed: ${response.status}`);
        return response.blob();
      })
      .then((blob) => {
        const blobUrl = URL.createObjectURL(blob);
        blobSources.set(index, blobUrl);
        if (upgradeWhenReady && currentTrackIndex === index) upgradeCurrentSource(index, blobUrl);
        return blobUrl;
      })
      .catch(() => null)
      .finally(() => blobRequests.delete(index));

    blobRequests.set(index, request);
    return request;
  }

  async function prefetchPlaylist() {
    for (let index = 0; index < tracks.length; index += 1) {
      if (index !== currentTrackIndex) await primeTrackSource(index, false);
    }
  }

  function initializeAudioGraph() {
    if (audioContext || audioGraphUnavailable) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      audioGraphUnavailable = true;
      return;
    }

    try {
      audioContext = new AudioContextClass();
      analyser = audioContext.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.82;
      frequencyData = new Uint8Array(analyser.frequencyBinCount);
      mediaSource = audioContext.createMediaElementSource(audio);
      mediaSource.connect(analyser);
      analyser.connect(audioContext.destination);
    } catch (error) {
      audioGraphUnavailable = true;
      analyser = null;
      frequencyData = null;
    }
  }

  async function resumeAudioGraph() {
    initializeAudioGraph();
    if (audioContext?.state === "suspended") {
      try {
        await audioContext.resume();
      } catch (error) {
        // Native audio playback still works when the visual analyser is unavailable.
      }
    }
  }

  async function playAudio(showError = true) {
    await resumeAudioGraph();
    try {
      await audio.play();
      syncPlayer();
      return true;
    } catch (error) {
      syncPlayer();
      if (showError) showToast("Браузер заблокировал звук — нажмите Play");
      return false;
    }
  }

  function setPlaylistOpen(open) {
    if (!open && easterPeekAnchor && playlistPanel.contains(easterPeekAnchor)) hideEasterPeek();
    player.classList.toggle("is-playlist-open", open);
    playlistToggle.setAttribute("aria-expanded", String(open));
    playlistToggle.setAttribute(
      "aria-label",
      `${trackCounter.textContent} — ${open ? "закрыть плейлист" : "открыть плейлист"}`
    );
    playlistPanel.setAttribute("aria-hidden", String(!open));
    playlistPanel.inert = !open;
  }

  function updateMediaSession(track) {
    if (!("mediaSession" in navigator) || !("MediaMetadata" in window)) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: track.title,
        artist: track.artist,
        album: "Emerald34 // Private playlist"
      });
    } catch (error) {
      // Media Session is an enhancement and may be restricted in private mode.
    }
  }

  function applyTheme(track, animate = true) {
    document.documentElement.dataset.theme = track.theme;
    themeColorMeta?.setAttribute("content", track.themeColor);

    if (favicon) {
      const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
        <rect width="64" height="64" rx="12" fill="${track.themeColor}"/>
        <path d="M15 14h35v9H25v5h20v8H25v5h25v9H15z" fill="rgb(${track.color.join(", ")})"/>
      </svg>`;
      favicon.href = `data:image/svg+xml,${encodeURIComponent(icon)}`;
    }

    if (animate && siteEntered && !reducedMotion.matches) {
      window.clearTimeout(themeTimer);
      body.classList.remove("is-theme-changing");
      void body.offsetWidth;
      body.classList.add("is-theme-changing");
      themeTimer = window.setTimeout(() => body.classList.remove("is-theme-changing"), 900);
    }
  }

  function renderTrack(track, index) {
    trackArtist.textContent = track.artist;
    trackTitle.textContent = track.title;
    trackCounter.textContent = `${String(index + 1).padStart(2, "0")}/${trackCountLabel}`;
    player.setAttribute("aria-label", `Музыкальный плеер: ${track.artist} — ${track.title}`);

    trackOptions.forEach((option, optionIndex) => {
      const active = optionIndex === index;
      option.classList.toggle("is-active", active);
      if (active) option.setAttribute("aria-current", "true");
      else option.removeAttribute("aria-current");
    });

    updateMediaSession(track);
  }

  function switchTrack(index, { play = true, announce = true, initial = false } = {}) {
    const normalizedIndex = (index + tracks.length) % tracks.length;
    const track = tracks[normalizedIndex];
    currentTrackIndex = normalizedIndex;

    applyTheme(track, !initial);
    renderTrack(track, normalizedIndex);
    setPlaylistOpen(false);

    if (!initial) {
      sourceToken += 1;
      isSeeking = false;
      pendingSeek = null;
      player.classList.remove("is-preparing-seek");
      setProgressVisual(0, 0);
      duration.textContent = "0:00";
      audio.src = blobSources.get(normalizedIndex) || track.src;
      audio.dataset.trackIndex = String(normalizedIndex);
      audio.load();
      restartSignalField();
      if (play) playAudio();
      if (announce) showToast(`${track.artist} — ${track.title}`);
      if (!blobSources.has(normalizedIndex)) primeTrackSource(normalizedIndex, true);
    }
  }

  function enterSite() {
    if (siteEntered) return;
    hideEasterPeek();
    siteEntered = true;
    enterButton.disabled = true;
    gate.inert = true;

    initializeAudioGraph();
    playAudio(false);
    prefetchPlaylist();
    gate.classList.add("is-leaving");
    body.classList.add("is-ready");
    body.classList.remove("is-locked");
    site.setAttribute("aria-hidden", "false");
    site.inert = false;

    window.setTimeout(() => {
      gate.hidden = true;
    }, reducedMotion.matches ? 20 : 760);
  }

  enterButton.addEventListener("click", enterSite);

  gate.addEventListener("keydown", (event) => {
    if ((event.key === "Enter" || event.key === " ") && event.target === gate) {
      event.preventDefault();
      enterSite();
    }
  });

  identityCode.addEventListener("click", () => {
    const revealed = identityCode.getAttribute("aria-pressed") === "false";
    identityCode.textContent = revealed ? revealedIdentityCode : defaultIdentityCode;
    identityName.setAttribute("aria-label", revealed ? "EmeraldR34" : "Emerald34");
    identityCode.setAttribute("aria-pressed", String(revealed));

    codeToggleCount += 1;
    if (codeToggleCount % 7 === 0) spawnEasterEgg();
  });

  easterTrigger.addEventListener("click", () => {
    spawnEasterEgg();
  });

  easterGalleryTrigger.addEventListener("click", openEasterGallery);

  easterHotspots.forEach(button => {
    button.addEventListener("click", () => toggleEasterPeek(button));
  });

  function dismissEasterPeekOutside(event) {
    if (easterPeekAnchor && !easterPeekAnchor.contains(event.target)) hideEasterPeek();
  }

  document.addEventListener("focusin", dismissEasterPeekOutside);
  document.addEventListener("scroll", positionEasterPeek, { capture: true, passive: true });
  window.addEventListener("resize", positionEasterPeek, { passive: true });
  site.addEventListener("transitionend", (event) => {
    if ((event.target === site && event.propertyName === "filter")
        || ((event.target === player || event.target === playlistPanel) && event.propertyName === "transform")) {
      positionEasterPeek();
    }
  });

  easterGallery.addEventListener("click", (event) => {
    if (event.target !== easterGallery) return;
    const { left, top, right, bottom } = easterGallery.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) easterGallery.close();
  });

  musicToggle.addEventListener("click", () => {
    if (audio.paused) playAudio();
    else audio.pause();
  });

  musicMute.addEventListener("click", () => {
    audio.muted = !audio.muted;
    wasMutedByUser = audio.muted;
    syncPlayer();
  });

  previousTrack.addEventListener("click", () => {
    if (audio.currentTime > 4) {
      audio.currentTime = 0;
      syncProgressFromAudio();
      return;
    }
    switchTrack(currentTrackIndex - 1, { play: true });
  });

  nextTrack.addEventListener("click", () => {
    switchTrack(currentTrackIndex + 1, { play: true });
  });

  playlistToggle.addEventListener("click", () => {
    setPlaylistOpen(!player.classList.contains("is-playlist-open"));
  });

  trackOptions.forEach((option) => {
    option.addEventListener("click", () => {
      const index = Number(option.dataset.track);
      if (index === currentTrackIndex) {
        setPlaylistOpen(false);
        if (audio.paused) playAudio();
        return;
      }
      switchTrack(index, { play: true });
    });
  });

  document.addEventListener("pointerdown", (event) => {
    dismissEasterPeekOutside(event);
    if (!player.classList.contains("is-playlist-open")) return;
    if (!player.contains(event.target)) setPlaylistOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (easterGallery.open) return;
    if (event.key === "Escape") {
      if (hideEasterPeek() || !siteEntered) return;
      setPlaylistOpen(false);
      clearEasterEggs();
      secretBuffer = "";
      return;
    }

    if (!siteEntered) return;

    if (event.target instanceof HTMLElement && event.target.closest("input, textarea, select, [contenteditable]")) return;
    if (event.repeat || event.isComposing || event.ctrlKey || event.metaKey || event.altKey || event.key.length !== 1) return;

    secretBuffer = (secretBuffer + event.key.toLowerCase()).slice(-easterSequence.length);
    if (secretBuffer === easterSequence) {
      secretBuffer = "";
      openEasterGallery();
    }
  });

  audio.addEventListener("play", syncPlayer);
  audio.addEventListener("pause", syncPlayer);
  audio.addEventListener("volumechange", syncPlayer);
  audio.addEventListener("ended", () => {
    switchTrack(currentTrackIndex + 1, { play: true, announce: false });
  });

  audio.addEventListener("loadedmetadata", () => {
    duration.textContent = formatTime(audio.duration);
    if (pendingSeek?.index === currentTrackIndex && audio.seekable.length) {
      const seekableEnd = audio.seekable.end(audio.seekable.length - 1);
      if (seekableEnd + 0.25 >= pendingSeek.time) {
        const queuedSeek = pendingSeek;
        pendingSeek = null;
        audio.currentTime = queuedSeek.time;
        isSeeking = false;
        player.classList.remove("is-preparing-seek");
        setProgressVisual((queuedSeek.time / audio.duration) * 100, queuedSeek.time);
        if (queuedSeek.resume && audio.paused) playAudio(false);
        return;
      }
    }
    syncProgressFromAudio();
  });

  audio.addEventListener("durationchange", () => {
    duration.textContent = formatTime(audio.duration);
  });

  audio.addEventListener("timeupdate", syncProgressFromAudio);

  // Robust seeking: while dragging, timeupdate cannot pull the thumb backwards.
  progress.addEventListener("pointerdown", () => {
    isSeeking = true;
  });

  progress.addEventListener("input", () => {
    isSeeking = true;
    previewSeek();
  });

  progress.addEventListener("change", commitSeek);
  progress.addEventListener("pointerup", commitSeek);
  progress.addEventListener("pointercancel", commitSeek);
  progress.addEventListener("blur", () => {
    if (isSeeking) commitSeek();
  });

  audio.addEventListener("error", () => {
    showToast("Не удалось загрузить музыкальный файл");
  });

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return;
      } catch (error) {
        // Continue with a selection-based fallback.
      }
    }

    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    const copied = document.execCommand("copy");
    field.remove();
    if (!copied) throw new Error("Copy command failed");
  }

  copyDiscord.addEventListener("click", async () => {
    const nickname = copyDiscord.dataset.copy;
    try {
      await copyText(nickname);
      showToast(`Discord скопирован: ${nickname}`);
    } catch (error) {
      showToast(`Discord: ${nickname}`);
    }
  });

  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let pointerFrame = 0;
    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;

    window.addEventListener("pointermove", (event) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      body.classList.add("has-pointer");
      if (pointerFrame) return;

      pointerFrame = window.requestAnimationFrame(() => {
        cursorAura.style.setProperty("--cursor-x", `${pointerX}px`);
        cursorAura.style.setProperty("--cursor-y", `${pointerY}px`);
        pointerFrame = 0;
      });
    }, { passive: true });
  }

  const canvas = document.getElementById("signalCanvas");
  const context = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let pixelRatio = 1;
  let particles = [];
  let animationFrame = 0;

  function currentTrack() {
    return tracks[currentTrackIndex];
  }

  function makeParticle() {
    const mode = currentTrack().mode;
    const particle = {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.14,
      vy: (Math.random() - 0.5) * 0.14,
      size: 0.5 + Math.random() * 1.1,
      alpha: 0.1 + Math.random() * 0.35,
      rotation: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.012,
      phase: Math.random() * Math.PI * 2
    };

    if (mode === "petals") {
      particle.vx = (Math.random() - 0.5) * 0.18;
      particle.vy = 0.16 + Math.random() * 0.24;
      particle.size = 1.1 + Math.random() * 2.2;
    } else if (mode === "frost") {
      particle.vx = 0.08 + Math.random() * 0.2;
      particle.vy = (Math.random() - 0.5) * 0.08;
      particle.size = 0.7 + Math.random() * 1.35;
    } else if (mode === "pulse") {
      particle.vx = (Math.random() - 0.5) * 0.42;
      particle.vy = (Math.random() - 0.5) * 0.42;
      particle.size = 0.65 + Math.random() * 1.2;
    }

    return particle;
  }

  function resizeCanvas() {
    if (!context) return;
    width = window.innerWidth;
    height = window.innerHeight;
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * pixelRatio);
    canvas.height = Math.floor(height * pixelRatio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    const count = Math.max(26, Math.min(72, Math.floor((width * height) / 25000)));
    particles = Array.from({ length: count }, makeParticle);
  }

  function updateAudioReaction(now) {
    let targetEnergy = 0;
    let targetBass = 0;

    if (analyser && frequencyData && !audio.paused) {
      analyser.getByteFrequencyData(frequencyData);
      const usefulBins = Math.min(72, frequencyData.length);
      let total = 0;
      let bassTotal = 0;

      for (let index = 0; index < usefulBins; index += 1) total += frequencyData[index];
      for (let index = 0; index < 10; index += 1) bassTotal += frequencyData[index];

      targetEnergy = Math.min(1, (total / usefulBins / 255) * 2.05);
      targetBass = Math.min(1, (bassTotal / 10 / 255) * 1.7);

      visualizerBars.forEach((bar, index) => {
        const bin = Math.min(frequencyData.length - 1, 3 + index * 4);
        const level = Math.max(0.12, frequencyData[bin] / 255);
        bar.style.setProperty("--bar-level", level.toFixed(3));
      });
    } else if (!audio.paused) {
      targetEnergy = 0.18 + Math.sin(now * 0.003) * 0.035;
      targetBass = 0.16 + Math.sin(now * 0.0045) * 0.03;
      visualizerBars.forEach((bar, index) => {
        const level = 0.18 + (Math.sin(now * 0.004 + index * 0.9) + 1) * 0.14;
        bar.style.setProperty("--bar-level", level.toFixed(3));
      });
    } else {
      visualizerBars.forEach((bar, index) => {
        bar.style.setProperty("--bar-level", String(0.1 + (index % 3) * 0.025));
      });
    }

    audioEnergy += (targetEnergy - audioEnergy) * 0.18;
    bassEnergy += (targetBass - bassEnergy) * 0.2;
    const combined = Math.min(1, audioEnergy * 0.62 + bassEnergy * 0.58);

    body.style.setProperty("--audio-energy", combined.toFixed(3));
    body.style.setProperty("--audio-glow", `${(10 + combined * 42).toFixed(1)}px`);
    body.style.setProperty("--audio-glow-wide", `${(15 + combined * 60).toFixed(1)}px`);
    body.style.setProperty("--audio-grid-opacity", (0.22 + combined * 0.32).toFixed(3));
    body.style.setProperty("--audio-canvas-opacity", (0.4 + combined * 0.38).toFixed(3));
    body.style.setProperty("--audio-wave-opacity", (0.05 + combined * 0.28).toFixed(3));
    body.style.setProperty("--audio-wave-scale", (0.91 + bassEnergy * 0.095).toFixed(3));
    body.style.setProperty("--audio-player-line", `${(16 + combined * 38).toFixed(1)}%`);
  }

  function wrapParticle(particle) {
    if (particle.x < -20) particle.x = width + 20;
    if (particle.x > width + 20) particle.x = -20;
    if (particle.y < -20) particle.y = height + 20;
    if (particle.y > height + 20) particle.y = -20;
  }

  function drawParticle(particle, mode, rgb, now) {
    const color = `${rgb[0]}, ${rgb[1]}, ${rgb[2]}`;
    const opacity = Math.min(0.82, particle.alpha + audioEnergy * 0.26);

    context.beginPath();
    context.fillStyle = `rgba(${color}, ${opacity})`;
    context.strokeStyle = `rgba(${color}, ${opacity})`;

    if (mode === "petals") {
      context.save();
      context.translate(particle.x, particle.y);
      context.rotate(particle.rotation);
      context.ellipse(0, 0, particle.size * 1.9, particle.size * 0.72, 0, 0, Math.PI * 2);
      context.fill();
      context.restore();
    } else if (mode === "frost") {
      const size = particle.size * (1.2 + audioEnergy);
      context.moveTo(particle.x - size, particle.y);
      context.lineTo(particle.x + size, particle.y);
      context.moveTo(particle.x, particle.y - size);
      context.lineTo(particle.x, particle.y + size);
      context.lineWidth = 0.65;
      context.stroke();
    } else if (mode === "pulse") {
      const streak = 4 + audioEnergy * 13;
      context.moveTo(particle.x, particle.y);
      context.lineTo(particle.x - particle.vx * streak, particle.y - particle.vy * streak);
      context.lineWidth = 0.7 + audioEnergy * 0.9;
      context.stroke();
    } else {
      context.arc(particle.x, particle.y, particle.size * (1 + audioEnergy * 0.55), 0, Math.PI * 2);
      context.fill();
    }
  }

  function drawSignalField(animate = true, now = performance.now()) {
    if (!context) return;
    context.clearRect(0, 0, width, height);
    updateAudioReaction(now);

    const track = currentTrack();
    const speed = track.speed * (1 + audioEnergy * 1.65);
    const mode = track.mode;
    const rgb = track.color;

    for (let index = 0; index < particles.length; index += 1) {
      const particle = particles[index];

      if (animate) {
        if (mode === "petals") {
          particle.x += (particle.vx + Math.sin(now * 0.0007 + particle.phase) * 0.12) * speed;
          particle.y += particle.vy * speed;
          particle.rotation += particle.spin * (1 + audioEnergy);
        } else if (mode === "frost") {
          particle.x += particle.vx * speed;
          particle.y += (particle.vy + Math.sin(now * 0.0008 + particle.phase) * 0.025) * speed;
        } else {
          particle.x += particle.vx * speed;
          particle.y += particle.vy * speed;
        }
        wrapParticle(particle);
      }

      drawParticle(particle, mode, rgb, now);

      if (mode === "petals") continue;
      for (let otherIndex = index + 1; otherIndex < particles.length; otherIndex += 1) {
        const other = particles[otherIndex];
        const dx = particle.x - other.x;
        const dy = particle.y - other.y;
        const distanceSquared = dx * dx + dy * dy;
        const maxDistance = (width < 600 ? 88 : 130) + audioEnergy * 24;

        if (distanceSquared < maxDistance * maxDistance) {
          const opacity = (1 - Math.sqrt(distanceSquared) / maxDistance) * (0.05 + audioEnergy * 0.08);
          context.beginPath();
          context.strokeStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${opacity})`;
          context.lineWidth = mode === "pulse" ? 0.75 : 0.55;
          context.moveTo(particle.x, particle.y);
          context.lineTo(other.x, other.y);
          context.stroke();
        }
      }
    }

    if (animate) animationFrame = window.requestAnimationFrame((time) => drawSignalField(true, time));
  }

  function restartSignalField() {
    if (!context) return;
    window.cancelAnimationFrame(animationFrame);
    resizeCanvas();
    drawSignalField(!reducedMotion.matches);
  }

  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(restartSignalField, 150);
  }, { passive: true });

  reducedMotion.addEventListener?.("change", restartSignalField);
  reducedMotion.addEventListener?.("change", clearEasterEggs);

  if ("mediaSession" in navigator) {
    const safeHandler = (action, handler) => {
      try {
        navigator.mediaSession.setActionHandler(action, handler);
      } catch (error) {
        // Unsupported Media Session actions are ignored.
      }
    };

    safeHandler("play", () => playAudio());
    safeHandler("pause", () => audio.pause());
    safeHandler("previoustrack", () => switchTrack(currentTrackIndex - 1, { play: true }));
    safeHandler("nexttrack", () => switchTrack(currentTrackIndex + 1, { play: true }));
    safeHandler("seekto", (details) => {
      if (Number.isFinite(details.seekTime) && Number.isFinite(audio.duration)) {
        audio.currentTime = Math.min(audio.duration, Math.max(0, details.seekTime));
      }
    });
  }

  document.addEventListener("visibilitychange", () => {
    if (!siteEntered || wasMutedByUser) return;
    syncPlayer();
  });

  window.addEventListener("beforeunload", () => {
    blobSources.forEach((url) => URL.revokeObjectURL(url));
  });

  const playlistCountText = `${trackCountLabel} TRACKS`;
  gateTrackText.textContent = `PLAYLIST // ${playlistCountText}`;
  playlistTrackCount.textContent = playlistCountText;
  playlistTrackCount.setAttribute("aria-label", `${playlistCountText} — скрытый сигнал плейлиста`);
  switchTrack(0, { play: false, announce: false, initial: true });
  audio.dataset.trackIndex = "0";
  primeTrackSource(0, true);
  restartSignalField();
  syncPlayer();
  setProgressVisual(0, 0);
})();
