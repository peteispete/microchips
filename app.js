const tabWalkthrough = document.getElementById("tabWalkthrough");
const tabVideo = document.getElementById("tabVideo");
const tabGallery = document.getElementById("tabGallery");
const tabEtchLab = document.getElementById("tabEtchLab");
const tabStacked = document.getElementById("tabStacked");

const walkthroughView = document.getElementById("walkthroughView");
const videoView = document.getElementById("videoView");
const galleryView = document.getElementById("galleryView");
const etchLabView = document.getElementById("etchLabView");
const stackedView = document.getElementById("stackedView");

const walkthroughCanvas = document.getElementById("walkthroughCanvas");
const wCtx = walkthroughCanvas.getContext("2d");

const etchLabCanvas = document.getElementById("etchLabCanvas");
const eCtx = etchLabCanvas.getContext("2d");

const stackedCanvas = document.getElementById("stackedCanvas");
const sCtx = stackedCanvas.getContext("2d");

function setActiveModule(moduleKey) {
  const map = {
    walkthrough: { tab: tabWalkthrough, view: walkthroughView },
    video: { tab: tabVideo, view: videoView },
    gallery: { tab: tabGallery, view: galleryView },
    etchLab: { tab: tabEtchLab, view: etchLabView },
    stacked: { tab: tabStacked, view: stackedView }
  };

  Object.entries(map).forEach(([key, entry]) => {
    const active = key === moduleKey;
    entry.tab.classList.toggle("active", active);
    entry.tab.setAttribute("aria-selected", String(active));
    entry.view.hidden = !active;
  });

  syncAllCanvasSizes();
  if (moduleKey === "walkthrough") {
    drawWalkthroughCanvas();
  } else if (moduleKey === "etchLab") {
    updateEtchLabUI();
  } else if (moduleKey === "stacked") {
    drawStackedCanvas();
  }
}

tabWalkthrough.addEventListener("click", () => setActiveModule("walkthrough"));
tabVideo.addEventListener("click", () => setActiveModule("video"));
tabGallery.addEventListener("click", () => setActiveModule("gallery"));
tabEtchLab.addEventListener("click", () => setActiveModule("etchLab"));
tabStacked.addEventListener("click", () => setActiveModule("stacked"));

