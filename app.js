const SECTION_COPY = {
  videoSubtitle: "Interactive cleanroom fabrication & etching timeline player for GitHub Pages.",
  gallerySubtitle: "High-contrast cleanroom specimen plates rendered directly in canvas for reliable static hosting."
};

const STAGES = [
  {
    code: "01",
    title: "Silicon Ingot Growth",
    whatItDoes: "Turns purified polysilicon chunks into a single, ultra-pure cylindrical crystal boule called an ingot.",
    howItWorks: "Polysilicon is melted above 1,414 C in a quartz crucible, dipped with a tiny seed crystal, and slowly pulled upward while rotating in the Czochralski method.",
    whyItCounts: "Every transistor on the wafer sits inside this crystal lattice; dislocations or metal impurities disrupt carrier mobility and ruin chips.",
    possibleIssues: "Slip dislocations, oxygen clustering, or stray metal atoms from the hot zone can cause crystal defects or nonuniform resistivity."
  },
  {
    code: "02",
    title: "Wafer Slicing & Polishing",
    whatItDoes: "Slices the cylindrical ingot into thin round wafers and polishes one face to near-atomic flatness.",
    howItWorks: "Diamond-coated wire saws slice hundreds of wafers at once, followed by edge rounding, lapping, etching, and chemical-mechanical planarization (CMP).",
    whyItCounts: "Extreme lithography lenses have a shallow depth of focus, so even tiny bow, warp, or surface haze blurs circuit patterns.",
    possibleIssues: "Saw marks, micro-cracks, surface haze, or particles left behind during polishing can scratch or contaminate later layers."
  },
  {
    code: "03",
    title: "Thermal Oxidation & Gate Stack",
    whatItDoes: "Grows a tightly controlled insulating oxide layer and builds the gate stack where transistor channels switch.",
    howItWorks: "Wafers are heated in controlled oxygen or steam environments to form high-integrity silicon dioxide, paired with high-k dielectrics and metal gates.",
    whyItCounts: "A gate oxide only a few nanometers thick controls channel current; if it leaks or varies in thickness, power draw and speed drift.",
    possibleIssues: "Pinholes, trapped charge, or thickness variation can cause gate leakage, threshold voltage shifts, or early breakdown."
  },
  {
    code: "04",
    title: "Photoresist Coating & Soft Bake",
    whatItDoes: "Spins a light-sensitive polymer film across the wafer and bakes out excess solvent so it is ready for exposure.",
    howItWorks: "A dispense nozzle drops liquid photoresist onto a spinning wafer for uniform thickness, then a hotplate drives off solvents.",
    whyItCounts: "Photoresist acts as the stencil for etching and doping; uneven thickness changes how light exposes tiny features.",
    possibleIssues: "Striations, edge beads, bubbles, or incomplete solvent removal can distort line widths or cause resist peeling."
  },
  {
    code: "05",
    title: "Photolithography Exposure",
    whatItDoes: "Projects the circuit mask pattern onto the photoresist using focused light step-and-scan exposures.",
    howItWorks: "A scanner steps across the wafer in exposure fields (shots), focusing light through a photomask onto the resist-coated surface.",
    whyItCounts: "This step sets the minimum transistor and wire dimensions across billions of devices on a single wafer.",
    possibleIssues: "Defocus, lens aberration, overlay shift, or mask particles can bridge adjacent lines or pinch narrow interconnects."
  },
  {
    code: "06",
    title: "Develop & Post-Exposure Bake",
    whatItDoes: "Washes away exposed or unexposed photoresist regions to leave a crisp 3D stencil on the wafer.",
    howItWorks: "A post-exposure bake smooths standing-wave ripples, and an alkaline developer dissolves soluble resist areas while rinsing the rest.",
    whyItCounts: "Any leftover resist scum blocks etching, while over-developing widens openings and changes feature dimensions.",
    possibleIssues: "Resist scum in trenches, pattern collapse on tall narrow lines, or CD (critical dimension) drift across the wafer."
  },
  {
    code: "07",
    title: "Etching (Dry Plasma & Wet)",
    whatItDoes: "Removes targeted material from open areas of the stencil to carve trenches, vias, and gate shapes.",
    howItWorks: "Reactive gas plasmas ion-bombard and chemically etch vertical profiles, while liquid etchants dissolve layers selectively.",
    whyItCounts: "Clean, well-proportioned sidewalls and exact stopping depth determine whether contacts and isolation trenches work reliably.",
    possibleIssues: "A single micro-particle or over-etching can ruin a die—or even an entire wafer—while wet vs. dry etch timing controls sidewall angle and undercut."
  },
  {
    code: "08",
    title: "Ion Implantation & Annealing",
    whatItDoes: "Injects dopant atoms into silicon to form n-type and p-type regions, then repairs crystal damage with heat.",
    howItWorks: "Dopant ions are accelerated to exact energies and implanted into exposed silicon, followed by rapid thermal annealing to activate dopants.",
    whyItCounts: "Dopant concentration and junction depth set how easily current flows and how cleanly transistors turn on and off.",
    possibleIssues: "Channeling along crystal planes, insufficient dopant activation, or excessive dopant diffusion can cause short-channel leakage."
  },
  {
    code: "09",
    title: "Thin-Film Deposition & CMP",
    whatItDoes: "Builds metal wiring layers and dielectric insulation, then polishes each layer flat before the next stack.",
    howItWorks: "CVD, ALD, or electroplating deposits conductors and insulators, and CMP levels the surface so upper wiring layers stay flat.",
    whyItCounts: "Modern chips stack dozens of wiring levels; uneven topography quickly compounds into focus and wiring defects.",
    possibleIssues: "Voids in narrow trenches, copper dishing, dielectric erosion, or delamination can raise resistance or open circuits."
  },
  {
    code: "10",
    title: "Wafer Probe, Dicing & Packaging",
    whatItDoes: "Tests individual dies on the wafer, saws them apart, and packages them into usable chip components.",
    howItWorks: "Automated probe cards test each die, diamond blades or lasers singulate the wafer, and dies are mounted with wire bonds or flip-chip/3D bumps.",
    whyItCounts: "Separating known-good dies from bad ones early avoids wasting packaging cost on defective silicon.",
    possibleIssues: "Probe mark damage, chipping during dicing, solder bridging, or thermal stress cracks during packaging."
  }
];

