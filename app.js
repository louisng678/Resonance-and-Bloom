const AUDIO_BASE = "Audio Sample";
const IMAGE_BASE = "Image Sample";

const NOTE_COLORS = {
  red: "#e85d4a",
  orange: "#e89a4a",
  yellow: "#e8d44a",
  green: "#6bc98a",
  blue: "#5a9fd4",
  indigo: "#7a6bc9",
  purple: "#b86bc9",
};

const PADS = [
  {
    id: "bass-c",
    key: "z",
    displayKey: "Z",
    note: "C",
    instrument: "bass",
    label: "Bass",
    audio: `${AUDIO_BASE}/Bass (Z-M)/1Bass_C_Z.wav`,
    image: `${IMAGE_BASE}/red1_Z.png`,
    hue: "red",
  },
  {
    id: "bass-d",
    key: "x",
    displayKey: "X",
    note: "D",
    instrument: "bass",
    label: "Bass",
    audio: `${AUDIO_BASE}/Bass (Z-M)/2Bass_D_X.wav`,
    image: `${IMAGE_BASE}/orange1_X.png`,
    hue: "orange",
  },
  {
    id: "bass-e",
    key: "c",
    displayKey: "C",
    note: "E",
    instrument: "bass",
    label: "Bass",
    audio: `${AUDIO_BASE}/Bass (Z-M)/3Bass_E_C.wav`,
    image: `${IMAGE_BASE}/yellow1_C.png`,
    hue: "yellow",
  },
  {
    id: "bass-f",
    key: "v",
    displayKey: "V",
    note: "F",
    instrument: "bass",
    label: "Bass",
    audio: `${AUDIO_BASE}/Bass (Z-M)/4Bass_F_V.wav`,
    image: `${IMAGE_BASE}/Green1_V.png`,
    hue: "green",
  },
  {
    id: "bass-g",
    key: "b",
    displayKey: "B",
    note: "G",
    instrument: "bass",
    label: "Bass",
    audio: `${AUDIO_BASE}/Bass (Z-M)/5Bass_G_B.wav`,
    image: `${IMAGE_BASE}/blue1_M.png`,
    hue: "blue",
  },
  {
    id: "bass-a",
    key: "n",
    displayKey: "N",
    note: "A",
    instrument: "bass",
    label: "Bass",
    audio: `${AUDIO_BASE}/Bass (Z-M)/6Bass_A_N.wav`,
    image: `${IMAGE_BASE}/indigo1_<.png`,
    hue: "indigo",
  },
  {
    id: "bass-b",
    key: "m",
    displayKey: "M",
    note: "B",
    instrument: "bass",
    label: "Bass",
    audio: `${AUDIO_BASE}/Bass (Z-M)/7Bass_B_M.wav`,
    image: `${IMAGE_BASE}/purple1_>.png`,
    hue: "purple",
  },
  {
    id: "handpan-c",
    key: "q",
    displayKey: "Q",
    note: "C",
    instrument: "handpan",
    label: "Handpan",
    audio: `${AUDIO_BASE}/Handpan (Q-U)/1Handpan_C_Q.wav`,
    image: `${IMAGE_BASE}/red3_Q.png`,
    hue: "red",
  },
  {
    id: "handpan-d",
    key: "w",
    displayKey: "W",
    note: "D",
    instrument: "handpan",
    label: "Handpan",
    audio: `${AUDIO_BASE}/Handpan (Q-U)/2Handpan_D_W.wav`,
    image: `${IMAGE_BASE}/orange3_W.png`,
    hue: "orange",
  },
  {
    id: "handpan-e",
    key: "e",
    displayKey: "E",
    note: "E",
    instrument: "handpan",
    label: "Handpan",
    audio: `${AUDIO_BASE}/Handpan (Q-U)/3Handpan_E_E.wav`,
    image: `${IMAGE_BASE}/yellow3_E.png`,
    hue: "yellow",
  },
  {
    id: "handpan-f",
    key: "r",
    displayKey: "R",
    note: "F",
    instrument: "handpan",
    label: "Handpan",
    audio: `${AUDIO_BASE}/Handpan (Q-U)/4Handpan_F_R.wav`,
    image: `${IMAGE_BASE}/Green3_R.png`,
    hue: "green",
  },
  {
    id: "handpan-g",
    key: "t",
    displayKey: "T",
    note: "G",
    instrument: "handpan",
    label: "Handpan",
    audio: `${AUDIO_BASE}/Handpan (Q-U)/5Handpan_G_T.wav`,
    image: `${IMAGE_BASE}/blue3_U.png`,
    hue: "blue",
  },
  {
    id: "handpan-a",
    key: "y",
    displayKey: "Y",
    note: "A",
    instrument: "handpan",
    label: "Handpan",
    audio: `${AUDIO_BASE}/Handpan (Q-U)/6Handpan_A_Y.wav`,
    image: `${IMAGE_BASE}/indigo3_I.png`,
    hue: "indigo",
  },
  {
    id: "handpan-b",
    key: "u",
    displayKey: "U",
    note: "B",
    instrument: "handpan",
    label: "Handpan",
    audio: `${AUDIO_BASE}/Handpan (Q-U)/7Handpan_B_U.wav`,
    image: `${IMAGE_BASE}/purple3_O.png`,
    hue: "purple",
  },
  {
    id: "pad-c",
    key: "a",
    displayKey: "A",
    note: "C",
    instrument: "pad",
    label: "Pad",
    audio: `${AUDIO_BASE}/Pad (A-J)/1Pad_C_A.wav`,
    image: `${IMAGE_BASE}/red2_A.png`,
    hue: "red",
  },
  {
    id: "pad-d",
    key: "s",
    displayKey: "S",
    note: "D",
    chord: "Dm",
    instrument: "pad",
    label: "Pad",
    audio: `${AUDIO_BASE}/Pad (A-J)/2Pad_Dm_S.wav`,
    image: `${IMAGE_BASE}/Orange2_S.png`,
    hue: "orange",
  },
  {
    id: "pad-e",
    key: "d",
    displayKey: "D",
    note: "E",
    chord: "Em",
    instrument: "pad",
    label: "Pad",
    audio: `${AUDIO_BASE}/Pad (A-J)/3Pad_Em_D.wav`,
    image: `${IMAGE_BASE}/yellow2_D.png`,
    hue: "yellow",
  },
  {
    id: "pad-f",
    key: "f",
    displayKey: "F",
    note: "F",
    instrument: "pad",
    label: "Pad",
    audio: `${AUDIO_BASE}/Pad (A-J)/4Pad_F_F.wav`,
    image: `${IMAGE_BASE}/Green2_F.png`,
    hue: "green",
  },
  {
    id: "pad-g",
    key: "g",
    displayKey: "G",
    note: "G",
    instrument: "pad",
    label: "Pad",
    audio: `${AUDIO_BASE}/Pad (A-J)/5Pad_G_G.wav`,
    image: `${IMAGE_BASE}/blue2_J.png`,
    hue: "blue",
  },
  {
    id: "pad-a",
    key: "h",
    displayKey: "H",
    note: "A",
    chord: "Am",
    instrument: "pad",
    label: "Pad",
    audio: `${AUDIO_BASE}/Pad (A-J)/6Pad_Am_H.wav`,
    image: `${IMAGE_BASE}/indigo2_K.png`,
    hue: "indigo",
  },
  {
    id: "pad-b",
    key: "j",
    displayKey: "J",
    note: "B",
    chord: "Bdim",
    instrument: "pad",
    label: "Pad",
    audio: `${AUDIO_BASE}/Pad (A-J)/7Pad_Bdim_J.wav`,
    image: `${IMAGE_BASE}/purple2_L.png`,
    hue: "purple",
  },
  {
    id: "amb-1",
    key: "1",
    displayKey: "1",
    note: "C",
    instrument: "ambience",
    label: "Ambience",
    audio: `${AUDIO_BASE}/Ambience (1-7)/1Ambience_Fire_1.mp3`,
    image: `${IMAGE_BASE}/red4_1.png`,
    hue: "red",
  },
  {
    id: "amb-2",
    key: "2",
    displayKey: "2",
    note: "D",
    instrument: "ambience",
    label: "Ambience",
    audio: `${AUDIO_BASE}/Ambience (1-7)/2Ambience_Radio_2.mp3`,
    image: `${IMAGE_BASE}/Orange4_2.png`,
    hue: "orange",
  },
  {
    id: "amb-3",
    key: "3",
    displayKey: "3",
    note: "E",
    instrument: "ambience",
    label: "Ambience",
    audio: `${AUDIO_BASE}/Ambience (1-7)/3Ambience_StudyRoom_3.mp3`,
    image: `${IMAGE_BASE}/yellow4_3.png`,
    hue: "yellow",
  },
  {
    id: "amb-4",
    key: "4",
    displayKey: "4",
    note: "F",
    instrument: "ambience",
    label: "Ambience",
    audio: `${AUDIO_BASE}/Ambience (1-7)/4Ambience_Bird_4.mp3`,
    image: `${IMAGE_BASE}/Green4_4.png`,
    hue: "green",
  },
  {
    id: "amb-5",
    key: "5",
    displayKey: "5",
    note: "G",
    instrument: "ambience",
    label: "Ambience",
    audio: `${AUDIO_BASE}/Ambience (1-7)/5Ambience_Incests_5.mp3`,
    image: `${IMAGE_BASE}/blue4_5.png`,
    hue: "blue",
  },
  {
    id: "amb-6",
    key: "6",
    displayKey: "6",
    note: "A",
    instrument: "ambience",
    label: "Ambience",
    audio: `${AUDIO_BASE}/Ambience (1-7)/6Ambience_NightWind_6.mp3`,
    image: `${IMAGE_BASE}/indigo4_6.png`,
    hue: "indigo",
  },
  {
    id: "amb-7",
    key: "7",
    displayKey: "7",
    note: "B",
    instrument: "ambience",
    label: "Ambience",
    audio: `${AUDIO_BASE}/Ambience (1-7)/7Ambience_VinylHiss_7.mp3`,
    image: `${IMAGE_BASE}/purple4_7.png`,
    hue: "purple",
  },
];