function configureCanvasScale(canvasEl, context2d, cssHeight) {
  if (!canvasEl || canvasEl.offsetParent === null) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const rect = canvasEl.getBoundingClientRect();
  const width = Math.max(280, Math.floor(rect.width));
  canvasEl.width = Math.floor(width * dpr);
  canvasEl.height = Math.floor(cssHeight * dpr);
  context2d.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function syncAllCanvasSizes() {
  configureCanvasScale(walkthroughCanvas, wCtx, 330);
  configureCanvasScale(etchLabCanvas, eCtx, 290);
  configureCanvasScale(stackedCanvas, sCtx, 295);
}

window.addEventListener("resize", () => {
  syncAllCanvasSizes();
  drawWalkthroughCanvas();
  updateEtchLabUI();
  drawStackedCanvas();
});

const fabStages = [
  {
    code: "01",
    shortLabel: "Silicon Ingot",
    name: "01 • Silicon Ingot Growth",
    aspect: "Bulk Crystal",
    undercut: "0.0 nm",
    window: "1,420 °C • 99.999999999%",
    detail: "Purified electronic-grade silicon is melted and pulled from a seed crystal to grow a large single-crystal ingot (boule)."
  },
  {
    code: "02",
    shortLabel: "Slice & Polish",
    name: "02 • Wafer Slicing & Polishing",
    aspect: "300 mm &times; 775 µm",
    undercut: "0.0 nm",
    window: "Wire Saw • Lapping & CMP",
    detail: "The ingot is sliced into thin wafers, edge-rounded, lapped, etched, and polished to an ultra-flat mirror finish."
  },
  {
    code: "03",
    shortLabel: "Oxidation",
    name: "03 • Thermal Oxidation",
    aspect: "1.5–40 nm SiO2",
    undercut: "0.0 nm",
    window: "850–1,100 °C • Dry/Wet O2",
    detail: "Controlled furnace oxidation forms a uniform silicon dioxide insulating layer directly on the silicon surface."
  },
  {
    code: "04",
    shortLabel: "Lithography",
    name: "04 • Photolithography",
    aspect: "Pattern Transfer",
    undercut: "0.0 nm",
    window: "DUV / EUV • Photoresist",
    detail: "Photoresist is coated onto the wafer, exposed through a patterned mask, and developed to define feature openings."
  },
  {
    code: "05",
    shortLabel: "Etching",
    name: "05 • Plasma / RIE Etching",
    aspect: "4 : 1 to 50 : 1",
    undercut: "1.2–4.5 nm",
    window: "RF Bias + Plasma Radicals",
    detail: "Reactive ion etching and plasma chemistry selectively remove exposed material to form trenches, gates, and vias."
  },
  {
    code: "06",
    shortLabel: "Doping",
    name: "06 • Doping & Ion Implantation",
    aspect: "Junction Profile",
    undercut: "0.0 nm",
    window: "Ion Beam • Thermal Anneal",
    detail: "Dopant ions are implanted into targeted silicon regions and annealed to set transistor conductivity and junction depth."
  },
  {
    code: "07",
    shortLabel: "Deposition",
    name: "07 • Thin-Film Deposition",
    aspect: "CVD / ALD / PVD",
    undercut: "0.0 nm",
    window: "Atomic / Vapor Layer Growth",
    detail: "Chemical vapor deposition, atomic layer deposition, and physical vapor deposition build dielectric, barrier, and conductive films."
  },
  {
    code: "08",
    shortLabel: "Metallization & CMP",
    name: "08 • Metallization & CMP",
    aspect: "BEOL Cu / Interconnect",
    undercut: "0.8 nm",
    window: "Metal Fill + CMP Planarization",
    detail: "Metal interconnects and vias route signals across layers, followed by Chemical-Mechanical Planarization (CMP) to flatten topography."
  },
  {
    code: "09",
    shortLabel: "Packaging",
    name: "09 • Dicing & IC Packaging",
    aspect: "Flip-Chip / PoP / 3D",
    undercut: "0.0 nm",
    window: "Die Singulation • Package",
    detail: "Wafers are diced into individual dies and assembled into single-die or stacked packages with power and I/O connections."
  },
  {
    code: "10",
    shortLabel: "Testing",
    name: "10 • Metrology & Wafer/Die Test",
    aspect: "CD / Electrical Probe",
    undercut: "Verified < 1 nm",
    window: "CD-SEM • Probe • Final Test",
    detail: "Dimensional metrology, optical inspection, and electrical probe/final tests verify speed, leakage, and yield."
  }
];

let activeStageIdx = 0;
let stageProgress = 0.75;

const stageButtonsGrid = document.getElementById("stageButtonsGrid");
const stageMetricName = document.getElementById("stageMetricName");
const stageMetricAspect = document.getElementById("stageMetricAspect");
const stageMetricUndercut = document.getElementById("stageMetricUndercut");
const stageMetricWindow = document.getElementById("stageMetricWindow");
const stageProgressSlider = document.getElementById("stageProgressSlider");
const stageProgressPct = document.getElementById("stageProgressPct");
const stageShotDepthPct = document.getElementById("stageShotDepthPct");
const shotReadoutBadge = document.getElementById("shotReadoutBadge");
const shotsBar = document.getElementById("shotsBar");
const stageDetailText = document.getElementById("stageDetailText");
const stagePlainGuide = document.getElementById("stagePlainGuide");
const prevStageBtn = document.getElementById("prevStageBtn");
const nextStageBtn = document.getElementById("nextStageBtn");

function buildShotsBar() {
  shotsBar.innerHTML = "";
  for (let i = 0; i < fabStages.length; i++) {
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "shot-cell";
    cell.title = `${fabStages[i].code} • ${fabStages[i].shortLabel}`;
    cell.setAttribute("aria-label", `Jump to stage ${i + 1}: ${fabStages[i].shortLabel}`);
    cell.addEventListener("click", () => selectFabStage(i));
    shotsBar.appendChild(cell);
  }
}

function updateShotsBar() {
  const cells = [...shotsBar.children];
  cells.forEach((cell, i) => {
    cell.classList.toggle("filled", i < activeStageIdx);
    cell.classList.toggle("active-shot", i === activeStageIdx);
  });

  const overallPct = Math.round(((activeStageIdx + stageProgress) / fabStages.length) * 100);
  shotReadoutBadge.textContent = `Shot ${activeStageIdx + 1} / ${fabStages.length}`;
  shotsBar.setAttribute("aria-valuenow", String(activeStageIdx + 1));
  stageProgressPct.textContent = `${overallPct}%`;
  stageShotDepthPct.textContent = `${Math.round(stageProgress * 100)}%`;
}

function buildStageButtons() {
  stageButtonsGrid.innerHTML = "";
  fabStages.forEach((st, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ctrl-btn process-hover-target text-left";
    btn.dataset.processKey = `stage_${st.code}`;
    btn.innerHTML = `<span class="mono text-[#fbbf24] mr-1">${st.code}</span> ${escapeHtml(st.shortLabel)}`;
    btn.addEventListener("click", () => selectFabStage(idx));
    stageButtonsGrid.appendChild(btn);
  });
}

if (prevStageBtn) {
  prevStageBtn.addEventListener("click", () => selectFabStage(activeStageIdx - 1));
}
if (nextStageBtn) {
  nextStageBtn.addEventListener("click", () => selectFabStage(activeStageIdx + 1));
}
if (stageProgressSlider) {
  stageProgressSlider.addEventListener("input", () => {
    stageProgress = parseFloat(stageProgressSlider.value) || 0;
    updateShotsBar();
    drawWalkthroughCanvas();
  });
}

function selectFabStage(idx) {
  activeStageIdx = (idx + fabStages.length) % fabStages.length;
  const st = fabStages[activeStageIdx];
  const proc = processTelemetryCatalog[`stage_${st.code}`];

  stageMetricName.textContent = st.name;
  stageMetricAspect.textContent = st.aspect;
  stageMetricUndercut.textContent = st.undercut;
  stageMetricWindow.textContent = st.window;
  stageDetailText.innerHTML = `<strong class="text-white">${st.name}:</strong> ${st.detail}`;

  if (stagePlainGuide && proc) {
    stagePlainGuide.innerHTML = `
      <div><strong class="text-[#c084fc] block mb-0.5">What It Does</strong>${escapeHtml(proc.simpleSummary)}</div>
      <div><strong class="text-[#fbbf24] block mb-0.5">How It Works</strong>${escapeHtml(proc.stepByStep)}</div>
      <div><strong class="text-[#34d399] block mb-0.5">Why It Counts</strong>${escapeHtml(proc.whyItMatters)}</div>
      <div><strong class="text-[#fde68a] block mb-0.5">Possible Issues</strong>${escapeHtml(proc.watchOuts)}</div>
    `;
  }

  [...stageButtonsGrid.children].forEach((btn, i) => {
    btn.classList.toggle("active", i === activeStageIdx);
  });

  updateShotsBar();
  drawWalkthroughCanvas();
}

function drawWalkthroughCanvas() {
  if (!walkthroughCanvas || walkthroughCanvas.offsetParent === null) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = walkthroughCanvas.width / dpr;
  const h = walkthroughCanvas.height / dpr;

  wCtx.clearRect(0, 0, w, h);
  wCtx.fillStyle = "#090614";
  wCtx.fillRect(0, 0, w, h);

  wCtx.strokeStyle = "rgba(168, 85, 247, 0.12)";
  wCtx.lineWidth = 1;
  for (let x = 0; x < w; x += 32) {
    wCtx.beginPath();
    wCtx.moveTo(x, 0);
    wCtx.lineTo(x, h);
    wCtx.stroke();
  }
  for (let y = 0; y < h; y += 32) {
    wCtx.beginPath();
    wCtx.moveTo(0, y);
    wCtx.lineTo(w, y);
    wCtx.stroke();
  }

  const st = fabStages[activeStageIdx];
  const padX = Math.max(24, w * 0.08);
  const waferW = w - padX * 2;
  const baseY = h * 0.62;
  const siH = h * 0.28;

  wCtx.fillStyle = "#1f2937";
  wCtx.fillRect(padX, baseY, waferW, siH);
  wCtx.strokeStyle = "#4b5563";
  wCtx.strokeRect(padX, baseY, waferW, siH);

  wCtx.fillStyle = "#d8d0f0";
  wCtx.font = "600 12px 'IBM Plex Mono', monospace";
  wCtx.fillText("SILICON SUBSTRATE (300 mm Wafer Cross-Section)", padX + 12, baseY + siH - 12);

  const progress = Math.max(0.05, Math.min(1, stageProgress));
  if (activeStageIdx >= 2) {
    wCtx.fillStyle = "rgba(192, 132, 252, 0.45)";
    wCtx.fillRect(padX, baseY - 26, waferW, 26);
    wCtx.fillStyle = "#faf5ff";
    wCtx.fillText("SiO2 Dielectric", padX + 12, baseY - 9);
  }

  if (activeStageIdx >= 3) {
    const maskH = 22;
    const maskY = baseY - 48;
    wCtx.fillStyle = "rgba(245, 158, 11, 0.72)";
    const segW = waferW / 5;
    for (let i = 0; i < 5; i++) {
      if (i % 2 === 0) {
        wCtx.fillRect(padX + i * segW, maskY, segW, maskH);
      }
    }
    wCtx.fillStyle = "#fde68a";
    wCtx.fillText("Photoresist Mask", padX + 12, maskY - 8);
  }

  if (activeStageIdx >= 4) {
    const segW = waferW / 5;
    const trenchDepth = 26 + progress * (siH * 0.55);
    wCtx.fillStyle = "#090614";
    wCtx.fillRect(padX + segW, baseY - 26, segW, trenchDepth);
    wCtx.fillRect(padX + segW * 3, baseY - 26, segW, trenchDepth);
    wCtx.strokeStyle = "#c084fc";
    wCtx.strokeRect(padX + segW, baseY - 26, segW, trenchDepth);
    wCtx.strokeRect(padX + segW * 3, baseY - 26, segW, trenchDepth);
  }

  if (activeStageIdx >= 7) {
    const segW = waferW / 5;
    const fillH = 26 + progress * (siH * 0.45);
    wCtx.fillStyle = "rgba(251, 191, 36, 0.75)";
    wCtx.fillRect(padX + segW + 2, baseY - 26, segW - 4, fillH);
    wCtx.fillRect(padX + segW * 3 + 2, baseY - 26, segW - 4, fillH);
  }

  wCtx.fillStyle = "#fbbf24";
  wCtx.font = "600 13px 'IBM Plex Mono', monospace";
  wCtx.fillText(`${st.name} — Shot Progress: ${Math.round(progress * 100)}%`, padX, 28);
}

const publicProfileSelect = document.getElementById("publicProfileSelect");
const etchChemistrySelect = document.getElementById("etchChemistrySelect");
const rfPowerSlider = document.getElementById("rfPowerSlider");
const etchTimeSlider = document.getElementById("etchTimeSlider");
const chamberPressSlider = document.getElementById("chamberPressSlider");
const microContamSlider = document.getElementById("microContamSlider");
const runEtchTestBtn = document.getElementById("runEtchTestBtn");

const etchProfiles = {
  planar28: { depth: 120, depthTol: 8, cd: 28, cdTol: 2, angle: 88.5, angleTol: 2 },
  finfet14: { depth: 95, depthTol: 6, cd: 14, cdTol: 1.5, angle: 89.0, angleTol: 1.5 },
  contact5: { depth: 160, depthTol: 10, cd: 10, cdTol: 1.2, angle: 89.5, angleTol: 1.2 },
  nanosheet3: { depth: 110, depthTol: 7, cd: 8, cdTol: 1.0, angle: 89.6, angleTol: 1.0 }
};

function computeEtchSimulation() {
  const profile = etchProfiles[publicProfileSelect?.value] || etchProfiles.planar28;
  const chem = etchChemistrySelect?.value || "hbr_o2";
  const rf = parseFloat(rfPowerSlider?.value || "240");
  const time = parseFloat(etchTimeSlider?.value || "60");
  const press = parseFloat(chamberPressSlider?.value || "12");

  const chemRate = { hbr_o2: 1.0, cf4_chf3: 1.15, sf6_c4f8: 1.35, wet_hf: 1.6 }[chem] || 1.0;
  const chemAngle = { hbr_o2: 88.8, cf4_chf3: 89.2, sf6_c4f8: 88.0, wet_hf: 74.0 }[chem] || 88.5;

  const actualDepth = Math.max(10, Math.round((rf / 240) * (time / 60) * 118 * chemRate));
  const actualCd = Math.max(2, Number((profile.cd + (press - 12) * 0.08 + (chem === "wet_hf" ? 6 : 0)).toFixed(1)));
  const actualAngle = Math.max(60, Math.min(90, Number((chemAngle - Math.max(0, press - 12) * 0.06 + (rf - 240) * 0.004).toFixed(1))));

  return { profile, actualDepth, actualCd, actualAngle };
}

function updateEtchLabUI() {
  const { profile, actualDepth, actualCd, actualAngle } = computeEtchSimulation();

  const rfVal = document.getElementById("rfPowerVal");
  const timeVal = document.getElementById("etchTimeVal");
  const pressVal = document.getElementById("chamberPressVal");
  const contamVal = document.getElementById("microContamSliderVal");
  const actualOddsEl = document.getElementById("actualContamOdds");

  if (rfVal) rfVal.textContent = `${rfPowerSlider.value} W`;
  if (timeVal) timeVal.textContent = `${etchTimeSlider.value} s`;
  if (pressVal) pressVal.textContent = `${chamberPressSlider.value} mTorr`;

  const sliderPct = parseFloat(microContamSlider?.value || "35");
  if (contamVal) contamVal.textContent = `${Math.round(sliderPct)}% setting`;
  const clampedOddsPct = 0.0001 + (sliderPct / 100) * (0.01 - 0.0001);
  const sciOdds = (clampedOddsPct / 100).toExponential(2);
  if (actualOddsEl) actualOddsEl.textContent = `${clampedOddsPct.toFixed(4)}% (${sciOdds})`;

  const dEl = document.getElementById("etchDepthTelemetry");
  const dTol = document.getElementById("etchDepthTol");
  const cEl = document.getElementById("etchCdTelemetry");
  const cTol = document.getElementById("etchCdTol");
  const aEl = document.getElementById("etchAngleTelemetry");
  const aTol = document.getElementById("etchAngleTol");

  if (dEl) dEl.textContent = `${profile.depth} nm target • ${actualDepth} nm actual`;
  if (dTol) dTol.textContent = `Tolerance: ±${profile.depthTol} nm`;
  if (cEl) cEl.textContent = `${profile.cd.toFixed(1)} nm target • ${actualCd.toFixed(1)} nm actual`;
  if (cTol) cTol.textContent = `Tolerance: ±${profile.cdTol.toFixed(1)} nm`;
  if (aEl) aEl.textContent = `${profile.angle.toFixed(1)}° target • ${actualAngle.toFixed(1)}° actual`;
  if (aTol) aTol.textContent = `Tolerance: ±${profile.angleTol.toFixed(1)}°`;

  drawEtchLabCanvas(profile, actualDepth, actualCd, actualAngle);
}

function drawEtchLabCanvas(profile, actualDepth, actualCd, actualAngle) {
  if (!etchLabCanvas || etchLabCanvas.offsetParent === null) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = etchLabCanvas.width / dpr;
  const h = etchLabCanvas.height / dpr;

  eCtx.clearRect(0, 0, w, h);
  eCtx.fillStyle = "#090614";
  eCtx.fillRect(0, 0, w, h);

  const topY = 92;
  const trenchH = Math.min(h - topY - 28, Math.max(24, actualDepth * 0.95));
  const trenchW = Math.min(w * 0.34, Math.max(48, actualCd * 3.2));
  const centerX = w / 2;

  eCtx.fillStyle = "#1c1338";
  eCtx.fillRect(40, topY, w - 80, h - topY - 18);

  const skew = Math.max(0, (90 - actualAngle) * 1.4);
  eCtx.fillStyle = "#090614";
  eCtx.beginPath();
  eCtx.moveTo(centerX - trenchW / 2, topY);
  eCtx.lineTo(centerX + trenchW / 2, topY);
  eCtx.lineTo(centerX + trenchW / 2 - skew, topY + trenchH);
  eCtx.lineTo(centerX - trenchW / 2 + skew, topY + trenchH);
  eCtx.closePath();
  eCtx.fill();
  eCtx.strokeStyle = "#c084fc";
  eCtx.lineWidth = 2;
  eCtx.stroke();

  eCtx.fillStyle = "#fbbf24";
  eCtx.font = "600 12px 'IBM Plex Mono', monospace";
  eCtx.fillText(`DEPTH: ${actualDepth} nm (Target ${profile.depth} nm)`, 48, 34);
  eCtx.fillStyle = "#c084fc";
  eCtx.fillText(`CD: ${actualCd.toFixed(1)} nm | SIDEWALL: ${actualAngle.toFixed(1)}°`, 48, 56);
}

[publicProfileSelect, etchChemistrySelect, rfPowerSlider, etchTimeSlider, chamberPressSlider, microContamSlider]
  .filter(Boolean)
  .forEach((el) => el.addEventListener("input", updateEtchLabUI));

if (runEtchTestBtn) {
  runEtchTestBtn.addEventListener("click", () => {
    const { profile, actualDepth, actualCd, actualAngle } = computeEtchSimulation();
    const depthOk = Math.abs(actualDepth - profile.depth) <= profile.depthTol;
    const cdOk = Math.abs(actualCd - profile.cd) <= profile.cdTol;
    const angleOk = Math.abs(actualAngle - profile.angle) <= profile.angleTol;
    const banner = document.getElementById("etchEvalBanner");
    if (banner) {
      if (depthOk && cdOk && angleOk) {
        banner.innerHTML = `<strong class="text-[#34d399]">PASS:</strong> Trench depth (${actualDepth} nm), CD (${actualCd.toFixed(1)} nm), and sidewall (${actualAngle.toFixed(1)}°) are all within public target tolerances.`;
      } else {
        const misses = [];
        if (!depthOk) misses.push(`depth (${actualDepth} vs ${profile.depth}±${profile.depthTol} nm)`);
        if (!cdOk) misses.push(`CD (${actualCd.toFixed(1)} vs ${profile.cd}±${profile.cdTol} nm)`);
        if (!angleOk) misses.push(`sidewall (${actualAngle.toFixed(1)}° vs ${profile.angle}±${profile.angleTol}°)`);
        banner.innerHTML = `<strong class="text-[#fbbf24]">ADJUST RECIPE:</strong> Outside tolerance on ${misses.join(", ")}.`;
      }
    }
    updateEtchLabUI();
  });
}

const pkgButtons = {
  planar: document.getElementById("pkgPlanar"),
  pop: document.getElementById("pkgPop"),
  pkg25d: document.getElementById("pkg25d"),
  pkg3d: document.getElementById("pkg3dTsv")
};

const pkgSpecs = {
  planar: {
    thickness: "~1.15 mm (Low Z)",
    thermal: "Direct Spreader Access",
    bandwidth: "Moderate (PCB Trace)",
    yield: "High Yield / Easy Rework"
  },
  pop: {
    thickness: "~1.35 mm (Compact XY)",
    thermal: "Shared Logic/DRAM Heat",
    bandwidth: "High (Short Vertical)",
    yield: "Good Yield / Modular"
  },
  pkg25d: {
    thickness: "~1.50 mm (Interposer)",
    thermal: "Wide Heat Spreading",
    bandwidth: "Very High (RDL / Bridge)",
    yield: "Added Interposer Cost"
  },
  pkg3d: {
    thickness: "~1.20 mm (Ultra-Dense)",
    thermal: "Tight Thermal Coupling",
    bandwidth: "Extreme (TSV / Cu-Cu)",
    yield: "Strict KGD Required"
  }
};

let activePkgMode = "planar";

function setPackagingMode(mode) {
  activePkgMode = pkgSpecs[mode] ? mode : "planar";
  const spec = pkgSpecs[activePkgMode];
  const tEl = document.getElementById("pkgThicknessVal");
  const thEl = document.getElementById("pkgThermalVal");
  const bEl = document.getElementById("pkgBandwidthVal");
  const yEl = document.getElementById("pkgYieldVal");
  if (tEl) tEl.textContent = spec.thickness;
  if (thEl) thEl.textContent = spec.thermal;
  if (bEl) bEl.textContent = spec.bandwidth;
  if (yEl) yEl.textContent = spec.yield;

  Object.entries(pkgButtons).forEach(([k, btn]) => {
    if (btn) btn.classList.toggle("active", k === activePkgMode);
  });

  drawStackedCanvas();
}

function drawStackedCanvas() {
  if (!stackedCanvas || stackedCanvas.offsetParent === null) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = stackedCanvas.width / dpr;
  const h = stackedCanvas.height / dpr;

  sCtx.clearRect(0, 0, w, h);
  sCtx.fillStyle = "#090614";
  sCtx.fillRect(0, 0, w, h);

  const baseY = h - 54;
  const subW = Math.min(w - 96, 560);
  const subX = (w - subW) / 2;

  sCtx.fillStyle = "#1c1338";
  sCtx.fillRect(subX, baseY, subW, 24);
  sCtx.strokeStyle = "#3b2669";
  sCtx.strokeRect(subX, baseY, subW, 24);
  sCtx.fillStyle = "#b7aed4";
  sCtx.font = "600 11px 'IBM Plex Mono', monospace";
  sCtx.fillText("PCB / PACKAGE SUBSTRATE", subX + 12, baseY + 16);

  if (activePkgMode === "planar") {
    sCtx.fillStyle = "#6d28d9";
    sCtx.fillRect(subX + 60, baseY - 46, 170, 42);
    sCtx.fillStyle = "#f59e0b";
    sCtx.fillRect(subX + 270, baseY - 46, 170, 42);
    sCtx.fillStyle = "#ffffff";
    sCtx.fillText("SoC LOGIC DIE", subX + 94, baseY - 21);
    sCtx.fillStyle = "#090614";
    sCtx.fillText("LPDDR MEMORY", subX + 306, baseY - 21);
  } else if (activePkgMode === "pop") {
    sCtx.fillStyle = "#6d28d9";
    sCtx.fillRect(subX + 140, baseY - 46, 260, 42);
    sCtx.fillStyle = "#f59e0b";
    sCtx.fillRect(subX + 140, baseY - 98, 260, 38);
    sCtx.fillStyle = "#ffffff";
    sCtx.fillText("SoC LOGIC (BOTTOM PKG)", subX + 186, baseY - 21);
    sCtx.fillStyle = "#090614";
    sCtx.fillText("LPDDR MEMORY (TOP PoP)", subX + 186, baseY - 74);
  } else if (activePkgMode === "pkg25d") {
    sCtx.fillStyle = "#3b2669";
    sCtx.fillRect(subX + 70, baseY - 24, subW - 140, 20);
    sCtx.fillStyle = "#6d28d9";
    sCtx.fillRect(subX + 95, baseY - 72, 160, 44);
    sCtx.fillStyle = "#f59e0b";
    sCtx.fillRect(subX + 285, baseY - 72, 160, 44);
    sCtx.fillStyle = "#ffffff";
    sCtx.fillText("LOGIC DIE", subX + 138, baseY - 46);
    sCtx.fillStyle = "#090614";
    sCtx.fillText("HBM / MEMORY", subX + 318, baseY - 46);
    sCtx.fillStyle = "#d8d0f0";
    sCtx.fillText("SILICON / ORGANIC INTERPOSER", subX + 162, baseY - 10);
  } else {
    sCtx.fillStyle = "#6d28d9";
    sCtx.fillRect(subX + 160, baseY - 40, 240, 36);
    sCtx.fillStyle = "#9333ea";
    sCtx.fillRect(subX + 160, baseY - 82, 240, 36);
    sCtx.fillStyle = "#f59e0b";
    sCtx.fillRect(subX + 160, baseY - 124, 240, 36);
    sCtx.fillStyle = "#ffffff";
    sCtx.fillText("BASE LOGIC + TSVs", subX + 216, baseY - 18);
    sCtx.fillText("CACHE / SRAM DIE", subX + 220, baseY - 60);
    sCtx.fillStyle = "#090614";
    sCtx.fillText("TOP MEMORY / DIE", subX + 220, baseY - 102);
  }
}

Object.entries(pkgButtons).forEach(([mode, btn]) => {
  if (btn) btn.addEventListener("click", () => setPackagingMode(mode));
});

const processTelemetryCatalog = {
  stage_01: {
    title: "01 • Silicon Ingot Growth",
    simpleSummary: "Melts ultra-pure silicon and pulls it into one giant, orderly crystal cylinder so every wafer starts from a solid foundation.",
    stepByStep: "Raw silicon is melted in a hot crucible, a small seed crystal touches the melt, and slow pulling with rotation grows a single-crystal cylinder.",
    whyItMatters: "A smooth, unbroken crystal pattern helps electrical charges move evenly instead of getting scattered by random crystal boundaries.",
    watchOuts: "Temperature swings or pulling too fast can leave tiny crystal flaws or uneven electrical properties along the rod."
  },
  stage_02: {
    title: "02 • Wafer Slicing & Polishing",
    simpleSummary: "Cuts the crystal cylinder into thin discs and polishes the front face to a mirror finish for crisp circuit layers.",
    stepByStep: "A thin wire saw slices wafers from the ingot, edges get rounded, rough saw marks are ground and smoothed, and polishing makes the face flat.",
    whyItMatters: "Flat, even wafers keep microscopic circuit patterns sharp across the entire disc instead of drifting out of focus.",
    watchOuts: "Edge nicks, slight bending, or leftover polishing grit can crack a wafer or scratch later layers."
  },
  stage_03: {
    title: "03 • Thermal Oxidation",
    simpleSummary: "Grows a clean, glass-like insulating layer (silicon dioxide) directly on the silicon surface using heat and oxygen or steam.",
    stepByStep: "Wafers sit in a high-temperature furnace while oxygen or steam reacts with the top silicon to form a tight, uniform oxide film.",
    whyItMatters: "Reliable insulation keeps electrical signals inside their intended paths and gives later steps a clean base to work on.",
    watchOuts: "Surface dirt before heating can cause uneven thickness, pinholes, or weak spots in the insulation."
  },
  stage_04: {
    title: "04 • Photolithography",
    simpleSummary: "Prints circuit shapes onto a light-sensitive coating using light and a patterned mask, much like a high-precision stencil.",
    stepByStep: "A light-sensitive resist coats the wafer, light shines through a patterned mask onto the resist, and developer washes away the soluble pattern.",
    whyItMatters: "Every transistor switch and wire path starts as a printed pattern that lines up accurately with the layers below it.",
    watchOuts: "Slight alignment shifts, focus drift, or a speck on the mask can pinch lines together or leave gaps."
  },
  stage_05: {
    title: "05 • Plasma / RIE Etching",
    simpleSummary: "Carves trenches, holes, and circuit shapes into exposed material using energized gas and directed ions.",
    stepByStep: "Reactive gases enter a vacuum chamber and turn into plasma; electric fields steer ions downward while reactive gas species help clear open areas.",
    whyItMatters: "Etching turns a flat printed pattern into real 3D shapes, with etch time roughly scaling with target depth divided by etch rate.",
    watchOuts: "Too much time or ion push can over-dig or angle walls inward, while too little leaves leftover material behind."
  },
  stage_06: {
    title: "06 • Doping & Ion Implantation",
    simpleSummary: "Places controlled amounts of charged atoms into selected silicon spots so regions can switch between conducting and blocking.",
    stepByStep: "A beam of chosen dopant atoms is aimed at open silicon zones, followed by a brief heat bake (anneal) to activate them and smooth crystal knocks.",
    whyItMatters: "Pure silicon alone is a weak conductor; controlled doping creates the n- and p-type regions that let transistors act as switches.",
    watchOuts: "Aiming too deep or using the wrong dose can shift when a switch turns on or raise unwanted current leakage."
  },
  stage_07: {
    title: "07 • Thin-Film Deposition",
    simpleSummary: "Builds thin insulating, barrier, or conductive layers on top of the wafer—sometimes just a few nanometers or atomic layers at a time.",
    stepByStep: "Gases react on the surface (CVD), alternating pulses build thin layers step by step (ALD), or sputtered atoms coat the target (PVD).",
    whyItMatters: "Modern chips depend on thin, even films that coat steep walls and narrow gaps without leaving voids.",
    watchOuts: "Dirty surfaces or uneven gas flow can cause weak adhesion, thin spots, or trapped gaps in narrow trenches."
  },
  stage_08: {
    title: "08 • Metallization & CMP",
    simpleSummary: "Fills wiring channels with metal and polishes the surface flat so extra wiring layers can be stacked cleanly.",
    stepByStep: "Barrier and seed layers line the channels, metal fills the trenches and vertical contacts, and chemical-mechanical polishing (CMP) levels the top.",
    whyItMatters: "Fast wiring networks link billions of devices across multiple levels, and a flat surface keeps the next patterning step sharp.",
    watchOuts: "Leftover polishing slurry, fine scratches, or over-polishing can thin wires or create shorts and opens."
  },
  stage_09: {
    title: "09 • Dicing & IC Packaging",
    simpleSummary: "Separates the wafer into individual chips and places each chip into a package—or vertical stack—to connect to a board.",
    stepByStep: "Saws or lasers cut the wafer into separate dies, and each die is mounted into a planar, PoP, 2.5D, or 3D package with power and signal links.",
    whyItMatters: "Packaging protects delicate silicon, delivers steady power, helps move heat away, and fits slim or folding devices.",
    watchOuts: "Cutting damage, heat warpage, or weak solder and bond joints can cause intermittent or broken connections."
  },
  stage_10: {
    title: "10 • Metrology & Wafer/Die Test",
    simpleSummary: "Measures tiny feature sizes and tests circuits electrically so working chips move forward and faulty ones are caught early.",
    stepByStep: "Inspection and measurement tools check dimensions and profiles, while electrical probes test chips on the wafer and after packaging.",
    whyItMatters: "Catching bad dies early avoids wasting packaging effort on defective parts and helps engineers tune earlier steps.",
    watchOuts: "A subtle defect that passes initial checks can still fail early once the chip warms up during real operation."
  },
  etch_plasma_recipe: {
    title: "Process • Plasma Etch Recipe & Timing",
    simpleSummary: "Combines gas chemistry, RF bias power, chamber pressure, and etch time to hit target trench depth and wall shape.",
    stepByStep: "Pick a reactive gas mix, set RF bias to guide ion direction, adjust pressure, and time the run around depth divided by etch rate.",
    whyItMatters: "Accurate depth and straight sidewalls keep nearby lines from shorting and keep signal timing predictable.",
    watchOuts: "High pressure or soft chemistry can widen side walls (undercut), while excess power or time can over-etch."
  },
  etch_cleanroom_guard: {
    title: "Process • Cleanroom & Microcontaminant Control",
    simpleSummary: "Keeps dust, skin flakes, stray chemicals, and unwanted light off wafers so tiny features stay intact.",
    stepByStep: "Filtered air flows smoothly downward, sealed FOUP carriers protect wafers between tools, clean suits block shed particles, and amber light protects resist.",
    whyItMatters: "A tiny particle can block or ruin microscopic features—spoiling one chip or an entire wafer depending on how widely it spreads.",
    watchOuts: "One local particle may ruin a single die, while a dirty chamber, bad gas line, or early-layer flaw can waste a whole wafer."
  },
  pkg_architecture: {
    title: "Process • Stacked Chip & Mobile Packaging",
    simpleSummary: "Compares placing chips side-by-side versus stacking memory or dies vertically for compact devices like folding phones.",
    stepByStep: "Chips sit side-by-side (Planar), stack memory over logic (PoP), link across an interposer (2.5D), or stack vertically via TSV/hybrid bonds (3D).",
    whyItMatters: "Folding and thin phones have tight height and space limits, while vertical stacks shorten data paths at the cost of tighter heat management.",
    watchOuts: "Stacking active parts closer together raises heat density, and vertical stacks need high-yield dies so one bad die does not waste the stack."
  }
};

const processHoverPopup = document.getElementById("processHoverPopup");
const wikiHoverPopup = document.getElementById("wikiHoverPopup");
const wikiLookupToggleBtn = document.getElementById("wikiLookupToggleBtn");

let wikiHoverEnabled = true;
let activeProcessKey = null;
let activeProcessAnchorEl = null;
let wordHoverTimer = null;
let currentHoveredWordToken = null;
let pointerClientX = 24;
let pointerClientY = 24;

const wikiSummaryCache = new Map();
const wikiInFlightRequests = new Map();

function registerProcessHoverTargets() {
  const selectorsWithKeys = [
    { sel: "#walkthroughView .lab-subcard:has(#stageDetailText)", key: () => `stage_${fabStages[activeStageIdx].code}` },
    { sel: "#etchLabView .lab-subcard:has(#runEtchTestBtn)", key: () => "etch_plasma_recipe" },
    { sel: "#etchLabView .lab-subcard:has(#microContamSlider)", key: () => "etch_cleanroom_guard" },
    { sel: "#stackedView .lab-card > .grid.grid-cols-1.md\\:grid-cols-2", key: () => "pkg_architecture" }
  ];

  selectorsWithKeys.forEach(({ sel, key }) => {
    try {
      document.querySelectorAll(sel).forEach((el) => {
        el.classList.add("process-hover-target");
        el.dataset.dynamicProcessKey = "1";
        el._resolveProcessKey = key;
      });
    } catch (_) {
    }
  });
}

function positionPopupNearPointer(popupEl, clientX, clientY) {
  if (!popupEl || popupEl.hidden) return;
  const pad = 14;
  const rect = popupEl.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  let left = clientX + 16;
  let top = clientY + 16;

  if (left + rect.width > vw - pad) {
    left = Math.max(pad, clientX - rect.width - 16);
  }
  if (top + rect.height > vh - pad) {
    top = Math.max(pad, clientY - rect.height - 16);
  }

  popupEl.style.left = `${Math.round(left)}px`;
  popupEl.style.top = `${Math.round(top)}px`;
}

function showProcessPopup(key, clientX, clientY) {
  const entry = processTelemetryCatalog[key];
  if (!entry || !processHoverPopup) return;

  hideWikiPopup();
  clearTimeout(wordHoverTimer);

  activeProcessKey = key;
  processHoverPopup.innerHTML = `
    <span class="popup-kicker text-[#fbbf24]">Process Guide</span>
    <strong class="text-sm text-white leading-snug">${escapeHtml(entry.title)}</strong>
    <p class="text-xs text-[#f5f3ff] leading-relaxed"><strong class="text-[#c084fc]">What It Does:</strong> ${escapeHtml(entry.simpleSummary)}</p>
    <p class="text-xs text-[#d8d0f0] leading-relaxed"><strong class="text-[#c084fc]">How It Works:</strong> ${escapeHtml(entry.stepByStep)}</p>
    <p class="text-xs text-[#a7f3d0] leading-relaxed"><strong class="text-[#34d399]">Why It Counts:</strong> ${escapeHtml(entry.whyItMatters)}</p>
    <p class="text-xs text-[#fde68a] leading-relaxed"><strong class="text-[#fbbf24]">Possible Issues:</strong> ${escapeHtml(entry.watchOuts)}</p>
  `;
  processHoverPopup.hidden = false;
  positionPopupNearPointer(processHoverPopup, clientX, clientY);
}

function hideProcessPopup() {
  activeProcessKey = null;
  activeProcessAnchorEl = null;
  if (processHoverPopup) {
    processHoverPopup.hidden = true;
  }
}

function hideWikiPopup() {
  currentHoveredWordToken = null;
  if (wikiHoverPopup) {
    wikiHoverPopup.hidden = true;
  }
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function normalizeWikiTerm(rawWord) {
  const cleaned = rawWord.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9-]+$/g, "");
  if (cleaned.length < 3) return null;
  if (/^\d+(\.\d+)?$/.test(cleaned)) return null;
  return cleaned;
}

