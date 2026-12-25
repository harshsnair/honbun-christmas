const PHOTO_KEYS = ["cheek", "mirror", "looking", "pout"];

const PHOTOS = {
  cheek: {
    src: "assets/photos/cheek-selfie.png",
    title: "Five months in",
    story:
      "Dec 18 · The close-up classroom selfie where I cannot stop smiling next to you."
  },
  mirror: {
    src: "assets/photos/mirror-lipstick.png",
    title: "\"This cute no\" — \"yaaaaaassssss\"",
    story:
      "Dec 18 · Holding my phone like a mirror while you touched up your lipstick in your maroon saree."
  },
  looking: {
    src: "assets/photos/looking-at-you.png",
    title: "How you look at me",
    story:
      "Dec 18 · You looking over at me like this while I just stand there grateful to be yours."
  },
  pout: {
    src: "assets/photos/pout-selfie.png",
    title: "The cutest pout",
    story:
      "Dec 18 · Even when I'm distracted in the background, you still steal the whole frame."
  }
};

const QUOTE_BATCHES = [
  [
    {
      date: "Dec 17",
      lines: [
        { who: "Harsh", cls: "harsh", text: "Tu meri jaan hai yawwrrrr · I love you soo muchhh" },
        { who: "Honbun", cls: "honbun", text: "AWWW MWAHHH · I LOVE EV YOUU LOADS TOTOTOT" }
      ]
    },
    {
      date: "Dec 18",
      lines: [
        { who: "Harsh", cls: "harsh", text: "Look akshara · I love you · Only you" },
        { who: "Harsh", cls: "harsh", text: "I trust you to trust me tht much atleast" }
      ]
    },
    {
      date: "Dec 20",
      lines: [
        { who: "Harsh", cls: "harsh", text: "You da cutest lady in planet earth" },
        { who: "Honbun", cls: "honbun", text: "AWWWW · MWAH MWAHHHH · I was in aakash u dum dum" }
      ]
    },
    {
      date: "Dec 20–21",
      lines: [
        { who: "Honbun", cls: "honbun", text: "can't we call for 30 mins everyday instead of like hours-" },
        { who: "Harsh", cls: "harsh", text: "We’ll talk for a lil more for while tdy? Like well call at 12" },
        { who: "Honbun", cls: "honbun", text: "yehahahaha okeyeyeye bbg" }
      ]
    },
    {
      date: "Dec 22 · Late Night",
      lines: [
        { who: "Harsh", cls: "harsh", text: "sorry for keeping you up late · and making you uncomf" },
        { who: "Honbun", cls: "honbun", text: "u never do tht · im proud of uuu · i loevve youuu" }
      ]
    },
    {
      date: "Dec 22",
      lines: [
        { who: "Harsh", cls: "harsh", text: "I got you Lindt ka chota chocolate pack" },
        { who: "Honbun", cls: "honbun", text: "I LOVEVEVE UUU · Me gonna pick up titanic and avnegers" }
      ]
    }
  ],
  [
    {
      date: "Dec 19",
      lines: [
        { who: "Harsh", cls: "harsh", text: "How can you entrap my heart like this" },
        { who: "Honbun", cls: "honbun", text: "I love you so mo much totot" }
      ]
    },
    {
      date: "Dec 19",
      lines: [
        { who: "Harsh", cls: "harsh", text: "Mumma says hi · She said you look cute" },
        { who: "Honbun", cls: "honbun", text: "Mwaah love u take careee · Rest · Without yo eyes" }
      ]
    },
    {
      date: "Dec 20",
      lines: [
        { who: "Harsh", cls: "harsh", text: "Pool table par ya stairs meh choose kariye" },
        { who: "Honbun", cls: "honbun", text: "Stairrrss · Cuz I'll just beat u with tht stick if it's the pool table uk" }
      ]
    },
    {
      date: "Dec 21",
      lines: [
        { who: "Honbun", cls: "honbun", text: "Why u sleeping tht late · I can't study also cuz ur head might hurt" },
        { who: "Honbun", cls: "honbun", text: "I love you totot" }
      ]
    },
    {
      date: "Dec 16",
      lines: [
        { who: "Harsh", cls: "harsh", text: "Sorry I lost the sharpie · I’ll buy one for you" },
        { who: "Harsh", cls: "harsh", text: "Lemme see if I can get one on Blinkit" }
      ]
    },
    {
      date: "Dec 7",
      lines: [
        { who: "Honbun", cls: "honbun", text: "1 sentence horror story of mine would be, \"maths exam tomorrow.\"" },
        { who: "Harsh", cls: "harsh", text: "Goodnightyyy Babby · Sleep welll · I love youuu" }
      ]
    }
  ]
];