const PROCESS_CARDS = [
  {
    code: "CLEANROOM-01",
    name: "ISO Class Cleanroom & Bunny Suit",
    summary: "Airborne particle control and full-body gowning around wafers.",
    whatItDoes: "Keeps dust, skin flakes, hair, and lint out of wafer-handling zones.",
    howItWorks: "HEPA/ULPA laminar airflow sweeps particles downward while operators wear hoods, coveralls, masks, boots, and gloves.",
    whyItCounts: "One speck larger than a feature can short or block circuit lines across a die or wafer.",
    possibleIssues: "Improper gowning, loose fibers, or airflow turbulence can deposit microcontaminants onto exposed wafers."
  },
  {
    code: "LITHO-02",
    name: "Step-and-Scan Exposure Field",
    summary: "Repeats circuit die blocks across the wafer in stepped shots.",
    whatItDoes: "Exposes one reticle field at a time as the wafer stage steps across the full wafer.",
    howItWorks: "Precision stages align each shot to earlier layers while light projects the pattern through reduction optics.",
    whyItCounts: "Lets factories print hundreds of chips per wafer while holding nanometer-scale alignment.",
    possibleIssues: "Stage vibration, thermal drift, or overlay error can misalign upper metal layers to lower contacts."
  },
  {
    code: "ETCH-03",
    name: "Dry Reactive Ion Etch",
    summary: "Directional plasma etching for vertical walls and deep trenches.",
    whatItDoes: "Carves steep-walled features into films and silicon using ion-assisted chemical reactions.",
    howItWorks: "RF plasma generates radicals and accelerates ions vertically toward the wafer surface.",
    whyItCounts: "Preserves tight horizontal spacing so adjacent lines do not touch or short.",
    possibleIssues: "Polymer buildup, sidewall bowing, aspect-ratio-dependent etching lag, or plasma-induced charging damage."
  },
  {
    code: "ETCH-04",
    name: "Wet Chemical Etch",
    summary: "Liquid chemical bath or spray etching with high material selectivity.",
    whatItDoes: "Dissolves specific surface layers or cleans residues using liquid chemistries.",
    howItWorks: "Liquid etchants react isotropically in all directions unless masked or rate-limited.",
    whyItCounts: "Offers strong selectivity between certain films and fast bulk removal when controlled carefully.",
    possibleIssues: "Lateral undercutting beneath masks, stiction on delicate structures, or droplet/bubble marks."
  },
  {
    code: "CMP-05",
    name: "Chemical-Mechanical Planarization",
    summary: "Smooths and flattens wafer layers using slurry and a rotating pad.",
    whatItDoes: "Levels peaks and clears excess metal so the next lithography layer starts flat.",
    howItWorks: "Chemical slurry softens the surface while mechanical pressure against a rotating pad removes high spots.",
    whyItCounts: "Keeps multi-level wiring stacks flat enough for sharp focus and reliable metallization.",
    possibleIssues: "Dishing of wide metal lines, oxide erosion, or slurry micro-scratches."
  },
  {
    code: "PKG-06",
    name: "3D Die Stacking & TSVs",
    summary: "Connects stacked dies vertically with Through-Silicon Vias and bumps.",
    whatItDoes: "Shortens signal paths and boosts memory bandwidth by stacking dies vertically.",
    howItWorks: "Vertical vias pass through thinned silicon and join dies using micro-bumps or direct copper-to-copper bonding.",
    whyItCounts: "Delivers higher bandwidth per watt and compact footprints compared to side-by-side layouts.",
    possibleIssues: "Thermal expansion mismatch, voiding in vias, or alignment stress during bonding."
  }
];

const GALLERY_ITEMS = [
  {
    title: "300mm Patterned Silicon Wafer",
    caption: "Array of etched dies across a monocrystalline silicon wafer prior to dicing.",
    mode: "wafer",
    src: "./images/102722824p-03-02.jpg"
  },
  {
    title: "Wafer Die Grid & Shot Map",
    caption: "Repeated die blocks and exposure shot map across a wafer surface.",
    mode: "diegrid",
    src: "./images/shot_map_snapshot.gif"
  },
  {
    title: "Full Cleanroom Bunny Suit",
    caption: "Coverall, hood, face mask, boots, and gloves trap skin flakes and fibers.",
    mode: "suit",
    src: "./images/images.jpg"
  },
  {
    title: "Fab Gowning & Airflow Control",
    caption: "Unidirectional airflow and cleanroom controls keep particle counts low.",
    mode: "airflow",
    src: "./images/Unidirectional-flow-in-a-cleanroom.png"
  }
];

const DIAGRAM_ITEMS = [
  {
    title: "CMOS Inverter Cross-Section",
    caption: "Complementary NMOS and PMOS transistors sharing a common gate input.",
    mode: "cmos",
    src: "./images/images (1).jpg"
  },
  {
    title: "Lithography Mask Projection",
    caption: "Light source, condenser, photomask, and reduction lens exposing resist.",
    mode: "litho",
    src: "./images/images.png"
  },
  {
    title: "Wet vs. Dry Etch Profile",
    caption: "Isotropic undercutting vs. anisotropic vertical sidewall etching.",
    mode: "etchdiag",
    src: "./images/images (1).png"
  },
  {
    title: "Stacked Die TSV Architecture",
    caption: "Logic die linked to stacked memory dies via Through-Silicon Vias.",
    mode: "tsvdiag",
    src: "./images/images (2).png"
  }
];