async function fetchWikipediaSummary(term) {
  const cacheKey = term.toLowerCase();
  if (wikiSummaryCache.has(cacheKey)) {
    return wikiSummaryCache.get(cacheKey);
  }
  if (wikiInFlightRequests.has(cacheKey)) {
    return wikiInFlightRequests.get(cacheKey);
  }

  const encoded = encodeURIComponent(term.replace(/-/g, " "));
  const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encoded}`;

  const reqPromise = (async () => {
    try {
      const resp = await fetch(url, {
        headers: { Accept: "application/json" }
      });
      if (!resp.ok) {
        throw new Error(`HTTP ${resp.status}`);
      }
      const data = await resp.json();
      if (data.type === "disambiguation" && (!data.extract || data.extract.length < 25)) {
        const payload = {
          found: true,
          title: data.title || term,
          extract: "Multiple topics share this term on Wikipedia. Open the article for disambiguation options.",
          articleUrl: data.content_urls?.desktop?.page || `https://en.wikipedia.org/wiki/${encoded}`
        };
        wikiSummaryCache.set(cacheKey, payload);
        return payload;
      }

      if (!data.extract) {
        throw new Error("No summary extract");
      }

      const payload = {
        found: true,
        title: data.title || term,
        extract: data.extract,
        articleUrl: data.content_urls?.desktop?.page || `https://en.wikipedia.org/wiki/${encoded}`
      };
      wikiSummaryCache.set(cacheKey, payload);
      return payload;
    } catch (err) {
      const fallback = {
        found: false,
        title: term,
        errorMessage: err instanceof Error ? err.message : "Lookup unavailable",
        articleUrl: `https://en.wikipedia.org/wiki/Special:Search?search=${encoded}`
      };
      wikiSummaryCache.set(cacheKey, fallback);
      return fallback;
    } finally {
      wikiInFlightRequests.delete(cacheKey);
    }
  })();

  wikiInFlightRequests.set(cacheKey, reqPromise);
  return reqPromise;
}