const PAD_FADE_OUT_MS = 1400;
const PAD_FADE_IN_MS = 1200;
const VISUAL_FADE_IN_MS = 2000;
const VISUAL_HOLD_MS = 2000;
const VISUAL_FADE_OUT_MS = 2000;
const VISUAL_MARGIN = 40;
// --- Autoplay Music（修改檔名請改 AUTOPLAY_FILENAME）---
const AUTOPLAY_FOLDER = "Autoplay Music";
const AUTOPLAY_FILENAME = "Autoplay Music.mp3";
const AUTOPLAY_SRC = `${AUTOPLAY_FOLDER}/${AUTOPLAY_FILENAME}`;
const AUTOPLAY_MAX_FLOWERS = 9;
const AUTOPLAY_FLOWER_INTERVAL_MS = 2200;

const keyMap = new Map(PADS.map((pad) => [pad.key, pad]));
const audioCache = new Map();
const pressedChips = new Map();
const activeFades = new Map();
const playingMono = { bass: null, pad: null };

const immersive = document.getElementById("immersive");
const visualStack = document.getElementById("visualStack");
const placeholder = document.getElementById("placeholder");
const nowPlaying = document.getElementById("nowPlaying");
const nowLabel = document.getElementById("nowLabel");
const nowNote = document.getElementById("nowNote");
const uiOverlay = document.getElementById("uiOverlay");
const uiToggle = document.getElementById("uiToggle");
const legendPanel = document.getElementById("legendPanel");