const CAPSULE_QUOTES = [
  { date: "Dec 17", who: "Honbun", text: "\"I LOVE EV YOUU LOADS TOTOTOT\"" },
  { date: "Dec 19", who: "Harsh", text: "\"How can you entrap my heart like this\"" },
  { date: "Dec 20", who: "Honbun", text: "\"I was in aakash u dum dum\"" },
  { date: "Dec 21", who: "Honbun", text: "\"yehahahaha okeyeyeye bbg\"" },
  { date: "Dec 22", who: "Honbun", text: "\"im proud of uuu · i loevve youuu\"" },
  { date: "Dec 22", who: "Harsh", text: "\"I got you Lindt ka chota chocolate pack\"" }
];

const GLOSSARY = [
  {
    term: "tototot",
    meta: "Unit of affection",
    meaning: "Honbun's signature way of saying \"so much\" when ordinary words are too small.",
    example: "\"I LOVE EV YOUU LOADS TOTOTOT\""
  },
  {
    term: "okeyeyeye bbg",
    meta: "Midnight truce",
    meaning: "What immediately follows a strict 30-minute call rule the second Harsh asks to call at 12.",
    example: "\"Like well call at 12\" -> \"yehahahaha okeyeyeye bbg\""
  },
  {
    term: "u dum dum",
    meta: "Affectionate scolding",
    meaning: "Deployed when compliments arrive right in the middle of an Aakash test.",
    example: "\"You da cutest lady in planet earth\" -> \"I was in aakash u dum dum\""
  },
  {
    term: "Chikku",
    meta: "Morning co-star",
    meaning: "Always invited into good-morning texts and never missing from a greeting.",
    example: "\"Chikku say Goodmorning beautiful\""
  },
  {
    term: "mwah mwah",
    meta: "Closing seal",
    meaning: "The non-negotiable sign-off before sleep, study sessions, and scoldings.",
    example: "\"Mwaah love u take careee · Rest · Without yo eyes\""
  }
];