function renderWikiPopupState(term, stateObj, clientX, clientY) {
  if (!wikiHoverPopup || activeProcessKey) return;

  if (stateObj.loading) {
    wikiHoverPopup.innerHTML = `
      <span class="popup-kicker text-[#c084fc]">Wikipedia Summary Lookup</span>
      <strong class="text-sm text-white">${escapeHtml(term)}</strong>
      <p class="text-xs text-[#b7aed4] mono">Fetching definition from en.wikipedia.org...</p>
    `;
  } else if (stateObj.found) {
    const shortExtract =
      stateObj.extract.length > 340
        ? `${stateObj.extract.slice(0, 337).trimEnd()}...`
        : stateObj.extract;
    wikiHoverPopup.innerHTML = `
      <span class="popup-kicker text-[#fbbf24]">Wikipedia Definition</span>
      <strong class="text-sm text-white">${escapeHtml(stateObj.title)}</strong>
      <p class="text-xs text-[#f5f3ff] leading-relaxed">${escapeHtml(shortExtract)}</p>
      <a
        href="${escapeHtml(stateObj.articleUrl)}"
        target="_blank"
        rel="noopener noreferrer"
        class="mono text-[11px] text-[#c084fc] underline hover:text-[#fbbf24]"
      >
        Read on Wikipedia &rarr;
      </a>
    `;
  } else {
    wikiHoverPopup.innerHTML = `
      <span class="popup-kicker text-[#fbbf24]">Wikipedia Lookup</span>
      <strong class="text-sm text-white">${escapeHtml(stateObj.title)}</strong>
      <p class="text-xs text-[#d8d0f0] leading-relaxed">
        No direct summary found (${escapeHtml(stateObj.errorMessage || "unavailable")}).
      </p>
      <a
        href="${escapeHtml(stateObj.articleUrl)}"
        target="_blank"
        rel="noopener noreferrer"
        class="mono text-[11px] text-[#c084fc] underline hover:text-[#fbbf24]"
      >
        Search on Wikipedia &rarr;
      </a>
    `;
  }

  wikiHoverPopup.hidden = false;
  positionPopupNearPointer(wikiHoverPopup, clientX, clientY);
}