let cachedVisualSize = 0;
let autoplayAudio = null;
let autoplayPlaying = false;
let autoplayFlowerTimer = null;

let idleTimer = null;

function resetVisualSizeCache() {
  cachedVisualSize = 0;
}

function assetUrl(path) {
  return path.split("/").map(encodeURIComponent).join("/");
}

function normalizeKey(raw) {
  if (raw.length !== 1) return null;
  if (raw === "<" || raw === ",") return ",";
  if (raw === ">" || raw === ".") return ".";
  return raw.toLowerCase();
}

function noteLabel(pad) {
  if (pad.chord) return pad.chord;
  return pad.note;
}

function hexToRgb(hex) {
  const value = hex.replace("#", "");
  return {
    r: Number.parseInt(value.slice(0, 2), 16),
    g: Number.parseInt(value.slice(2, 4), 16),
    b: Number.parseInt(value.slice(4, 6), 16),
  };
}

function applyRippleTheme(burst, hue) {
  const { r, g, b } = hexToRgb(NOTE_COLORS[hue] ?? NOTE_COLORS.blue);
  burst.style.setProperty("--ripple-r", String(r));
  burst.style.setProperty("--ripple-g", String(g));
  burst.style.setProperty("--ripple-b", String(b));
}

function getAudio(pad) {
  if (!audioCache.has(pad.id)) {
    const audio = new Audio(assetUrl(pad.audio));
    audio.preload = "auto";
    audio.volume = 1;
    audioCache.set(pad.id, audio);
  }
  return audioCache.get(pad.id);
}