// --- Tactile Web Audio Engine ---
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.ambientTimer = null;
    this.step = 0;
    this.notes = [
      261.63, 329.63, 392.0, 493.88, 587.33,
      220.0, 261.63, 329.63, 493.88, 392.0,
      174.61, 261.63, 329.63, 440.0, 523.25,
      196.0, 293.66, 392.0, 493.88, 440.0
    ];
  }

  ensureContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTone(freq, duration = 1.6, volume = 0.028, type = "sine", delay = 0) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.04);
  }

  playEnvelopeOpen() {
    this.enabled = true;
    sessionStorage.setItem("honbun_sound", "on");
    this.updateSoundButton();
    this.playPaperBrush(0.18, 900, 2100, 0.035);
    const chord = [261.63, 329.63, 392.0, 493.88, 587.33];
    chord.forEach((f, i) => this.playTone(f, 2.3, 0.032, "sine", 0.08 + i * 0.09));
    this.startAmbient();
  }

  playPaperBrush(dur = 0.14, fStart = 1100, fEnd = 2200, vol = 0.034) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const length = Math.floor(ctx.sampleRate * dur);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / length) * Math.PI);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(fStart, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(fEnd, ctx.currentTime + dur * 0.85);
    filter.Q.value = 1.6;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start();
  }

  playPageTurn() {
    if (!this.enabled) return;
    this.playPaperBrush(0.15, 1050, 2300, 0.036);
    this.playTone(523.25, 0.65, 0.016, "triangle", 0.02);
  }

  playCardFlick() {
    if (!this.enabled) return;
    this.playPaperBrush(0.09, 1500, 2800, 0.03);
    this.playTone(659.25, 0.35, 0.016, "sine", 0.01);
  }

  playSealChime() {
    if (!this.enabled) return;
    this.playTone(392.0, 1.2, 0.026, "sine", 0);
    this.playTone(523.25, 1.5, 0.026, "sine", 0.14);
    this.playTone(659.25, 1.8, 0.022, "sine", 0.28);
  }

  playSoftTap() {
    if (!this.enabled) return;
    this.playTone(587.33, 0.42, 0.018, "sine", 0);
  }

  startAmbient() {
    if (this.ambientTimer || !this.enabled) return;
    this.ambientTimer = setInterval(() => {
      if (!this.enabled) return;
      const note = this.notes[this.step % this.notes.length];
      this.playTone(note, 2.4, 0.02, "sine", 0);
      if (this.step % 5 === 0) {
        this.playTone(note * 0.5, 3.1, 0.014, "triangle", 0);
      }
      this.step += 1;
    }, 1050);
  }

  stopAmbient() {
    if (this.ambientTimer) {
      clearInterval(this.ambientTimer);
      this.ambientTimer = null;
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    sessionStorage.setItem("honbun_sound", this.enabled ? "on" : "off");
    if (this.enabled) {
      this.playTone(523.25, 0.9, 0.025, "sine", 0);
      this.startAmbient();
    } else {
      this.stopAmbient();
    }
    this.updateSoundButton();
  }

  restoreFromSession() {
    if (sessionStorage.getItem("honbun_sound") === "on") {
      this.enabled = true;
      this.startAmbient();
    }
    this.updateSoundButton();
  }

  updateSoundButton() {
    const btn = document.getElementById("sound-toggle");
    if (!btn) return;
    btn.setAttribute("aria-pressed", String(this.enabled));
    const label = btn.querySelector(".sound-label");
    if (label) {
      label.textContent = this.enabled ? "Sound: On" : "Sound: Off";
    }
  }
}

const sound = new SoundEngine();