const PACKAGING_MEDIA = {
  microbump: {
    src: "./images/images (2).jpg",
    alt: "Micro-bump stack architecture"
  },
  hybrid: {
    src: "./images/HybridBonding.avif",
    alt: "Hybrid bond stack architecture"
  },
  interposer: {
    src: "./images/images (3).jpg",
    alt: "2.5D silicon interposer architecture"
  }
};

const VIDEO_MEDIA_SRC = "./images/video.mp4";

const VIDEO_CHAPTERS = [
  { label: "00:00 Ingot & Wafer Prep", pct: 0 },
  { label: "00:15 Lithography Shots", pct: 25 },
  { label: "00:30 Wet & Dry Etching", pct: 50 },
  { label: "00:45 Deposition, CMP & Stack", pct: 75 }
];

let currentStageIndex = 0;
let wikiHoverEnabled = true;
let isShiftHeld = false;
let etchMode = "wet";
let etchDuration = 55;
let pkgMode = "microbump";
let simPlaying = false;
let simProgress = 0;
let lastFrameTime = 0;
let activeWikiTerm = "";

const telemetryTooltip = document.getElementById("telemetryTooltip");
const wikiTooltip = document.getElementById("wikiTooltip");

function applySectionCopy() {
  document.getElementById("videoSubtitle").textContent = SECTION_COPY.videoSubtitle;
  document.getElementById("gallerySubtitle").textContent = SECTION_COPY.gallerySubtitle;
}

function setActiveView(viewName) {
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === viewName);
  });
  document.querySelectorAll(".view-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `view-${viewName}`);
  });
  if (viewName === "walkthrough") {
    drawWalkthroughCanvas();
  } else if (viewName === "video") {
    const videoEl = document.getElementById("simVideoPlayer");
    if (!videoEl || videoEl.hidden) {
      drawSimVideoCanvas();
    }
  } else if (viewName === "etch") {
    drawEtchLabCanvas();
  } else if (viewName === "stacked") {
    renderPackagingVisual(pkgMode);
  }
}

function buildStageButtons() {
  const container = document.getElementById("stageButtons");
  container.innerHTML = "";
  STAGES.forEach((stage, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "stage-pill" + (idx === currentStageIndex ? " active" : "");
    btn.textContent = `${stage.code} • ${stage.title}`;
    btn.addEventListener("click", () => selectStage(idx));
    attachTelemetryHover(btn, {
      badge: `STAGE ${stage.code} / 10`,
      title: stage.title,
      whatItDoes: stage.whatItDoes,
      howItWorks: stage.howItWorks,
      whyItCounts: stage.whyItCounts,
      possibleIssues: stage.possibleIssues
    });
    container.appendChild(btn);
  });
}

function buildShotsBar() {
  const bar = document.getElementById("shotsBar");
  bar.innerHTML = "";
  for (let i = 1; i <= 10; i += 1) {
    const cell = document.createElement("div");
    cell.className = "shot-cell";
    cell.id = `shot-cell-${i}`;
    cell.textContent = `S${String(i).padStart(2, "0")}`;
    bar.appendChild(cell);
  }
}

function updateShotsBar() {
  const activeShot = Math.min(10, currentStageIndex + 1);
  for (let i = 1; i <= 10; i += 1) {
    const cell = document.getElementById(`shot-cell-${i}`);
    if (!cell) continue;
    cell.classList.toggle("done", i < activeShot);
    cell.classList.toggle("active", i === activeShot);
  }
}

function selectStage(index) {
  currentStageIndex = (index + STAGES.length) % STAGES.length;
  const stage = STAGES[currentStageIndex];

  document.getElementById("stageBadge").textContent = `STAGE ${stage.code} / 10`;
  document.getElementById("stageTitle").textContent = stage.title;
  document.getElementById("stageWhatItDoes").textContent = stage.whatItDoes;
  document.getElementById("stageHowItWorks").textContent = stage.howItWorks;
  document.getElementById("stageWhyItCounts").textContent = stage.whyItCounts;
  document.getElementById("stagePossibleIssues").textContent = stage.possibleIssues;

  document.querySelectorAll(".stage-pill").forEach((pill, idx) => {
    pill.classList.toggle("active", idx === currentStageIndex);
  });

  updateShotsBar();
  drawWalkthroughCanvas();
}