function smoothstep(t) {
  return t * t * (3 - 2 * t);
}

function cancelFade(key) {
  const fade = activeFades.get(key);
  if (fade) {
    fade.cancel();
    activeFades.delete(key);
  }
}

function cancelPadFades(padId) {
  cancelFade(`pad-out-${padId}`);
  cancelFade(`pad-in-${padId}`);
}

function runFade(audio, { from, to, duration, key, onComplete }) {
  cancelFade(key);

  let rafId = 0;
  let cancelled = false;
  const cancel = () => {
    cancelled = true;
    cancelAnimationFrame(rafId);
    activeFades.delete(key);
  };

  const startTime = performance.now();
  audio.volume = from;

  function frame(now) {
    if (cancelled) return;
    const progress = Math.min(1, (now - startTime) / duration);
    audio.volume = from + (to - from) * smoothstep(progress);
    if (progress < 1) {
      rafId = requestAnimationFrame(frame);
    } else {
      activeFades.delete(key);
      onComplete?.();
    }
  }

  activeFades.set(key, { cancel });
  rafId = requestAnimationFrame(frame);
}

function fadeOutPad(padId) {
  const audio = audioCache.get(padId);
  if (!audio || audio.paused) return;

  runFade(audio, {
    from: audio.volume,
    to: 0,
    duration: PAD_FADE_OUT_MS,
    key: `pad-out-${padId}`,
    onComplete: () => {
      if (playingMono.pad !== padId) {
        audio.pause();
        audio.currentTime = 0;
      }
      audio.volume = 1;
    },
  });
}

function playBassMono(pad) {
  const current = playingMono.bass;
  if (current && current !== pad.id) {
    const previous = audioCache.get(current);
    if (previous) {
      cancelPadFades(current);
      previous.pause();
      previous.currentTime = 0;
      previous.volume = 1;
    }
  }
  playingMono.bass = pad.id;

  const audio = getAudio(pad);
  audio.volume = 1;
  audio.currentTime = 0;
  return audio.play();
}

function playPadMono(pad) {
  const current = playingMono.pad;
  if (current && current !== pad.id) {
    fadeOutPad(current);
  }

  playingMono.pad = pad.id;
  cancelPadFades(pad.id);

  const audio = getAudio(pad);
  audio.volume = 0;
  audio.currentTime = 0;

  return audio.play().then(() => {
    if (playingMono.pad !== pad.id) return;
    runFade(audio, {
      from: 0,
      to: 1,
      duration: PAD_FADE_IN_MS,
      key: `pad-in-${pad.id}`,
    });
  });
}

function playPadAudio(pad) {
  if (pad.instrument === "bass") return playBassMono(pad);
  if (pad.instrument === "pad") return playPadMono(pad);

  const audio = getAudio(pad);
  audio.volume = 1;
  audio.currentTime = 0;
  return audio.play();
}

function stopAllSounds() {
  for (const { cancel } of activeFades.values()) cancel();
  activeFades.clear();
  playingMono.bass = null;
  playingMono.pad = null;

  for (const item of PADS) {
    const audio = audioCache.get(item.id);
    if (!audio) continue;
    audio.pause();
    audio.currentTime = 0;
    audio.volume = 1;
  }

  stopAutoplay();
  nowPlaying.hidden = true;
}

function getAutoplayAudio() {
  if (!autoplayAudio) {
    autoplayAudio = new Audio(assetUrl(AUTOPLAY_SRC));
    autoplayAudio.preload = "auto";
    autoplayAudio.loop = true;
  }
  return autoplayAudio;
}

function startAutoplay() {
  cancelFade("autoplay-vol");
  const audio = getAutoplayAudio();
  audio.loop = true;
  audio.volume = 1;
  audio.currentTime = 0;
  audio.play().catch(() => {});
  autoplayPlaying = true;
  dismissIntro();
  startAutoplayFlowerLoop();
}

function stopAutoplay() {
  cancelFade("autoplay-vol");
  stopAutoplayFlowerLoop();
  if (!autoplayAudio) {
    autoplayPlaying = false;
    return;
  }
  autoplayAudio.pause();
  autoplayAudio.currentTime = 0;
  autoplayAudio.volume = 1;
  autoplayPlaying = false;
}