// --- Pointer-Reactive Ambient Particles + Geometric Click Sparks ---
function initAmbientCanvas() {
  const canvas = document.getElementById("ambient-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let motes = [];
  const pointer = { x: -999, y: -999 };

  window.addEventListener("pointermove", (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
  });

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const count = Math.min(54, Math.floor(window.innerWidth / 22));
    motes = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 0.9 + Math.random() * 2.1,
      vy: 0.2 + Math.random() * 0.45,
      vx: 0,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.14 + Math.random() * 0.26,
      wine: Math.random() < 0.25
    }));
  }

  function frame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const m of motes) {
      const dx = m.x - pointer.x;
      const dy = m.y - pointer.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 0 && dist < 110) {
        const push = (1 - dist / 110) * 0.85;
        m.vx += (dx / dist) * push;
      }
      m.vx *= 0.94;
      m.phase += 0.014;
      m.x += m.vx + Math.sin(m.phase) * 0.22;
      m.y += m.vy;

      if (m.y > canvas.height + 8) {
        m.y = -8;
        m.x = Math.random() * canvas.width;
        m.vx = 0;
      }
      if (m.x > canvas.width + 8) m.x = -8;
      if (m.x < -8) m.x = canvas.width + 8;

      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fillStyle = m.wine
        ? `rgba(123, 30, 50, ${m.alpha * 0.75})`
        : `rgba(166, 133, 77, ${m.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener("resize", resize);
  requestAnimationFrame(frame);
}

function spawnSparks(x, y, count = 8) {
  for (let i = 0; i < count; i++) {
    const dot = document.createElement("span");
    dot.className = "micro-spark";
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const dist = 24 + Math.random() * 34;
    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;
    dot.style.background = i % 2 === 0 ? "#7b1e32" : "#a6854d";
    dot.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
    dot.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 750);
  }
}

// --- Scroll Progress Bar ---
function initScrollProgress() {
  const bar = document.getElementById("scroll-progress");
  if (!bar) return;
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
    bar.style.width = `${pct}%`;
  };
  window.addEventListener("scroll", update, { passive: true });
  update();
}

// --- 3D Perspective Tilt & Sheen ---
function initTiltCards() {
  document.querySelectorAll("#view-root .tilt-card").forEach((card) => {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = "1";

    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = (0.5 - py) * 7;
      const ry = (px - 0.5) * 7;
      card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
      card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

// --- Interactive Polaroid Desk Stack (photos.html) ---
let deckOrder = [0, 1, 2, 3];

function syncDeskPositions() {
  const deck = document.getElementById("polaroid-deck");
  const counter = document.getElementById("deck-counter");
  if (!deck) return;
  const cards = Array.from(deck.querySelectorAll(".deck-card"));
  cards.forEach((card, idx) => {
    const pos = deckOrder.indexOf(idx);
    card.setAttribute("data-pos", String(pos));
  });
  if (counter) {
    counter.textContent = `${deckOrder[0] + 1} / ${cards.length}`;
  }
}

function flickTopDeckCard(e) {
  const deck = document.getElementById("polaroid-deck");
  if (!deck) return;
  const topCard = deck.querySelector('.deck-card[data-pos="0"]');
  if (!topCard || topCard.classList.contains("flicking")) return;

  sound.playCardFlick();
  if (e && e.clientX) spawnSparks(e.clientX, e.clientY, 5);

  topCard.classList.add("flicking");
  setTimeout(() => {
    topCard.classList.remove("flicking");
    const first = deckOrder.shift();
    deckOrder.push(first);
    syncDeskPositions();
  }, 240);
}

// --- Scroll / Viewport Reveal ---
let revealObserver = null;

function initReveals() {
  const nodes = document.querySelectorAll("#view-root [data-reveal]");
  if (!nodes.length) return;
  if (revealObserver) revealObserver.disconnect();

  if (!("IntersectionObserver" in window)) {
    nodes.forEach((el) => el.classList.add("revealed"));
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = entry.target.dataset.delay || "0";
          entry.target.style.transitionDelay = `${delay}ms`;
          entry.target.classList.add("revealed");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
  );

  nodes.forEach((el) => revealObserver.observe(el));
}

// --- Chat Quotes, Memory Capsule & Glossary ---
let batchIndex = 0;
let glossaryIndex = 0;
let capsuleIndex = 0;

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderQuotes() {
  const quotesList = document.getElementById("quotes-list");
  if (!quotesList) return;
  const items = QUOTE_BATCHES[batchIndex];
  quotesList.innerHTML = items
    .map(
      (item) => `
      <article class="quote-entry">
        <span class="quote-date">${escapeHtml(item.date)}</span>
        ${item.lines
          .map(
            (l) => `
          <p class="quote-line">
            <span class="quote-who ${l.cls}">${escapeHtml(l.who)}:</span>
            <span>${escapeHtml(l.text)}</span>
          </p>
        `
          )
          .join("")}
      </article>
    `
    )
    .join("");
}

function renderCapsule() {
  const body = document.getElementById("capsule-body");
  const dateEl = document.getElementById("capsule-date");
  if (!body || !dateEl) return;
  const item = CAPSULE_QUOTES[capsuleIndex];
  dateEl.textContent = `Memory Capsule · ${item.date}`;
  body.innerHTML = `
    <span class="quote-who">${escapeHtml(item.who)}:</span>
    <span>${escapeHtml(item.text)}</span>
  `;
}

function renderGlossary() {
  const termsWrap = document.getElementById("glossary-terms");
  const defWrap = document.getElementById("glossary-def");
  if (!termsWrap || !defWrap) return;

  termsWrap.innerHTML = GLOSSARY.map(
    (g, i) => `
      <button
        class="glossary-term ${i === glossaryIndex ? "active" : ""}"
        type="button"
        data-gloss="${i}"
      >${escapeHtml(g.term)}</button>
    `
  ).join("");

  const active = GLOSSARY[glossaryIndex];
  defWrap.innerHTML = `
    <strong>${escapeHtml(active.meta)}</strong>
    <p>${escapeHtml(active.meaning)}</p>
    <em>${escapeHtml(active.example)}</em>
  `;
}

function initPageModules() {
  renderQuotes();
  renderCapsule();
  renderGlossary();
  syncDeskPositions();
  initTiltCards();
  initReveals();
  updateNavCurrent();
}

function updateNavCurrent() {
  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".masthead-nav a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === current || (current === "" && href === "index.html")) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

// --- Lightbox ---
let currentPhotoIdx = 0;

function ensureLightbox() {
  let lb = document.getElementById("lightbox");
  if (lb) return lb;
  lb = document.createElement("div");
  lb.id = "lightbox";
  lb.className = "lightbox";
  lb.hidden = true;
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.setAttribute("aria-labelledby", "lb-title");
  lb.innerHTML = `
    <div class="lb-backdrop" data-close></div>
    <figure class="lb-frame">
      <button class="lb-close" type="button" aria-label="Close photo" data-close>&times;</button>
      <img id="lb-img" alt="" />
      <figcaption class="lb-caption">
        <strong id="lb-title"></strong>
        <p id="lb-story"></p>
        <div class="lb-nav">
          <button class="text-link-btn" type="button" data-lb-prev>&larr; Previous</button>
          <button class="text-link-btn" type="button" data-lb-next>Next &rarr;</button>
        </div>
      </figcaption>
    </figure>
  `;
  document.body.appendChild(lb);
  return lb;
}

function openLightboxByKey(key) {
  const lightbox = ensureLightbox();
  const lbImg = document.getElementById("lb-img");
  const lbTitle = document.getElementById("lb-title");
  const lbStory = document.getElementById("lb-story");
  if (!lightbox || !PHOTOS[key]) return;

  currentPhotoIdx = Math.max(0, PHOTO_KEYS.indexOf(key));
  const p = PHOTOS[key];
  lbImg.src = p.src;
  lbImg.alt = p.title;
  lbTitle.textContent = p.title;
  lbStory.textContent = p.story;
  lightbox.hidden = false;
  sound.playSoftTap();
}

function stepLightbox(dir) {
  currentPhotoIdx = (currentPhotoIdx + dir + PHOTO_KEYS.length) % PHOTO_KEYS.length;
  openLightboxByKey(PHOTO_KEYS[currentPhotoIdx]);
}

function closeLightbox() {
  const lightbox = document.getElementById("lightbox");
  if (lightbox && !lightbox.hidden) {
    lightbox.hidden = true;
    sound.playSoftTap();
  }
}

// --- Smooth Cross-Page Wipe Transition ---
let navigating = false;

async function navigateTo(url, push = true) {
  if (navigating) return;
  navigating = true;
  const viewRoot = document.getElementById("view-root");
  const curtain = document.getElementById("page-curtain");
  sound.playPageTurn();

  if (viewRoot) viewRoot.classList.add("page-exit");
  if (curtain) {
    curtain.classList.remove("leave");
    curtain.classList.add("active");
  }

  try {
    const [res] = await Promise.all([
      fetch(url),
      new Promise((r) => setTimeout(r, 270))
    ]);
    if (!res.ok) throw new Error("Navigation failed");
    const html = await res.text();
    const doc = new DOMParser().parseFromString(html, "text/html");
    const nextMain = doc.getElementById("view-root");
    if (!nextMain || !viewRoot) {
      location.href = url;
      return;
    }

    document.title = doc.title;
    if (push) history.pushState({}, "", url);

    viewRoot.replaceWith(nextMain);
    window.scrollTo({ top: 0, behavior: "instant" });
    initPageModules();

    if (curtain) {
      curtain.classList.remove("active");
      curtain.classList.add("leave");
      setTimeout(() => curtain.classList.remove("leave"), 360);
    }
  } catch {
    location.href = url;
  } finally {
    navigating = false;
  }
}

// --- 3D Envelope Cover Opening ---
function initCover() {
  const cover = document.getElementById("cover");
  const openBtn = document.getElementById("open-btn");
  const shell = document.getElementById("site-shell");
  if (!cover || !openBtn || !shell) return;

  if (sessionStorage.getItem("honbun_opened") === "1") {
    cover.style.display = "none";
    shell.hidden = false;
    document.body.classList.remove("envelope-locked");
    return;
  }

  openBtn.addEventListener("click", (e) => {
    sessionStorage.setItem("honbun_opened", "1");
    sound.playEnvelopeOpen();
    spawnSparks(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 12);

    cover.classList.add("opening");
    setTimeout(() => {
      shell.hidden = false;
      document.body.classList.remove("envelope-locked");
      cover.classList.add("fade-out");
      initReveals();
      initTiltCards();
    }, 340);

    setTimeout(() => {
      cover.style.display = "none";
    }, 1050);
  });
}

// --- Global Event Listeners ---
document.addEventListener("click", (e) => {
  const soundBtn = e.target.closest("#sound-toggle");
  if (soundBtn) {
    sound.toggle();
    return;
  }

  const replayBtn = e.target.closest("#replay-cover");
  if (replayBtn) {
    sessionStorage.removeItem("honbun_opened");
    location.href = "index.html";
    return;
  }

  if (e.target.closest("#deck-next") || e.target.closest("#polaroid-deck")) {
    flickTopDeckCard(e);
    return;
  }

  if (e.target.closest("#deck-open-lightbox")) {
    const idx = deckOrder[0];
    const map = ["mirror", "looking", "pout", "cheek"];
    openLightboxByKey(map[idx] || "cheek");
    return;
  }

  if (e.target.closest("#capsule-next")) {
    const box = document.getElementById("capsule-box");
    sound.playCardFlick();
    spawnSparks(e.clientX, e.clientY, 6);
    if (box) {
      box.classList.add("flipping");
      setTimeout(() => {
        capsuleIndex = (capsuleIndex + 1) % CAPSULE_QUOTES.length;
        renderCapsule();
        box.classList.remove("flipping");
      }, 200);
    }
    return;
  }

  const sealBtn = e.target.closest("#wax-press-btn");
  if (sealBtn) {
    sound.playSealChime();
    spawnSparks(e.clientX, e.clientY, 10);
    sealBtn.classList.remove("pulsing");
    void sealBtn.offsetWidth;
    sealBtn.classList.add("pulsing");
    const msg = sealBtn.querySelector("span");
    if (msg) msg.textContent = "Kept safe with me · Tototot";
    return;
  }

  const cycleBtn = e.target.closest("#cycle-quotes");
  if (cycleBtn) {
    const quotesList = document.getElementById("quotes-list");
    sound.playPageTurn();
    if (quotesList) {
      quotesList.classList.add("turning-out");
      setTimeout(() => {
        batchIndex = (batchIndex + 1) % QUOTE_BATCHES.length;
        renderQuotes();
        quotesList.classList.remove("turning-out");
        quotesList.classList.add("turning-in");
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            quotesList.classList.remove("turning-in");
          });
        });
      }, 230);
    }
    return;
  }

  const glossBtn = e.target.closest("[data-gloss]");
  if (glossBtn) {
    glossaryIndex = Number(glossBtn.dataset.gloss);
    renderGlossary();
    sound.playSoftTap();
    return;
  }

  const photoTrigger = e.target.closest("[data-photo]");
  if (photoTrigger) {
    openLightboxByKey(photoTrigger.dataset.photo);
    return;
  }

  if (e.target.closest("[data-lb-prev]")) {
    stepLightbox(-1);
    return;
  }

  if (e.target.closest("[data-lb-next]")) {
    stepLightbox(1);
    return;
  }

  if (e.target.closest("[data-close]")) {
    closeLightbox();
    return;
  }

  const link = e.target.closest("a[href]");
  if (
    link &&
    location.protocol.startsWith("http") &&
    !e.metaKey &&
    !e.ctrlKey &&
    !e.shiftKey &&
    !link.hasAttribute("target")
  ) {
    const href = link.getAttribute("href");
    if (href && !href.startsWith("#") && !href.startsWith("http") && href.endsWith(".html")) {
      e.preventDefault();
      navigateTo(href, true);
    }
  }
});

document.addEventListener("keydown", (e) => {
  const lightbox = document.getElementById("lightbox");
  if (lightbox && !lightbox.hidden) {
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  }
});

window.addEventListener("popstate", () => {
  if (location.protocol.startsWith("http")) {
    navigateTo(location.pathname.split("/").pop() || "index.html", false);
  }
});

// --- Boot ---
initAmbientCanvas();
initScrollProgress();
sound.restoreFromSession();
initCover();
initPageModules();