function drawWalkthroughCanvas() {
  const canvas = document.getElementById("walkthroughCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;

  ctx.fillStyle = "#0d081c";
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = "#241647";
  ctx.lineWidth = 1;
  for (let x = 0; x <= w; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y <= h; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  const cx = 210;
  const cy = 185;
  const radius = 120;

  ctx.strokeStyle = "#a855f7";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "#180f30";
  ctx.beginPath();
  ctx.arc(cx, cy, radius - 4, 0, Math.PI * 2);
  ctx.fill();

  const cols = 6;
  const rows = 6;
  const cellW = 28;
  const cellH = 24;
  const startX = cx - (cols * cellW) / 2;
  const startY = cy - (rows * cellH) / 2;
  const activeCount = Math.ceil(((currentStageIndex + 1) / STAGES.length) * (cols * rows));

  let idx = 0;
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      idx += 1;
      const dx = startX + c * cellW;
      const dy = startY + r * cellH;
      const dist = Math.hypot(dx + cellW / 2 - cx, dy + cellH / 2 - cy);
      if (dist < radius - 14) {
        const processed = idx <= activeCount;
        ctx.fillStyle = processed ? "#2d195c" : "#120b24";
        ctx.strokeStyle = processed ? "#fbbf24" : "#4c3282";
        ctx.lineWidth = 1;
        ctx.fillRect(dx + 2, dy + 2, cellW - 4, cellH - 4);
        ctx.strokeRect(dx + 2, dy + 2, cellW - 4, cellH - 4);
      }
    }
  }

  const stage = STAGES[currentStageIndex];
  ctx.fillStyle = "#f5f3ff";
  ctx.font = "600 18px 'Space Grotesk', sans-serif";
  ctx.fillText(`Stage ${stage.code}: ${stage.title}`, 375, 76);

  ctx.fillStyle = "#fbbf24";
  ctx.font = "500 13px 'JetBrains Mono', monospace";
  ctx.fillText(`PROGRESS: ${Math.round(((currentStageIndex + 1) / STAGES.length) * 100)}%`, 375, 108);

  const bars = [
    { label: "Crystal / Surface Integrity", val: 0.72 + currentStageIndex * 0.025 },
    { label: "Pattern Resolution", val: 0.45 + currentStageIndex * 0.05 },
    { label: "Cleanroom Particle Shield", val: 0.96 }
  ];

  bars.forEach((b, i) => {
    const by = 145 + i * 62;
    const clamped = Math.min(1, b.val);
    ctx.fillStyle = "#b7aed4";
    ctx.font = "12px 'Space Grotesk', sans-serif";
    ctx.fillText(b.label, 375, by);

    ctx.fillStyle = "#1c1338";
    ctx.fillRect(375, by + 8, 330, 18);

    ctx.fillStyle = i === 1 ? "#c084fc" : "#f59e0b";
    ctx.fillRect(375, by + 8, 330 * clamped, 18);

    ctx.strokeStyle = "#3b2669";
    ctx.strokeRect(375, by + 8, 330, 18);
  });
}

function buildProcessCards() {
  const grid = document.getElementById("processCardsGrid");
  grid.innerHTML = "";
  PROCESS_CARDS.forEach((card) => {
    const el = document.createElement("div");
    el.className = "process-card";
    el.innerHTML = `
      <div class="proc-code">${card.code}</div>
      <div class="proc-name">${card.name}</div>
      <div class="proc-summary">${card.summary}</div>
    `;
    attachTelemetryHover(el, {
      badge: card.code,
      title: card.name,
      whatItDoes: card.whatItDoes,
      howItWorks: card.howItWorks,
      whyItCounts: card.whyItCounts,
      possibleIssues: card.possibleIssues
    });
    grid.appendChild(el);
  });
}

function positionTooltip(tooltipEl, clientX, clientY) {
  const pad = 14;
  const rect = tooltipEl.getBoundingClientRect();
  let left = clientX + pad;
  let top = clientY + pad;

  if (left + rect.width > window.innerWidth - 10) {
    left = Math.max(10, clientX - rect.width - pad);
  }
  if (top + rect.height > window.innerHeight - 10) {
    top = Math.max(10, clientY - rect.height - pad);
  }

  tooltipEl.style.left = `${left}px`;
  tooltipEl.style.top = `${top}px`;
}

function attachTelemetryHover(element, data) {
  element.addEventListener("mouseenter", (e) => {
    document.getElementById("ttBadge").textContent = data.badge;
    document.getElementById("ttTitle").textContent = data.title;
    document.getElementById("ttWhatItDoes").textContent = data.whatItDoes;
    document.getElementById("ttHowItWorks").textContent = data.howItWorks;
    document.getElementById("ttWhyItCounts").textContent = data.whyItCounts;
    document.getElementById("ttPossibleIssues").textContent = data.possibleIssues;
    telemetryTooltip.hidden = false;
    positionTooltip(telemetryTooltip, e.clientX, e.clientY);
  });

  element.addEventListener("mousemove", (e) => {
    if (!telemetryTooltip.hidden) {
      positionTooltip(telemetryTooltip, e.clientX, e.clientY);
    }
  });

  element.addEventListener("mouseleave", () => {
    telemetryTooltip.hidden = true;
  });
}

function formatSeconds(sec) {
  const safeSec = Number.isFinite(sec) && sec >= 0 ? Math.round(sec) : 0;
  const mm = String(Math.floor(safeSec / 60)).padStart(2, "0");
  const ss = String(safeSec % 60).padStart(2, "0");
  return `${mm}:${ss}`;
}

function getActiveDuration() {
  const videoEl = document.getElementById("simVideoPlayer");
  if (videoEl && !videoEl.hidden && Number.isFinite(videoEl.duration) && videoEl.duration > 0) {
    return videoEl.duration;
  }
  return 60;
}

function updateVideoControls() {
  const scrubber = document.getElementById("simScrubber");
  const label = document.getElementById("simTimeLabel");
  const playBtn = document.getElementById("simPlayBtn");
  const videoEl = document.getElementById("simVideoPlayer");
  const duration = getActiveDuration();
  const currentSec =
    videoEl && !videoEl.hidden && Number.isFinite(videoEl.currentTime)
      ? videoEl.currentTime
      : (simProgress / 100) * duration;

  scrubber.value = String(Math.round(simProgress));
  label.textContent = `${formatSeconds(currentSec)} / ${formatSeconds(duration)}`;
  playBtn.textContent = simPlaying ? "Pause" : "Play";
}