function enforceMaxFlowerVisuals(max) {
  while (visualStack.children.length >= max) {
    visualStack.firstElementChild.remove();
  }
}

function pickRandomFlowerPad() {
  return PADS[Math.floor(Math.random() * PADS.length)];
}

function spawnAutoplayFlower() {
  if (!autoplayPlaying) return;
  visualStack.removeAttribute("aria-hidden");
  enforceMaxFlowerVisuals(AUTOPLAY_MAX_FLOWERS);
  spawnFlowerVisual(pickRandomFlowerPad(), { withRipple: false });
}

function startAutoplayFlowerLoop() {
  stopAutoplayFlowerLoop();
  spawnAutoplayFlower();
  autoplayFlowerTimer = setInterval(spawnAutoplayFlower, AUTOPLAY_FLOWER_INTERVAL_MS);
}

function stopAutoplayFlowerLoop() {
  clearInterval(autoplayFlowerTimer);
  autoplayFlowerTimer = null;
}

function flashChip(pad) {
  const chip = document.querySelector(`[data-pad-id="${pad.id}"]`);
  if (!chip) return;
  chip.classList.add("active");
  clearTimeout(pressedChips.get(pad.id));
  pressedChips.set(
    pad.id,
    setTimeout(() => {
      chip.classList.remove("active");
      pressedChips.delete(pad.id);
    }, 280),
  );
}

function getVisualSizePx() {
  if (cachedVisualSize) return cachedVisualSize;
  const probe = document.createElement("div");
  probe.className = "visual-burst";
  probe.style.visibility = "hidden";
  probe.style.pointerEvents = "none";
  visualStack.appendChild(probe);
  cachedVisualSize = probe.offsetWidth;
  probe.remove();
  return cachedVisualSize;
}

function randomVisualPosition(sizePx) {
  const w = visualStack.clientWidth;
  const h = visualStack.clientHeight;
  const maxX = Math.max(0, w - sizePx - VISUAL_MARGIN * 2);
  const maxY = Math.max(0, h - sizePx - VISUAL_MARGIN * 2);
  return {
    left: VISUAL_MARGIN + Math.random() * maxX,
    top: VISUAL_MARGIN + Math.random() * maxY,
  };
}

function randomRotation() {
  return Math.floor(Math.random() * 61) - 30;
}

function setVisualTransition(img, durationMs) {
  const duration = `${durationMs}ms`;
  img.style.transitionDuration = `${duration}, ${duration}`;
}

function isIntroVisible() {
  return !placeholder.classList.contains("hidden");
}

function enterScene() {
  if (immersive.classList.contains("scene-started")) return;
  immersive.classList.add("scene-started");
}

function dismissIntro() {
  enterScene();
  placeholder.classList.add("hidden");
  revealUi();
}

function createRippleBurst(withRipple = true) {
  const burst = document.createElement("div");
  burst.className = "visual-burst";

  if (!withRipple) return burst;

  for (let i = 0; i < 2; i++) {
    const wave = document.createElement("div");
    wave.className = "ripple-wave";
    burst.appendChild(wave);
  }

  const glow = document.createElement("div");
  glow.className = "ripple-glow";
  burst.appendChild(glow);

  return burst;
}

function spawnFlowerVisual(pad, { withRipple = true } = {}) {
  const sizePx = getVisualSizePx();
  const { left, top } = randomVisualPosition(sizePx);
  const rotEnter = randomRotation();
  const rotVisible = randomRotation();
  const rotExit = randomRotation();

  const burst = createRippleBurst(withRipple);
  applyRippleTheme(burst, pad.hue);
  burst.style.left = `${left}px`;
  burst.style.top = `${top}px`;
  burst.style.width = `${sizePx}px`;
  burst.style.height = `${sizePx}px`;

  const img = document.createElement("img");
  img.className = "visual-piece";
  img.src = assetUrl(pad.image);
  img.alt = `${pad.label} · ${noteLabel(pad)}`;
  img.style.transform = `rotate(${rotEnter}deg)`;
  setVisualTransition(img, VISUAL_FADE_IN_MS);

  burst.appendChild(img);
  visualStack.appendChild(burst);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      img.classList.add("is-visible");
      img.style.transform = `rotate(${rotVisible}deg)`;
    });
  });

  setTimeout(() => {
    setVisualTransition(img, VISUAL_FADE_OUT_MS);
    img.classList.remove("is-visible");
    img.style.transform = `rotate(${rotExit}deg)`;
  }, VISUAL_FADE_IN_MS + VISUAL_HOLD_MS);

  setTimeout(() => {
    burst.remove();
  }, VISUAL_FADE_IN_MS + VISUAL_HOLD_MS + VISUAL_FADE_OUT_MS + 50);
}