function wrapProseWordsForWikiLookup() {
  const proseContainers = document.querySelectorAll("p, li");
  proseContainers.forEach((container) => {
    if (container.dataset.wikiWrapped === "1") return;
    if (container.closest("#processHoverPopup, #wikiHoverPopup, button, select, nav")) return;

    container.dataset.wikiWrapped = "1";
    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    let node;
    while ((node = walker.nextNode())) {
      if (!node.nodeValue || !node.nodeValue.trim()) continue;
      const parentTag = node.parentElement?.tagName;
      if (parentTag && ["SCRIPT", "STYLE", "CODE", "A", "BUTTON"].includes(parentTag)) continue;
      textNodes.push(node);
    }

    textNodes.forEach((tNode) => {
      const parts = tNode.nodeValue.split(/(\s+)/);
      if (parts.length <= 1) return;
      const frag = document.createDocumentFragment();
      parts.forEach((part) => {
        if (/^\s+$/.test(part) || part === "") {
          frag.appendChild(document.createTextNode(part));
        } else {
          const span = document.createElement("span");
          span.className = "wiki-word-token";
          span.textContent = part;
          frag.appendChild(span);
        }
      });
      tNode.parentNode.replaceChild(frag, tNode);
    });
  });
}

function resolveProcessElement(target) {
  if (!target || typeof target.closest !== "function") return null;
  const el = target.closest(".process-hover-target");
  if (!el) return null;
  if (el.dataset.processKey) {
    return { el, key: el.dataset.processKey };
  }
  if (typeof el._resolveProcessKey === "function") {
    return { el, key: el._resolveProcessKey() };
  }
  return null;
}