function drawSimVideoCanvas() {
  const canvas = document.getElementById("simVideoCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;

  ctx.fillStyle = "#0d081c";
  ctx.fillRect(0, 0, w, h);

  const stageIdx = Math.min(STAGES.length - 1, Math.floor((simProgress / 100) * STAGES.length));
  const stage = STAGES[stageIdx];

  ctx.strokeStyle = "#3b2669";
  ctx.strokeRect(24, 24, w - 48, h - 48);

  ctx.fillStyle = "#fbbf24";
  ctx.font = "600 14px 'JetBrains Mono', monospace";
  ctx.fillText(`CLEANROOM TELEMETRY FEED • STAGE ${stage.code}`, 48, 62);

  ctx.fillStyle = "#f5f3ff";
  ctx.font = "700 26px 'Space Grotesk', sans-serif";
  ctx.fillText(stage.title, 48, 98);

  ctx.fillStyle = "#b7aed4";
  ctx.font = "15px 'Space Grotesk', sans-serif";
  ctx.fillText(stage.whatItDoes, 48, 132);

  const pulseX = 48 + ((simProgress % 25) / 25) * (w - 180);
  ctx.fillStyle = "#180f30";
  ctx.fillRect(48, 165, w - 96, 175);
  ctx.strokeStyle = "#a855f7";
  ctx.strokeRect(48, 165, w - 96, 175);

  for (let i = 0; i < 8; i += 1) {
    const bx = 85 + i * 95;
    ctx.fillStyle = i <= Math.floor((simProgress / 100) * 7) ? "#351c66" : "#221542";
    ctx.strokeStyle = "#fbbf24";
    ctx.fillRect(bx, 215, 70, 75);
    ctx.strokeRect(bx, 215, 70, 75);
  }

  ctx.fillStyle = "#fbbf24";
  ctx.fillRect(pulseX, 172, 10, 161);

  ctx.fillStyle = "#c084fc";
  ctx.font = "13px 'JetBrains Mono', monospace";
  ctx.fillText(`Possible Issue Watch: ${stage.possibleIssues}`, 48, 372);
}

function setupVideoElement() {
  const videoEl = document.getElementById("simVideoPlayer");
  const canvasEl = document.getElementById("simVideoCanvas");
  if (!videoEl || !canvasEl) return;

  videoEl.src = VIDEO_MEDIA_SRC;
  videoEl.addEventListener("loadedmetadata", () => {
    updateVideoControls();
  });
  videoEl.addEventListener("error", () => {
    videoEl.hidden = true;
    canvasEl.hidden = false;
    drawSimVideoCanvas();
    updateVideoControls();
  });
  videoEl.addEventListener("timeupdate", () => {
    if (!Number.isFinite(videoEl.duration) || videoEl.duration <= 0) return;
    simProgress = (videoEl.currentTime / videoEl.duration) * 100;
    updateVideoControls();
  });
  videoEl.addEventListener("ended", () => {
    simPlaying = false;
    updateVideoControls();
  });
}

function buildVideoChapters() {
  const container = document.getElementById("videoChapters");
  container.innerHTML = "";
  VIDEO_CHAPTERS.forEach((ch) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chapter-btn";
    btn.textContent = ch.label;
    btn.addEventListener("click", () => {
      const videoEl = document.getElementById("simVideoPlayer");
      simProgress = ch.pct;
      simPlaying = false;
      if (videoEl && !videoEl.hidden && Number.isFinite(videoEl.duration) && videoEl.duration > 0) {
        videoEl.pause();
        videoEl.currentTime = (ch.pct / 100) * videoEl.duration;
      } else {
        drawSimVideoCanvas();
      }
      updateVideoControls();
    });
    container.appendChild(btn);
  });
}

function renderPlateArt(canvas, mode) {
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  ctx.fillStyle = "#0d081c";
  ctx.fillRect(0, 0, w, h);

  if (mode === "wafer" || mode === "diegrid") {
    ctx.strokeStyle = "#c084fc";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 68, 0, Math.PI * 2);
    ctx.stroke();

    for (let gx = -48; gx <= 48; gx += 24) {
      for (let gy = -48; gy <= 48; gy += 24) {
        if (Math.hypot(gx, gy) < 56) {
          ctx.fillStyle = mode === "diegrid" ? "#351c66" : "#1d1238";
          ctx.strokeStyle = "#fbbf24";
          ctx.lineWidth = 1;
          ctx.fillRect(w / 2 + gx - 9, h / 2 + gy - 9, 18, 18);
          ctx.strokeRect(w / 2 + gx - 9, h / 2 + gy - 9, 18, 18);
        }
      }
    }
  } else if (mode === "suit" || mode === "airflow") {
    ctx.strokeStyle = "#fbbf24";
    ctx.lineWidth = 2;
    ctx.strokeRect(w / 2 - 34, 34, 68, 118);
    ctx.beginPath();
    ctx.arc(w / 2, 64, 18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "#34d399";
    for (let i = -2; i <= 2; i += 1) {
      const x = w / 2 + i * 28;
      ctx.beginPath();
      ctx.moveTo(x, 16);
      ctx.lineTo(x, 162);
      ctx.stroke();
    }
  } else if (mode === "cmos") {
    ctx.fillStyle = "#2b1954";
    ctx.fillRect(40, 96, 180, 44);
    ctx.fillStyle = "#fbbf24";
    ctx.fillRect(74, 56, 26, 40);
    ctx.fillRect(158, 56, 26, 40);
    ctx.strokeStyle = "#c084fc";
    ctx.strokeRect(40, 96, 180, 44);
  } else if (mode === "litho") {
    ctx.fillStyle = "#fbbf24";
    ctx.fillRect(114, 22, 32, 16);
    ctx.strokeStyle = "#c084fc";
    ctx.strokeRect(86, 62, 88, 18);
    ctx.strokeStyle = "#34d399";
    ctx.beginPath();
    ctx.moveTo(110, 80);
    ctx.lineTo(76, 146);
    ctx.moveTo(150, 80);
    ctx.lineTo(184, 146);
    ctx.stroke();
  } else if (mode === "etchdiag") {
    ctx.fillStyle = "#1c1338";
    ctx.fillRect(35, 105, 190, 45);
    ctx.fillStyle = "#fbbf24";
    ctx.fillRect(35, 85, 65, 20);
    ctx.fillRect(160, 85, 65, 20);
    ctx.strokeStyle = "#c084fc";
    ctx.strokeRect(100, 105, 60, 45);
  } else if (mode === "tsvdiag") {
    ctx.strokeStyle = "#fbbf24";
    ctx.strokeRect(55, 34, 150, 38);
    ctx.strokeRect(55, 92, 150, 38);
    ctx.strokeStyle = "#34d399";
    ctx.beginPath();
    ctx.moveTo(95, 72);
    ctx.lineTo(95, 92);
    ctx.moveTo(165, 72);
    ctx.lineTo(165, 92);
    ctx.stroke();
  }
}