function showVisual(pad) {
  dismissIntro();
  visualStack.removeAttribute("aria-hidden");
  spawnFlowerVisual(pad, { withRipple: true });
}

function updateNowPlaying(pad) {
  nowPlaying.hidden = false;
  nowLabel.textContent = pad.label;
  nowNote.textContent = noteLabel(pad);
}

async function triggerPad(pad) {
  flashChip(pad);
  showVisual(pad);
  updateNowPlaying(pad);
  revealUi();

  try {
    await playPadAudio(pad);
  } catch {
    /* autoplay blocked until user gesture */
  }
}

function onKeyDown(event) {
  if (event.repeat) return;
  if (event.metaKey || event.ctrlKey || event.altKey) return;

  if (isIntroVisible() && (event.key.length === 1 || event.key === "Enter")) {
    dismissIntro();
  }

  if (event.key === "Escape" && !legendPanel.hidden) {
    legendPanel.hidden = true;
    uiToggle.setAttribute("aria-expanded", "false");
    uiOverlay.classList.remove("legend-open");
    return;
  }

  if (event.key === "/") {
    event.preventDefault();
    stopAllSounds();
    revealUi();
    return;
  }

  if (event.key === ".") {
    event.preventDefault();
    startAutoplay();
    return;
  }

  const key = normalizeKey(event.key);
  if (!key) return;

  const pad = keyMap.get(key);
  if (!pad) return;

  event.preventDefault();
  triggerPad(pad);
}

function buildLegend() {
  const groups = {
    bass: document.getElementById("keys-bass"),
    handpan: document.getElementById("keys-handpan"),
    pad: document.getElementById("keys-pad"),
    ambience: document.getElementById("keys-ambience"),
  };

  for (const pad of PADS) {
    const container = groups[pad.instrument];
    if (!container) continue;

    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "key-chip";
    chip.dataset.padId = pad.id;
    chip.style.setProperty("--chip-color", NOTE_COLORS[pad.hue]);
    chip.innerHTML = `<kbd>${pad.displayKey}</kbd><span class="note-name">${noteLabel(pad)}</span>`;
    chip.addEventListener("click", () => triggerPad(pad));
    container.appendChild(chip);
  }
}

function preloadAssets() {
  for (const pad of PADS) {
    getAudio(pad);
    const img = new Image();
    img.src = assetUrl(pad.image);
  }
}

function unlockAudio() {
  const silent = new Audio(
    "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA",
  );
  silent.play().catch(() => {});
}

function revealUi() {
  uiOverlay.classList.add("is-active");
  uiOverlay.classList.remove("is-idle");
  scheduleUiHide();
}

function scheduleUiHide() {
  clearTimeout(idleTimer);
  if (legendPanel.hidden === false) return;
  idleTimer = setTimeout(() => {
    uiOverlay.classList.remove("is-active");
    uiOverlay.classList.add("is-idle");
  }, 3200);
}

function setupUi() {
  uiOverlay.classList.add("is-active");

  uiToggle.addEventListener("click", () => {
    const open = legendPanel.hidden;
    legendPanel.hidden = !open;
    uiToggle.setAttribute("aria-expanded", String(open));
    uiOverlay.classList.toggle("legend-open", open);
    revealUi();
  });

  document.addEventListener(
    "pointermove",
    () => {
      if (!legendPanel.hidden) return;
      revealUi();
    },
    { passive: true },
  );

  document.addEventListener(
    "touchstart",
    () => {
      if (!legendPanel.hidden) return;
      revealUi();
    },
    { passive: true },
  );

  scheduleUiHide();
}

window.addEventListener("resize", resetVisualSizeCache);

buildLegend();
preloadAssets();
setupUi();

window.addEventListener("keydown", onKeyDown);
document.addEventListener(
  "pointerdown",
  () => {
    unlockAudio();
  },
  { once: true },
);