document.addEventListener("mousemove", (e) => {
  pointerClientX = e.clientX;
  pointerClientY = e.clientY;

  if (activeProcessKey && processHoverPopup && !processHoverPopup.hidden) {
    positionPopupNearPointer(processHoverPopup, pointerClientX, pointerClientY);
  }

  const procMatch = resolveProcessElement(e.target);
  if (procMatch) {
    activeProcessAnchorEl = procMatch.el;
    showProcessPopup(procMatch.key, pointerClientX, pointerClientY);
    return;
  } else if (activeProcessKey) {
    hideProcessPopup();
  }

  const allowedByMode = wikiHoverEnabled || e.shiftKey;
  const wordToken = allowedByMode && e.target?.closest ? e.target.closest(".wiki-word-token") : null;

  if (!wordToken) {
    clearTimeout(wordHoverTimer);
    if (wikiHoverPopup && !wikiHoverPopup.hidden && !wikiHoverPopup.contains(e.target)) {
      hideWikiPopup();
    }
    return;
  }

  if (wordToken === currentHoveredWordToken && wikiHoverPopup && !wikiHoverPopup.hidden) {
    positionPopupNearPointer(wikiHoverPopup, pointerClientX, pointerClientY);
    return;
  }

  currentHoveredWordToken = wordToken;
  clearTimeout(wordHoverTimer);

  const term = normalizeWikiTerm(wordToken.textContent || "");
  if (!term) {
    hideWikiPopup();
    return;
  }

  const hoverDelayMs = e.shiftKey ? 120 : 280;
  const capturedX = pointerClientX;
  const capturedY = pointerClientY;

  wordHoverTimer = setTimeout(async () => {
    if (currentHoveredWordToken !== wordToken || activeProcessKey) return;
    renderWikiPopupState(term, { loading: true }, capturedX, capturedY);
    const summary = await fetchWikipediaSummary(term);
    if (currentHoveredWordToken !== wordToken || activeProcessKey) return;
    renderWikiPopupState(term, summary, capturedX, capturedY);
  }, hoverDelayMs);
});