function appendCardVisual(card, item) {
  if (item.src) {
    const img = document.createElement("img");
    img.src = item.src;
    img.alt = item.title;
    img.loading = "lazy";
    img.style.width = "100%";
    img.style.height = "175px";
    img.style.objectFit = "cover";
    img.style.display = "block";
    img.style.borderBottom = "1px solid var(--border-line)";
    img.addEventListener("error", () => {
      const cvs = document.createElement("canvas");
      cvs.width = 260;
      cvs.height = 175;
      renderPlateArt(cvs, item.mode);
      img.replaceWith(cvs);
    });
    card.appendChild(img);
    return;
  }

  const cvs = document.createElement("canvas");
  cvs.width = 260;
  cvs.height = 175;
  renderPlateArt(cvs, item.mode);
  card.appendChild(cvs);
}

function buildGallery() {
  const galleryGrid = document.getElementById("galleryGrid");
  const diagramsGrid = document.getElementById("diagramsGrid");
  galleryGrid.innerHTML = "";
  diagramsGrid.innerHTML = "";

  GALLERY_ITEMS.forEach((item) => {
    const card = document.createElement("div");
    card.className = "gallery-card";
    appendCardVisual(card, item);
    const cap = document.createElement("div");
    cap.className = "gallery-caption";
    cap.innerHTML = `<strong>${item.title}</strong><span>${item.caption}</span>`;
    card.appendChild(cap);
    galleryGrid.appendChild(card);
  });

  DIAGRAM_ITEMS.forEach((item) => {
    const card = document.createElement("div");
    card.className = "gallery-card";
    appendCardVisual(card, item);
    const cap = document.createElement("div");
    cap.className = "gallery-caption";
    cap.innerHTML = `<strong>${item.title}</strong><span>${item.caption}</span>`;
    card.appendChild(cap);
    diagramsGrid.appendChild(card);
  });
}

function updateEtchLabUI() {
  document.getElementById("etchWetBtn").classList.toggle("active", etchMode === "wet");
  document.getElementById("etchDryBtn").classList.toggle("active", etchMode === "dry");

  let endpointText = "Nominal Endpoint";
  if (etchDuration < 35) {
    endpointText = "Under-Etched (Residual Film)";
  } else if (etchDuration > 75) {
    endpointText = "Over-Etched (Past Endpoint)";
  }

  document.getElementById("etchTimeReadout").textContent = `${etchDuration}% (${endpointText})`;
  document.getElementById("etchEndpointStatus").textContent = endpointText;

  if (etchMode === "wet") {
    document.getElementById("etchProfileStatus").textContent = "Isotropic / Lateral Undercutting";
    document.getElementById("etchWhatItDoes").textContent =
      "Liquid chemical etchant dissolves exposed material evenly in all directions, including sideways under the mask edge.";
    document.getElementById("etchPossibleIssues").textContent =
      "Sideways undercutting narrows features and can lift mask edges; timing is critical because liquid chemistry keeps reacting until rinsed.";
  } else {
    document.getElementById("etchProfileStatus").textContent = "Anisotropic / Directional Vertical Walls";
    document.getElementById("etchWhatItDoes").textContent =
      "Plasma ions and reactive gases etch primarily downward along the electric field to form steep sidewalls.";
    document.getElementById("etchPossibleIssues").textContent =
      "Over-etching can erode underlying stop layers or sidewall liners, while under-etching leaves conductive or insulating residue.";
  }

  drawEtchLabCanvas();
}