document.addEventListener("mouseleave", () => {
  clearTimeout(wordHoverTimer);
  hideProcessPopup();
  hideWikiPopup();
});

if (wikiLookupToggleBtn) {
  wikiLookupToggleBtn.addEventListener("click", () => {
    wikiHoverEnabled = !wikiHoverEnabled;
    wikiLookupToggleBtn.classList.toggle("active", wikiHoverEnabled);
    wikiLookupToggleBtn.setAttribute("aria-pressed", String(wikiHoverEnabled));
    wikiLookupToggleBtn.textContent = wikiHoverEnabled ? "Word Wiki Hover: ON" : "Word Wiki Hover: OFF (Shift)";
    if (!wikiHoverEnabled) {
      clearTimeout(wordHoverTimer);
      hideWikiPopup();
    }
  });
}

buildShotsBar();
buildStageButtons();
selectFabStage(activeStageIdx);
updateEtchLabUI();
setPackagingMode("planar");
registerProcessHoverTargets();
wrapProseWordsForWikiLookup();
initCommonsGalleryImages();
syncAllCanvasSizes();
setActiveModule("walkthrough");

async function resolveCommonsImageUrl(fileName) {
  const encodedTitle = encodeURIComponent(`File:${fileName}`);
  const directPath = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodedTitle}?width=800`;
  try {
    const resp = await fetch(`https://commons.wikimedia.org/api/rest_v1/page/summary/${encodedTitle}`, {
      headers: { Accept: "application/json" }
    });
    if (resp.ok) {
      const data = await resp.json();
      if (data.thumbnail && data.thumbnail.source) {
        return data.thumbnail.source;
      }
      if (data.originalimage && data.originalimage.source) {
        return data.originalimage.source;
      }
    }
  } catch (_) {
  }
  return directPath;
}

function initCommonsGalleryImages() {
  const imgs = document.querySelectorAll("img[data-commons-file]");
  imgs.forEach(async (img) => {
    const fileName = img.dataset.commonsFile;
    if (!fileName) return;
    const encodedTitle = encodeURIComponent(`File:${fileName}`);
    const fallbackDirect = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodedTitle}?width=800`;
    img.src = fallbackDirect;
    img.onerror = () => {
      img.onerror = null;
      img.src = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodedTitle}`;
    };
    const resolved = await resolveCommonsImageUrl(fileName);
    if (resolved && img.src !== resolved) {
      img.src = resolved;
    }
  });
}