function drawEtchLabCanvas() {
  const canvas = document.getElementById("etchCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;

  ctx.fillStyle = "#0d081c";
  ctx.fillRect(0, 0, w, h);

  const baseY = 230;
  const filmTopY = 150;
  const trenchCenter = w / 2;
  const progressRatio = etchDuration / 100;

  ctx.fillStyle = "#221542";
  ctx.fillRect(60, baseY, w - 120, 65);
  ctx.strokeStyle = "#3b2669";
  ctx.strokeRect(60, baseY, w - 120, 65);

  const depth = Math.min(80, progressRatio * 105);
  const openingHalf = 42;
  const undercut = etchMode === "wet" ? progressRatio * 28 : progressRatio * 4;

  ctx.fillStyle = "#5b36a6";
  ctx.fillRect(60, filmTopY, trenchCenter - openingHalf - 60, baseY - filmTopY);
  ctx.fillRect(trenchCenter + openingHalf, filmTopY, w - 60 - (trenchCenter + openingHalf), baseY - filmTopY);

  if (depth < 80) {
    ctx.fillStyle = "#5b36a6";
    ctx.fillRect(trenchCenter - openingHalf, filmTopY + depth, openingHalf * 2, 80 - depth);
  }

  if (etchMode === "wet" && progressRatio > 0.25) {
    ctx.fillStyle = "#0d081c";
    ctx.fillRect(trenchCenter - openingHalf - undercut, filmTopY, undercut, Math.min(80, depth));
    ctx.fillRect(trenchCenter + openingHalf, filmTopY, undercut, Math.min(80, depth));
  }

  ctx.fillStyle = "#fbbf24";
  ctx.fillRect(60, filmTopY - 18, trenchCenter - openingHalf - 60, 18);
  ctx.fillRect(trenchCenter + openingHalf, filmTopY - 18, w - 60 - (trenchCenter + openingHalf), 18);

  ctx.fillStyle = "#f5f3ff";
  ctx.font = "600 14px 'JetBrains Mono', monospace";
  ctx.fillText(
    `MODE: ${etchMode.toUpperCase()}  |  DEPTH: ${Math.round(depth)}nm  |  UNDERCUT: ${Math.round(undercut)}nm`,
    60,
    46
  );
}

function renderPackagingVisual(mode) {
  const canvas = document.getElementById("stackedCanvas");
  if (!canvas) return;
  const layout = canvas.parentElement;
  let img = document.getElementById("stackedMediaImg");
  if (!img) {
    img = document.createElement("img");
    img.id = "stackedMediaImg";
    img.style.width = "100%";
    img.style.height = "340px";
    img.style.objectFit = "cover";
    img.style.display = "block";
    img.style.border = "1px solid var(--border-line)";
    img.addEventListener("error", () => {
      img.hidden = true;
      canvas.hidden = false;
      drawStackedCanvas();
    });
    layout.insertBefore(img, canvas);
  }

  const entry = PACKAGING_MEDIA[mode];
  if (entry && entry.src) {
    img.alt = entry.alt;
    img.hidden = false;
    canvas.hidden = true;
    img.src = entry.src;
  } else {
    img.hidden = true;
    canvas.hidden = false;
    drawStackedCanvas();
  }
}

function setPackagingMode(mode) {
  pkgMode = mode;
  document.getElementById("pkgMicrobumpBtn").classList.toggle("active", mode === "microbump");
  document.getElementById("pkgHybridBtn").classList.toggle("active", mode === "hybrid");
  document.getElementById("pkgInterposerBtn").classList.toggle("active", mode === "interposer");

  const info = {
    microbump: {
      what: "Stacks dies vertically using tiny solder or tin-silver micro-bumps and Through-Silicon Vias (TSVs).",
      how: "Dies with vertical TSVs are aligned and reflow-bonded with underfill to carry signals and power between layers.",
      why: "Increases memory bandwidth and density while keeping interconnect distances short.",
      issues: "Bump bridging, underfill voids, or thermal stress across stacked dies can lower yield."
    },
    hybrid: {
      what: "Joins stacked dies directly copper-to-copper and oxide-to-oxide without solder micro-bumps.",
      how: "Ultra-smooth surfaces are bonded at room temperature and annealed to fuse copper pads.",
      why: "Enables finer connection pitch, lower resistance, and thinner vertical stacks.",
      issues: "Requires extreme surface cleanliness and flatness; particles or misalignment block bonding."
    },
    interposer: {
      what: "Places compute and memory dies side-by-side atop a silicon interposer with fine redistribution wiring.",
      how: "High-density traces on the interposer route wide buses between logic and memory stacks.",
      why: "Connects wide interfaces reliably without forcing all logic and memory into one giant die.",
      issues: "Warpage during thermal cycling, interposer routing congestion, or micro-bump fatigue."
    }
  }[mode];

  document.getElementById("pkgWhatItDoes").textContent = info.what;
  document.getElementById("pkgHowItWorks").textContent = info.how;
  document.getElementById("pkgWhyItCounts").textContent = info.why;
  document.getElementById("pkgPossibleIssues").textContent = info.issues;

  renderPackagingVisual(mode);
}

function drawStackedCanvas() {
  const canvas = document.getElementById("stackedCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;

  ctx.fillStyle = "#0d081c";
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = "#221542";
  ctx.fillRect(90, 245, w - 180, 42);
  ctx.strokeStyle = "#3b2669";
  ctx.strokeRect(90, 245, w - 180, 42);

  if (pkgMode === "interposer") {
    ctx.fillStyle = "#2b1954";
    ctx.fillRect(140, 195, w - 280, 32);
    ctx.strokeStyle = "#c084fc";
    ctx.strokeRect(140, 195, w - 280, 32);

    ctx.fillStyle = "#351c66";
    ctx.strokeStyle = "#fbbf24";
    ctx.fillRect(160, 120, 160, 62);
    ctx.strokeRect(160, 120, 160, 62);
    ctx.fillRect(420, 120, 180, 62);
    ctx.strokeRect(420, 120, 180, 62);
  } else {
    const gap = pkgMode === "hybrid" ? 6 : 22;
    const layers = [180, 180 - (62 + gap), 180 - 2 * (62 + gap)];
    layers.forEach((yTop, i) => {
      if (yTop > 20) {
        ctx.fillStyle = i === 0 ? "#2b1954" : "#351c66";
        ctx.strokeStyle = i === 0 ? "#c084fc" : "#fbbf24";
        ctx.fillRect(220, yTop, w - 440, 56);
        ctx.strokeRect(220, yTop, w - 440, 56);
      }
    });

    ctx.fillStyle = "#34d399";
    for (let x = 265; x <= w - 265; x += 55) {
      ctx.fillRect(x, 125, 10, 120);
    }
  }

  ctx.fillStyle = "#f5f3ff";
  ctx.font = "600 13px 'JetBrains Mono', monospace";
  ctx.fillText(`PACKAGING ARCHITECTURE: ${pkgMode.toUpperCase()}`, 90, 40);
}

async function lookupWikipediaTerm(term, x, y) {
  const clean = term.replace(/[^a-zA-Z0-9-]/g, "");
  if (clean.length < 3 || activeWikiTerm === clean) return;
  activeWikiTerm = clean;

  document.getElementById("wikiTerm").textContent = clean;
  document.getElementById("wikiExtract").textContent = "Looking up summary...";
  document.getElementById("wikiLink").href = `https://en.wikipedia.org/wiki/${encodeURIComponent(clean)}`;
  wikiTooltip.hidden = false;
  positionTooltip(wikiTooltip, x, y);

  try {
    const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(clean)}`);
    if (!res.ok) throw new Error("Not found");
    const data = await res.json();
    if (activeWikiTerm !== clean) return;
    document.getElementById("wikiExtract").textContent = data.extract || "Summary unavailable.";
    if (data.content_urls && data.content_urls.desktop && data.content_urls.desktop.page) {
      document.getElementById("wikiLink").href = data.content_urls.desktop.page;
    }
  } catch (_err) {
    if (activeWikiTerm !== clean) return;
    document.getElementById("wikiExtract").textContent = "No direct Wikipedia summary found for this word.";
  }
}

function setupWikiHover() {
  const toggleBtn = document.getElementById("wikiToggleBtn");
  toggleBtn.addEventListener("click", () => {
    wikiHoverEnabled = !wikiHoverEnabled;
    toggleBtn.classList.toggle("active", wikiHoverEnabled);
    toggleBtn.textContent = `Word Wiki Hover: ${wikiHoverEnabled ? "ON" : "OFF"}`;
    if (!wikiHoverEnabled) {
      wikiTooltip.hidden = true;
      activeWikiTerm = "";
    }
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Shift") isShiftHeld = true;
  });

  window.addEventListener("keyup", (e) => {
    if (e.key === "Shift") isShiftHeld = false;
  });

  document.addEventListener("mouseover", (e) => {
    if (!wikiHoverEnabled && !isShiftHeld) return;
    if (e.target.closest("#wikiTooltip") || e.target.closest("#telemetryTooltip") || e.target.tagName === "CANVAS" || e.target.tagName === "VIDEO") {
      return;
    }
    const range = document.caretRangeFromPoint ? document.caretRangeFromPoint(e.clientX, e.clientY) : null;
    if (!range || !range.startContainer || range.startContainer.nodeType !== Node.TEXT_NODE) return;
    const text = range.startContainer.textContent || "";
    const offset = range.startOffset;
    const left = text.slice(0, offset).match(/[a-zA-Z0-9-]+$/);
    const right = text.slice(offset).match(/^[a-zA-Z0-9-]+/);
    const word = `${left ? left[0] : ""}${right ? right[0] : ""}`;
    if (word.length >= 4) {
      lookupWikipediaTerm(word, e.clientX, e.clientY);
    }
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest("#wikiTooltip")) {
      wikiTooltip.hidden = true;
      activeWikiTerm = "";
    }
  });
}

function stepVideoLoop(timestamp) {
  if (!lastFrameTime) lastFrameTime = timestamp;
  const dt = (timestamp - lastFrameTime) / 1000;
  lastFrameTime = timestamp;

  const videoEl = document.getElementById("simVideoPlayer");
  if (simPlaying && (!videoEl || videoEl.hidden)) {
    const duration = getActiveDuration();
    simProgress += (dt / duration) * 100;
    if (simProgress >= 100) {
      simProgress = 100;
      simPlaying = false;
    }
    updateVideoControls();
    drawSimVideoCanvas();
  }

  requestAnimationFrame(stepVideoLoop);
}

function bindEvents() {
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => setActiveView(btn.dataset.view));
  });

  document.getElementById("prevStageBtn").addEventListener("click", () => selectStage(currentStageIndex - 1));
  document.getElementById("nextStageBtn").addEventListener("click", () => selectStage(currentStageIndex + 1));

  document.getElementById("simPlayBtn").addEventListener("click", () => {
    const videoEl = document.getElementById("simVideoPlayer");
    if (videoEl && !videoEl.hidden) {
      if (videoEl.paused) {
        videoEl.play().catch(() => {});
        simPlaying = true;
      } else {
        videoEl.pause();
        simPlaying = false;
      }
      updateVideoControls();
      return;
    }

    if (simProgress >= 100) simProgress = 0;
    simPlaying = !simPlaying;
    updateVideoControls();
  });

  document.getElementById("simResetBtn").addEventListener("click", () => {
    const videoEl = document.getElementById("simVideoPlayer");
    simPlaying = false;
    simProgress = 0;
    if (videoEl && !videoEl.hidden) {
      videoEl.pause();
      videoEl.currentTime = 0;
    } else {
      drawSimVideoCanvas();
    }
    updateVideoControls();
  });

  document.getElementById("simScrubber").addEventListener("input", (e) => {
    const videoEl = document.getElementById("simVideoPlayer");
    simPlaying = false;
    simProgress = Number(e.target.value);
    if (videoEl && !videoEl.hidden && Number.isFinite(videoEl.duration) && videoEl.duration > 0) {
      videoEl.pause();
      videoEl.currentTime = (simProgress / 100) * videoEl.duration;
    } else {
      drawSimVideoCanvas();
    }
    updateVideoControls();
  });

  document.getElementById("etchWetBtn").addEventListener("click", () => {
    etchMode = "wet";
    updateEtchLabUI();
  });

  document.getElementById("etchDryBtn").addEventListener("click", () => {
    etchMode = "dry";
    updateEtchLabUI();
  });

  document.getElementById("etchTimeSlider").addEventListener("input", (e) => {
    etchDuration = Number(e.target.value);
    updateEtchLabUI();
  });

  document.getElementById("pkgMicrobumpBtn").addEventListener("click", () => setPackagingMode("microbump"));
  document.getElementById("pkgHybridBtn").addEventListener("click", () => setPackagingMode("hybrid"));
  document.getElementById("pkgInterposerBtn").addEventListener("click", () => setPackagingMode("interposer"));
}

document.addEventListener("DOMContentLoaded", () => {
  applySectionCopy();
  buildStageButtons();
  buildShotsBar();
  buildProcessCards();
  buildVideoChapters();
  buildGallery();
  setupVideoElement();
  bindEvents();
  setupWikiHover();
  selectStage(0);
  updateVideoControls();
  drawSimVideoCanvas();
  updateEtchLabUI();
  setPackagingMode("microbump");
  requestAnimationFrame(stepVideoLoop);
});