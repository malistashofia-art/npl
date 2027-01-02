/* EPS-TOPIK Study Hub — Core Application Logic & UI Controllers */

// ==================== MANUFACTURING PRIORITY & K3 VISUAL SIGNS ====================
const MFG_PRIORITY_BABS = new Set([
  1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,
  21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,
  48,53,54,55,56,57,58,59,60
]);

function isMfgPriorityBab(bab) {
  return MFG_PRIORITY_BABS.has(Number(bab));
}

function getK3SignMetaForWord(w) {
  if (!w || w.bab !== 53) return null;
  const kr = w.kr || "";
  if (kr.includes("금지") || kr === "금연") {
    let icon = "no-entry";
    if (kr.includes("화기")) icon = "no-fire";
    else if (kr.includes("금연")) icon = "no-smoking";
    return { colorType: "prohibition", badge: "금지 표지 · Larangan", titleKr: kr, icon };
  }
  if (kr.includes("경고")) {
    let icon = "warning-gen";
    if (kr.includes("인화")) icon = "flammable";
    else if (kr.includes("전기")) icon = "high-voltage";
    else if (kr.includes("낙하") || kr.includes("매달")) icon = "falling-object";
    else if (kr.includes("독성")) icon = "toxic";
    else if (kr.includes("폭발")) icon = "explosive";
    return { colorType: "warning", badge: "경고 표지 · Peringatan", titleKr: kr, icon };
  }
  if (kr.includes("착용") || kr.includes("지시")) {
    let icon = "helmet";
    if (kr.includes("귀마개")) icon = "earplug";
    else if (kr.includes("보안경")) icon = "goggles";
    else if (kr.includes("마스크")) icon = "mask";
    else if (kr.includes("안전화")) icon = "boots";
    return { colorType: "mandatory", badge: "지시 표지 · Kewajiban", titleKr: kr, icon };
  }
  if (kr.includes("비상구") || kr.includes("구급") || kr.includes("안내")) {
    return { colorType: "guidance", badge: "안내 표지 · Petunjuk", titleKr: kr, icon: kr.includes("구급") ? "first-aid" : "emergency-exit" };
  }
  return null;
}

function renderK3SignSvg(signMeta) {
  const ct = signMeta.colorType || "warning";
  const ic = signMeta.icon || "";
  if (ct === "prohibition") {
    const inner = ic === "no-fire"
      ? '<path d="M32 17c3 5 6 8 6 13a6 6 0 1 1-12 0c0-3 1.5-5.5 3-7.5 0 2 1 3.5 2 3.5 0-3 1-6 1-9z" fill="#1F2937"/>'
      : ic === "no-smoking"
      ? '<rect x="17" y="31" width="24" height="5" rx="1" fill="#1F2937"/><path d="M43 28c0-3 2-4 2-7" stroke="#1F2937" stroke-width="2.5" fill="none"/>'
      : '<path d="M22 32h20" stroke="#1F2937" stroke-width="4" stroke-linecap="round"/>';
    return `<svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">
      <circle cx="32" cy="32" r="27" fill="#FFFFFF" stroke="#DC2626" stroke-width="6"/>
      ${inner}
      <line x1="13" y1="13" x2="51" y2="51" stroke="#DC2626" stroke-width="6" stroke-linecap="round"/>
    </svg>`;
  }
  if (ct === "warning") {
    const inner = ic === "high-voltage"
      ? '<polygon points="34,20 24,36 32,36 29,48 41,31 33,31" fill="#111827"/>'
      : ic === "flammable"
      ? '<path d="M32 20c4 6 8 10 8 16a8 8 0 1 1-16 0c0-4 2-7 4-9 0 2.5 1.5 4 2.5 4 0-3.5 1.5-7 1.5-11z" fill="#111827"/>'
      : ic === "falling-object"
      ? '<rect x="27" y="21" width="10" height="8" rx="1" fill="#111827"/><path d="M32 32v10m-4-4 4 4 4-4" stroke="#111827" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
      : '<rect x="30" y="23" width="4" height="14" rx="2" fill="#111827"/><circle cx="32" cy="43" r="2.6" fill="#111827"/>';
    return `<svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">
      <polygon points="32,6 60,55 4,55" fill="#EAB308" stroke="#111827" stroke-width="4.5" stroke-linejoin="round"/>
      ${inner}
    </svg>`;
  }
  if (ct === "mandatory") {
    const inner = ic === "earplug"
      ? '<path d="M19 33a13 13 0 0 1 26 0" stroke="#FFFFFF" stroke-width="3.5" fill="none"/><rect x="16" y="31" width="6" height="12" rx="3" fill="#FFFFFF"/><rect x="42" y="31" width="6" height="12" rx="3" fill="#FFFFFF"/>'
      : ic === "goggles"
      ? '<rect x="15" y="26" width="14" height="11" rx="4" fill="none" stroke="#FFFFFF" stroke-width="3.2"/><rect x="35" y="26" width="14" height="11" rx="4" fill="none" stroke="#FFFFFF" stroke-width="3.2"/><line x1="29" y1="31" x2="35" y2="31" stroke="#FFFFFF" stroke-width="3"/>'
      : ic === "mask"
      ? '<rect x="20" y="25" width="24" height="16" rx="6" fill="#FFFFFF"/><line x1="13" y1="30" x2="20" y2="30" stroke="#FFFFFF" stroke-width="2.5"/><line x1="44" y1="30" x2="51" y2="30" stroke="#FFFFFF" stroke-width="2.5"/>'
      : '<path d="M18 36a14 14 0 0 1 28 0z" fill="#FFFFFF"/><rect x="14" y="36" width="36" height="5" rx="2.5" fill="#FFFFFF"/>';
    return `<svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">
      <circle cx="32" cy="32" r="28" fill="#2563EB"/>
      ${inner}
    </svg>`;
  }
  // guidance (green square)
  const inner = ic === "first-aid"
    ? '<rect x="27" y="16" width="10" height="32" rx="2" fill="#FFFFFF"/><rect x="16" y="27" width="32" height="10" rx="2" fill="#FFFFFF"/>'
    : '<circle cx="29" cy="18" r="4" fill="#FFFFFF"/><path d="M22 46l5-12 7 4 4 8M25 26l8 2 6-5" stroke="#FFFFFF" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="44" y="14" width="8" height="36" rx="1" fill="none" stroke="#FFFFFF" stroke-width="2.5"/>';
  return `<svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">
    <rect x="5" y="5" width="54" height="54" rx="8" fill="#16A34A"/>
    ${inner}
  </svg>`;
}

function renderK3SignCard(signMeta, compact = false) {
  if (!signMeta) return "";
  return `
    <div class="k3-sign-card${compact ? " compact" : ""}">
      <div class="k3-sign-icon">${renderK3SignSvg(signMeta)}</div>
      <div class="k3-sign-info">
        <span class="k3-sign-badge ${signMeta.colorType}">${escapeHtml(signMeta.badge || "")}</span>
        <div class="k3-sign-title">${escapeHtml(signMeta.titleKr || "")}</div>
      </div>
    </div>
  `;
}

// ==================== TOLERANT GRADING FOR HANGEUL (/ & PARENS) & ROMANIZATION ====================
function normalizeRomanTolerant(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/\([^)]*\)/g, " ")
    .replace(/[^a-z0-9]/g, "")
    .replace(/kh/g, "k")
    .replace(/ph/g, "p")
    .replace(/th/g, "t")
    .replace(/ch/g, "c")
    .replace(/eo/g, "o");
}

function normalizeHangulClean(s) {
  return String(s || "")
    .replace(/\([^)]*\)/g, " ")
    .replace(/[.,!?~·[\]{}"'`\-]/g, "")
    .replace(/\s+/g, "")
    .trim();
}

function isTypingAnswerMatch(userInput, expectedRaw, mode) {
  const rawIn = String(userInput || "").trim();
  if (!rawIn) return false;
  const cleanedExp = String(expectedRaw || "").replace(/\([^)]*\)/g, " ").trim();
  const candidates = cleanedExp.split("/").map(p => p.trim()).filter(Boolean);
  if (candidates.length > 1) candidates.push(cleanedExp);

  if (mode === "kr") {
    const u = normalizeHangulClean(rawIn);
    if (!u) return false;
    return candidates.some(c => normalizeHangulClean(c) === u);
  } else {
    const u = normalizeRomanTolerant(rawIn);
    if (!u) return false;
    return candidates.some(c => normalizeRomanTolerant(c) === u);
  }
}

function getMfgScoreTier(score, sector) {
  if (sector === "other") {
    return score >= 45
      ? { label: "✓ LULUS SEKTOR LAIN (≥45)", cls: "ideal", passed: true }
      : { label: "✗ BELUM LULUS (<45)", cls: "slow", passed: false };
  }
  if (score >= 95) return { label: "ZONA AMAN MANUFAKTUR (≥95 · Maks. Salah 2)", cls: "gold", passed: true };
  if (score >= 60) return { label: "✓ LULUS KKM MINIMUM (60–94)", cls: "warn", passed: true };
  return { label: "✗ BELUM LULUS (<60)", cls: "slow", passed: false };
}

const STORAGE_KEY = "eps_topik_flashcard_2024_60_v1";
const LEGACY_30_KEY = "eps_topik_flashcard_2024_v1";
const LEGACY_STORAGE_KEY = "eps_topik_flashcard_v2";

const UI_ICONS = {
  sun: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
  moon: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
  star: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  starFill: '<svg class="ico" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  note: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>',
  volume: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
  play: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
  stop: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="1.5"/></svg>',
  pause: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>',
  palette: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>',
  factory: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M17 18h1"/><path d="M12 18h1"/><path d="M7 18h1"/></svg>',
  unlock: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>',
  lock: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  trophy: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
  award: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
  clock: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  timer: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="10" y1="2" x2="14" y2="2"/><line x1="12" y1="14" x2="15" y2="11"/><circle cx="12" cy="14" r="8"/></svg>',
  zap: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  flame: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
  target: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
  pin: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="17" x2="12" y2="22"/><path d="M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24Z"/></svg>',
  chart: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
  bookmark: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>',
  bookmarkFill: '<svg class="ico" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>',
  checkCircle: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
  alertTriangle: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  lightbulb: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>',
  eye: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
  headphones: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/></svg>',
  repeat: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>',
  edit: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
  fileText: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
  key: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg>',
  layers: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
  calendar: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
  inbox: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>',
  slow: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>',
  sparkles: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"/></svg>'
};

function askConfirm(message, title = "Konfirmasi", confirmLabel = "Ya, Lanjutkan", isDanger = true) {
  return new Promise((resolve) => {
    const modal = document.getElementById("confirmModal");
    const titleEl = document.getElementById("confirmModalTitle");
    const msgEl = document.getElementById("confirmModalMsg");
    const okBtn = document.getElementById("confirmOkBtn");
    const cancelBtn = document.getElementById("confirmCancelBtn");
    titleEl.textContent = title;
    msgEl.textContent = message;
    okBtn.textContent = confirmLabel;
    okBtn.classList.toggle("danger-solid", isDanger);
    okBtn.classList.toggle("flip-main", !isDanger);
    modal.classList.add("open");

    const cleanup = (result) => {
      modal.classList.remove("open");
      okBtn.onclick = null;
      cancelBtn.onclick = null;
      modal.onclick = null;
      resolve(result);
    };
    okBtn.onclick = () => cleanup(true);
    cancelBtn.onclick = () => cleanup(false);
    modal.onclick = (e) => { if (e.target === modal) cleanup(false); };
  });
}


// Jamo mapping so single letters in Bab 1 & Bab 2 pronounce clearly instead of silence!
const JAMO_SPEAK_MAP = {
  "ㅏ": "아", "ㅑ": "야", "ㅓ": "어", "ㅕ": "여", "ㅗ": "오", "ㅛ": "요", "ㅜ": "우", "ㅠ": "유", "ㅡ": "으", "ㅣ": "이",
  "ㅐ": "애", "ㅒ": "얘", "ㅔ": "에", "ㅖ": "예", "ㅘ": "와", "ㅙ": "왜", "ㅚ": "외", "ㅝ": "워", "ㅞ": "웨", "ㅟ": "위", "ㅢ": "의",
  "ㄱ": "기역", "ㄴ": "니은", "ㄷ": "디귿", "ㄹ": "리을", "ㅁ": "미음", "ㅂ": "비읍", "ㅅ": "시옷", "ㅇ": "이응",
  "ㅈ": "지읒", "ㅊ": "치읓", "ㅋ": "키읔", "ㅌ": "티읕", "ㅍ": "피읖", "ㅎ": "히읗",
  "ㄲ": "쌍기역", "ㄸ": "쌍디귿", "ㅃ": "쌍비읍", "ㅆ": "쌍시옷", "ㅉ": "쌍지읒"
};

const SRS_INTERVALS = [1, 3, 7, 14, 30]; // H+1, H+3, H+7, H+14, H+30

let state = {
  deck: 1,
  activeVolume: 1,
  mode: "flashcard",
  filter: "all",
  dir: "kr2id",
  showRomFront: false,
  autoAudio: false,
  shuffled: false,
  hideArti: false,
  hideRom: false,
  hideKr: false,
  sentHideArti: false,
  sentHideRom: false,
  colorWords: true,
  theme: "light",
  progress: {},     // { wordId: 'known' | 'hard' | 'again' }
  srs: {},          // { wordId: { level: 0..5, nextDue: 'YYYY-MM-DD' } }
  starred: {},      // { wordId: true }
  notes: {},
  examsPassed: {},
  grammarMastery: {},
  ubtHistory: [],
  mfgFocus: false,
  flexUnlock: false,
  newWordGoal: 15,
  dailyNew: { date: "", ids: [] },
  dailyScheduleLog: {},
  everKnown: {},
  daily: { date: "", count: 0 },
  streak: { count: 0, lastDate: "" },
  dailyGoal: 30,
  audioEngine: "auto", // 'auto' | 'online' | 'offline'
  audioVoiceURI: "",
  audioRate: 1.0,
  updatedAt: 0,
  cloudUrl: "",
  cloudAuto: true,
  lastSyncedAt: 0,
  pendingSync: false
};

let fcDeck = [];
let fcIndex = 0;
let isFlipped = false;
let sessionReviewed = 0, sessionKnown = 0, sessionAgain = 0;

// Auto-play (Hands-free) state
let autoPlayTimer = null;
let autoPlayRunning = false;

// Quiz state
let quizItems = [], quizIdx = 0, quizScore = 0, quizAnswered = false, quizMissed = [];

// Typing drill state
let typeItems = [], typeIdx = 0, typeScore = 0, typeAnswered = false, typeHintLen = 0, typeMissed = [];

// Grammar extras state
let showIrregular = false, showSop = false;

// Timer state & persisted settings
const TIMER_SETTINGS_KEY = "eps_topik_timer_settings_v1";
let timerFocusMin = 25, timerBreakMin = 5, timerLockOnBreak = true;
let timerIsBreak = false, timerSeconds = 25 * 60, timerInterval = null, timerEndAt = 0;
let appWakeLockSentinel = null;

function shouldKeepScreenAwake() {
  const hasUbt = typeof ubtSession !== "undefined" && Boolean(ubtSession);
  return Boolean(focusSession) || Boolean(timerInterval) || document.body.classList.contains("break-lock-active") || hasUbt;
}

async function syncScreenWakeLock() {
  if (!("wakeLock" in navigator) || !navigator.wakeLock) return;
  try {
    if (shouldKeepScreenAwake() && !document.hidden) {
      if (!appWakeLockSentinel) {
        appWakeLockSentinel = await navigator.wakeLock.request("screen");
        appWakeLockSentinel.addEventListener("release", () => {
          appWakeLockSentinel = null;
        });
      }
    } else if (appWakeLockSentinel) {
      await appWakeLockSentinel.release();
      appWakeLockSentinel = null;
    }
  } catch (e) {
    appWakeLockSentinel = null;
  }
}
let breakHoldTimerId = null, breakHoldStart = 0;
const BREAK_REST_TIPS = [
  "Aturan 20-20-20: alihkan pandangan ke objek jauh (±6 meter) selama 20 detik untuk merilekskan otot mata.",
  "Berdiri sejenak, regangkan leher dan bahu perlahan, lalu tarik napas dalam-dalam 3 kali.",
  "Minum segelas air putih agar konsentrasi hafalan kosakata sesi berikutnya tetap tajam.",
  "Pejamkan mata 30–60 detik tanpa melihat layar ponsel agar memori jangka pendek terkonsolidasi."
];

function clampInt(val, min, max, fallback) {
  const n = parseInt(val, 10);
  if (Number.isNaN(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

function loadTimerSettings() {
  try {
    const raw = localStorage.getItem(TIMER_SETTINGS_KEY);
    if (raw) {
      const cfg = JSON.parse(raw);
      timerFocusMin = clampInt(cfg.focusMin, 1, 180, 25);
      timerBreakMin = clampInt(cfg.breakMin, 1, 60, 5);
      timerLockOnBreak = cfg.lockOnBreak !== undefined ? !!cfg.lockOnBreak : true;
    }
  } catch (e) {}
  if (!timerInterval) {
    timerSeconds = (timerIsBreak ? timerBreakMin : timerFocusMin) * 60;
  }
}

function saveTimerSettings() {
  try {
    localStorage.setItem(TIMER_SETTINGS_KEY, JSON.stringify({
      focusMin: timerFocusMin,
      breakMin: timerBreakMin,
      lockOnBreak: timerLockOnBreak
    }));
  } catch (e) {}
}

function syncTimerSettingsUI() {
  const fIn = document.getElementById("timerFocusInput");
  const bIn = document.getElementById("timerBreakInput");
  const tLock = document.getElementById("timerBreakLockToggle");
  const ffIn = document.getElementById("focusCustomMinInput");
  const fbIn = document.getElementById("focusBreakMinInput");
  const fLock = document.getElementById("focusBreakLockToggle");
  if (fIn) fIn.value = String(timerFocusMin);
  if (bIn) bIn.value = String(timerBreakMin);
  if (tLock) tLock.checked = !!timerLockOnBreak;
  if (ffIn) ffIn.value = String(timerFocusMin);
  if (fbIn) fbIn.value = String(timerBreakMin);
  if (fLock) fLock.checked = !!timerLockOnBreak;

  document.querySelectorAll("#timerModalPresets .timer-preset-btn").forEach(btn => {
    const [pf] = (btn.dataset.preset || "").split(",").map(Number);
    btn.classList.toggle("on", pf === timerFocusMin);
  });
  document.querySelectorAll("#focusDurationPresets .timer-preset-btn").forEach(btn => {
    const pf = Number(btn.dataset.fmin);
    btn.classList.toggle("on", pf === timerFocusMin);
  });
}

function applyTimerConfig(newFocusMin, newBreakMin, resetRunning = true) {
  timerFocusMin = clampInt(newFocusMin, 1, 180, 25);
  timerBreakMin = clampInt(newBreakMin, 1, 60, 5);
  saveTimerSettings();
  if (resetRunning) {
    clearInterval(timerInterval);
    timerInterval = null;
    timerEndAt = 0;
    timerIsBreak = false;
    timerSeconds = timerFocusMin * 60;
    hideBreakLockOverlay();
    syncScreenWakeLock();
  }
  syncTimerSettingsUI();
  updateTimerUI();
}

// ==================== DATE & STORAGE ====================
function todayStr(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function recordDailyActivity() {
  const today = todayStr(0);
  const yest = todayStr(-1);
  if (state.daily.date !== today) state.daily = { date: today, count: 0 };
  state.daily.count++;
  if (state.streak.lastDate !== today) {
    state.streak.count = (state.streak.lastDate === yest) ? (state.streak.count + 1) : 1;
    state.streak.lastDate = today;
  }
}

function loadState() {
  try {
    let raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const prev30 = localStorage.getItem(LEGACY_30_KEY);
      if (prev30) {
        raw = prev30;
      }
    }
    if (!raw) {
      const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (legacyRaw) {
        try {
          const old = JSON.parse(legacyRaw);
          Object.assign(state, {
            theme: old.theme || "light",
            colorWords: old.colorWords !== undefined ? !!old.colorWords : true,
            showRomFront: !!old.showRomFront,
            autoAudio: !!old.autoAudio,
            dailyGoal: old.dailyGoal || 30,
            audioEngine: old.audioEngine || "auto",
            audioVoiceURI: old.audioVoiceURI || "",
            audioRate: old.audioRate || 1.0,
            cloudUrl: old.cloudUrl || "",
            cloudAuto: old.cloudAuto !== undefined ? !!old.cloudAuto : true
          });
        } catch (e) {}
      }
    }
    if (raw) {
      const s = JSON.parse(raw);
      Object.assign(state, {
        progress: s.progress || {},
        srs: s.srs || {},
        starred: s.starred || {},
        notes: s.notes || {},
        examsPassed: s.examsPassed || {},
        grammarMastery: (s.grammarMastery && typeof s.grammarMastery === "object") ? s.grammarMastery : {},
        ubtHistory: Array.isArray(s.ubtHistory) ? s.ubtHistory : [],
        mfgFocus: !!s.mfgFocus,
        flexUnlock: !!s.flexUnlock,
        newWordGoal: Number(s.newWordGoal) || 15,
        dailyNew: (s.dailyNew && s.dailyNew.date === todayStr(0) && Array.isArray(s.dailyNew.ids)) ? s.dailyNew : { date: todayStr(0), ids: [] },
        dailyScheduleLog: (s.dailyScheduleLog && typeof s.dailyScheduleLog === "object") ? s.dailyScheduleLog : {},
        everKnown: (s.everKnown && typeof s.everKnown === "object") ? s.everKnown : {},
        theme: s.theme || "light",
        colorWords: s.colorWords !== undefined ? !!s.colorWords : true,
        showRomFront: !!s.showRomFront,
        autoAudio: !!s.autoAudio,
        dir: s.dir || "kr2id",
        deck: s.deck || 1,
        daily: s.daily || { date: "", count: 0 },
        streak: s.streak || { count: 0, lastDate: "" },
        dailyGoal: s.dailyGoal || 30,
        audioEngine: s.audioEngine || "auto",
        audioVoiceURI: s.audioVoiceURI || "",
        audioRate: s.audioRate || 1.0,
        updatedAt: Number(s.updatedAt) || 0,
        cloudUrl: s.cloudUrl || "",
        cloudAuto: s.cloudAuto !== undefined ? !!s.cloudAuto : true,
        lastSyncedAt: Number(s.lastSyncedAt) || 0,
        pendingSync: !!s.pendingSync
      });
    }
  } catch (e) {}
  const today = todayStr(0);
  if (state.daily.date !== today) state.daily = { date: today, count: 0 };
  if (state.streak.lastDate && state.streak.lastDate !== today && state.streak.lastDate !== todayStr(-1)) {
    state.streak.count = 0;
  }
  if (typeof state.deck === "number" && !isChapterUnlocked(state.deck)) state.deck = getHighestUnlockedBab();
  reconcileScheduleData(false);
  applyTheme();
}

function saveState(markCloudDirty = true) {
  if (markCloudDirty) {
    state.updatedAt = Date.now();
    if (state.cloudUrl) state.pendingSync = true;
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      progress: state.progress,
      srs: state.srs,
      starred: state.starred,
      notes: state.notes,
      examsPassed: state.examsPassed,
      grammarMastery: state.grammarMastery || {},
      ubtHistory: state.ubtHistory,
      mfgFocus: state.mfgFocus,
      flexUnlock: state.flexUnlock,
      newWordGoal: state.newWordGoal,
      dailyNew: state.dailyNew,
      dailyScheduleLog: state.dailyScheduleLog || {},
      everKnown: state.everKnown || {},
      theme: state.theme,
      colorWords: state.colorWords,
      showRomFront: state.showRomFront,
      autoAudio: state.autoAudio,
      dir: state.dir,
      deck: state.deck,
      daily: state.daily,
      streak: state.streak,
      dailyGoal: state.dailyGoal,
      audioEngine: state.audioEngine,
      audioVoiceURI: state.audioVoiceURI,
      audioRate: state.audioRate,
      updatedAt: state.updatedAt,
      cloudUrl: state.cloudUrl,
      cloudAuto: state.cloudAuto,
      lastSyncedAt: state.lastSyncedAt,
      pendingSync: state.pendingSync
    }));
  } catch (e) {}
  if (markCloudDirty && state.cloudUrl && state.cloudAuto) {
    scheduleCloudSync();
  } else {
    updateCloudUI();
  }
}

function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  document.getElementById("themeBtn").innerHTML = state.theme === "dark" ? UI_ICONS.sun : UI_ICONS.moon;
  const targetCol = state.theme === "dark" ? "#1C1C28" : "#F6EFE6";
  // Replace meta tag so Firefox Android & mobile browsers immediately repaint the top status bar
  document.querySelectorAll('meta[name="theme-color"]').forEach(el => el.remove());
  const meta = document.createElement("meta");
  meta.name = "theme-color";
  meta.id = "themeColorMeta";
  meta.content = targetCol;
  document.head.appendChild(meta);
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("show"), 2600);
}

// ==================== DUAL-ENGINE BULLETPROOF AUDIO ====================
let availableVoices = [];
let activeAudioEl = null;
window._activeUtt = null; // Prevent Chrome GC bug
let lastAudioStatus = "Siap memutar suara Korea.";

let audioSessionId = 0;
let activeAudioTimer = null;
let onlineTTSBlockedUntil = 0;
let preferredOnlineProvider = 0; // Remembers fastest working provider (0=Kakao, 1=Google tw-ob, 2=Google gtx, 3=Google dict-chrome-ex)

// Persistent single <audio> element so Opera/Chrome/Safari mobile keep user-gesture unlock across fallbacks & chunks
const sharedAudioEl = document.createElement("audio");
sharedAudioEl.setAttribute("playsinline", "");
sharedAudioEl.setAttribute("webkit-playsinline", "");
sharedAudioEl.preload = "auto";
sharedAudioEl.referrerPolicy = "no-referrer";

let audioUnlocked = false;
function unlockSharedAudio() {
  if (audioUnlocked) return;
  audioUnlocked = true;
  try {
    // 44-byte silent WAV unlocks mobile audio element on first tap without disturbing playback
    if (!sharedAudioEl.src) {
      sharedAudioEl.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";
      const p = sharedAudioEl.play();
      if (p && typeof p.then === "function") {
        p.then(() => { sharedAudioEl.pause(); }).catch(() => {});
      }
    }
  } catch (e) {}
}
document.addEventListener("pointerdown", unlockSharedAudio, { once: true, passive: true });
document.addEventListener("touchstart", unlockSharedAudio, { once: true, passive: true });
document.addEventListener("keydown", unlockSharedAudio, { once: true, passive: true });

function prepareKoreanTextForTTS(raw) {
  const trimmed = String(raw || "").trim();
  if (!trimmed) return "";
  if (JAMO_SPEAK_MAP[trimmed]) return JAMO_SPEAK_MAP[trimmed];

  let s = trimmed;
  // Normalize Korean acronyms & percentages for natural Korean pronunciation
  s = s.replace(/EPS-TOPIK/gi, "이피에스 토픽");
  s = s.replace(/KTX/gi, "케이티엑스");
  s = s.replace(/PC방/gi, "피시방");
  s = s.replace(/\bCD\b/gi, "시디");
  s = s.replace(/(\d+)\s*%/g, "$1 퍼센트");
  // Clean parenthetical annotations like (E-9), (MSDS) and convert "/" synonyms to natural pause
  s = s.replace(/\([^)]*\)/g, " ");
  s = s.replace(/\s*\/\s*/g, ", ");
  // Convert dialogue em-dashes/en-dashes into clean sentence pauses
  s = s.replace(/\s*[—–]\s*/g, ". ");
  // Remove parenthetical annotations like (시간), (장소)
  s = s.replace(/\([^)]*\)/g, " ");
  // Handle ellipsis and grammar placeholders
  s = s.replace(/\.\.\./g, " ");
  s = s.replace(/~ㄹ/g, "을").replace(/-ㄹ/g, "을");
  s = s.replace(/[~\[\]•▸→=]/g, " ");
  s = s.replace(/-/g, " ");
  s = s.replace(/\//g, ", ");
  // Replace any remaining standalone Jamo
  s = s.replace(/[ㄱ-ㅎㅏ-ㅣ]/g, ch => JAMO_SPEAK_MAP[ch] || ch);
  return s.replace(/\s+/g, " ").trim() || trimmed;
}

function splitKoreanChunks(text, maxLen = 85) {
  if (!text || text.length <= maxLen) return text ? [text] : [];
  const rawParts = text.split(/(?<=[.?!,])\s+/);
  const chunks = [];
  let cur = "";
  for (const part of rawParts) {
    if (!part) continue;
    if ((cur + " " + part).trim().length <= maxLen) {
      cur = (cur ? cur + " " : "") + part;
    } else {
      if (cur) chunks.push(cur);
      if (part.length <= maxLen) {
        cur = part;
      } else {
        for (let i = 0; i < part.length; i += maxLen) {
          chunks.push(part.slice(i, i + maxLen));
        }
        cur = "";
      }
    }
  }
  if (cur) chunks.push(cur);
  return chunks;
}

function refreshVoices() {
  if (!("speechSynthesis" in window)) return;
  const voices = speechSynthesis.getVoices();
  if (voices && voices.length) availableVoices = voices;
  populateVoiceSelect();
  updateAudioStatusBox();
}

function getKoreanVoices() {
  if ("speechSynthesis" in window) {
    const fresh = speechSynthesis.getVoices();
    if (fresh && fresh.length) availableVoices = fresh;
  }
  return availableVoices.filter(v =>
    (v.lang && v.lang.toLowerCase().startsWith("ko")) ||
    (v.name && /korean|한국|korea/i.test(v.name))
  );
}

function populateVoiceSelect() {
  const sel = document.getElementById("offlineVoiceSelect");
  if (!sel) return;
  const koList = getKoreanVoices();
  sel.innerHTML = "";
  if (koList.length === 0) {
    const opt = document.createElement("option");
    opt.value = "";
    opt.textContent = "Tidak ditemukan suara Korea offline di perangkat ini";
    sel.appendChild(opt);
  } else {
    koList.forEach(v => {
      const opt = document.createElement("option");
      opt.value = v.voiceURI;
      opt.textContent = `${v.name} (${v.lang})`;
      if (v.voiceURI === state.audioVoiceURI) opt.selected = true;
      sel.appendChild(opt);
    });
  }
}

function updateAudioStatusBox(customMsg = null) {
  const box = document.getElementById("audioStatusBox");
  if (!box) return;
  const koCount = getKoreanVoices().length;
  const onlineTxt = navigator.onLine ? "Online (Audio HD tersedia)" : "Offline";
  const voiceTxt = koCount > 0 ? `${koCount} suara Korea offline terdeteksi` : "0 suara Korea offline di perangkat (gunakan mode Online HD)";
  box.innerHTML = `
    <div><strong>Koneksi:</strong> ${onlineTxt}</div>
    <div><strong>Suara Perangkat:</strong> ${voiceTxt}</div>
    <div style="margin-top:4px;color:var(--primary)"><strong>Status:</strong> ${escapeHtml(customMsg || lastAudioStatus)}</div>
  `;
}

if ("speechSynthesis" in window) {
  refreshVoices();
  speechSynthesis.onvoiceschanged = refreshVoices;
}

function detachSharedAudioHandlers() {
  sharedAudioEl.onplaying = null;
  sharedAudioEl.onended = null;
  sharedAudioEl.onerror = null;
  sharedAudioEl.onloadedmetadata = null;
  sharedAudioEl.onloadeddata = null;
  sharedAudioEl.oncanplay = null;
}

let dialogSeqToken = 0;
let dialogTurnTimer = null;
function stopDialogPlayback() {
  dialogSeqToken++;
  if (dialogTurnTimer) {
    clearTimeout(dialogTurnTimer);
    dialogTurnTimer = null;
  }
}

function stopAllAudio() {
  stopDialogPlayback();
  audioSessionId++;
  if (activeAudioTimer) {
    clearTimeout(activeAudioTimer);
    activeAudioTimer = null;
  }
  try {
    detachSharedAudioHandlers();
    sharedAudioEl.pause();
  } catch (e) {}
  activeAudioEl = null;
  if ("speechSynthesis" in window) {
    try { speechSynthesis.cancel(); } catch (e) {}
  }
  window._activeUtt = null;
  document.querySelectorAll(".audio-chip.speaking").forEach(b => b.classList.remove("speaking"));
}

function buildOnlineTTSUrls(cleanText) {
  const enc = encodeURIComponent(cleanText);
  const baseProviders = [
    { id: 0, name: "Kakao HD", url: `https://tts-translate.kakao.com/newtone?message=${enc}` },
    { id: 1, name: "Google HD", url: `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ko&q=${enc}` },
    { id: 2, name: "Google GTX", url: `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=ko&q=${enc}` },
    { id: 3, name: "Google Alt", url: `https://translate.google.com/translate_tts?ie=UTF-8&client=dict-chrome-ex&tl=ko&q=${enc}` }
  ];
  // Put last known fastest working provider first
  const ordered = [
    ...baseProviders.filter(p => p.id === preferredOnlineProvider),
    ...baseProviders.filter(p => p.id !== preferredOnlineProvider)
  ];
  // Youdao only supports short single Korean words without spaces/punctuation
  if (cleanText.length <= 10 && !/[\s.?!,]/.test(cleanText)) {
    ordered.push({ id: 4, name: "Youdao", url: `https://dict.youdao.com/dictvoice?audio=${enc}&le=ko` });
  }
  return ordered;
}

function playOnlineChunk(cleanText, rate, sid, onFail, onEnded) {
  if (sid !== audioSessionId) return;
  const providers = buildOnlineTTSUrls(cleanText);
  let idx = 0;

  function tryNext() {
    if (sid !== audioSessionId) return;
    if (idx >= providers.length) {
      if (onFail) onFail();
      return;
    }
    const prov = providers[idx++];
    const audio = sharedAudioEl;
    detachSharedAudioHandlers();
    try { audio.pause(); } catch (e) {}

    audio.referrerPolicy = "no-referrer";
    audio.src = prov.url;
    activeAudioEl = audio;

    let settled = false;
    let started = false;
    const safeRate = Math.min(1.5, Math.max(0.5, rate || 1.0));

    const clearTimer = () => {
      if (activeAudioTimer) {
        clearTimeout(activeAudioTimer);
        activeAudioTimer = null;
      }
    };

    const failOnce = (err) => {
      if (settled || sid !== audioSessionId) return;
      settled = true;
      clearTimer();
      detachSharedAudioHandlers();
      try { audio.pause(); } catch (e) {}
      // If browser blocked unprompted autoplay before user interaction, stop quietly instead of spamming fallbacks
      if (err && err.name === "NotAllowedError") {
        document.querySelectorAll(".audio-chip.speaking").forEach(b => b.classList.remove("speaking"));
        return;
      }
      tryNext();
    };

    // Generous 5.5s connect timeout for slow mobile networks; cleared as soon as audio data arrives
    clearTimer();
    activeAudioTimer = setTimeout(() => {
      if (!started && sid === audioSessionId) failOnce();
    }, 5500);

    audio.onloadedmetadata = () => {
      if (sid !== audioSessionId) return;
      try { audio.playbackRate = safeRate; } catch (e) {}
    };

    audio.onloadeddata = () => {
      if (sid !== audioSessionId) return;
      // Data is arriving; give extra time to start playback cleanly
      clearTimer();
      activeAudioTimer = setTimeout(() => {
        if (!started && sid === audioSessionId) failOnce();
      }, 3000);
    };

    audio.onplaying = () => {
      if (sid !== audioSessionId) return;
      started = true;
      settled = true;
      clearTimer();
      try { audio.playbackRate = safeRate; } catch (e) {}
      if (prov.id <= 3) preferredOnlineProvider = prov.id;
      onlineTTSBlockedUntil = 0;
      lastAudioStatus = `Diputar via ${prov.name} ("${cleanText}")`;
      updateAudioStatusBox();
    };

    audio.onended = () => {
      if (sid !== audioSessionId) return;
      clearTimer();
      detachSharedAudioHandlers();
      if (onEnded) onEnded();
    };

    audio.onerror = () => failOnce();

    try {
      audio.load();
      const p = audio.play();
      if (p && typeof p.catch === "function") {
        p.catch(failOnce);
      }
    } catch (e) {
      failOnce(e);
    }
  }
  tryNext();
}

function playOnlineTTS(cleanText, rate, sid, onFail, onComplete) {
  const chunks = splitKoreanChunks(cleanText, 85);
  if (chunks.length === 0) {
    if (onComplete) onComplete();
    return;
  }
  let ci = 0;
  function nextChunk() {
    if (sid !== audioSessionId) return;
    if (ci >= chunks.length) {
      document.querySelectorAll(".audio-chip.speaking").forEach(b => b.classList.remove("speaking"));
      if (onComplete) onComplete();
      return;
    }
    const textPart = chunks[ci++];
    playOnlineChunk(textPart, rate, sid, () => {
      if (sid !== audioSessionId) return;
      if (getKoreanVoices().length > 0) {
        onlineTTSBlockedUntil = Date.now() + 60000;
      }
      if (onFail) onFail();
    }, nextChunk);
  }
  nextChunk();
}

function playOfflineSpeech(cleanText, rate, sid, onFail, onComplete) {
  if (sid !== audioSessionId) return;
  if (!("speechSynthesis" in window)) {
    if (onFail) onFail();
    return;
  }
  const koList = getKoreanVoices();
  const wasActive = speechSynthesis.speaking || speechSynthesis.pending;
  if (wasActive) {
    try { speechSynthesis.cancel(); } catch (e) {}
  }
  if (speechSynthesis.paused) {
    try { speechSynthesis.resume(); } catch (e) {}
  }

  const startSpeak = () => {
    if (sid !== audioSessionId) return;
    const u = new SpeechSynthesisUtterance(cleanText);
    u.lang = "ko-KR";
    u.rate = Math.min(1.5, Math.max(0.5, rate || 1.0));
    u.volume = 1.0;

    if (koList.length > 0) {
      const picked = koList.find(v => v.voiceURI === state.audioVoiceURI) || koList[0];
      u.voice = picked;
    }
    window._activeUtt = u;

    let started = false;
    let failed = false;
    const watchdog = setTimeout(() => {
      if (!started && !failed && sid === audioSessionId) {
        failed = true;
        try { speechSynthesis.cancel(); } catch (e) {}
        if (onFail) onFail();
      }
    }, 3000);

    u.onstart = () => {
      if (sid !== audioSessionId) return;
      started = true;
      clearTimeout(watchdog);
      lastAudioStatus = `Diputar via Suara Offline Perangkat ("${cleanText}")`;
      updateAudioStatusBox();
    };
    u.onend = () => {
      clearTimeout(watchdog);
      if (sid !== audioSessionId) return;
      document.querySelectorAll(".audio-chip.speaking").forEach(b => b.classList.remove("speaking"));
      if (onComplete) onComplete();
    };
    u.onerror = (ev) => {
      clearTimeout(watchdog);
      if (sid !== audioSessionId) return;
      if (ev && (ev.error === "interrupted" || ev.error === "canceled")) return;
      if (!failed) {
        failed = true;
        if (onFail) onFail();
      }
    };
    try {
      speechSynthesis.speak(u);
    } catch (e) {
      clearTimeout(watchdog);
      if (!failed && sid === audioSessionId) {
        failed = true;
        if (onFail) onFail();
      }
    }
  };

  if (wasActive) setTimeout(startSpeak, 75);
  else startSpeak();
}

function speakKorean(rawText, rateMultiplier = 1.0, triggerBtn = null, onComplete = null) {
  const cleanText = prepareKoreanTextForTTS(rawText);
  if (!cleanText) {
    if (onComplete) onComplete();
    return;
  }
  const effectiveRate = rateMultiplier === 1.0 ? state.audioRate : rateMultiplier;

  stopAllAudio();
  const sid = audioSessionId;
  if (triggerBtn) triggerBtn.classList.add("speaking");

  const doneFail = () => {
    if (sid !== audioSessionId) return;
    document.querySelectorAll(".audio-chip.speaking").forEach(b => b.classList.remove("speaking"));
    lastAudioStatus = "Gagal memutar audio. Cek koneksi internet atau pasang paket suara Korea offline.";
    updateAudioStatusBox();
    showToast("Audio gagal diputar — buka menu Audio di atas untuk cek pengaturan.");
    if (onComplete) onComplete();
  };

  const hasLocalKo = getKoreanVoices().length > 0;
  const onlineCircuitOpen = Date.now() < onlineTTSBlockedUntil && hasLocalKo;

  if (state.audioEngine === "online") {
    onlineTTSBlockedUntil = 0;
    playOnlineTTS(cleanText, effectiveRate, sid, () => playOfflineSpeech(cleanText, effectiveRate, sid, doneFail, onComplete), onComplete);
  } else if (state.audioEngine === "offline") {
    playOfflineSpeech(cleanText, effectiveRate, sid, () => {
      if (navigator.onLine) playOnlineTTS(cleanText, effectiveRate, sid, doneFail, onComplete);
      else doneFail();
    }, onComplete);
  } else {
    if (navigator.onLine && !onlineCircuitOpen) {
      playOnlineTTS(cleanText, effectiveRate, sid, () => playOfflineSpeech(cleanText, effectiveRate, sid, doneFail, onComplete), onComplete);
    } else if (hasLocalKo) {
      playOfflineSpeech(cleanText, effectiveRate, sid, () => {
        if (navigator.onLine) playOnlineTTS(cleanText, effectiveRate, sid, doneFail, onComplete);
        else doneFail();
      }, onComplete);
    } else if (navigator.onLine) {
      playOnlineTTS(cleanText, effectiveRate, sid, () => playOfflineSpeech(cleanText, effectiveRate, sid, doneFail, onComplete), onComplete);
    } else {
      playOfflineSpeech(cleanText, effectiveRate, sid, doneFail, onComplete);
    }
  }
}

function speakById(id, rate = 1.0, btn = null, onComplete = null) {
  const w = WORD_MAP[id];
  if (w) speakKorean(w.kr, rate, btn, onComplete);
  else if (onComplete) onComplete();
}

// Grammar example speech lookup
const GRAMMAR_EX_MAP = {};
Object.values(GRAMMAR).forEach(g => {
  g.items.forEach((it, ii) => {
    it.examples.forEach((ex, ei) => {
      const key = `g_${g.bab}_${ii}_${ei}`;
      ex.exId = key;
      GRAMMAR_EX_MAP[key] = ex.kr;
    });
  });
});
function speakGrammarEx(exId, btn = null) {
  if (GRAMMAR_EX_MAP[exId]) speakKorean(GRAMMAR_EX_MAP[exId], 1.0, btn);
}

const SENTENCE_MAP = {};
Object.entries(SENTENCES).forEach(([babKey, list]) => {
  list.forEach((s, idx) => {
    const sid = `s_${babKey}_${idx + 1}`;
    s.sid = sid;
    SENTENCE_MAP[sid] = s.kr;
  });
});
function speakSentenceById(sid, rate = 1.0, btn = null, onComplete = null) {
  if (SENTENCE_MAP[sid]) speakKorean(SENTENCE_MAP[sid], rate, btn, onComplete);
  else if (onComplete) onComplete();
}

// Beep for timer
function playBeep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.12, ctx.currentTime + i * 0.16);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.16 + 0.35);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.16);
      osc.stop(ctx.currentTime + i * 0.16 + 0.35);
    });
  } catch (e) {}
}

// ==================== SRS & DECK HELPERS ====================
function getDueSrsWords() {
  const today = todayStr(0);
  return ALL_WORDS.filter(w => {
    const rec = state.srs[w.id];
    if (rec && rec.nextDue && rec.nextDue <= today) return true;
    return false;
  });
}

function getBaseWords() {
  const unlocked = getUnlockedWords();
  if (state.deck === "all") return [...unlocked];
  if (state.deck === "starred") return unlocked.filter(w => state.starred[w.id]);
  if (state.deck === "review") return unlocked.filter(w => state.progress[w.id] === "again" || state.progress[w.id] === "hard");
  if (state.deck === "srs") return getDueSrsWords().filter(w => isChapterUnlocked(w.bab));
  const ch = CHAPTERS.find(c => c.bab === state.deck);
  return ch ? [...ch.words] : [];
}

function getFilteredWords() {
  let list = getBaseWords();
  if (state.filter === "unseen") list = list.filter(w => !state.progress[w.id]);
  else if (state.filter === "again") list = list.filter(w => state.progress[w.id] === "again");
  else if (state.filter === "hard") list = list.filter(w => state.progress[w.id] === "hard");
  else if (state.filter === "known") list = list.filter(w => state.progress[w.id] === "known");
  else if (state.filter === "starred") list = list.filter(w => state.starred[w.id]);
  if (state.shuffled) {
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
  }
  return list;
}

function getChapterStats(words) {
  let known = 0, hard = 0, again = 0, starred = 0;
  for (const w of words) {
    const st = state.progress[w.id];
    if (st === "known") known++;
    else if (st === "hard") hard++;
    else if (st === "again") again++;
    if (state.starred[w.id]) starred++;
  }
  return { total: words.length, known, hard, again, unseen: words.length - known - hard - again, starred };
}

// ==================== RENDER SIDEBAR & HEADER ====================
function setActiveVolume(vol) {
  state.activeVolume = vol === 2 ? 2 : 1;
  renderSidebar();
}

function renderSidebar() {
  const quickGrid = document.getElementById("quickGrid");
  const chList = document.getElementById("chapterList");
  const qFrag = document.createDocumentFragment();
  const chFrag = document.createDocumentFragment();

  let completedChapters = 0, totalKnown = 0;
  let v1Passed = 0, v2Passed = 0;
  const activeVol = state.activeVolume === 2 ? 2 : 1;

  CHAPTERS.forEach(c => {
    const st = getChapterStats(c.words);
    totalKnown += st.known;
    const pct = st.total ? Math.round((st.known / st.total) * 100) : 0;
    const unlocked = isChapterUnlocked(c.bab);
    const passed = isChapterPassed(c.bab);
    const bestScore = getChapterBestScore(c.bab);
    if (passed) {
      completedChapters++;
      if (c.vol === 1) v1Passed++;
      else v2Passed++;
    }

    if (c.vol !== activeVol) return;

    const qb = document.createElement("button");
    const mfgPrio = isMfgPriorityBab(c.bab);
    qb.className = "q-btn" + (state.deck === c.bab ? " active" : "") + (passed ? " passed done" : "") + (!unlocked ? " locked" : "") + (state.mfgFocus ? (mfgPrio ? " mfg-prio" : " mfg-dim") : "");
    const cornerIcon = !unlocked
      ? `<svg class="q-lock-dot" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`
      : (passed ? `<svg class="q-pass-dot" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>` : "");
    qb.innerHTML = `${c.bab}${cornerIcon}<span class="q-bar" style="width:${pct}%"></span>`;
    qb.title = !unlocked
      ? `Bab ${c.bab} terkunci — lulus Ujian Bab ${c.bab - 1} dulu`
      : `Bab ${c.bab}: ${c.title} (${st.known}/${st.total} hafal${passed ? ` · Ujian Lulus ${bestScore}%` : ""})`;
    qb.onclick = () => selectDeck(c.bab);
    qFrag.appendChild(qb);

    const item = document.createElement("button");
    item.className = "chapter-item" + (state.deck === c.bab ? " active" : "") + (!unlocked ? " locked" : "") + (state.mfgFocus && !mfgPrio ? " mfg-dim" : "");
    const statusBadge = !unlocked
      ? `<span class="ch-exam-badge locked">${LOCK_SVG_SM} Terkunci</span>`
      : (passed ? `<span class="ch-exam-badge passed">${CHECK_SVG_SM} ${bestScore}%</span>` : `<span>${st.known}/${st.total}</span>`);
    item.innerHTML = `
      <div class="ch-num">${!unlocked ? LOCK_SVG_SM : c.bab}</div>
      <div class="ch-info">
        <div class="ch-title">Bab ${c.bab}: ${escapeHtml(c.title)}${state.mfgFocus && mfgPrio ? '<span class="mfg-tag">MFG</span>' : ""}</div>
        <div class="ch-meta">
          <div class="mini-progress"><div class="mini-progress-fill" style="width:${unlocked ? pct : 0}%"></div></div>
          ${statusBadge}
        </div>
      </div>
    `;
    item.onclick = () => selectDeck(c.bab);
    chFrag.appendChild(item);
  });
  quickGrid.replaceChildren(qFrag);
  chList.replaceChildren(chFrag);

  document.getElementById("sidebarDoneBadge").textContent = `${completedChapters}/${CHAPTERS.length} lulus`;
  const v1Btn = document.getElementById("volBtn1");
  const v2Btn = document.getElementById("volBtn2");
  const v2Unlocked = isChapterUnlocked(31);
  if (v1Btn && v2Btn) {
    v1Btn.classList.toggle("active", activeVol === 1);
    v1Btn.setAttribute("aria-selected", String(activeVol === 1));
    v2Btn.classList.toggle("active", activeVol === 2);
    v2Btn.setAttribute("aria-selected", String(activeVol === 2));
    document.getElementById("volBadge1").textContent = `Bab 1–30 · ${v1Passed}/30`;
    document.getElementById("volBadge2").textContent = `Bab 31–60 · ${v2Passed}/30`;
    document.getElementById("volBtn2Title").innerHTML = v2Unlocked ? "Jilid 2" : `${LOCK_SVG_SM} Jilid 2`;
    const vb = document.getElementById("volBanner");
    if (vb) {
      vb.classList.toggle("vol2", activeVol === 2);
      document.getElementById("volBannerTitle").textContent = activeVol === 1 ? "Jilid 1 · Bab 1–30" : "Jilid 2 · Bab 31–60";
      document.getElementById("volBannerSub").textContent = activeVol === 1 ? "Kehidupan & Budaya" : (v2Unlocked ? "Kerja, Industri & K3" : "Buka usai Ujian Bab 30");
    }
  }
  document.getElementById("globalCountText").textContent = `${totalKnown}/${ALL_WORDS.length}`;
  document.getElementById("streakLabel").textContent = `${state.streak.count}h`;
  updateSidebarUbtBtn();

  const unlockedWords = getUnlockedWords();
  const srsCnt = getDueSrsWords().filter(w => isChapterUnlocked(w.bab)).length;
  const starCnt = unlockedWords.filter(w => state.starred[w.id]).length;
  const revCnt = unlockedWords.filter(w => state.progress[w.id] === "again" || state.progress[w.id] === "hard").length;
  document.getElementById("cntSrs").textContent = srsCnt;
  document.getElementById("cntStarred").textContent = starCnt;
  document.getElementById("cntReview").textContent = revCnt;
  document.getElementById("cntAll").textContent = unlockedWords.length;

  ["deckSrs", "deckStarred", "deckReview", "deckAll"].forEach(id => {
    const el = document.getElementById(id);
    el.classList.toggle("active", el.dataset.deck === state.deck);
  });
  if (typeof syncSidebarV10Pills === "function") {
    requestAnimationFrame(() => syncSidebarV10Pills(true));
  }
}

function renderHeader() {
  const words = getBaseWords();
  const st = getChapterStats(words);
  const tagEl = document.getElementById("chTag");
  const titleEl = document.getElementById("chTitle");
  const resetBtn = document.getElementById("resetChapterBtn");
  const examBtn = document.getElementById("headerExamBtn");
  const examBtnLbl = document.getElementById("headerExamBtnLabel");

  if (typeof state.deck === "number") {
    const ch = CHAPTERS.find(c => c.bab === state.deck);
    const passed = isChapterPassed(ch.bab);
    const best = getChapterBestScore(ch.bab);
    tagEl.textContent = `JILID ${ch.vol} • BAB ${ch.bab} • ${st.total} KOSAKATA${passed ? ` • LULUS ${best}%` : ""}`;
    const _prevTitle = titleEl.textContent;
    titleEl.textContent = ch.title;
    if (_prevTitle && _prevTitle !== ch.title && typeof triggerTextReveal === "function") triggerTextReveal(titleEl);
    resetBtn.style.display = "";
    if (examBtn) {
      examBtn.style.display = "";
      examBtn.classList.toggle("passed", passed);
      examBtnLbl.textContent = passed ? `Ujian Bab ${ch.bab} (${best}%)` : `Ujian Bab ${ch.bab}`;
    }
  } else if (state.deck === "srs") {
    tagEl.textContent = `SPACED REPETITION • ${st.total} JATUH TEMPO`;
    titleEl.textContent = "Jadwal Review Hari Ini (H+1 / H+3 / H+7)";
    resetBtn.style.display = "none";
    if (examBtn) examBtn.style.display = "none";
  } else if (state.deck === "starred") {
    tagEl.textContent = `DECK KHUSUS • ${st.total} KATA`;
    titleEl.textContent = "Kata Ditandai Sulit (Lintas Bab)";
    resetBtn.style.display = "none";
    if (examBtn) examBtn.style.display = "none";
  } else if (state.deck === "review") {
    tagEl.textContent = `DECK KHUSUS • ${st.total} KATA`;
    titleEl.textContent = "Kata Belum Hafal & Ragu-ragu";
    resetBtn.style.display = "none";
    if (examBtn) examBtn.style.display = "none";
  } else {
    tagEl.textContent = `GABUNGAN • ${st.total} KOSAKATA`;
    titleEl.textContent = "Semua Bab (Jilid 1 & 2 · Bab 1–60 · Edisi 2024)";
    resetBtn.style.display = "none";
    if (examBtn) examBtn.style.display = "none";
  }

  const pct = st.total ? Math.round((st.known / st.total) * 100) : 0;
  const _ringFill = document.getElementById("heroRingFill");
  const _ringPct = document.getElementById("heroRingPct");
  if (_ringFill && _ringPct) {
    const _circ = 201.06;
    _ringFill.style.strokeDashoffset = (_circ * (1 - pct / 100)).toFixed(2);
    _ringPct.textContent = `${pct}%`;
  }
  if (typeof syncSidebarV10Pills === "function") {
    syncSidebarV10Pills(true);
  }
  let gramChipHtml = "";
  if (typeof state.deck === "number" && typeof getChapterGrammarStatus === "function") {
    const gs = getChapterGrammarStatus(state.deck);
    if (gs.total > 0) {
      gramChipHtml = `<span class="stat-chip stat-chip-grammar" onclick="openGrammarForBab(${state.deck})" title="Tata Bahasa Bab ${state.deck}: ${gs.passedCount}/${gs.total} paham" aria-label="Tata Bahasa ${gs.passedCount} dari ${gs.total} paham"><span class="dot ${gs.allPassed ? "dot-green" : "dot-primary"}"></span><strong>${gs.passedCount}/${gs.total}</strong></span>`;
    }
  }
  document.getElementById("chStatsRow").innerHTML = `
    <span class="stat-chip" title="Hafal: ${st.known} (${pct}%)" aria-label="Hafal ${st.known}"><span class="dot dot-green"></span><strong>${st.known}</strong></span>
    <span class="stat-chip" title="Ragu-ragu: ${st.hard}" aria-label="Ragu-ragu ${st.hard}"><span class="dot dot-amber"></span><strong>${st.hard}</strong></span>
    <span class="stat-chip" title="Belum hafal: ${st.again}" aria-label="Belum hafal ${st.again}"><span class="dot dot-red"></span><strong>${st.again}</strong></span>
    <span class="stat-chip" title="Baru / belum dipelajari: ${st.unseen}" aria-label="Baru ${st.unseen}"><span class="dot dot-muted"></span><strong>${st.unseen}</strong></span>
    <span class="stat-chip" title="Ditandai sulit: ${st.starred}" aria-label="Ditandai sulit ${st.starred}"><svg class="ico ico-sm" style="color:var(--amber)" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg><strong>${st.starred}</strong></span>
    ${gramChipHtml}
  `;

  const goal = state.dailyGoal || 30;
  const dCnt = state.daily.count || 0;
  const dPct = Math.min(100, Math.round((dCnt / goal) * 100));
  document.getElementById("dailyGoalText").textContent = `Target Harian · ${dCnt} / ${goal} kartu`;
  document.getElementById("dailyGoalFill").style.width = `${dPct}%`;
  document.getElementById("dailyGoalPct").textContent = `${dPct}%`;
  const nGoal = state.newWordGoal || 15;
  const nToday = todayStr(0);
  const nCnt = (state.dailyNew && state.dailyNew.date === nToday && Array.isArray(state.dailyNew.ids)) ? state.dailyNew.ids.filter(id => Boolean(WORD_MAP[id])).length : 0;
  const nPct = Math.min(100, Math.round((nCnt / nGoal) * 100));
  const dnTxt = document.getElementById("dailyNewText");
  if (dnTxt) {
    dnTxt.textContent = `Kata Baru Hari Ini · ${nCnt} / ${nGoal} kata`;
    document.getElementById("dailyNewFill").style.width = `${nPct}%`;
    document.getElementById("dailyNewPct").textContent = `${nPct}%`;
  }
}

async function selectDeck(deck, skipExamConfirm = false) {
  if (typeof deck === "number" && !isChapterUnlocked(deck)) {
    promptLockedChapter(deck);
    return;
  }
  if (examSession && !skipExamConfirm) {
    if (!(await askConfirm("Ujian Bab sedang berlangsung. Pindah bab akan membatalkan ujian saat ini. Lanjutkan?", "Batalkan Ujian?", "Ya, Pindah", true))) return;
    examSession = null;
  }
  if (ubtSession && !skipExamConfirm) {
    if (!(await askConfirm("Try Out UBT sedang berlangsung. Pindah bab akan membatalkan sesi Try Out saat ini. Lanjutkan?", "Batalkan Try Out UBT?", "Ya, Pindah", true))) return;
    stopUbtTimer();
    ubtSession = null;
  }
  stopAutoPlay();
  stopSentencePlayAll();
  if (typeof stopCompPaceTimer === "function") stopCompPaceTimer();
  stopAllAudio();
  state.deck = deck;
  state.filter = "all";
  document.getElementById("filterSelect").value = "all";
  if (typeof deck === "number") {
    state.activeVolume = deck <= 30 ? 1 : 2;
    const gSel = document.getElementById("grammarBabSelect");
    if (gSel) gSel.value = String(deck);
    const sSel = document.getElementById("sentenceBabSelect");
    if (sSel) sSel.value = String(deck);
  }
  saveState(false);
  closeDrawer();
  renderSidebar();
  renderHeader();
  rebuildFlashcardDeck();
  if (state.mode === "quiz") startQuiz();
  if (state.mode === "typing") startTyping();
  if (state.mode === "sentences") renderSentences();
  if (state.mode === "grammar") renderGrammar();
  if (state.mode === "list") renderVocabList();
  if (state.mode === "exam") renderExamLobby();
}

// ==================== FLASHCARD ENGINE ====================
function rebuildFlashcardDeck() {
  if (typeof lastFlashcardUndo !== 'undefined') { lastFlashcardUndo = null; updateFlashcardUndoBtn(); }
  stopAutoPlay();
  fcDeck = getFilteredWords();
  fcIndex = 0;
  isFlipped = false;
  sessionReviewed = 0; sessionKnown = 0; sessionAgain = 0;
  renderFlashcard();
}

function statusLabel(st) {
  if (st === "known") return { text: "✓ Hafal", cls: "status-known" };
  if (st === "hard") return { text: "~ Ragu", cls: "status-hard" };
  if (st === "again") return { text: "✕ Belum Hafal", cls: "status-again" };
  return { text: "Baru", cls: "" };
}

function renderFlashcard() {
  const fcContent = document.getElementById("fcContent");
  const fcEmpty = document.getElementById("fcEmpty");

  if (fcDeck.length === 0) {
    fcContent.style.display = "none";
    fcEmpty.style.display = "block";
    const extraMsg = state.deck === "srs"
      ? "Keren! Tidak ada kartu yang jatuh tempo review hari ini. Lanjutkan belajar bab baru!"
      : "Belum ada kosakata yang cocok dengan filter atau deck yang dipilih.";
    fcEmpty.innerHTML = `
      <div class="state-card">
        <div class="ico-hero ${state.deck === 'srs' ? 'ok' : ''}">${state.deck === "srs" ? UI_ICONS.checkCircle : UI_ICONS.inbox}</div>
        <h2>${state.deck === "srs" ? "Semua Review SRS Beres!" : "Tidak ada kartu pada filter ini"}</h2>
        <p>${extraMsg}</p>
        <div class="btn-row-center">
          <button class="nav-btn flip-main" onclick="${state.deck === 'srs' ? 'selectDeck(1)' : 'resetFilterToAll()'}">${state.deck === 'srs' ? 'Buka Bab 1' : 'Tampilkan Semua Kartu'}</button>
        </div>
      </div>
    `;
    return;
  }

  if (fcIndex >= fcDeck.length) {
    stopAutoPlay();
    fcContent.style.display = "none";
    fcEmpty.style.display = "block";
    const needReview = getBaseWords().filter(w => state.progress[w.id] === "again" || state.progress[w.id] === "hard").length;
    fcEmpty.innerHTML = `
      <div class="state-card">
        <div class="ico-hero ok">${UI_ICONS.award}</div>
        <h2>Sesi Selesai!</h2>
        <p>Kamu sudah meninjau <strong>${sessionReviewed}</strong> kartu di sesi ini (${sessionKnown} hafal, ${sessionAgain} perlu diulang). Total latihan hari ini: <strong>${state.daily.count}</strong> kartu.</p>
        <div class="btn-row-center">
          ${needReview > 0 ? `<button class="nav-btn flip-main" onclick="practiceMissedInBab()">${UI_ICONS.repeat} Ulangi ${needReview} Kata Belum/Ragu</button>` : ""}
          <button class="nav-btn" onclick="rebuildFlashcardDeck()">↺ Ulangi Dari Awal</button>
          <button class="nav-btn" onclick="switchMode('quiz')">${UI_ICONS.fileText} Uji Kuis</button>
          <button class="nav-btn" onclick="switchMode('typing')">${UI_ICONS.edit} Latihan Ketik</button>
          ${typeof state.deck === "number" && state.deck < CHAPTERS.length ? (isChapterPassed(state.deck) ? `<button class="nav-btn" onclick="selectDeck(${state.deck + 1})">Lanjut Bab ${state.deck + 1} →</button>` : `<button class="nav-btn flip-main" onclick="switchMode('exam')">Mulai Ujian Bab ${state.deck} untuk Buka Bab ${state.deck + 1} →</button>`) : (typeof state.deck === "number" ? `<button class="nav-btn flip-main" onclick="switchMode('exam')">Ujian Akhir Bab ${state.deck} →</button>` : "")}
        </div>
      </div>
    `;
    return;
  }

  fcContent.style.display = "block";
  fcEmpty.style.display = "none";

  const word = fcDeck[fcIndex];
  const stInfo = statusLabel(state.progress[word.id]);
  const isStar = !!state.starred[word.id];
  const noteTxt = state.notes[word.id] || "";
  const curSrs = state.srs[word.id] || { level: 0 };
  const nextDays = SRS_INTERVALS[Math.min(curSrs.level, SRS_INTERVALS.length - 1)];
  document.getElementById("knownIntervalHint").textContent = `Review H+${nextDays} (3)`;

  document.getElementById("fcCounter").textContent = `${fcIndex + 1} / ${fcDeck.length}`;
  const pct = Math.round(((fcIndex + 1) / fcDeck.length) * 100);
  document.getElementById("fcProgressFill").style.width = `${pct}%`;
  document.getElementById("fcPercent").textContent = `${pct}%`;

  document.getElementById("flashcard").classList.toggle("flipped", isFlipped);
  document.getElementById("frontBadgeNo").textContent = `Bab ${word.bab} • #${word.no}`;
  document.getElementById("backBadgeNo").textContent = `Bab ${word.bab} • #${word.no}`;

  ["frontBadgeStatus", "backBadgeStatus"].forEach(id => {
    const el = document.getElementById(id);
    el.textContent = stInfo.text;
    el.className = "c-badge " + stInfo.cls;
  });

  ["starBtnFront", "starBtnBack"].forEach(id => {
    const el = document.getElementById(id);
    el.innerHTML = isStar ? UI_ICONS.starFill : UI_ICONS.star;
    el.classList.toggle("starred", isStar);
  });

  ["noteBtnFront", "noteBtnBack"].forEach(id => {
    document.getElementById(id).classList.toggle("has-note", !!noteTxt);
  });

  const isLongKr = word.kr.length > 7;
  const frontCenter = document.getElementById("frontCenter");
  const backCenter = document.getElementById("backCenter");
  const frontAudioBar = document.getElementById("frontAudioBar");
  const noteHtml = noteTxt ? `<div class="card-note-box">${UI_ICONS.note} ${escapeHtml(noteTxt)}</div>` : "";

  const k3Meta = getK3SignMetaForWord(word);
  const k3FrontHtml = k3Meta ? renderK3SignCard(k3Meta, true) : "";
  if (state.dir === "kr2id") {
    frontAudioBar.style.visibility = "visible";
    frontCenter.innerHTML = `
      ${k3FrontHtml}
      <div class="word-kr ${isLongKr ? "medium" : ""}">${escapeHtml(word.kr)}</div>
      ${state.showRomFront ? `<div class="word-rom">${escapeHtml(word.rom)}</div>` : ""}
    `;
    backCenter.innerHTML = `
      <div class="word-arti">${escapeHtml(word.arti)}</div>
      <div class="back-sub-kr">
        <strong>${escapeHtml(word.kr)}</strong>
        <span>${escapeHtml(word.rom)}</span>
      </div>
      ${noteHtml}
    `;
  } else {
    frontAudioBar.style.visibility = "hidden";
    frontCenter.innerHTML = `
      <div style="font-size:12px;font-weight:700;color:var(--text-muted);text-transform:uppercase;margin-bottom:8px;">Bahasa Korea-nya apa?</div>
      <div class="word-arti">${escapeHtml(word.arti)}</div>
    `;
    backCenter.innerHTML = `
      <div class="word-kr ${isLongKr ? "medium" : ""}">${escapeHtml(word.kr)}</div>
      <div class="word-rom">${escapeHtml(word.rom)}</div>
      <div style="margin-top:8px;font-size:13px;color:var(--text-muted)">${escapeHtml(word.arti)}</div>
      ${noteHtml}
    `;
  }

  document.getElementById("prevBtn").disabled = fcIndex === 0;
  document.getElementById("nextBtn").disabled = fcIndex >= fcDeck.length - 1;

  if (state.autoAudio && !autoPlayRunning && state.dir === "kr2id" && !isFlipped) {
    speakKorean(word.kr, 1.0);
  }
}

function flipCard() {
  stopAutoPlay();
  if (fcDeck.length === 0 || fcIndex >= fcDeck.length) return;
  isFlipped = !isFlipped;
  document.getElementById("flashcard").classList.toggle("flipped", isFlipped);
  if (state.autoAudio && isFlipped) {
    speakKorean(fcDeck[fcIndex].kr, 1.0);
  }
}



// ==================== ANTI-DISTRACTION FOCUS MODE ====================
let focusSession = null;
let focusTickId = null;
let focusGoalChoice = "either";
let focusHoldTimerId = null;
let focusHoldStart = 0;

function requestAppFullscreen() {
  try {
    const el = document.documentElement;
    if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
    else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
  } catch (e) {}
}

function exitAppFullscreen() {
  try {
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    } else if (document.webkitFullscreenElement && document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    }
  } catch (e) {}
}

function getTodayNewWordCountForFocus() {
  const t0 = todayStr(0);
  if (state.dailyNew && state.dailyNew.date === t0 && Array.isArray(state.dailyNew.ids)) {
    return state.dailyNew.ids.filter(id => Boolean(WORD_MAP[id])).length;
  }
  return 0;
}

function checkFocusUnlocked() {
  if (!focusSession) return true;
  const wordTarget = state.newWordGoal || 15;
  const curWords = getTodayNewWordCountForFocus();
  const wordsDone = curWords >= wordTarget;
  const timerDone = focusSession.remainingSec <= 0;
  if (focusSession.goalType === "timer") return timerDone;
  if (focusSession.goalType === "words") return wordsDone;
  return timerDone || wordsDone;
}

function updateFocusLiveUI() {
  if (!focusSession) return;
  const tText = document.getElementById("focusTimerText");
  const tBadge = document.getElementById("focusTimerBadge");
  const wBadge = document.getElementById("focusWordsBadge");
  const dBadge = document.getElementById("focusDistractBadge");
  const exitBtn = document.getElementById("focusExitHoldBtn");
  const holdLbl = document.getElementById("focusHoldLabel");

  const wordTarget = state.newWordGoal || 15;
  const curWords = getTodayNewWordCountForFocus();
  const unlocked = checkFocusUnlocked();

  if (tText) {
    const rem = Math.max(0, focusSession.remainingSec);
    const mm = String(Math.floor(rem / 60)).padStart(2, "0");
    const ss = String(rem % 60).padStart(2, "0");
    tText.textContent = `${mm}:${ss}`;
  }
  if (wBadge) {
    wBadge.textContent = `${curWords} / ${wordTarget} kata`;
    wBadge.classList.toggle("ok", curWords >= wordTarget);
  }
  if (dBadge) {
    dBadge.textContent = `Distraksi: ${focusSession.distractions}×`;
    dBadge.classList.toggle("warn", focusSession.distractions > 0);
  }
  if (unlocked && !focusSession.completedNotified) {
    focusSession.completedNotified = true;
    playCelebrationChime();
    showToast("Target Mode Fokus tercapai! Kamu bisa keluar kapan saja.");
    const overlay = document.getElementById("focusDistractOverlay");
    if (overlay) overlay.classList.remove("open");
  }
  if (tBadge) {
    tBadge.classList.toggle("ok", unlocked);
    tBadge.classList.toggle("timer", !unlocked);
  }
  if (exitBtn && holdLbl) {
    exitBtn.classList.toggle("unlocked", unlocked);
    if (unlocked) {
      holdLbl.textContent = "Target Tercapai · Selesai";
      const fill = document.getElementById("focusHoldFill");
      if (fill) fill.style.transform = "scaleX(0)";
    } else if (!focusHoldTimerId) {
      holdLbl.textContent = "Tahan 5d untuk Keluar";
    }
  }
}

function startFocusMode() {
  const fInput = document.getElementById("focusCustomMinInput");
  const bInput = document.getElementById("focusBreakMinInput");
  const lToggle = document.getElementById("focusBreakLockToggle");
  const durMin = clampInt(fInput ? fInput.value : timerFocusMin, 1, 180, timerFocusMin);
  const brkMin = clampInt(bInput ? bInput.value : timerBreakMin, 1, 60, timerBreakMin);
  if (lToggle) timerLockOnBreak = !!lToggle.checked;
  applyTimerConfig(durMin, brkMin, !timerInterval);

  const nowTs = Date.now();
  focusSession = {
    startedAt: nowTs,
    endAt: nowTs + durMin * 60 * 1000,
    durationSec: durMin * 60,
    remainingSec: durMin * 60,
    breakMin: brkMin,
    goalType: focusGoalChoice || "either",
    distractions: 0,
    completedNotified: false
  };

  document.getElementById("focusStartModal").classList.remove("open");
  document.body.classList.add("focus-mode-active");
  requestAppFullscreen();
  syncScreenWakeLock();
  updateFocusLiveUI();

  clearInterval(focusTickId);
  focusTickId = setInterval(() => {
    if (!focusSession) return;
    const rem = Math.max(0, Math.ceil((focusSession.endAt - Date.now()) / 1000));
    if (rem !== focusSession.remainingSec) {
      focusSession.remainingSec = rem;
      updateFocusLiveUI();
      if (rem === 0 && timerLockOnBreak && (focusSession.goalType === "timer" || focusSession.goalType === "either")) {
        const bMin = focusSession.breakMin || timerBreakMin;
        stopFocusMode(false);
        startBreakPhaseWithLock(bMin);
      }
    }
  }, 500);
  showToast(`Mode Fokus aktif (${durMin} menit). Selamat belajar!`);
}

function stopFocusMode(isEmergency = false) {
  if (!focusSession) return;
  const dist = focusSession.distractions;
  const completed = checkFocusUnlocked();
  clearInterval(focusTickId);
  focusTickId = null;
  cancelFocusHoldExit();
  focusSession = null;

  document.body.classList.remove("focus-mode-active");
  const overlay = document.getElementById("focusDistractOverlay");
  if (overlay) overlay.classList.remove("open");
  exitAppFullscreen();
  syncScreenWakeLock();

  if (completed) {
    showToast(`Sesi Fokus tuntas! (Distraksi: ${dist}×)`);
  } else if (isEmergency) {
    showToast(`Mode Fokus diakhiri lebih awal (Distraksi: ${dist}×).`);
  }
}

function cancelFocusHoldExit() {
  if (focusHoldTimerId) {
    clearInterval(focusHoldTimerId);
    focusHoldTimerId = null;
  }
  const fill = document.getElementById("focusHoldFill");
  if (fill) fill.style.transform = "scaleX(0)";
  const lbl = document.getElementById("focusHoldLabel");
  if (lbl && focusSession && !checkFocusUnlocked()) {
    lbl.textContent = "Tahan 5d untuk Keluar";
  }
}

function beginFocusHoldExit() {
  if (!focusSession) return;
  if (checkFocusUnlocked()) {
    stopFocusMode(false);
    return;
  }
  cancelFocusHoldExit();
  focusHoldStart = Date.now();
  const HOLD_MS = 5000;
  focusHoldTimerId = setInterval(() => {
    const elapsed = Date.now() - focusHoldStart;
    const pct = Math.min(100, (elapsed / HOLD_MS) * 100);
    const fill = document.getElementById("focusHoldFill");
    const lbl = document.getElementById("focusHoldLabel");
    if (fill) fill.style.transform = `scaleX(${Math.max(0, Math.min(1, (pct.toFixed(1) ) / 100)).toFixed(3)})`;
    if (lbl) lbl.textContent = `Menahan... ${Math.max(1, Math.ceil((HOLD_MS - elapsed) / 1000))}d`;
    if (elapsed >= HOLD_MS) {
      stopFocusMode(true);
    }
  }, 60);
}

function triggerFocusDistraction(reasonText) {
  if (!focusSession || checkFocusUnlocked()) return;
  focusSession.distractions += 1;
  updateFocusLiveUI();
  const titleEl = document.getElementById("focusDistractTitle");
  const msgEl = document.getElementById("focusDistractMsg");
  const overlay = document.getElementById("focusDistractOverlay");
  if (titleEl) titleEl.textContent = `Fokus Terputus (Distraksi ke-${focusSession.distractions})`;
  if (msgEl) msgEl.textContent = reasonText || "Kamu sempat keluar sebelum target tercapai. Kembali ke layar penuh untuk melanjutkan sesi.";
  if (overlay) overlay.classList.add("open");
}

document.addEventListener("visibilitychange", () => {
  if (!focusSession || checkFocusUnlocked()) return;
  if (!document.hidden) {
    triggerFocusDistraction("Kamu sempat berpindah ke tab atau aplikasi lain. Ayo kembali fokus sampai target selesai!");
  }
});

document.addEventListener("fullscreenchange", () => {
  if (!focusSession || checkFocusUnlocked()) return;
  if (!document.fullscreenElement) {
    triggerFocusDistraction("Kamu keluar dari mode Layar Penuh sebelum target fokus selesai.");
  }
});

window.addEventListener("beforeunload", (e) => {
  if (focusSession && !checkFocusUnlocked()) {
    e.preventDefault();
    e.returnValue = "Mode Fokus sedang aktif dan target belum selesai.";
  }
});

// ==================== JADWAL & PROGRES HARIAN (SINGLE SOURCE OF TRUTH) ====================
let schedFilterMode = "all";
let schedFilterBab = "";

function ensureScheduleDay(dateKey) {
  const key = dateKey || todayStr(0);
  if (!state.dailyScheduleLog || typeof state.dailyScheduleLog !== "object") {
    state.dailyScheduleLog = {};
  }
  if (!state.everKnown || typeof state.everKnown !== "object") {
    state.everKnown = {};
  }
  if (!state.dailyScheduleLog[key]) {
    state.dailyScheduleLog[key] = {
      date: key,
      target: state.newWordGoal || 15,
      newWordsIds: [],
      newWordsCount: 0,
      reviewIds: [],
      reviewCount: 0,
      chaptersTouched: [],
      babs: [],
      examsCompleted: [],
      exams: [],
      streak: (state.streak && state.streak.count) ? state.streak.count : 0,
      note: "",
      reconciledV2: true
    };
  }
  const entry = state.dailyScheduleLog[key];
  if (!Array.isArray(entry.newWordsIds)) entry.newWordsIds = [];
  if (!Array.isArray(entry.reviewIds)) entry.reviewIds = [];
  if (!Array.isArray(entry.babs)) entry.babs = Array.isArray(entry.chaptersTouched) ? entry.chaptersTouched.slice() : [];
  if (!Array.isArray(entry.exams)) entry.exams = Array.isArray(entry.examsCompleted) ? entry.examsCompleted.slice() : [];
  entry.newWordsIds = [...new Set(entry.newWordsIds.filter(id => Boolean(WORD_MAP[id])))];
  entry.reviewIds = [...new Set(entry.reviewIds.filter(id => Boolean(WORD_MAP[id])))];
  entry.newWordsCount = entry.newWordsIds.length;
  entry.reviewCount = Math.max(Number(entry.reviewCount) || 0, entry.reviewIds.length);
  entry.chaptersTouched = entry.babs;
  entry.examsCompleted = entry.exams;
  if (key === todayStr(0)) {
    entry.target = state.newWordGoal || 15;
    if (state.daily && state.daily.date === key) {
      entry.reviewCount = Math.max(entry.reviewCount, Number(state.daily.count) || 0);
    }
    if (state.streak && state.streak.count) entry.streak = Math.max(entry.streak || 0, state.streak.count);
  }
  return entry;
}

function getScheduleDayCount(entry) {
  if (!entry) return 0;
  if (Array.isArray(entry.newWordsIds)) {
    return entry.newWordsIds.filter(id => Boolean(WORD_MAP[id])).length;
  }
  return Number(entry.newWordsCount) || 0;
}

function getScheduleReviewCount(entry) {
  if (!entry) return 0;
  const rIdsLen = Array.isArray(entry.reviewIds) ? entry.reviewIds.length : 0;
  return Math.max(Number(entry.reviewCount) || 0, rIdsLen);
}

function reconcileScheduleData(isManual = false) {
  if (!state.dailyScheduleLog || typeof state.dailyScheduleLog !== "object") {
    state.dailyScheduleLog = {};
  }
  if (!state.everKnown || typeof state.everKnown !== "object") {
    state.everKnown = {};
  }
  const t0 = todayStr(0);

  // Clean today's state.dailyNew.ids to valid word IDs that are currently known
  const validTodayDailyNew = (state.dailyNew && state.dailyNew.date === t0 && Array.isArray(state.dailyNew.ids))
    ? [...new Set(state.dailyNew.ids.filter(id => Boolean(WORD_MAP[id]) && state.progress[id] === "known"))]
    : [];

  // Process all logged dates chronologically so no word is ever counted as "new" on two different days
  const seenEverNew = new Set();
  const sortedDates = Object.keys(state.dailyScheduleLog).sort((a, b) => a.localeCompare(b));

  sortedDates.forEach(dk => {
    const raw = state.dailyScheduleLog[dk];
    if (!raw || typeof raw !== "object") return;
    const isLegacyUnreconciled = !raw.reconciledV2 || isManual;

    let candidateNew = [];
    if (dk === t0 && (!raw.reconciledV2 || isManual)) {
      // Today: if legacy wordIds/knownIds was inflated by reviewing already-known decks (e.g. Sulit),
      // trust validTodayDailyNew (strictly tracked only on non-known -> known transitions)!
      candidateNew = validTodayDailyNew.slice();
    } else if (Array.isArray(raw.newWordsIds) && raw.reconciledV2 && !isManual) {
      candidateNew = raw.newWordsIds.slice();
    } else if (Array.isArray(raw.newWordsIds) && raw.newWordsIds.length > 0) {
      candidateNew = raw.newWordsIds.slice();
    } else {
      // Legacy entry without newWordsIds: start from knownIds filtered to valid words
      candidateNew = (Array.isArray(raw.knownIds) ? raw.knownIds : []).slice();
    }

    const legacyAllTouched = [
      ...(Array.isArray(raw.wordIds) ? raw.wordIds : []),
      ...(Array.isArray(raw.knownIds) ? raw.knownIds : []),
      ...(Array.isArray(raw.reviewIds) ? raw.reviewIds : []),
    ].filter(id => Boolean(WORD_MAP[id]));

    const cleanNew = [];
    const overflowToReview = [];

    [...new Set(candidateNew.filter(id => Boolean(WORD_MAP[id])))].forEach(id => {
      // On manual/legacy reconcile, if word was already known on an earlier day, move to review
      const knownDate = state.everKnown[id];
      if (seenEverNew.has(id) || (knownDate && knownDate !== dk && knownDate !== "legacy")) {
        overflowToReview.push(id);
      } else {
        cleanNew.push(id);
        seenEverNew.add(id);
        if (!state.everKnown[id] || state.everKnown[id] === "legacy") {
          state.everKnown[id] = dk;
        }
      }
    });

    const newSet = new Set(cleanNew);
    const cleanReviews = [...new Set([
      ...overflowToReview,
      ...legacyAllTouched.filter(id => !newSet.has(id))
    ])];

    raw.date = dk;
    raw.target = Number(raw.target) || state.newWordGoal || 15;
    raw.newWordsIds = cleanNew;
    raw.newWordsCount = cleanNew.length;
    raw.reviewIds = cleanReviews;
    raw.reviewCount = Math.max(Number(raw.reviewCount) || 0, cleanReviews.length, (dk === t0 && state.daily && state.daily.date === t0) ? (Number(state.daily.count) || 0) : 0);
    // Keep legacy aliases aligned cleanly without re-inflating
    raw.knownIds = cleanNew.slice();
    raw.wordIds = cleanNew.slice();
    if (!Array.isArray(raw.babs)) raw.babs = [];
    raw.chaptersTouched = raw.babs;
    if (!Array.isArray(raw.exams)) raw.exams = [];
    raw.examsCompleted = raw.exams;
    raw.reconciledV2 = true;
  });

  // Mark every currently-known word in state.progress that wasn't learned today as everKnown="legacy"
  // so reviewing previously-known cards in Sulit/SRS/Ulangi can NEVER re-count them as new words!
  Object.keys(state.progress || {}).forEach(id => {
    if (state.progress[id] === "known" && WORD_MAP[id] && !state.everKnown[id]) {
      state.everKnown[id] = validTodayDailyNew.includes(id) ? t0 : "legacy";
    }
  });

  // Sync today's entry & state.dailyNew as one single source of truth
  if (validTodayDailyNew.length > 0 || state.dailyScheduleLog[t0]) {
    const todayEntry = ensureScheduleDay(t0);
    validTodayDailyNew.forEach(id => {
      if (!todayEntry.newWordsIds.includes(id) && (!state.everKnown[id] || state.everKnown[id] === t0)) {
        todayEntry.newWordsIds.push(id);
        state.everKnown[id] = t0;
      }
      const w = WORD_MAP[id];
      if (w && w.bab && !todayEntry.babs.includes(w.bab)) todayEntry.babs.push(w.bab);
    });
    todayEntry.babs.sort((a, b) => a - b);
    todayEntry.newWordsCount = todayEntry.newWordsIds.length;
    todayEntry.knownIds = todayEntry.newWordsIds.slice();
    todayEntry.wordIds = todayEntry.newWordsIds.slice();
    todayEntry.chaptersTouched = todayEntry.babs;
    state.dailyNew = { date: t0, ids: todayEntry.newWordsIds.slice() };
  } else {
    state.dailyNew = { date: t0, ids: [] };
  }

  if (isManual) {
    saveState(true);
    renderHeader();
    renderScheduleModal();
    showToast("Riwayat kata baru & review berhasil dihitung ulang.");
  }
}

function logScheduleWord(wordId, newStatus, prevStatus) {
  if (!wordId || !WORD_MAP[wordId]) return;
  const w = WORD_MAP[wordId];
  const t0 = todayStr(0);
  const entry = ensureScheduleDay(t0);
  if (!state.everKnown || typeof state.everKnown !== "object") state.everKnown = {};

  if (w.bab && !entry.babs.includes(w.bab)) {
    entry.babs.push(w.bab);
    entry.babs.sort((a, b) => a - b);
  }

  const knownBeforeToday = Boolean(state.everKnown[wordId] && state.everKnown[wordId] !== t0);
  const isGenuinelyNewToday = (newStatus === "known") && (prevStatus !== "known") && !knownBeforeToday;

  if (isGenuinelyNewToday) {
    if (!entry.newWordsIds.includes(wordId)) {
      entry.newWordsIds.push(wordId);
    }
    state.everKnown[wordId] = t0;
    entry.reviewIds = entry.reviewIds.filter(id => id !== wordId);
  } else if (prevStatus === "known" && newStatus !== "known" && state.everKnown[wordId] === t0) {
    // User unmarked a word they had just learned today
    entry.newWordsIds = entry.newWordsIds.filter(id => id !== wordId);
    delete state.everKnown[wordId];
    if (newStatus && !entry.reviewIds.includes(wordId)) entry.reviewIds.push(wordId);
    entry.reviewCount = (Number(entry.reviewCount) || 0) + 1;
  } else if (newStatus) {
    // Review of an already-known card (e.g. Sulit, SRS, Ulangi) or marking hard/again
    if (!entry.newWordsIds.includes(wordId) && !entry.reviewIds.includes(wordId)) {
      entry.reviewIds.push(wordId);
    }
    entry.reviewCount = (Number(entry.reviewCount) || 0) + 1;
  }

  entry.newWordsCount = entry.newWordsIds.length;
  entry.knownIds = entry.newWordsIds.slice();
  entry.wordIds = entry.newWordsIds.slice();
  entry.chaptersTouched = entry.babs;
  if (state.daily && state.daily.date === t0) {
    entry.reviewCount = Math.max(entry.reviewCount, Number(state.daily.count) || 0);
  }
  if (state.streak && state.streak.count) {
    entry.streak = Math.max(entry.streak || 0, state.streak.count);
  }
  // Keep state.dailyNew 100% locked to entry.newWordsIds
  state.dailyNew = { date: t0, ids: entry.newWordsIds.slice() };
}

function logScheduleExam(examInfo) {
  if (!examInfo) return;
  const entry = ensureScheduleDay(todayStr(0));
  const nowStr = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", hour12: false });
  const rec = { ...examInfo, time: nowStr };
  entry.exams.push(rec);
  entry.examsCompleted = entry.exams;
  if (examInfo.bab && !entry.babs.includes(Number(examInfo.bab))) {
    entry.babs.push(Number(examInfo.bab));
    entry.babs.sort((a, b) => a - b);
    entry.chaptersTouched = entry.babs;
  }
  if (state.streak && state.streak.count) {
    entry.streak = Math.max(entry.streak || 0, state.streak.count);
  }
}

function syncLegacyToScheduleLog() {
  if (!state.dailyScheduleLog || typeof state.dailyScheduleLog !== "object") {
    state.dailyScheduleLog = {};
  }
  // Backfill passed chapter exams if their passedAt date isn't recorded yet
  if (state.examsPassed && typeof state.examsPassed === "object") {
    Object.entries(state.examsPassed).forEach(([babKey, info]) => {
      if (!info || !info.passedAt) return;
      const d = new Date(info.passedAt);
      if (isNaN(d.getTime())) return;
      const dk = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      const entry = ensureScheduleDay(dk);
      const babNum = Number(babKey);
      const exists = entry.exams.some(e => e.kind === "bab" && Number(e.bab) === babNum);
      if (!exists) {
        entry.exams.push({ kind: "bab", bab: babNum, score: info.bestScore || info.lastScore || 80, passed: !!info.passed });
        entry.examsCompleted = entry.exams;
      }
      if (babNum && !entry.babs.includes(babNum)) {
        entry.babs.push(babNum);
        entry.babs.sort((a, b) => a - b);
        entry.chaptersTouched = entry.babs;
      }
    });
  }
  // Backfill UBT history dates
  if (Array.isArray(state.ubtHistory)) {
    state.ubtHistory.forEach(u => {
      if (!u || !u.completedAt) return;
      const d = new Date(u.completedAt);
      if (isNaN(d.getTime())) return;
      const dk = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      const entry = ensureScheduleDay(dk);
      const exists = entry.exams.some(e => e.kind === "ubt" && Number(e.attemptNo) === Number(u.attemptNo));
      if (!exists) {
        entry.exams.push({
          kind: "ubt",
          attemptNo: u.attemptNo || 1,
          score: u.score || 0,
          passed: !!u.passed,
          durationSec: u.durationSec || 0
        });
        entry.examsCompleted = entry.exams;
      }
    });
  }
}

function formatSchedDayLabel(dateKey) {
  try {
    const [y, m, d] = dateKey.split("-").map(Number);
    const dt = new Date(y, (m || 1) - 1, d || 1);
    return dt.toLocaleDateString("id-ID", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  } catch (e) {
    return dateKey;
  }
}

function buildAutoNoteForDay(entry) {
  const parts = [];
  const cnt = getScheduleDayCount(entry);
  const rev = getScheduleReviewCount(entry);
  const tgt = entry.target || state.newWordGoal || 15;
  if (cnt >= tgt) parts.push("Target kata baru tercapai");
  else if (cnt > 0) parts.push(`Progres ${Math.round((cnt / tgt) * 100)}% target`);
  if (rev > 0) parts.push(`${rev} review`);
  const passedBabs = (entry.exams || []).filter(e => e.kind === "bab" && e.passed).map(e => `Bab ${e.bab}`);
  if (passedBabs.length) parts.push(`Lulus ${passedBabs.join(", ")}`);
  const ubtPass = (entry.exams || []).filter(e => e.kind === "ubt");
  if (ubtPass.length) {
    const best = Math.max(...ubtPass.map(x => Number(x.score) || 0));
    parts.push(`UBT skor ${best}`);
  }
  return entry.note || parts.join(" · ") || "Sesi latihan tercatat";
}

function populateSchedBabFilter() {
  const sel = document.getElementById("schedBabFilter");
  if (!sel || sel.options.length > 1) return;
  CHAPTERS.forEach(c => {
    const opt = document.createElement("option");
    opt.value = String(c.bab);
    opt.textContent = `Bab ${c.bab}: ${c.title}`;
    sel.appendChild(opt);
  });
}

function getSortedScheduleEntries() {
  syncLegacyToScheduleLog();
  const keys = Object.keys(state.dailyScheduleLog || {}).sort((a, b) => b.localeCompare(a));
  return keys.map(k => state.dailyScheduleLog[k]).filter(entry => {
    if (!entry) return false;
    const hasActivity = getScheduleDayCount(entry) > 0 || getScheduleReviewCount(entry) > 0 || (entry.exams && entry.exams.length > 0);
    if (!hasActivity && entry.date !== todayStr(0)) return false;
    if (schedFilterMode === "exam" && (!entry.exams || entry.exams.length === 0)) return false;
    if (schedFilterBab && !(entry.babs || []).includes(Number(schedFilterBab))) return false;
    return true;
  });
}

function renderScheduleModal() {
  populateSchedBabFilter();
  syncLegacyToScheduleLog();

  const t0 = todayStr(0);
  const todayEntry = ensureScheduleDay(t0);
  const target = state.newWordGoal || 15;
  const todayCount = getScheduleDayCount(todayEntry);
  const todayReviews = getScheduleReviewCount(todayEntry);
  const dailyPct = Math.min(100, Math.round((todayCount / target) * 100));

  const activeBabNum = typeof state.deck === "number" ? state.deck : (todayEntry.babs[todayEntry.babs.length - 1] || 1);
  const activeCh = CHAPTERS.find(c => c.bab === activeBabNum) || CHAPTERS[0];
  const chSt = getChapterStats(activeCh.words);
  const chPct = chSt.total ? Math.round((chSt.known / chSt.total) * 100) : 0;
  const todayExams = todayEntry.exams || [];
  const todayPassedExams = todayExams.filter(e => e.passed).length;

  const gridEl = document.getElementById("schedTodayGrid");
  if (gridEl) {
    gridEl.innerHTML = `
      <div class="sched-stat-card">
        <span class="sched-stat-label">Kata Baru Hari Ini</span>
        <span class="sched-stat-val">${todayCount} / ${target}</span>
        <span class="sched-stat-sub">${dailyPct}% target · ${todayReviews} review kartu</span>
      </div>
      <div class="sched-stat-card">
        <span class="sched-stat-label">Bab Aktif</span>
        <span class="sched-stat-val">Bab ${activeCh.bab} · ${chSt.known}/${chSt.total}</span>
        <span class="sched-stat-sub">${chPct}% tuntas · ${escapeHtml(activeCh.title)}</span>
      </div>
      <div class="sched-stat-card">
        <span class="sched-stat-label">Ujian Hari Ini</span>
        <span class="sched-stat-val">${todayExams.length} Sesi</span>
        <span class="sched-stat-sub">${todayPassedExams} lulus · ${todayExams.length - todayPassedExams} latihan</span>
      </div>
      <div class="sched-stat-card">
        <span class="sched-stat-label">Streak Aktif</span>
        <span class="sched-stat-val">${state.streak ? state.streak.count : 0} Hari</span>
        <span class="sched-stat-sub">${formatSchedDayLabel(t0)}</span>
      </div>
    `;
  }

  const barWrap = document.getElementById("schedTodayBarWrap");
  if (barWrap) {
    barWrap.innerHTML = `
      <div class="sched-today-bar-top">
        <span>Bab ${activeCh.bab} · ${todayCount}/${target} kata baru hari ini</span>
        <span>${dailyPct}% ${dailyPct >= 100 ? "· Target Tercapai" : ""}</span>
      </div>
      <div class="sched-bar-track">
        <div class="sched-bar-fill ${dailyPct >= 100 ? "done" : ""}" style="width:${dailyPct}%"></div>
      </div>
    `;
  }

  const forecastEl = document.getElementById("schedForecastBox");
  if (forecastEl) {
    const scopeWords = state.mfgFocus ? ALL_WORDS.filter(w => !NON_MFG_CHAPTERS.has(w.bab)) : ALL_WORDS;
    const scopeKnown = scopeWords.filter(w => state.progress[w.id] === "known").length;
    const remaining = Math.max(0, scopeWords.length - scopeKnown);
    const scopeLabel = state.mfgFocus ? `Prioritas Manufaktur (${scopeWords.length} kata)` : `Semua 60 Bab (${scopeWords.length} kata)`;

    let sum7 = 0, activeDays7 = 0;
    for (let d = 0; d < 7; d++) {
      const k = todayStr(-d);
      const rec = state.dailyScheduleLog && state.dailyScheduleLog[k];
      if (rec) {
        const cnt = getScheduleDayCount(rec);
        if (cnt > 0) { sum7 += cnt; activeDays7++; }
      }
    }
    const useActualPace = activeDays7 >= 2 && sum7 > 0;
    const pace = useActualPace ? Math.max(1, Math.round((sum7 / activeDays7) * 10) / 10) : target;
    const daysLeft = remaining === 0 ? 0 : Math.ceil(remaining / pace);
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + daysLeft);
    const monthNamesId = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
    const dateLabel = `${targetDate.getDate()} ${monthNamesId[targetDate.getMonth()]} ${targetDate.getFullYear()}`;
    const pctScope = scopeWords.length ? Math.round((scopeKnown / scopeWords.length) * 100) : 0;

    forecastEl.innerHTML = `
      <div class="sched-forecast-card">
        <div class="sched-forecast-main">
          <span class="sched-forecast-title">Proyeksi Siap Ujian · ${scopeLabel}</span>
          <span class="sched-forecast-val">${remaining === 0 ? "Seluruh target kosakata tuntas!" : `Estimasi tuntas: ~${daysLeft} hari lagi (${dateLabel})`}</span>
          <span class="sched-forecast-sub">Sisa ${remaining.toLocaleString("id-ID")} kata (${pctScope}% hafal) · Ritme ${useActualPace ? `rata-rata ${pace} kata/hari aktif (7h terakhir)` : `target ${pace} kata/hari`}</span>
        </div>
      </div>
    `;
  }

  const tbody = document.getElementById("schedHistoryBody");
  if (!tbody) return;
  const entries = getSortedScheduleEntries();
  if (entries.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" class="sched-empty">Belum ada catatan aktivitas yang cocok dengan filter ini.</td></tr>`;
    renderScheduleCalendar();
    return;
  }

  tbody.innerHTML = entries.map(e => {
    const tgt = e.target || target;
    const cnt = getScheduleDayCount(e);
    const rev = getScheduleReviewCount(e);
    const pct = Math.round((cnt / tgt) * 100);
    const barW = Math.min(100, pct);
    const babHtml = (e.babs && e.babs.length)
      ? `<div class="sched-bab-pills">${e.babs.map(b => `<span class="sched-bab-chip">Bab ${b}</span>`).join("")}</div>`
      : `<span style="color:var(--text-muted)">—</span>`;
    const examHtml = (e.exams && e.exams.length)
      ? e.exams.map(ex => {
          const cls = ex.passed ? "pass" : "fail";
          const stTxt = ex.passed ? "LULUS" : "BELUM";
          if (ex.kind === "ubt") {
            return `<span class="sched-exam-badge ${cls}">UBT #${ex.attemptNo || 1}: ${ex.score} (${stTxt})</span>`;
          }
          return `<span class="sched-exam-badge ${cls}">Bab ${ex.bab}: ${ex.score}% (${stTxt})</span>`;
        }).join("")
      : `<span style="color:var(--text-muted)">—</span>`;
    const autoNote = buildAutoNoteForDay(e);
    return `
      <tr>
        <td>
          <div class="sched-date-main">${escapeHtml(e.date)}</div>
          <div class="sched-date-sub">${escapeHtml(formatSchedDayLabel(e.date))}</div>
        </td>
        <td>${babHtml}</td>
        <td>
          <strong style="font-variant-numeric:tabular-nums;">${cnt}/${tgt}</strong>
          <span style="color:var(--text-muted);font-size:11.5px;">(${pct}%)</span>
          ${rev > 0 ? `<div style="font-size:11px;color:var(--text-muted);">${rev} review</div>` : ""}
          <div class="sched-mini-bar"><div class="${pct >= 100 ? "done" : ""}" style="width:${barW}%"></div></div>
        </td>
        <td>${examHtml}</td>
        <td>
          <div style="font-weight:700;font-size:12px;">Streak ${e.streak || 0}h</div>
          <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${escapeHtml(autoNote)}</div>
        </td>
      </tr>
    `;
  }).join("");
  renderScheduleCalendar();
}

// ==================== MONTHLY CALENDAR & WEEKLY SUMMARY ====================
const SCHED_MONTH_NAMES = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember"
];
const SCHED_MONTH_SHORT = [
  "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
  "Jul", "Agu", "Sep", "Okt", "Nov", "Des"
];
const SCHED_WEEK_LABELS = ["Minggu 1", "Minggu 2", "Minggu 3", "Minggu 4", "Minggu 5", "Minggu 6"];

let schedCalYear = new Date().getFullYear();
let schedCalMonth = new Date().getMonth(); // 0..11
let schedSelectedDate = "";

function toDateKeyYMD(year, monthIdx, day) {
  return `${year}-${String(monthIdx + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function renderScheduleCalDetail(dateKey) {
  const detailEl = document.getElementById("schedCalDetail");
  if (!detailEl) return;
  const key = dateKey || todayStr(0);
  const entry = (state.dailyScheduleLog && state.dailyScheduleLog[key]) || null;
  const target = (entry && entry.target) || state.newWordGoal || 15;
  const cnt = getScheduleDayCount(entry);
  const rev = getScheduleReviewCount(entry);
  const pct = Math.round((cnt / target) * 100);
  const exams = (entry && Array.isArray(entry.exams)) ? entry.exams : [];
  const babs = (entry && Array.isArray(entry.babs)) ? entry.babs : [];

  if (!entry || (cnt === 0 && rev === 0 && exams.length === 0)) {
    detailEl.innerHTML = `
      <div class="sched-cal-detail-head">
        <span class="sched-cal-detail-title">${escapeHtml(formatSchedDayLabel(key))} (${escapeHtml(key)})</span>
        <span style="font-size:11.5px;color:var(--text-muted);">Belum ada aktivitas</span>
      </div>
      <div style="color:var(--text-muted);font-size:12px;">Belum ada kosakata baru atau ujian yang tercatat pada tanggal ini.</div>
    `;
    return;
  }

  const babBadges = babs.length
    ? babs.map(b => `<span class="sched-bab-chip">Bab ${b}</span>`).join(" ")
    : `<span style="color:var(--text-muted);">—</span>`;
  const examBadges = exams.length
    ? exams.map(ex => {
        const cls = ex.passed ? "pass" : "fail";
        const st = ex.passed ? "LULUS" : "BELUM";
        return ex.kind === "ubt"
          ? `<span class="sched-exam-badge ${cls}">UBT #${ex.attemptNo || 1}: ${ex.score} (${st})</span>`
          : `<span class="sched-exam-badge ${cls}">Ujian Bab ${ex.bab}: ${ex.score}% (${st})</span>`;
      }).join("")
    : `<span style="color:var(--text-muted);">Tidak ada ujian</span>`;

  detailEl.innerHTML = `
    <div class="sched-cal-detail-head">
      <span class="sched-cal-detail-title">${escapeHtml(formatSchedDayLabel(key))} (${escapeHtml(key)})</span>
      <span class="sched-cal-detail-ratio">${cnt}/${target} kata baru (${pct}%)${rev > 0 ? ` · ${rev} review` : ""}</span>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:6px;">
      <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">Bab:</span>
      ${babBadges}
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:4px;align-items:center;">
      <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);margin-right:2px;">Ujian:</span>
      ${examBadges}
    </div>
  `;
}

window.selectScheduleCalDay = function(dateKey) {
  schedSelectedDate = dateKey;
  renderScheduleCalendar();
};

function renderScheduleCalendar() {
  const titleEl = document.getElementById("schedCalMonthTitle");
  const sumEl = document.getElementById("schedCalMonthSummary");
  const gridEl = document.getElementById("schedCalGrid");
  const weeklyEl = document.getElementById("schedWeeklyList");
  if (!gridEl || !weeklyEl) return;

  const t0 = todayStr(0);
  if (!schedSelectedDate) schedSelectedDate = t0;

  if (titleEl) {
    titleEl.textContent = `${SCHED_MONTH_NAMES[schedCalMonth]} ${schedCalYear}`;
  }

  const firstDayDow = new Date(schedCalYear, schedCalMonth, 1).getDay();
  const daysInMonth = new Date(schedCalYear, schedCalMonth + 1, 0).getDate();
  const prevMonthDays = new Date(schedCalYear, schedCalMonth, 0).getDate();
  const totalCells = Math.ceil((firstDayDow + daysInMonth) / 7) * 7;

  let monthWords = 0;
  let monthActiveDays = 0;
  let monthExams = 0;
  const cellsHtml = [];

  for (let i = 0; i < totalCells; i++) {
    let y = schedCalYear;
    let m = schedCalMonth;
    let d = 1;
    let isOther = false;

    if (i < firstDayDow) {
      isOther = true;
      d = prevMonthDays - firstDayDow + 1 + i;
      m = schedCalMonth - 1;
      if (m < 0) { m = 11; y -= 1; }
    } else if (i >= firstDayDow + daysInMonth) {
      isOther = true;
      d = i - (firstDayDow + daysInMonth) + 1;
      m = schedCalMonth + 1;
      if (m > 11) { m = 0; y += 1; }
    } else {
      d = i - firstDayDow + 1;
    }

    const dk = toDateKeyYMD(y, m, d);
    const entry = (state.dailyScheduleLog && state.dailyScheduleLog[dk]) || null;
    const cnt = getScheduleDayCount(entry);
    const rev = getScheduleReviewCount(entry);
    const exams = (entry && Array.isArray(entry.exams)) ? entry.exams : [];
    const hasActivity = cnt > 0 || rev > 0 || exams.length > 0;

    if (!isOther && hasActivity) {
      monthWords += cnt;
      monthActiveDays += 1;
      monthExams += exams.length;
    }

    const cls = ["sched-cal-cell"];
    if (isOther) cls.push("is-other");
    if (hasActivity) cls.push("has-activity");
    if (dk === t0) cls.push("is-today");
    if (dk === schedSelectedDate) cls.push("is-selected");

    let metricsHtml = "";
    if (hasActivity) {
      const pills = [];
      if (cnt > 0) pills.push(`<span class="sched-cal-pill">+${cnt} kata</span>`);
      else if (rev > 0) pills.push(`<span class="sched-cal-pill" style="background:var(--surface-2);color:var(--text-muted);">${rev} rev</span>`);
      if (exams.length > 0) {
        const passedCnt = exams.filter(e => e.passed).length;
        pills.push(`<span class="sched-cal-pill exam">${passedCnt > 0 ? `${passedCnt} lulus` : `${exams.length} ujian`}</span>`);
      }
      metricsHtml = `<div class="sched-cal-metrics">${pills.join("")}</div>`;
    }

    cellsHtml.push(`
      <button type="button" class="${cls.join(" ")}" onclick="selectScheduleCalDay('${dk}')">
        <div class="sched-cal-day-row">
          <span class="sched-cal-day-num">${d}</span>
          ${dk === t0 ? '<span class="sched-cal-today-dot" title="Hari Ini"></span>' : ""}
        </div>
        ${metricsHtml}
      </button>
    `);
  }

  gridEl.innerHTML = cellsHtml.join("");

  if (sumEl) {
    sumEl.textContent = `${monthWords} kata baru · ${monthActiveDays} hari aktif${monthExams ? ` · ${monthExams} ujian` : ""}`;
  }

  const numWeeks = Math.ceil((firstDayDow + daysInMonth) / 7);
  const mShort = SCHED_MONTH_SHORT[schedCalMonth];
  const weekRowsHtml = [];

  for (let w = 0; w < numWeeks; w++) {
    const startDay = Math.max(1, w * 7 - firstDayDow + 1);
    const endDay = Math.min(daysInMonth, (w + 1) * 7 - firstDayDow);
    if (startDay > daysInMonth) break;

    let wWords = 0;
    let wDays = 0;
    let wExams = 0;
    for (let d = startDay; d <= endDay; d++) {
      const dk = toDateKeyYMD(schedCalYear, schedCalMonth, d);
      const entry = (state.dailyScheduleLog && state.dailyScheduleLog[dk]) || null;
      const cnt = getScheduleDayCount(entry);
      const rev = getScheduleReviewCount(entry);
      const exCnt = (entry && Array.isArray(entry.exams)) ? entry.exams.length : 0;
      if (cnt > 0 || rev > 0 || exCnt > 0) {
        wWords += cnt;
        wDays += 1;
        wExams += exCnt;
      }
    }

    const rangeLabel = startDay === endDay ? `${startDay} ${mShort}` : `${startDay}–${endDay} ${mShort}`;
    const label = SCHED_WEEK_LABELS[w] || `Minggu ${w + 1}`;
    weekRowsHtml.push(`
      <div class="sched-week-row ${wDays > 0 ? "active" : ""}">
        <div class="sched-week-top">
          <span class="sched-week-name">${label}</span>
          <span class="sched-week-range">${rangeLabel}</span>
        </div>
        ${wDays > 0
          ? `<div class="sched-week-stats">${wWords} kata baru · ${wDays} hari aktif${wExams ? ` · ${wExams} ujian` : ""}</div>`
          : `<div class="sched-week-empty">Belum ada catatan</div>`}
      </div>
    `);
  }

  weeklyEl.innerHTML = weekRowsHtml.join("");
  renderScheduleCalDetail(schedSelectedDate);
}

function exportScheduleHistory(fmt) {
  const entries = getSortedScheduleEntries();
  const stamp = todayStr(0);
  if (fmt === "json") {
    const payload = {
      exportedAt: new Date().toISOString(),
      dailyTarget: state.newWordGoal || 15,
      streak: state.streak || { count: 0, lastDate: "" },
      dailyScheduleLog: entries
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Jadwal_Progres_EPS_TOPIK_${stamp}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Riwayat jadwal (.JSON) berhasil diunduh.");
    return;
  }
  const csvEsc = v => '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"';
  const rows = [["Tanggal", "Bab_Dikerjakan", "Kata_Baru", "Target_Harian", "Persentase", "Total_Review", "Ujian_Diselesaikan", "Streak", "Catatan"]];
  entries.forEach(e => {
    const tgt = e.target || state.newWordGoal || 15;
    const cnt = getScheduleDayCount(e);
    const rev = getScheduleReviewCount(e);
    const pct = Math.round((cnt / tgt) * 100) + "%";
    const babs = (e.babs || []).map(b => "Bab " + b).join(", ");
    const exams = (e.exams || []).map(ex => ex.kind === "ubt"
      ? `UBT #${ex.attemptNo || 1} (${ex.score} ${ex.passed ? "LULUS" : "BELUM"})`
      : `Ujian Bab ${ex.bab} (${ex.score}% ${ex.passed ? "LULUS" : "BELUM"})`
    ).join("; ");
    rows.push([e.date, babs, cnt, tgt, pct, rev, exams, (e.streak || 0) + " hari", buildAutoNoteForDay(e)]);
  });
  const csvText = "\uFEFF" + rows.map(r => r.map(csvEsc).join(",")).join("\n");
  const blob = new Blob([csvText], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `Jadwal_Progres_EPS_TOPIK_${stamp}.csv`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast("Riwayat jadwal (.CSV) berhasil diunduh.");
}

function sanitizeDailyNew() {
  const t0 = todayStr(0);
  if (!state.dailyNew || state.dailyNew.date !== t0 || !Array.isArray(state.dailyNew.ids)) {
    state.dailyNew = { date: t0, ids: [] };
  } else {
    state.dailyNew.ids = [...new Set(state.dailyNew.ids.filter(id => Boolean(WORD_MAP[id])))];
  }
  return state.dailyNew;
}

function recordDailyNewWord(wordId, isNowKnown, wasKnown) {
  if (!wordId || !WORD_MAP[wordId]) return;
  const t0 = todayStr(0);
  if (!state.everKnown || typeof state.everKnown !== "object") state.everKnown = {};
  const dn = sanitizeDailyNew();
  const knownBeforeToday = Boolean(state.everKnown[wordId] && state.everKnown[wordId] !== t0);

  if (isNowKnown && !wasKnown) {
    playKnownChime();
    if (!knownBeforeToday) {
      if (!dn.ids.includes(wordId)) dn.ids.push(wordId);
      state.everKnown[wordId] = t0;
    }
  } else if (!isNowKnown && wasKnown && state.everKnown[wordId] === t0) {
    dn.ids = dn.ids.filter(id => id !== wordId);
  }
  if (focusSession) updateFocusLiveUI();
}
let lastFlashcardUndo = null;

function updateFlashcardUndoBtn() {
  const btn = document.getElementById("fcUndoBtn");
  const lbl = document.getElementById("fcUndoLabel");
  if (!btn) return;
  btn.disabled = !lastFlashcardUndo;
  if (lbl) {
    lbl.textContent = lastFlashcardUndo
      ? `Undo: ${lastFlashcardUndo.wordKr}`
      : "Undo Penilaian Terakhir";
  }
}

function undoLastFlashcardRating() {
  if (!lastFlashcardUndo) return;
  stopAutoPlay();
  const snap = lastFlashcardUndo;
  lastFlashcardUndo = null;

  if (snap.hadProgress) state.progress[snap.wordId] = snap.prevProgress;
  else delete state.progress[snap.wordId];

  if (snap.hadSrs && snap.prevSrs) state.srs[snap.wordId] = snap.prevSrs;
  else delete state.srs[snap.wordId];

  if (snap.hadEverKnown) state.everKnown[snap.wordId] = snap.prevEverKnown;
  else delete state.everKnown[snap.wordId];

  state.dailyNew = snap.prevDailyNew;
  state.daily = snap.prevDaily;
  if (!state.dailyScheduleLog) state.dailyScheduleLog = {};
  if (snap.prevSchedDay) state.dailyScheduleLog[snap.todayKey] = snap.prevSchedDay;
  else delete state.dailyScheduleLog[snap.todayKey];

  sessionReviewed = snap.sessionReviewed;
  sessionKnown = snap.sessionKnown;
  sessionAgain = snap.sessionAgain;

  if (fcDeck.length > snap.deckLengthBefore) {
    fcDeck.length = snap.deckLengthBefore;
  }
  fcIndex = Math.max(0, Math.min(snap.fcIndex, Math.max(0, fcDeck.length - 1)));
  isFlipped = false;

  saveState();
  renderSidebar();
  renderHeader();
  renderFlashcard();
  updateFlashcardUndoBtn();
  if (focusSession) updateFocusLiveUI();
  showToast(`Penilaian "${snap.wordKr}" dibatalkan (Undo).`);
}

function rateCard(newStatus) {
  stopAutoPlay();
  if (fcDeck.length === 0 || fcIndex >= fcDeck.length) return;
  const word = fcDeck[fcIndex];
  const prevSt = state.progress[word.id];
  const wasKnown = prevSt === "known";
  const tKey = todayStr(0);
  lastFlashcardUndo = {
    wordId: word.id,
    wordKr: word.kr,
    fcIndex: fcIndex,
    deckLengthBefore: fcDeck.length,
    hadProgress: Object.prototype.hasOwnProperty.call(state.progress, word.id),
    prevProgress: state.progress[word.id],
    hadSrs: Object.prototype.hasOwnProperty.call(state.srs, word.id),
    prevSrs: state.srs[word.id] ? { ...state.srs[word.id] } : null,
    hadEverKnown: Object.prototype.hasOwnProperty.call(state.everKnown, word.id),
    prevEverKnown: state.everKnown[word.id],
    prevDailyNew: JSON.parse(JSON.stringify(state.dailyNew || { date: tKey, ids: [] })),
    prevDaily: JSON.parse(JSON.stringify(state.daily || { date: tKey, count: 0 })),
    prevSchedDay: state.dailyScheduleLog && state.dailyScheduleLog[tKey]
      ? JSON.parse(JSON.stringify(state.dailyScheduleLog[tKey]))
      : null,
    todayKey: tKey,
    sessionReviewed: sessionReviewed,
    sessionKnown: sessionKnown,
    sessionAgain: sessionAgain
  };
  state.progress[word.id] = newStatus;
  recordDailyNewWord(word.id, newStatus === "known", wasKnown);
  logScheduleWord(word.id, newStatus, prevSt);
  recordDailyActivity();

  // Update SRS schedule
  const prev = state.srs[word.id] || { level: 0 };
  if (newStatus === "known") {
    const days = SRS_INTERVALS[Math.min(prev.level, SRS_INTERVALS.length - 1)];
    state.srs[word.id] = { level: Math.min(prev.level + 1, SRS_INTERVALS.length), nextDue: todayStr(days) };
    sessionKnown++;
  } else if (newStatus === "hard") {
    state.srs[word.id] = { level: 0, nextDue: todayStr(1) };
  } else {
    state.srs[word.id] = { level: 0, nextDue: todayStr(0) };
    sessionAgain++;
    if (fcDeck.length < 180) {
      fcDeck.push(word);
      showToast("Ditambahkan ke akhir sesi untuk diulang.");
    }
  }
  sessionReviewed++;
  saveState();
  renderSidebar();
  renderHeader();
  isFlipped = false;
  fcIndex++;
  renderFlashcard();
  updateFlashcardUndoBtn();
}

function toggleStarCurrent(e) {
  if (e) e.stopPropagation();
  if (fcDeck.length === 0 || fcIndex >= fcDeck.length) return;
  const word = fcDeck[fcIndex];
  if (state.starred[word.id]) {
    delete state.starred[word.id];
    showToast("Bintang dihapus");
  } else {
    state.starred[word.id] = true;
    showToast("Ditandai sebagai kata sulit.");
  }
  saveState();
  renderSidebar();
  renderHeader();
  renderFlashcard();
}

// Hands-free Auto-Play Flashcard
function stopAutoPlay() {
  const wasRunning = autoPlayRunning;
  autoPlayRunning = false;
  clearTimeout(autoPlayTimer);
  if (wasRunning) stopAllAudio();
  const btn = document.getElementById("autoPlayBtn");
  if (btn) {
    btn.classList.remove("playing");
    btn.innerHTML = UI_ICONS.play + "<span>Santai</span>";
  }
}

function startAutoPlay() {
  if (fcDeck.length === 0 || fcIndex >= fcDeck.length) return;
  autoPlayRunning = true;
  const btn = document.getElementById("autoPlayBtn");
  btn.classList.add("playing");
  btn.innerHTML = UI_ICONS.stop + "<span>Stop Santai</span>";
  showToast("Mode Santai aktif: audio & kartu berjalan otomatis.");

  function step() {
    if (!autoPlayRunning || state.mode !== "flashcard" || fcIndex >= fcDeck.length) {
      stopAutoPlay();
      return;
    }
    if (!isFlipped) {
      speakKorean(fcDeck[fcIndex].kr, 1.0);
      autoPlayTimer = setTimeout(() => {
        if (!autoPlayRunning) return;
        isFlipped = true;
        document.getElementById("flashcard").classList.add("flipped");
        autoPlayTimer = setTimeout(() => {
          if (!autoPlayRunning) return;
          isFlipped = false;
          fcIndex++;
          if (fcIndex >= fcDeck.length) {
            renderFlashcard();
            stopAutoPlay();
          } else {
            renderFlashcard();
            step();
          }
        }, 2800);
      }, 2400);
    } else {
      isFlipped = false;
      fcIndex++;
      renderFlashcard();
      step();
    }
  }
  step();
}

// Mnemonic Note Modal
let activeNoteWordId = null;
function openNoteModal(e) {
  if (e) e.stopPropagation();
  if (fcDeck.length === 0 || fcIndex >= fcDeck.length) return;
  const w = fcDeck[fcIndex];
  activeNoteWordId = w.id;
  document.getElementById("noteModalWord").innerHTML = `<strong style="font-family:var(--font-kr);font-size:17px">${escapeHtml(w.kr)}</strong> (${escapeHtml(w.rom)}) — ${escapeHtml(w.arti)}`;
  document.getElementById("noteTextarea").value = state.notes[w.id] || "";
  document.getElementById("noteModal").classList.add("open");
  setTimeout(() => document.getElementById("noteTextarea").focus(), 80);
}

window.resetFilterToAll = function() {
  state.filter = "all";
  document.getElementById("filterSelect").value = "all";
  rebuildFlashcardDeck();
};

window.practiceMissedInBab = function() {
  fcDeck = getBaseWords().filter(w => state.progress[w.id] === "again" || state.progress[w.id] === "hard");
  fcIndex = 0; isFlipped = false; sessionReviewed = 0; sessionKnown = 0; sessionAgain = 0;
  renderFlashcard();
};

// ==================== QUIZ ENGINE ====================
function startQuiz(customList = null) {
  const pool = customList || getBaseWords();
  const container = document.getElementById("quizContainer");
  if (pool.length < 4) {
    container.innerHTML = `<div class="state-card"><h2>Minimal butuh 4 kosakata</h2><p>Deck ini memiliki kurang dari 4 kata. Pilih bab lain atau deck Semua Bab.</p></div>`;
    return;
  }
  const maxQ = parseInt(document.getElementById("quizCountSelect").value, 10) || 20;
  quizItems = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(maxQ, pool.length));
  quizIdx = 0; quizScore = 0; quizAnswered = false; quizMissed = [];
  renderQuizQuestion();
}

let quizBlindPlaysLeft = 2;
window.playQuizBlindAudio = function(btn) {
  if (!quizItems[quizIdx]) return;
  if (!quizAnswered && quizBlindPlaysLeft <= 0) {
    showToast("Batas putar Blind Listening (2×) sudah habis.");
    return;
  }
  if (!quizAnswered) {
    quizBlindPlaysLeft = Math.max(0, quizBlindPlaysLeft - 1);
    const cntEl = document.getElementById("quizBlindCount");
    const badgeEl = document.getElementById("quizBlindBadge");
    if (cntEl) cntEl.textContent = String(quizBlindPlaysLeft);
    if (badgeEl) badgeEl.textContent = quizBlindPlaysLeft > 0 ? `Sisa Putar: ${quizBlindPlaysLeft}×` : "Batas 2× Terpakai";
    if (btn && quizBlindPlaysLeft === 0) btn.disabled = true;
  }
  speakKorean(quizItems[quizIdx].kr, 1.0, btn);
};

function renderQuizQuestion() {
  const container = document.getElementById("quizContainer");
  const type = document.getElementById("quizTypeSelect").value;

  if (quizIdx >= quizItems.length) {
    const pct = Math.round((quizScore / quizItems.length) * 100);
    const emoji = pct >= 90 ? UI_ICONS.trophy : pct >= 70 ? UI_ICONS.award : UI_ICONS.target;
    container.innerHTML = `
      <div class="state-card">
        <div class="ico-hero ${pct >= 90 ? 'gold' : pct >= 70 ? 'ok' : ''}">${emoji}</div>
        <h2>Skor Kuis: ${quizScore} / ${quizItems.length} (${pct}%)</h2>
        <p>${pct >= 80 ? "Mantap! Penguasaan kosakata bab ini sudah sangat kuat." : "Terus ulangi kata yang masih keliru di bawah ini."}</p>
        ${quizMissed.length > 0 ? `
          <div class="missed-list">
            ${quizMissed.map(w => `
              <div class="missed-row">
                <div><strong style="font-family:var(--font-kr);font-size:16px">${escapeHtml(w.kr)}</strong> <span style="color:var(--text-muted);font-style:italic">(${escapeHtml(w.rom)})</span></div>
                <div>${escapeHtml(w.arti)}</div>
              </div>
            `).join("")}
          </div>
        ` : ""}
        <div class="btn-row-center">
          <button class="nav-btn flip-main" onclick="startQuiz()">▶ Kuis Baru</button>
          ${quizMissed.length >= 4 ? `<button class="nav-btn" onclick="startQuiz(quizMissed)">${UI_ICONS.repeat} Ulangi ${quizMissed.length} Soal Salah</button>` : ""}
          ${quizMissed.length > 0 ? `<button class="nav-btn" onclick="starAllQuizMissed()">${UI_ICONS.star} Tandai Semua Salah</button>` : ""}
        </div>
      </div>
    `;
    return;
  }

  const target = quizItems[quizIdx];
  const basePool = getBaseWords();
  let distractors = pickDistractors(basePool, w => w.id === target.id || w.arti === target.arti || w.kr === target.kr, 3);
  if (distractors.length < 3) {
    distractors = pickDistractors(ALL_WORDS, w => w.id === target.id || w.arti === target.arti || w.kr === target.kr, 3);
  }
  const options = shuffleArr([target, ...distractors]);
  quizAnswered = false;

  let promptHtml = "";
  if (type === "kr2id") {
    promptHtml = `
      <div class="quiz-prompt-label">Pilih arti yang tepat (${quizIdx + 1}/${quizItems.length})</div>
      <div class="quiz-prompt-main">${escapeHtml(target.kr)}</div>
      <div style="margin-top:10px;"><button class="audio-chip" onclick="speakById('${target.id}', 1.0, this)">${UI_ICONS.volume} Dengar Pelafalan</button></div>
    `;
  } else if (type === "id2kr") {
    promptHtml = `
      <div class="quiz-prompt-label">Pilih Hangeul yang tepat (${quizIdx + 1}/${quizItems.length})</div>
      <div class="quiz-prompt-main" style="font-family:var(--font-sans);font-size:clamp(1.25rem,3.4vw,1.9rem)">${escapeHtml(target.arti)}</div>
    `;
  } else if (type === "blind2x") {
    quizBlindPlaysLeft = 2;
    promptHtml = `
      <div class="quiz-prompt-label ico-inline" style="justify-content:center;">${UI_ICONS.headphones} Blind Listening UBT — Putar Maks. 2× Tanpa Teks (${quizIdx + 1}/${quizItems.length})</div>
      <div style="margin-top:14px;display:flex;gap:10px;justify-content:center;align-items:center;flex-wrap:wrap;">
        <button class="nav-btn flip-main" id="quizBlindPlayBtn" onclick="playQuizBlindAudio(this)">${UI_ICONS.volume} Putar Audio (<span id="quizBlindCount">2</span>/2)</button>
        <span class="blind-badge" id="quizBlindBadge">Sisa Putar: 2×</span>
      </div>
      <div id="quizBlindReveal" style="display:none;margin-top:12px;font-family:var(--font-kr);font-size:20px;font-weight:800;color:var(--primary);">${escapeHtml(target.kr)} <span style="font-family:var(--font-sans);font-size:13px;font-weight:500;color:var(--text-muted);">(${escapeHtml(target.rom)})</span></div>
    `;
    setTimeout(() => { const b = document.getElementById("quizBlindPlayBtn"); if (b) playQuizBlindAudio(b); }, 180);
  } else {
    promptHtml = `
      <div class="quiz-prompt-label ico-inline" style="justify-content:center;">${UI_ICONS.headphones} Mode Listening — Dengarkan & Pilih Arti (${quizIdx + 1}/${quizItems.length})</div>
      <div style="margin-top:16px;display:flex;gap:10px;justify-content:center;">
        <button class="nav-btn flip-main" onclick="speakById('${target.id}', 1.0, this)">${UI_ICONS.volume} Putar Audio</button>
        <button class="nav-btn" onclick="speakById('${target.id}', 0.7, this)">${UI_ICONS.slow} Lambat</button>
      </div>
    `;
    setTimeout(() => speakKorean(target.kr, 1.0), 120);
  }

  const keys = ["A", "B", "C", "D"];
  container.innerHTML = `
    <div class="quiz-box">
      <div class="deck-progress-wrap">
        <span>Soal ${quizIdx + 1} / ${quizItems.length}</span>
        <div class="deck-progress-bar"><div class="deck-progress-fill" style="width:${Math.round(((quizIdx+1)/quizItems.length)*100)}%"></div></div>
        <span>Skor: ${quizScore}</span>
      </div>
      <div class="quiz-q">${promptHtml}</div>
      <div class="quiz-options">
        ${options.map((opt, idx) => `
          <button class="quiz-opt" data-correct="${opt.id === target.id}">
            <span class="opt-key">${keys[idx]}</span>
            <span style="${type === 'id2kr' ? 'font-family:var(--font-kr);font-size:19px;' : ''}">${escapeHtml(type === "id2kr" ? opt.kr : opt.arti)}</span>
          </button>
        `).join("")}
      </div>
      <div id="quizFeedbackArea"></div>
    </div>
  `;

  document.querySelectorAll(".quiz-opt").forEach(btn => {
    btn.onclick = () => {
      if (quizAnswered) return;
      quizAnswered = true;
  const br = document.getElementById("quizBlindReveal");
  if (br) br.style.display = "block";
  const bBtn = document.getElementById("quizBlindPlayBtn");
  if (bBtn) bBtn.disabled = false;
      const isCorrect = btn.dataset.correct === "true";
      recordDailyActivity();
      document.querySelectorAll(".quiz-opt").forEach(b => {
        b.disabled = true;
        if (b.dataset.correct === "true") b.classList.add("correct");
      });
      const wasKnownQuiz = state.progress[target.id] === "known";
      if (isCorrect) {
        quizScore++;
        if (!state.progress[target.id]) {
          state.progress[target.id] = "known";
          state.srs[target.id] = { level: 1, nextDue: todayStr(1) };
          recordDailyNewWord(target.id, true, wasKnownQuiz);
          logScheduleWord(target.id, "known", undefined);
        }
      } else {
        btn.classList.add("wrong");
        quizMissed.push(target);
        state.progress[target.id] = "again";
        state.srs[target.id] = { level: 0, nextDue: todayStr(0) };
        recordDailyNewWord(target.id, false, wasKnownQuiz);
        logScheduleWord(target.id, "again", wasKnownQuiz ? "known" : undefined);
      }
      saveState();
      renderSidebar();
      renderHeader();
      speakKorean(target.kr, 1.0);

      document.getElementById("quizFeedbackArea").innerHTML = `
        <div class="quiz-feedback">
          <div>
            <strong style="color:${isCorrect ? 'var(--green)' : 'var(--red)'}">${isCorrect ? "✓ Benar!" : "✕ Kurang tepat"}</strong>
            <div style="font-size:13px;margin-top:2px;">
              <strong style="font-family:var(--font-kr);font-size:15px">${escapeHtml(target.kr)}</strong>
              <em>(${escapeHtml(target.rom)})</em> — ${escapeHtml(target.arti)}
            </div>
          </div>
          <button class="nav-btn flip-main" style="max-width:160px" id="quizNextBtn">${quizIdx + 1 === quizItems.length ? "Lihat Hasil" : "Soal Berikut →"}</button>
        </div>
      `;
      document.getElementById("quizNextBtn").onclick = () => { quizIdx++; renderQuizQuestion(); };
    };
  });
}

window.starAllQuizMissed = function() {
  quizMissed.forEach(w => { state.starred[w.id] = true; });
  saveState(); renderSidebar(); renderHeader();
  showToast(`${quizMissed.length} kata salah ditandai.`);
};

// ==================== TYPING DRILL ENGINE ====================
function normalizeAnswer(s, mode) {
  let t = String(s || "").trim().toLowerCase();
  t = t.replace(/[?!.,~]/g, "");
  if (mode === "rom" || mode === "dictation") {
    t = t.replace(/[-'\s]+/g, "");
  } else {
    t = t.replace(/\s+/g, "");
  }
  return t;
}

function startTyping(customList = null) {
  const pool = customList || getBaseWords();
  const container = document.getElementById("typingContainer");
  if (pool.length === 0) {
    container.innerHTML = `<div class="state-card"><h2>Deck kosong</h2><p>Pilih bab lain yang memiliki kosakata untuk mulai latihan mengetik.</p></div>`;
    return;
  }
  const maxQ = parseInt(document.getElementById("typeCountSelect").value, 10) || 10;
  typeItems = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(maxQ, pool.length));
  typeIdx = 0; typeScore = 0; typeAnswered = false; typeHintLen = 0; typeMissed = [];
  renderTypingQuestion();
}

function renderTypingQuestion() {
  const container = document.getElementById("typingContainer");
  const tMode = document.getElementById("typeModeSelect").value;

  if (typeIdx >= typeItems.length) {
    const pct = Math.round((typeScore / typeItems.length) * 100);
    container.innerHTML = `
      <div class="state-card">
        <div class="ico-hero ${pct >= 80 ? 'gold' : ''}">${pct >= 80 ? UI_ICONS.trophy : UI_ICONS.edit}</div>
        <h2>Skor Latihan Ketik: ${typeScore} / ${typeItems.length} (${pct}%)</h2>
        <p>Latihan mengetik melatih ingatan aktif (<em>active recall</em>) jauh lebih kuat dibanding sekadar membaca.</p>
        ${typeMissed.length > 0 ? `
          <div class="missed-list">
            ${typeMissed.map(w => `
              <div class="missed-row">
                <div><strong style="font-family:var(--font-kr);font-size:16px">${escapeHtml(w.kr)}</strong> <em>(${escapeHtml(w.rom)})</em></div>
                <div>${escapeHtml(w.arti)}</div>
              </div>
            `).join("")}
          </div>
        ` : ""}
        <div class="btn-row-center">
          <button class="nav-btn flip-main" onclick="startTyping()">▶ Latihan Baru</button>
          ${typeMissed.length > 0 ? `<button class="nav-btn" onclick="startTyping(typeMissed)">${UI_ICONS.repeat} Ulangi ${typeMissed.length} Yang Salah</button>` : ""}
        </div>
      </div>
    `;
    return;
  }

  const w = typeItems[typeIdx];
  typeAnswered = false;
  typeHintLen = 0;
  const expected = tMode === "kr" ? w.kr : w.rom;

  let promptHtml = "";
  if (tMode === "dictation") {
    promptHtml = `
      <div class="quiz-prompt-label ico-inline" style="justify-content:center;">${UI_ICONS.headphones} Dengarkan audio lalu ketik cara bacanya (${typeIdx + 1}/${typeItems.length})</div>
      <div style="margin-top:14px;display:flex;gap:8px;justify-content:center;">
        <button class="nav-btn flip-main" onclick="speakById('${w.id}', 1.0, this)">${UI_ICONS.volume} Putar Audio</button>
        <button class="nav-btn" onclick="speakById('${w.id}', 0.7, this)">${UI_ICONS.slow} Lambat</button>
      </div>
      <div style="margin-top:10px;font-size:13px;color:var(--text-muted)">Petunjuk arti: <strong>${escapeHtml(w.arti)}</strong></div>
    `;
    setTimeout(() => speakKorean(w.kr, 1.0), 120);
  } else {
    promptHtml = `
      <div class="quiz-prompt-label">Ketik ${tMode === "kr" ? "Hangeul (한글)" : "Cara Baca (Romanisasi)"} (${typeIdx + 1}/${typeItems.length})</div>
      <div class="quiz-prompt-main" style="font-family:var(--font-sans);font-size:clamp(1.3rem,3.6vw,2rem)">${escapeHtml(w.arti)}</div>
      <div style="margin-top:10px;">
        <button class="audio-chip" onclick="speakById('${w.id}', 1.0, this)">${UI_ICONS.volume} Dengar Petunjuk Audio</button>
      </div>
    `;
  }

  container.innerHTML = `
    <div class="quiz-box">
      <div class="deck-progress-wrap">
        <span>Soal ${typeIdx + 1} / ${typeItems.length}</span>
        <div class="deck-progress-bar"><div class="deck-progress-fill" style="width:${Math.round(((typeIdx+1)/typeItems.length)*100)}%"></div></div>
        <span>Benar: ${typeScore}</span>
      </div>
      <div class="quiz-q">${promptHtml}</div>
      <form class="type-form" id="typeForm">
        <input type="text" class="type-input" id="typeInput" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"
          placeholder="${tMode === 'kr' ? 'Ketik Hangeul...' : 'Ketik cara baca (mis: sagwa)...'}" />
        <button type="submit" class="nav-btn flip-main" style="max-width:120px" id="typeSubmitBtn">Cek ✓</button>
      </form>
      <div class="type-hint-text" id="typeHintText"></div>
      <div class="btn-row-center" style="margin-top:10px;">
        <button class="ctrl-btn" id="typeHintBtn">${UI_ICONS.lightbulb} Bantuan 1 Huruf</button>
        <button class="ctrl-btn" id="typeRevealBtn">${UI_ICONS.eye} Lihat Jawaban</button>
      </div>
      <div id="typeFeedbackArea"></div>
    </div>
  `;

  const inputEl = document.getElementById("typeInput");
  setTimeout(() => inputEl.focus(), 50);

  document.getElementById("typeHintBtn").onclick = () => {
    if (typeAnswered) return;
    typeHintLen = Math.min(expected.length, typeHintLen + 1);
    const revealed = expected.slice(0, typeHintLen);
    const rest = "•".repeat(Math.max(0, expected.length - typeHintLen));
    document.getElementById("typeHintText").textContent = `Petunjuk: ${revealed}${rest}`;
    inputEl.focus();
  };

  function finishTyping(isCorrect, skipped = false) {
    if (typeAnswered) return;
    typeAnswered = true;
    recordDailyActivity();
    inputEl.disabled = true;
    inputEl.classList.add(isCorrect ? "ok" : "bad");
    const wasKnownType = state.progress[w.id] === "known";
    if (isCorrect) {
      typeScore++;
      if (!state.progress[w.id]) {
        state.progress[w.id] = "known";
        state.srs[w.id] = { level: 1, nextDue: todayStr(1) };
        recordDailyNewWord(w.id, true, wasKnownType);
        logScheduleWord(w.id, "known", undefined);
      }
    } else {
      typeMissed.push(w);
      state.progress[w.id] = "again";
      state.srs[w.id] = { level: 0, nextDue: todayStr(0) };
      recordDailyNewWord(w.id, false, wasKnownType);
      logScheduleWord(w.id, "again", wasKnownType ? "known" : undefined);
    }
    saveState(); renderSidebar(); renderHeader();
    speakKorean(w.kr, 1.0);

    document.getElementById("typeFeedbackArea").innerHTML = `
      <div class="quiz-feedback">
        <div>
          <strong style="color:${isCorrect ? 'var(--green)' : 'var(--red)'}">${isCorrect ? "✓ Tepat sekali!" : (skipped ? "Jawaban yang benar:" : "✕ Belum tepat")}</strong>
          <div style="font-size:13.5px;margin-top:2px;">
            <strong style="font-family:var(--font-kr);font-size:17px">${escapeHtml(w.kr)}</strong>
            <em>(${escapeHtml(w.rom)})</em> — ${escapeHtml(w.arti)}
          </div>
        </div>
        <button class="nav-btn flip-main" style="max-width:160px" id="typeNextBtn">${typeIdx + 1 === typeItems.length ? "Lihat Hasil" : "Lanjut →"}</button>
      </div>
    `;
    const nb = document.getElementById("typeNextBtn");
    nb.onclick = () => { typeIdx++; renderTypingQuestion(); };
    nb.focus();
  }

  document.getElementById("typeRevealBtn").onclick = () => finishTyping(false, true);

  document.getElementById("typeForm").onsubmit = (e) => {
    e.preventDefault();
    if (typeAnswered) { typeIdx++; renderTypingQuestion(); return; }
    const rawIn = inputEl.value.trim();
    if (!rawIn) return;
    const isOk = isTypingAnswerMatch(rawIn, expected, tMode);
    finishTyping(isOk);
  };
}

// ==================== EXAMPLE SENTENCES VIEW ====================
let sentPlayAllTimer = null;
let sentPlayAllRunning = false;

function renderAlignedChunks(chunks, fallbackText) {
  if (!Array.isArray(chunks) || chunks.length === 0) return escapeHtml(fallbackText || "");
  return chunks.map(([txt, idx]) => {
    if (idx === undefined || idx === null || idx < 0) return escapeHtml(txt);
    const ci = idx % 8;
    return `<span class="w-tok w-c${ci}" data-wi="${idx}">${escapeHtml(txt)}</span>`;
  }).join("");
}

function applyColorWordsUI() {
  document.body.classList.toggle("color-words-off", !state.colorWords);
  ["sentColorBtn", "gramColorBtn"].forEach(id => {
    const b = document.getElementById(id);
    if (b) {
      b.innerHTML = UI_ICONS.palette + `<span>Warna: ${state.colorWords ? "ON" : "OFF"}</span>`;
      b.classList.toggle("on", state.colorWords);
    }
  });
}

function toggleColorWords() {
  state.colorWords = !state.colorWords;
  applyColorWordsUI();
  saveState(false);
  showToast(state.colorWords ? "Warna pasangan kata aktif (ketuk kata untuk sorot artinya)." : "Warna kata dimatikan.");
}

function setPairHighlight(container, wi, active) {
  if (!container) return;
  container.querySelectorAll(".w-tok.hl").forEach(el => el.classList.remove("hl"));
  if (active && wi !== null && wi !== undefined) {
    container.querySelectorAll(`.w-tok[data-wi="${wi}"]`).forEach(el => el.classList.add("hl"));
  }
}

document.addEventListener("mouseover", (e) => {
  if (!state.colorWords) return;
  const tok = e.target.closest(".w-tok");
  if (!tok) return;
  if (tok.closest(".masked:not(.revealed)")) return;
  const card = tok.closest(".sent-card, .grammar-ex");
  setPairHighlight(card, tok.dataset.wi, true);
});
document.addEventListener("mouseout", (e) => {
  const tok = e.target.closest(".w-tok");
  if (!tok) return;
  const card = tok.closest(".sent-card, .grammar-ex");
  if (card && !card.dataset.pinnedWi) setPairHighlight(card, null, false);
});
document.addEventListener("click", (e) => {
  if (!state.colorWords) return;
  const tok = e.target.closest(".w-tok");
  if (!tok) {
    document.querySelectorAll(".sent-card[data-pinned-wi], .grammar-ex[data-pinned-wi]").forEach(c => {
      delete c.dataset.pinnedWi;
      setPairHighlight(c, null, false);
    });
    return;
  }
  const maskedParent = tok.closest(".masked:not(.revealed)");
  if (maskedParent) return; // let masked span reveal first
  const card = tok.closest(".sent-card, .grammar-ex");
  if (!card) return;
  const wi = tok.dataset.wi;
  if (card.dataset.pinnedWi === wi) {
    delete card.dataset.pinnedWi;
    setPairHighlight(card, null, false);
  } else {
    card.dataset.pinnedWi = wi;
    setPairHighlight(card, wi, true);
  }
});

function populateSentenceSelect() {
  const sel = document.getElementById("sentenceBabSelect");
  const prev = sel.value;
  sel.innerHTML = "";
  [
    { vol: 1, label: "Jilid 1 — Bab 1–30 (Kehidupan & Budaya)" },
    { vol: 2, label: "Jilid 2 — Bab 31–60 (Kerja, Industri & K3)" }
  ].forEach(g => {
    const grp = document.createElement("optgroup");
    grp.label = g.label;
    CHAPTERS.filter(c => c.vol === g.vol).forEach(c => {
      const unlocked = isChapterUnlocked(c.bab);
      const opt = document.createElement("option");
      opt.value = String(c.bab);
      opt.disabled = !unlocked;
      opt.textContent = unlocked ? `Kalimat Bab ${c.bab}: ${c.title}` : `Bab ${c.bab}: ${c.title} [Terkunci]`;
      grp.appendChild(opt);
    });
    sel.appendChild(grp);
  });
  if (prev && isChapterUnlocked(Number(prev))) sel.value = prev;
  else sel.value = String(getActiveExamBab());
}

function stopSentencePlayAll() {
  const wasRunning = sentPlayAllRunning;
  sentPlayAllRunning = false;
  clearTimeout(sentPlayAllTimer);
  if (wasRunning) stopAllAudio();
  document.querySelectorAll(".sent-card.playing-now").forEach(el => el.classList.remove("playing-now"));
  const btn = document.getElementById("sentPlayAllBtn");
  if (btn) {
    btn.classList.remove("playing");
    btn.innerHTML = UI_ICONS.play + "<span>Putar Semua</span>";
  }
}

function startSentencePlayAll() {
  const cards = Array.from(document.querySelectorAll("#sentencesContainer .sent-card"));
  if (cards.length === 0) return;
  sentPlayAllRunning = true;
  const btn = document.getElementById("sentPlayAllBtn");
  btn.classList.add("playing");
  btn.innerHTML = UI_ICONS.stop + "<span>Stop Putar</span>";
  showToast(`Memutar ${cards.length} contoh kalimat berurutan.`);

  let idx = 0;
  function playNext() {
    if (!sentPlayAllRunning || state.mode !== "sentences" || idx >= cards.length) {
      stopSentencePlayAll();
      return;
    }
    document.querySelectorAll(".sent-card.playing-now").forEach(el => el.classList.remove("playing-now"));
    const card = cards[idx];
    const sid = card.dataset.sid;
    card.classList.add("playing-now");
    card.scrollIntoView({ behavior: "smooth", block: "nearest" });
    const krTxt = SENTENCE_MAP[sid] || "";
    idx++;
    let advanced = false;
    const advance = () => {
      if (advanced || !sentPlayAllRunning) return;
      advanced = true;
      clearTimeout(sentPlayAllTimer);
      sentPlayAllTimer = setTimeout(playNext, 650);
    };
    const maxWaitMs = Math.max(6000, Math.round((krTxt.length * 260 + 4000) / (state.audioRate || 1.0)));
    sentPlayAllTimer = setTimeout(advance, maxWaitMs);
    speakSentenceById(sid, 1.0, null, advance);
  }
  playNext();
}

let sentBlindMode = false;
let sentBlindPlays = {};
let sentBlindRevealed = {};

window.playSentenceBlind = function(sid, btn) {
  const left = sentBlindPlays[sid] !== undefined ? sentBlindPlays[sid] : 2;
  if (left <= 0) {
    showToast("Batas putar 2× habis. Klik 'Buka Teks & Arti' untuk mengecek.");
    return;
  }
  sentBlindPlays[sid] = left - 1;
  renderSentences();
  speakSentenceById(sid, 1.0, btn);
};

window.revealSentenceBlind = function(sid) {
  sentBlindRevealed[sid] = true;
  renderSentences();
};

function renderSentences() {
  stopSentencePlayAll();
  const sel = document.getElementById("sentenceBabSelect");
  const babNum = parseInt(sel.value, 10) || (typeof state.deck === "number" ? state.deck : 1);
  sel.value = String(babNum);

  const ch = CHAPTERS.find(c => c.bab === babNum);
  const q = (document.getElementById("sentenceSearch").value || "").trim().toLowerCase();
  const list = (SENTENCES[String(babNum)] || []).filter(s =>
    !q ||
    s.kr.toLowerCase().includes(q) ||
    s.rom.toLowerCase().includes(q) ||
    s.arti.toLowerCase().includes(q) ||
    (s.vocab || []).some(v => v.toLowerCase().includes(q))
  );

  const container = document.getElementById("sentencesContainer");
  const headerBanner = `
    <div class="grammar-card" style="background:linear-gradient(135deg, var(--primary-soft), var(--surface));margin-bottom:12px;">
      <div style="font-size:11.5px;font-weight:800;color:var(--primary);text-transform:uppercase">JILID ${babNum <= 30 ? 1 : 2} • BAB ${babNum} • ${list.length} CONTOH KALIMAT</div>
      <div style="font-size:16px;font-weight:800;margin:3px 0;">${escapeHtml(ch ? ch.title : "Bab " + babNum)}</div>
      <div style="font-size:12.5px;color:var(--text-muted);">Warna yang sama menandakan pasangan kata Korea &amp; artinya. <strong>Ketuk kata berwarna</strong> untuk menyorot pasangannya, atau ketuk ${UI_ICONS.volume} untuk shadowing.</div>
    </div>
  `;

  if (list.length === 0) {
    container.innerHTML = headerBanner + `<div class="state-card"><p>Tidak ada contoh kalimat yang cocok dengan pencarian.</p></div>`;
    return;
  }

  container.innerHTML = headerBanner + list.map((s, idx) => {
    const isBlindHidden = sentBlindMode && !sentBlindRevealed[s.sid];
    const playsLeft = sentBlindPlays[s.sid] !== undefined ? sentBlindPlays[s.sid] : 2;
    if (isBlindHidden) {
      return `
    <div class="sent-card" data-sid="${s.sid}">
      <div class="sent-top">
        <div class="sent-vocab-tags">
          <span class="sent-num">#${idx + 1}</span>
          <span class="blind-badge">Blind Listening · Sisa ${playsLeft}/2×</span>
        </div>
      </div>
      <div class="sent-blind-cover">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="audio-chip" ${playsLeft <= 0 ? "disabled" : ""} onclick="playSentenceBlind('${s.sid}', this)">${UI_ICONS.volume} Putar Audio (${playsLeft}/2)</button>
        </div>
        <button class="ctrl-btn" onclick="revealSentenceBlind('${s.sid}')">Buka Teks &amp; Arti</button>
      </div>
    </div>`;
    }
    return `
    <div class="sent-card" data-sid="${s.sid}">
      <div class="sent-top">
        <div class="sent-vocab-tags">
          <span class="sent-num">#${idx + 1}</span>
          ${(s.vocab || []).map(v => `<span class="sent-vtag">${escapeHtml(v)}</span>`).join("")}
        </div>
      </div>
      <div class="sent-kr">${renderAlignedChunks(s.kc, s.kr)}</div>
      <div class="sent-rom"><span class="${state.sentHideRom ? 'masked' : ''}" onclick="this.classList.toggle('revealed')">${escapeHtml(s.rom)}</span></div>
      <div class="sent-arti"><span class="${state.sentHideArti ? 'masked' : ''}" onclick="this.classList.toggle('revealed')">${renderAlignedChunks(s.ac, s.arti)}</span></div>
      <div class="sent-actions">
        <button class="audio-chip" onclick="speakSentenceById('${s.sid}', 1.0, this)">${UI_ICONS.volume} Normal</button>
        <button class="audio-chip" onclick="speakSentenceById('${s.sid}', 0.7, this)">${UI_ICONS.slow} Lambat</button>
      </div>
    </div>`;
  }).join("");
}

// ==================== GRAMMAR VIEW ====================
function populateGrammarSelect() {
  const sel = document.getElementById("grammarBabSelect");
  const prev = sel.value;
  sel.innerHTML = "";
  [
    { vol: 1, label: "Jilid 1 — Bab 1–30 (Kehidupan & Budaya)" },
    { vol: 2, label: "Jilid 2 — Bab 31–60 (Kerja, Industri & K3)" }
  ].forEach(g => {
    const grp = document.createElement("optgroup");
    grp.label = g.label;
    CHAPTERS.filter(c => c.vol === g.vol).forEach(c => {
      const unlocked = isChapterUnlocked(c.bab);
      const opt = document.createElement("option");
      opt.value = String(c.bab);
      opt.disabled = !unlocked;
      opt.textContent = unlocked ? `Tata Bahasa Bab ${c.bab}: ${c.title}` : `Bab ${c.bab}: ${c.title} [Terkunci]`;
      grp.appendChild(opt);
    });
    sel.appendChild(grp);
  });
  if (prev && isChapterUnlocked(Number(prev))) sel.value = prev;
  else sel.value = String(getActiveExamBab());
}


// ==================== GRAMMAR MASTERY & MICRO-DRILL ENGINE ====================
const GRAMMAR_PASS_PCT = 80;
let grammarFilterMode = "chapter"; // "chapter" | "weak"
let grammarDrillSession = null;

function getGrammarKey(babNum, itemIdx) {
  return `${Number(babNum)}_${Number(itemIdx)}`;
}

function getGrammarMasteryRec(babNum, itemIdx) {
  if (!state.grammarMastery || typeof state.grammarMastery !== "object") state.grammarMastery = {};
  const rec = state.grammarMastery[getGrammarKey(babNum, itemIdx)];
  if (!rec || typeof rec !== "object") {
    return { passed: false, bestScore: 0, lastScore: 0, attempts: 0, failCount: 0, lastPracticed: 0 };
  }
  return {
    passed: !!rec.passed,
    bestScore: Number(rec.bestScore) || 0,
    lastScore: Number(rec.lastScore) || 0,
    attempts: Number(rec.attempts) || 0,
    failCount: Number(rec.failCount) || 0,
    lastPracticed: Number(rec.lastPracticed) || 0
  };
}

function recordGrammarMastery(babNum, itemIdx, scorePct, isPassed) {
  if (!state.grammarMastery || typeof state.grammarMastery !== "object") state.grammarMastery = {};
  const key = getGrammarKey(babNum, itemIdx);
  const prev = getGrammarMasteryRec(babNum, itemIdx);
  state.grammarMastery[key] = {
    passed: prev.passed || isPassed,
    bestScore: Math.max(prev.bestScore, scorePct),
    lastScore: scorePct,
    attempts: prev.attempts + 1,
    failCount: isPassed ? prev.failCount : (prev.failCount + 1),
    lastPracticed: Date.now()
  };
}

function recordGrammarExamMiss(grammarKey) {
  if (!grammarKey) return;
  if (!state.grammarMastery || typeof state.grammarMastery !== "object") state.grammarMastery = {};
  const parts = String(grammarKey).split("_");
  if (parts.length !== 2) return;
  const prev = getGrammarMasteryRec(parts[0], parts[1]);
  state.grammarMastery[grammarKey] = {
    ...prev,
    failCount: prev.failCount + 1,
    lastPracticed: Date.now()
  };
}

function getChapterGrammarStatus(babNum) {
  const g = GRAMMAR[String(babNum)];
  const items = (g && Array.isArray(g.items)) ? g.items : [];
  let passedCount = 0;
  let weakCount = 0;
  items.forEach((_, idx) => {
    const rec = getGrammarMasteryRec(babNum, idx);
    if (rec.passed) passedCount++;
    if (!rec.passed || rec.failCount > 0) weakCount++;
  });
  return {
    total: items.length,
    passedCount,
    weakCount,
    allPassed: items.length === 0 ? true : passedCount >= items.length
  };
}

function getWeakGrammarPatterns() {
  const list = [];
  const activeBab = typeof state.deck === "number" ? state.deck : getHighestUnlockedBab();
  Object.keys(GRAMMAR).map(Number).sort((a, b) => a - b).forEach(babNum => {
    if (!isChapterUnlocked(babNum)) return;
    const g = GRAMMAR[String(babNum)];
    if (!g || !Array.isArray(g.items)) return;
    g.items.forEach((it, idx) => {
      const rec = getGrammarMasteryRec(babNum, idx);
      const isWeak = !rec.passed || rec.failCount > 0;
      if (isWeak) {
        list.push({
          bab: babNum,
          itemIdx: idx,
          item: it,
          rec,
          priority: (babNum === activeBab ? 0 : 100) + (rec.failCount > 0 && !rec.passed ? 0 : !rec.passed ? 20 : 40) + babNum
        });
      }
    });
  });
  return list.sort((a, b) => a.priority - b.priority);
}

function openGrammarForBab(babNum) {
  const sel = document.getElementById("grammarBabSelect");
  grammarFilterMode = "chapter";
  if (sel && GRAMMAR[String(babNum)]) sel.value = String(babNum);
  switchMode("grammar");
  renderGrammar();
}
window.openGrammarForBab = openGrammarForBab;

// --- Korean Hangul Morphology Helpers ---
function getLastHangulChar(str) {
  const clean = String(str || "").replace(/[^가-힣]/g, "");
  return clean ? clean[clean.length - 1] : "";
}
function hasBatchim(str) {
  const ch = getLastHangulChar(str);
  if (!ch) return false;
  const code = ch.charCodeAt(0) - 0xAC00;
  return code >= 0 && code <= 11171 && (code % 28) !== 0;
}
function endsWithRieul(str) {
  const ch = getLastHangulChar(str);
  if (!ch) return false;
  const code = ch.charCodeAt(0) - 0xAC00;
  return code >= 0 && code <= 11171 && (code % 28) === 8;
}

// Plausible confusable grammar suffix/particle families for Cloze & Trap generation
const GRAMMAR_DISTRACTOR_GROUPS = [
  ["입니다", "입니까", "이에요", "예요", "이 아닙니다"],
  ["이에요", "예요", "에요", "입니다", "이/가"],
  ["은", "는", "이", "가", "을", "를"],
  ["이", "가", "은", "는", "을", "를"],
  ["을", "를", "이", "가", "은", "는", "에"],
  ["에서", "에", "으로", "로", "부터", "까지"],
  ["으로", "로", "에서", "에", "하고", "보다"],
  ["하고", "와", "과", "랑", "보다", "에서"],
  ["부터", "까지", "에서", "에", "동안", "마다"],
  ["세요", "으세요", "주세요", "합시다", "어요"],
  ["주세요", "세요", "드려요", "줄게요", "고 싶어요"],
  ["고 싶어요", "고 있어요", "아야 해요", "을 거예요", "지 마세요"],
  ["아요", "어요", "해요", "았어요", "었어요"],
  ["았어요", "었어요", "했어요", "을 거예요", "고 있어요"],
  ["지 마세요", "지 않아요", "아도 돼요", "으면 안 돼요", "어야 해요"],
  ["어야 해요", "아야 해요", "해야 해요", "아도 돼요", "으면 안 돼요"],
  ["으면 안 돼요", "면 안 돼요", "아도 돼요", "어야 돼요", "지 마세요"],
  ["을 수 있어요", "ㄹ 수 있어요", "을 수 없어요", "을 거예요", "기로 했어요"],
  ["으니까", "니까", "아서", "어서", "지만", "는데"],
  ["아서", "어서", "해서", "으니까", "지만", "고"],
  ["으면", "면", "으니까", "지만", "는데", "려고"],
  ["려고", "으려고", "러", "으러", "기 위해서", "도록"],
  ["ㅂ시다", "읍시다", "ㄹ까요", "을까요", "세요", "고 싶어요"],
  ["기 전에", "은 후에", "ㄴ 후에", "을 때", "ㄹ 때", "는 동안"],
  ["는 것", "은 것", "ㄴ 것", "을 것", "기 때문에", "도록"],
  ["지만", "는데", "은데", "ㄴ데", "아서", "으니까"],
  ["거든요", "잖아요", "네요", "군요", "더라고요", "나 봐요"],
  ["다고 해요", "라고 해요", "자고 해요", "냐고 해요", "는 것 같아요"],
  ["도록", "기 위해서", "게 되다", "아지다", "어지다", "는 편이에요"]
];

function extractKoreanExamplesFromRule(ruleExampleStr) {
  const out = [];
  const str = String(ruleExampleStr || "");
  // Match arrow pairs like "쓸다 → 씁시다" or "이름 → 이름은"
  const arrowRe = /([가-힣][가-힣\s]{0,14}?)\s*→\s*([가-힣][가-힣\s?!.]{0,18})/g;
  let m;
  while ((m = arrowRe.exec(str)) !== null) {
    const base = m[1].trim();
    const res = m[2].trim().replace(/[.,]+$/, "");
    if (base && res && base !== res && base.length <= 14 && res.length <= 20) {
      out.push({ base, res });
    }
  }
  return out;
}

function extractSalahBenarPairs(bedanyaText) {
  const pairs = [];
  const text = String(bedanyaText || "");
  const re = /Salah\s*❌\s*:\s*([^→\n).]+?)\s*→\s*Benar\s*✅\s*:\s*([^.\n)]+)/g;
  let m;
  while ((m = re.exec(text)) !== null) {
    const wrong = m[1].trim().split("/")[0].trim();
    const right = m[2].trim().split("/")[0].trim();
    if (wrong && right && /[가-힣]/.test(wrong) && /[가-힣]/.test(right) && wrong !== right) {
      pairs.push({ wrong, right });
    }
  }
  return pairs;
}

function extractPatternMarkers(it) {
  const markers = new Set();
  const titleClean = String(it.title || "").replace(/^\d+\.\s*/, "");
  // Extract Hangul tokens/suffixes from title and rules[i][1]
  const sources = [titleClean, ...(it.rules || []).map(r => r[1] || "")];
  sources.forEach(src => {
    const matches = src.match(/[가-힣]+(?:\s+[가-힣]+){0,2}\??/g) || [];
    matches.forEach(tok => {
      const t = tok.trim();
      if (t.length >= 1 && !["Kata", "Benda", "Kerja", "Sifat", "Vokal", "Konsonan"].includes(t)) {
        // Ignore generic placeholders like 으 alone
        if (t !== "으" && t !== "아" && t !== "어") markers.add(t);
      }
    });
  });
  return Array.from(markers).sort((a, b) => b.length - a.length);
}

function makeConfusableTokenVariants(correctToken, markers) {
  const variants = new Set();
  // 1. Check predefined distractor families for suffix match
  for (const grp of GRAMMAR_DISTRACTOR_GROUPS) {
    for (const suf of grp) {
      if (correctToken.endsWith(suf) && correctToken.length > suf.length) {
        const stem = correctToken.slice(0, correctToken.length - suf.length);
        grp.forEach(alt => {
          if (alt !== suf) variants.add(stem + alt);
        });
        break;
      } else if (correctToken === suf) {
        grp.forEach(alt => {
          if (alt !== suf) variants.add(alt);
        });
        break;
      }
    }
    if (variants.size >= 4) break;
  }
  // 2. Try swapping between markers of the same pattern (e.g. 은 <-> 는, 이에요 <-> 예요)
  if (variants.size < 3 && markers && markers.length >= 2) {
    for (const m1 of markers) {
      if (correctToken.endsWith(m1) && correctToken.length > m1.length) {
        const stem = correctToken.slice(0, correctToken.length - m1.length);
        markers.forEach(m2 => {
          if (m2 !== m1) variants.add(stem + m2);
        });
      }
    }
  }
  // 3. Common particle fallbacks on last syllable
  const commonEndings = ["은", "는", "이", "가", "을", "를", "에", "에서", "으로", "로", "이에요", "예요", "입니다"];
  if (variants.size < 3) {
    for (const end of commonEndings) {
      if (correctToken.endsWith(end) && correctToken.length > end.length) {
        const stem = correctToken.slice(0, correctToken.length - end.length);
        commonEndings.forEach(alt => {
          if (alt !== end && variants.size < 6) variants.add(stem + alt);
        });
        break;
      }
    }
  }
  variants.delete(correctToken);
  return Array.from(variants).filter(v => v && v.trim() !== correctToken.trim());
}

function buildClozeQuestionForGrammar(babNum, itemIdx, it, ex, markers) {
  const cleanTitle = it.title.replace(/^\d+\.\s*/, "");
  const kr = String(ex.kr || "").trim();
  if (!kr) return null;
  const words = kr.split(/\s+/);
  // Find best token in sentence matching one of the pattern markers
  let targetIdx = -1;
  let matchedMarker = "";
  for (const mk of markers) {
    const idx = words.findIndex(w => {
      const bare = w.replace(/[.,?!]+$/, "");
      return bare.length >= mk.length && (bare.endsWith(mk) || bare === mk);
    });
    if (idx !== -1) {
      targetIdx = idx;
      matchedMarker = mk;
      break;
    }
  }
  // Fallback: last Korean word in sentence (usually predicate/ending)
  if (targetIdx === -1) {
    for (let i = words.length - 1; i >= 0; i--) {
      if (/[가-힣]{2,}/.test(words[i])) {
        targetIdx = i;
        break;
      }
    }
  }
  if (targetIdx === -1) return null;

  const rawToken = words[targetIdx];
  const punct = (rawToken.match(/[.,?!]+$/) || [""])[0];
  const cleanToken = rawToken.replace(/[.,?!]+$/, "");
  let distractors = makeConfusableTokenVariants(cleanToken, markers);

  // Pull extra distractors from other rules/examples in same chapter or adjacent chapters if needed
  if (distractors.length < 3) {
    const pool = [];
    (it.rules || []).forEach(r => {
      const toks = String(r[2] || "").match(/[가-힣]{2,}/g) || [];
      toks.forEach(t => { if (t !== cleanToken && !distractors.includes(t)) pool.push(t); });
    });
    const chWords = (CHAPTERS.find(c => c.bab === Number(babNum)) || {}).words || [];
    chWords.forEach(w => {
      if (w.kr && w.kr !== cleanToken && !distractors.includes(w.kr)) pool.push(w.kr);
    });
    shuffleArr(pool).slice(0, 3 - distractors.length).forEach(p => distractors.push(p));
  }
  distractors = Array.from(new Set(distractors.filter(d => d && d !== cleanToken))).slice(0, 3);
  if (distractors.length < 3) return null;

  const blankWords = words.slice();
  blankWords[targetIdx] = `( ________ )${punct}`;
  const blankSentence = blankWords.join(" ");

  const ruleHint = (it.rules && it.rules.length)
    ? it.rules.map(r => `${r[0]}: ${r[1]}`).slice(0, 2).join(" | ")
    : it.fungsi;

  return {
    kind: "cloze",
    kindLabel: "Isi Bagian Kosong (빈칸)",
    grammarKey: getGrammarKey(babNum, itemIdx),
    grammarTitle: cleanTitle,
    promptLabel: `Lengkapi bagian kosong sesuai pola (${cleanTitle}):`,
    promptMain: blankSentence,
    promptSub: ex.arti ? `Arti: "${ex.arti}"` : "",
    promptIsKr: true,
    audioText: "",
    revealAudioText: kr,
    options: shuffleArr([
      { label: cleanToken, sub: "", isCorrect: true, isKr: true },
      ...distractors.map(d => ({ label: d, sub: "", isCorrect: false, isKr: true }))
    ]),
    correctDisplay: `${cleanToken} → ${kr}`,
    explanation: `Jawaban tepat adalah "${cleanToken}". ${it.fungsi} (${ruleHint}).`
  };
}

function buildTrapQuestionForGrammar(babNum, itemIdx, it, markers) {
  const cleanTitle = it.title.replace(/^\d+\.\s*/, "");
  const pairs = extractSalahBenarPairs(it.bedanya);
  if (pairs.length > 0) {
    const p = pairs[Math.floor(Math.random() * pairs.length)];
    // Alternate between "Pilih kalimat BENAR" and "Benar/Salah Deteksi Jebakan"
    const askBool = Math.random() < 0.55;
    if (askBool) {
      const showWrong = Math.random() < 0.65;
      const shownSentence = showWrong ? p.wrong : p.right;
      return {
        kind: "trap",
        kindLabel: "Deteksi Benar / Salah (Jebakan Umum)",
        grammarKey: getGrammarKey(babNum, itemIdx),
        grammarTitle: cleanTitle,
        promptLabel: `Apakah penulisan kalimat berikut BENAR atau SALAH menurut aturan (${cleanTitle})?`,
        promptMain: shownSentence,
        promptSub: "Perhatikan aturan batchim, spasi, pengecualian, atau pasangan partikel.",
        promptIsKr: true,
        audioText: "",
        revealAudioText: p.right,
        options: [
          { label: "✓ Benar (Sesuai Aturan)", sub: "", isCorrect: !showWrong, isKr: false },
          { label: "✕ Salah (Ada Kesalahan Tata Bahasa)", sub: "", isCorrect: showWrong, isKr: false }
        ],
        correctDisplay: showWrong ? `Salah — Seharusnya: ${p.right}` : `Benar — ${p.right}`,
        explanation: `Jebakan umum: Salah ❌ "${p.wrong}" → Benar ✅ "${p.right}". ${String(it.bedanya || "").slice(0, 220)}`
      };
    } else {
      return {
        kind: "trap",
        kindLabel: "Pilih Kalimat Bebas Jebakan",
        grammarKey: getGrammarKey(babNum, itemIdx),
        grammarTitle: cleanTitle,
        promptLabel: `Pilih penulisan yang BENAR sesuai aturan (${cleanTitle}):`,
        promptMain: "Manakah bentuk tata bahasa yang tepat?",
        promptSub: "Hati-hati dengan kesalahan umum yang sering muncul di ujian EPS-TOPIK.",
        promptIsKr: false,
        audioText: "",
        revealAudioText: p.right,
        options: shuffleArr([
          { label: p.right, sub: "", isCorrect: true, isKr: true },
          { label: p.wrong, sub: "", isCorrect: false, isKr: true }
        ]),
        correctDisplay: p.right,
        explanation: `Bentuk yang benar adalah "${p.right}", bukan "${p.wrong}". ${String(it.bedanya || "").slice(0, 200)}`
      };
    }
  }

  // Fallback trap: mutate a real example sentence with a wrong particle/ending
  const ex = (it.examples && it.examples[0]) ? it.examples[0] : null;
  if (!ex || !ex.kr) return null;
  const words = ex.kr.trim().split(/\s+/);
  let mutatedSentence = "";
  let mutatedFrom = "";
  let mutatedTo = "";
  for (let i = words.length - 1; i >= 0; i--) {
    const punct = (words[i].match(/[.,?!]+$/) || [""])[0];
    const tok = words[i].replace(/[.,?!]+$/, "");
    const alts = makeConfusableTokenVariants(tok, markers);
    if (alts.length > 0) {
      mutatedFrom = tok;
      mutatedTo = alts[0];
      const copy = words.slice();
      copy[i] = mutatedTo + (/[?!.]$/.test(mutatedTo) ? "" : punct);
      mutatedSentence = copy.join(" ");
      break;
    }
  }
  if (!mutatedSentence || mutatedSentence === ex.kr) return null;
  const showWrong = Math.random() < 0.6;
  return {
    kind: "trap",
    kindLabel: "Deteksi Benar / Salah (Jebakan Umum)",
    grammarKey: getGrammarKey(babNum, itemIdx),
    grammarTitle: cleanTitle,
    promptLabel: `Periksa apakah kalimat berikut BENAR atau SALAH sesuai pola (${cleanTitle}):`,
    promptMain: showWrong ? mutatedSentence : ex.kr,
    promptSub: ex.arti ? `Maksud kalimat: "${ex.arti}"` : "",
    promptIsKr: true,
    audioText: "",
    revealAudioText: ex.kr,
    options: [
      { label: "✓ Benar (Sesuai Aturan)", sub: "", isCorrect: !showWrong, isKr: false },
      { label: "✕ Salah (Ada Kesalahan Tata Bahasa)", sub: "", isCorrect: showWrong, isKr: false }
    ],
    correctDisplay: showWrong ? `Salah — Seharusnya: ${ex.kr}` : `Benar — ${ex.kr}`,
    explanation: showWrong
      ? `Salah pada bagian "${mutatedTo}" (seharusnya "${mutatedFrom}"). Kalimat benar: "${ex.kr}". ${it.bedanya ? it.bedanya.slice(0, 180) : it.fungsi}`
      : `Kalimat "${ex.kr}" sudah tepat sesuai pola ${cleanTitle}. ${it.fungsi}`
  };
}

function buildConjugationQuestionForGrammar(babNum, itemIdx, it, markers) {
  const cleanTitle = it.title.replace(/^\d+\.\s*/, "");
  const ch = CHAPTERS.find(c => c.bab === Number(babNum));
  const chWords = ch ? ch.words : [];

  // 1. Direct particle application on chapter vocab for core noun-particle patterns
  const particleSpecs = [
    { match: /은\s*\/\s*는/, name: "은/는", fn: w => hasBatchim(w) ? w + "은" : w + "는", alts: w => [hasBatchim(w) ? w + "는" : w + "은", w + "이", w + "을"] },
    { match: /이\s*\/\s*가/, name: "이/가", fn: w => hasBatchim(w) ? w + "이" : w + "가", alts: w => [hasBatchim(w) ? w + "가" : w + "이", w + "은", w + "를"] },
    { match: /을\s*\/\s*를/, name: "을/를", fn: w => hasBatchim(w) ? w + "을" : w + "를", alts: w => [hasBatchim(w) ? w + "를" : w + "을", w + "이", w + "은"] },
    { match: /이에요\s*\/\s*예요/, name: "이에요/예요", fn: w => hasBatchim(w) ? w + "이에요" : w + "예요", alts: w => [hasBatchim(w) ? w + "예요" : w + "이에요", w + "에요", w + "은"] },
    { match: /입니다\s*\/\s*입니까/, name: "입니다", fn: w => w + "입니다", alts: w => [w + " 입니다", w + "예요", w + "이에요"] },
    { match: /\(으\)로|으로\s*\/\s*로/, name: "(으)로", fn: w => (hasBatchim(w) && !endsWithRieul(w)) ? w + "으로" : w + "로", alts: w => [(hasBatchim(w) && !endsWithRieul(w)) ? w + "로" : w + "으로", w + "에서", w + "에"] },
    { match: /와\s*\/\s*과/, name: "와/과", fn: w => hasBatchim(w) ? w + "과" : w + "와", alts: w => [hasBatchim(w) ? w + "와" : w + "과", w + "은", w + "을"] },
    { match: /하고/, name: "하고", fn: w => w + "하고", alts: w => [w + " 하고", w + "에서", w + "으로"] }
  ];

  for (const spec of particleSpecs) {
    if (spec.match.test(it.title)) {
      const nounPool = chWords.filter(w => /^[가-힣]{2,5}$/.test(w.kr) && !w.kr.endsWith("다") && !w.kr.endsWith("요"));
      if (nounPool.length > 0) {
        const w = nounPool[Math.floor(Math.random() * nounPool.length)];
        const correct = spec.fn(w.kr);
        const dists = Array.from(new Set(spec.alts(w.kr).filter(a => a !== correct))).slice(0, 3);
        if (dists.length >= 3) {
          const batInfo = hasBatchim(w.kr)
            ? (endsWithRieul(w.kr) ? `berakhiran batchim ㄹ` : `berakhiran konsonan (ada batchim)`)
            : `berakhiran vokal (tanpa batchim)`;
          return {
            kind: "conjugation",
            kindLabel: "Konjugasi / Susun Frasa",
            grammarKey: getGrammarKey(babNum, itemIdx),
            grammarTitle: cleanTitle,
            promptLabel: `Terapkan pola (${spec.name}) pada kosakata Bab ${babNum} berikut:`,
            promptMain: `${w.kr} (${w.arti}) + ${spec.name}`,
            promptSub: `Periksa apakah kata "${w.kr}" memiliki batchim atau tidak.`,
            promptIsKr: true,
            audioText: "",
            revealAudioText: correct,
            options: shuffleArr([
              { label: correct, sub: "", isCorrect: true, isKr: true },
              ...dists.map(d => ({ label: d, sub: "", isCorrect: false, isKr: true }))
            ]),
            correctDisplay: `${w.kr} → ${correct}`,
            explanation: `Kata "${w.kr}" ${batInfo}, sehingga bentuk yang tepat adalah "${correct}".`
          };
        }
      }
    }
  }

  // 2. Arrow transformation pairs from it.rules (e.g. "쓸다 → 씁시다", "깎다 → 깎아 주세요")
  const arrowPairs = [];
  (it.rules || []).forEach(r => {
    extractKoreanExamplesFromRule(r[2]).forEach(pair => {
      arrowPairs.push({ ...pair, cond: r[0], formula: r[1] });
    });
  });
  if (arrowPairs.length > 0) {
    const p = arrowPairs[Math.floor(Math.random() * arrowPairs.length)];
    let dists = makeConfusableTokenVariants(p.res, markers);
    if (dists.length < 3) {
      const stem = p.base.replace(/다$/, "");
      const extras = [stem + "아요", stem + "어요", stem + "으세요", stem + "읍시다", stem + "고", stem + "면"];
      extras.forEach(e => { if (e !== p.res && !dists.includes(e)) dists.push(e); });
    }
    dists = Array.from(new Set(dists.filter(d => d && d !== p.res))).slice(0, 3);
    if (dists.length >= 3) {
      return {
        kind: "conjugation",
        kindLabel: "Konjugasi / Penerapan Rumus",
        grammarKey: getGrammarKey(babNum, itemIdx),
        grammarTitle: cleanTitle,
        promptLabel: `Ubah kata dasar berikut menggunakan pola (${cleanTitle}):`,
        promptMain: `${p.base} → ?`,
        promptSub: `Kondisi: ${p.cond} (${p.formula})`,
        promptIsKr: true,
        audioText: "",
        revealAudioText: p.res,
        options: shuffleArr([
          { label: p.res, sub: "", isCorrect: true, isKr: true },
          ...dists.map(d => ({ label: d, sub: "", isCorrect: false, isKr: true }))
        ]),
        correctDisplay: `${p.base} → ${p.res}`,
        explanation: `Aturan [${p.cond}]: ${p.formula} → sehingga "${p.base}" berubah menjadi "${p.res}".`
      };
    }
  }

  // 3. Rule condition -> Formula matching (ensures 100% coverage for all 120 patterns)
  if (it.rules && it.rules.length >= 2) {
    const rIdx = Math.floor(Math.random() * it.rules.length);
    const targetRule = it.rules[rIdx];
    const correctFormula = String(targetRule[1] || "").trim();
    const otherFormulas = [];
    it.rules.forEach((r, i) => {
      const f = String(r[1] || "").trim();
      if (i !== rIdx && f && f !== correctFormula && !otherFormulas.includes(f)) otherFormulas.push(f);
    });
    // Borrow formulas from other grammar items if < 3
    Object.values(GRAMMAR).forEach(g => {
      (g.items || []).forEach(gi => {
        (gi.rules || []).forEach(r => {
          const f = String(r[1] || "").trim();
          if (f && f !== correctFormula && !otherFormulas.includes(f)) otherFormulas.push(f);
        });
      });
    });
    const dists = shuffleArr(otherFormulas).slice(0, 3);
    if (correctFormula && dists.length === 3) {
      return {
        kind: "conjugation",
        kindLabel: "Konjugasi / Rumus Pola",
        grammarKey: getGrammarKey(babNum, itemIdx),
        grammarTitle: cleanTitle,
        promptLabel: `Untuk pola (${cleanTitle}), bentuk rumus manakah yang tepat untuk kondisi berikut?`,
        promptMain: targetRule[0],
        promptSub: targetRule[2] ? `Petunjuk konteks: ${String(targetRule[2]).split("(")[1] ? "(" + String(targetRule[2]).split("(")[1] : "Terapkan rumus yang sesuai"}` : "",
        promptIsKr: false,
        audioText: "",
        options: shuffleArr([
          { label: correctFormula, sub: "", isCorrect: true, isKr: true },
          ...dists.map(d => ({ label: d, sub: "", isCorrect: false, isKr: true }))
        ]),
        correctDisplay: `${targetRule[0]} → ${correctFormula} (${targetRule[2] || ""})`,
        explanation: `Pada kondisi "${targetRule[0]}", gunakan rumus "${correctFormula}". Contoh: ${targetRule[2] || cleanTitle}.`
      };
    }
  }
  return null;
}

function buildFunctionOrContextQuestion(babNum, itemIdx, it, excludePrompts) {
  const cleanTitle = it.title.replace(/^\d+\.\s*/, "");
  // Build a second distinct cloze or pattern-selection question
  const examples = it.examples || [];
  const markers = extractPatternMarkers(it);
  for (let i = 1; i < examples.length; i++) {
    const q = buildClozeQuestionForGrammar(babNum, itemIdx, it, examples[i], markers);
    if (q && !excludePrompts.has(q.promptMain)) return q;
  }
  // Check chapter SENTENCES for a matching sentence
  const sents = SENTENCES[String(babNum)] || [];
  for (const s of sents) {
    if (markers.some(m => s.kr && s.kr.includes(m))) {
      const q = buildClozeQuestionForGrammar(babNum, itemIdx, it, s, markers);
      if (q && !excludePrompts.has(q.promptMain)) return q;
    }
  }
  // Function-to-pattern application question
  const otherPatterns = [];
  Object.values(GRAMMAR).forEach(g => {
    (g.items || []).forEach(gi => {
      const t = gi.title.replace(/^\d+\.\s*/, "");
      if (t !== cleanTitle && !otherPatterns.includes(t)) otherPatterns.push(t);
    });
  });
  const dists = shuffleArr(otherPatterns).slice(0, 3);
  const ex = examples[0];
  return {
    kind: "context",
    kindLabel: "Pemahaman Fungsi Pola",
    grammarKey: getGrammarKey(babNum, itemIdx),
    grammarTitle: cleanTitle,
    promptLabel: "Pola tata bahasa manakah yang tepat untuk menyatakan fungsi berikut?",
    promptMain: it.fungsi,
    promptSub: ex && ex.arti ? `Contoh arti: "${ex.arti}"` : "",
    promptIsKr: false,
    audioText: "",
    options: shuffleArr([
      { label: cleanTitle, sub: "", isCorrect: true, isKr: false },
      ...dists.map(d => ({ label: d, sub: "", isCorrect: false, isKr: false }))
    ]),
    correctDisplay: `${cleanTitle} — ${it.fungsi}`,
    explanation: `Pola "${cleanTitle}" digunakan untuk: ${it.fungsi}`
  };
}

function buildGrammarPatternQuestions(babNum, itemIdx, targetCount = 4) {
  const g = GRAMMAR[String(babNum)];
  if (!g || !g.items || !g.items[itemIdx]) return [];
  const it = g.items[itemIdx];
  const markers = extractPatternMarkers(it);
  const qs = [];
  const seenPrompts = new Set();

  const addQ = (q) => {
    if (!q || !q.promptMain || !Array.isArray(q.options) || q.options.length < 2) return;
    if (seenPrompts.has(q.promptMain)) return;
    seenPrompts.add(q.promptMain);
    qs.push(q);
  };

  // 1. Cloze from example 0
  if (it.examples && it.examples[0]) {
    addQ(buildClozeQuestionForGrammar(babNum, itemIdx, it, it.examples[0], markers));
  }
  // 2. Trap / True-False detection
  addQ(buildTrapQuestionForGrammar(babNum, itemIdx, it, markers));
  // 3. Conjugation / Phrase building
  addQ(buildConjugationQuestionForGrammar(babNum, itemIdx, it, markers));
  // 4. Second cloze (from example 1 or chapter SENTENCES) or function-context
  if (it.examples && it.examples[1]) {
    addQ(buildClozeQuestionForGrammar(babNum, itemIdx, it, it.examples[1], markers));
  }
  // 5. Fill up to targetCount (4-5)
  if (qs.length < targetCount && it.examples && it.examples[2]) {
    addQ(buildClozeQuestionForGrammar(babNum, itemIdx, it, it.examples[2], markers));
  }
  if (qs.length < targetCount) {
    addQ(buildFunctionOrContextQuestion(babNum, itemIdx, it, seenPrompts));
  }
  // Guarantee at least 3 questions even on minimal items
  if (qs.length < 3 && it.examples && it.examples[0]) {
    const cleanTitle = it.title.replace(/^\d+\.\s*/, "");
    const otherArti = [];
    Object.values(GRAMMAR).forEach(gr => {
      (gr.items || []).forEach(gi => (gi.examples || []).forEach(e => {
        if (e.arti && e.arti !== it.examples[0].arti) otherArti.push(e.arti);
      }));
    });
    const dists = shuffleArr(otherArti).slice(0, 3);
    if (dists.length === 3) {
      addQ({
        kind: "context",
        kindLabel: "Penerapan Kalimat",
        grammarKey: getGrammarKey(babNum, itemIdx),
        grammarTitle: cleanTitle,
        promptLabel: `Pilih arti yang paling tepat sesuai pola (${cleanTitle}):`,
        promptMain: it.examples[0].kr,
        promptSub: it.examples[0].rom || "",
        promptIsKr: true,
        audioText: it.examples[0].kr,
        options: shuffleArr([
          { label: it.examples[0].arti, sub: "", isCorrect: true, isKr: false },
          ...dists.map(d => ({ label: d, sub: "", isCorrect: false, isKr: false }))
        ]),
        correctDisplay: `${it.examples[0].kr} = ${it.examples[0].arti}`,
        explanation: `Pada kalimat "${it.examples[0].kr}", pola ${cleanTitle} menghasilkan arti: "${it.examples[0].arti}".`
      });
    }
  }
  return qs.slice(0, targetCount);
}

function startGrammarMiniDrill(babNum, itemIdx) {
  const g = GRAMMAR[String(babNum)];
  if (!g || !g.items || !g.items[itemIdx]) return;
  const it = g.items[itemIdx];
  const qs = buildGrammarPatternQuestions(babNum, itemIdx, 4);
  if (!qs.length) {
    showToast("Soal Mini-Drill untuk pola ini belum tersedia.");
    return;
  }
  stopAllAudio();
  grammarDrillSession = {
    bab: Number(babNum),
    itemIdx: Number(itemIdx),
    title: it.title.replace(/^\d+\.\s*/, ""),
    questions: qs,
    idx: 0,
    correct: 0,
    answered: false
  };
  document.getElementById("gDrillModalTitle").textContent = `Mini-Drill Bab ${babNum} · ${grammarDrillSession.title}`;
  document.getElementById("grammarDrillModal").classList.add("open");
  renderGrammarDrillStep();
}
window.startGrammarMiniDrill = startGrammarMiniDrill;

function closeGrammarMiniDrill() {
  stopAllAudio();
  grammarDrillSession = null;
  const modal = document.getElementById("grammarDrillModal");
  if (modal) modal.classList.remove("open");
}

function renderGrammarDrillStep() {
  const body = document.getElementById("grammarDrillBody");
  if (!body || !grammarDrillSession) return;
  const ses = grammarDrillSession;
  if (ses.idx >= ses.questions.length) {
    renderGrammarDrillResult();
    return;
  }
  const q = ses.questions[ses.idx];
  const total = ses.questions.length;
  const pct = Math.round((ses.idx / total) * 100);
  ses.answered = false;

  body.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
      <span class="gdrill-type-pill">${escapeHtml(q.kindLabel)}</span>
      <span style="font-size:12.5px;font-weight:700;color:var(--text-muted);">Soal ${ses.idx + 1} / ${total} · Benar ${ses.correct}</span>
    </div>
    <div class="progress-bar" style="margin-bottom:12px;"><div class="progress-fill" style="width:${pct}%"></div></div>
    <div class="gdrill-prompt-box">
      <div class="gdrill-prompt-label">${escapeHtml(q.promptLabel)}</div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
        <div class="gdrill-prompt-main ${q.promptIsKr ? "is-kr" : ""}">${escapeHtml(q.promptMain)}</div>
        ${q.audioText ? `<button type="button" class="audio-chip" id="gDrillAudioBtn">${UI_ICONS.volume} Dengar</button>` : ""}
      </div>
      ${q.promptSub ? `<div class="gdrill-prompt-sub">${escapeHtml(q.promptSub)}</div>` : ""}
    </div>
    <div class="quiz-options" id="gDrillOpts">
      ${q.options.map((o, i) => `
        <button type="button" class="quiz-opt" data-idx="${i}">
          <div style="font-family:${o.isKr ? "var(--font-kr)" : "var(--font-sans)"};font-weight:700;font-size:${o.isKr ? "16.5px" : "14px"};">${escapeHtml(o.label)}</div>
        </button>
      `).join("")}
    </div>
    <div id="gDrillFeedback"></div>
    <div id="gDrillNextWrap" style="display:none;margin-top:14px;text-align:right;">
      <button type="button" class="nav-btn flip-main" id="gDrillNextBtn">
        ${ses.idx + 1 < total ? "Soal Berikutnya →" : "Lihat Hasil Mini-Drill →"}
      </button>
    </div>
  `;

  if (q.audioText && document.getElementById("gDrillAudioBtn")) {
    const ab = document.getElementById("gDrillAudioBtn");
    ab.onclick = () => speakKorean(q.audioText, 1.0, ab);
  }

  body.querySelectorAll("#gDrillOpts .quiz-opt").forEach(btn => {
    btn.onclick = () => {
      if (ses.answered) return;
      ses.answered = true;
      const chosenIdx = Number(btn.dataset.idx);
      const isOk = !!q.options[chosenIdx].isCorrect;
      if (isOk) {
        ses.correct++;
        playKnownChime();
      }
      body.querySelectorAll("#gDrillOpts .quiz-opt").forEach((b, i) => {
        b.disabled = true;
        if (q.options[i].isCorrect) b.classList.add("correct");
        else if (i === chosenIdx) b.classList.add("wrong");
      });
      const fb = document.getElementById("gDrillFeedback");
      fb.innerHTML = `
        <div class="gdrill-explain-box ${isOk ? "ok" : "err"}">
          <div class="gdrill-explain-title">${isOk ? "✓ Tepat!" : "✕ Kurang Tepat"} — ${escapeHtml(q.correctDisplay)}</div>
          <div>${escapeHtml(q.explanation)}</div>
          ${q.revealAudioText ? `<div style="margin-top:8px;"><button type="button" class="audio-chip" id="gDrillRevealAudioBtn">${UI_ICONS.volume} Dengar Kalimat Benar</button></div>` : ""}
        </div>
      `;
      if (q.revealAudioText && document.getElementById("gDrillRevealAudioBtn")) {
        const rb = document.getElementById("gDrillRevealAudioBtn");
        rb.onclick = () => speakKorean(q.revealAudioText, 1.0, rb);
      }
      document.getElementById("gDrillNextWrap").style.display = "block";
    };
  });

  document.getElementById("gDrillNextBtn").onclick = () => {
    stopAllAudio();
    ses.idx++;
    renderGrammarDrillStep();
  };
}

function renderGrammarDrillResult() {
  const body = document.getElementById("grammarDrillBody");
  if (!body || !grammarDrillSession) return;
  const ses = grammarDrillSession;
  const total = ses.questions.length;
  const pct = total ? Math.round((ses.correct / total) * 100) : 0;
  const isPassed = pct >= GRAMMAR_PASS_PCT;

  recordGrammarMastery(ses.bab, ses.itemIdx, pct, isPassed);
  recordDailyActivity();
  saveState(true);
  renderHeader();
  renderGrammar();
  if (state.mode === "exam" && !examSession) renderExamLobby();

  if (isPassed) playCelebrationChime();

  const chStatus = getChapterGrammarStatus(ses.bab);
  body.innerHTML = `
    <div style="text-align:center;padding:10px 4px;">
      <span class="g-mastery-badge ${isPassed ? "passed" : "retry"}" style="font-size:13px;padding:6px 14px;">
        ${isPassed ? "✓ PAHAM POLA INI" : "PERLU ULANG (Minimal 80%)"}
      </span>
      <div style="font-size:2.6rem;font-weight:900;margin:10px 0 4px;color:${isPassed ? "var(--green)" : "var(--amber)"};">${pct}%</div>
      <div style="font-size:14px;color:var(--text-muted);margin-bottom:12px;">
        Benar <strong>${ses.correct}</strong> dari <strong>${total}</strong> soal · Progres Tata Bahasa Bab ${ses.bab}: <strong>${chStatus.passedCount}/${chStatus.total} pola paham</strong>
      </div>
      ${chStatus.allPassed ? `<div class="gdrill-explain-box ok" style="text-align:center;margin-bottom:14px;">Semua pola tata bahasa Bab ${ses.bab} sudah tuntas! Kamu siap mengerjakan <strong>Ujian Bab ${ses.bab}</strong>.</div>` : ""}
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:14px;">
        <button type="button" class="nav-btn" onclick="startGrammarMiniDrill(${ses.bab}, ${ses.itemIdx})">Ulangi Mini-Drill</button>
        ${chStatus.allPassed ? `<button type="button" class="nav-btn flip-main" onclick="closeGrammarMiniDrill();if(typeof state.deck==='number'&&state.deck!==${ses.bab})selectDeck(${ses.bab});switchMode('exam');">Buka Ujian Bab ${ses.bab} →</button>` : `<button type="button" class="nav-btn flip-main" onclick="closeGrammarMiniDrill()">Selesai</button>`}
      </div>
    </div>
  `;
}

function renderGrammarBadgeHtml(babNum, itemIdx) {
  const rec = getGrammarMasteryRec(babNum, itemIdx);
  if (rec.passed) {
    return `<span class="g-mastery-badge passed">✓ Paham · ${rec.bestScore}%</span>`;
  }
  if (rec.attempts > 0 || rec.failCount > 0) {
    return `<span class="g-mastery-badge retry">Perlu Ulang${rec.attempts > 0 ? ` · ${rec.bestScore}%` : ""}</span>`;
  }
  return `<span class="g-mastery-badge">Belum Diuji</span>`;
}

function renderGrammar() {
  const sel = document.getElementById("grammarBabSelect");
  const babNum = parseInt(sel.value, 10) || (typeof state.deck === "number" ? state.deck : 1);
  sel.value = String(babNum);

  const extrasEl = document.getElementById("grammarExtras");
  let extrasHtml = "";
  if (showSop) {
    extrasHtml += `
      <div class="grammar-card" style="border-left:4px solid var(--primary)">
        <h3 class="ico-inline">${UI_ICONS.key} Kunci Struktur Kalimat Bahasa Korea (S–O–P)</h3>
        <ul style="padding-left:18px;font-size:13.5px;margin-top:6px;line-height:1.65;">
          <li><strong>Susunan S–O–P:</strong> Kata kerja/sifat selalu di paling akhir. Contoh: <strong>저는</strong> (Saya) + <strong>밥을</strong> (nasi) + <strong>먹어요</strong> (makan).</li>
          <li><strong>Konsep Batchim (받침):</strong> Konsonan akhir suku kata menentukan rumus mana yang dipakai (misal: <code>은/는</code>, <code>이/가</code>, <code>-(으)세요</code>).</li>
          <li><strong>Hapus -다 dulu:</strong> Semua kata kerja dasar berakhiran <code>-다</code> (misal: <code>가다</code>, <code>먹다</code>). Hapus <code>-다</code> sebelum menempelkan akhiran tata bahasa.</li>
        </ul>
      </div>
    `;
  }
  if (showIrregular) {
    extrasHtml += `
      <div class="grammar-card" style="border-left:4px solid var(--amber)">
        <h3 class="ico-inline">${UI_ICONS.zap} 5 Kata Kerja / Sifat Tidak Beraturan (불규칙) Paling Sering Muncul</h3>
        <div class="scroll-hint" style="margin-top:8px;">← Geser tabel ke kanan untuk melihat semua kolom →</div>
        <div class="table-scroll" style="margin-bottom:0;margin-top:6px;">
          <table class="grammar-table">
            <thead><tr><th>Jenis</th><th>Aturan Perubahan</th><th>Contoh Bab 1–60</th></tr></thead>
            <tbody>
              ${IRREGULAR_VERBS.map(v => `<tr><td><strong>${escapeHtml(v.jenis)}</strong></td><td>${escapeHtml(v.aturan)}</td><td>${escapeHtml(v.contoh)}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }
  extrasEl.innerHTML = extrasHtml;

  const weakPatterns = getWeakGrammarPatterns();
  const weakBadge = document.getElementById("gramWeakCountBadge");
  if (weakBadge) weakBadge.textContent = String(weakPatterns.length);
  const fChapBtn = document.getElementById("gramFilterChapterBtn");
  const fWeakBtn = document.getElementById("gramFilterWeakBtn");
  if (fChapBtn) fChapBtn.classList.toggle("active", grammarFilterMode === "chapter");
  if (fWeakBtn) fWeakBtn.classList.toggle("active", grammarFilterMode === "weak");

  const container = document.getElementById("grammarContainer");
  if (grammarFilterMode === "weak") {
    if (!weakPatterns.length) {
      container.innerHTML = `
        <div class="state-card">
          <h3>Semua Pola Tata Bahasa Terbuka Sudah Paham!</h3>
          <p>Tidak ada pola yang belum dipahami atau sering salah pada bab yang sudah terbuka.</p>
          <button type="button" class="nav-btn flip-main" style="margin-top:10px;" onclick="grammarFilterMode='chapter';renderGrammar();">Kembali ke Bab ${babNum}</button>
        </div>
      `;
      return;
    }
    container.innerHTML = `
      <div class="grammar-card" style="background:linear-gradient(135deg, rgba(217,119,6,0.10), var(--surface));margin-bottom:12px;">
        <div style="font-size:11.5px;font-weight:800;color:var(--amber);text-transform:uppercase">FILTER PRIORITAS • POLA BELUM PAHAM / SERING SALAH</div>
        <div style="font-size:16px;font-weight:800;margin:4px 0;">${weakPatterns.length} pola perlu dilatih atau diulang</div>
        <div style="font-size:13px;color:var(--text-muted);">Diurutkan dari bab aktif dan pola yang pernah gagal di Mini-Drill atau Ujian Bab.</div>
      </div>
      ${weakPatterns.map(wp => `
        <div class="weak-grammar-item">
          <div class="weak-grammar-info">
            <div class="weak-grammar-meta">
              <span class="ch-tag" style="margin:0;">BAB ${wp.bab}</span>
              ${renderGrammarBadgeHtml(wp.bab, wp.itemIdx)}
              ${wp.rec.failCount > 0 ? `<span class="g-mastery-badge retry">Salah ${wp.rec.failCount}×</span>` : ""}
            </div>
            <div class="weak-grammar-title">${escapeHtml(wp.item.title.replace(/^\d+\.\s*/, ""))}</div>
            <div class="weak-grammar-func">${escapeHtml(wp.item.fungsi)}</div>
          </div>
          <div class="weak-grammar-actions">
            <button type="button" class="ctrl-btn" onclick="openGrammarForBab(${wp.bab})">Baca Materi</button>
            <button type="button" class="g-drill-launch-btn" onclick="startGrammarMiniDrill(${wp.bab}, ${wp.itemIdx})">Latihan Mini-Drill</button>
          </div>
        </div>
      `).join("")}
    `;
    return;
  }

  const g = GRAMMAR[babNum];
  if (!g) {
    container.innerHTML = `<div class="state-card"><p>Data tata bahasa bab ini tidak ditemukan.</p></div>`;
    return;
  }
  const chGramStatus = getChapterGrammarStatus(babNum);

  container.innerHTML = `
    <div class="grammar-card" style="background:linear-gradient(135deg, var(--primary-soft), var(--surface));">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">
        <div>
          <div style="font-size:11.5px;font-weight:800;color:var(--primary);text-transform:uppercase">BAB ${g.bab} • TATA BAHASA (문법)</div>
          <div style="font-family:var(--font-kr);font-size:21px;font-weight:800;margin:3px 0;">${escapeHtml(g.krTitle)}</div>
          <div style="font-size:13.5px;color:var(--text-muted);">${escapeHtml(g.subtitle)}</div>
        </div>
        <span class="g-mastery-badge ${chGramStatus.allPassed ? "passed" : "retry"}" style="font-size:12px;padding:5px 11px;">
          ${chGramStatus.allPassed ? `✓ ${chGramStatus.passedCount}/${chGramStatus.total} Pola Paham` : `Progres: ${chGramStatus.passedCount}/${chGramStatus.total} Pola Paham`}
        </span>
      </div>
    </div>
    ${g.items.map((it, idx) => {
      const rec = getGrammarMasteryRec(babNum, idx);
      return `
      <div class="grammar-card">
        <div class="grammar-card-head">
          <h3>▸ ${escapeHtml(it.title)}</h3>
          <div class="grammar-head-right">
            ${renderGrammarBadgeHtml(babNum, idx)}
            <button type="button" class="g-drill-launch-btn ${rec.passed ? "passed-outline" : ""}" onclick="startGrammarMiniDrill(${babNum}, ${idx})">
              ${rec.passed ? "Ulangi Mini-Drill" : "Latihan Pola Ini (Mini-Drill)"}
            </button>
          </div>
        </div>
        <div class="grammar-func"><strong>Fungsi Inti:</strong> ${escapeHtml(it.fungsi)}</div>
        ${it.penjelasan ? `<div class="g-box g-explain"><div class="g-box-title">Penjelasan Lengkap</div><div>${escapeHtml(it.penjelasan)}</div></div>` : ""}
        ${it.langkah && it.langkah.length ? `
          <div class="g-box g-steps">
            <div class="g-box-title">${UI_ICONS.layers} Cara Merangkai &amp; Langkah Praktis</div>
            <ol>${it.langkah.map(st => `<li>${escapeHtml(st)}</li>`).join("")}</ol>
          </div>
        ` : ""}
        <div class="scroll-hint">← Geser tabel ke kanan untuk melihat semua kolom →</div>
        <div class="table-scroll">
          <table class="grammar-table">
            <thead><tr><th>Kondisi Akhiran</th><th>Bentuk Pola</th><th>Contoh Perubahan</th></tr></thead>
            <tbody>
              ${it.rules.map(r => `<tr><td>${escapeHtml(r[0] || "")}</td><td>${escapeHtml(r[1] || "")}</td><td>${escapeHtml(r[2] || "")}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
        ${it.bedanya ? `
          <div class="g-box g-compare">
            <div class="g-box-title">${UI_ICONS.alertTriangle} Jangan Tertukar! (Perbandingan Penting)</div>
            <div>${escapeHtml(it.bedanya)}</div>
          </div>
        ` : ""}
        ${it.tips && it.tips.length ? `
          <div class="g-box g-tips">
            <div class="g-box-title">${UI_ICONS.lightbulb} Tips &amp; Catatan Ujian EPS-TOPIK</div>
            <ul>${it.tips.map(tp => `<li>${escapeHtml(tp)}</li>`).join("")}</ul>
          </div>
        ` : ""}
        <div class="grammar-ex-label">Contoh Kalimat (ketuk kata berwarna untuk sorot artinya, atau tekan Dengar):</div>
        <div class="grammar-ex-list">
          ${it.examples.map(ex => `
            <div class="grammar-ex">
              <div>
                <div class="grammar-ex-kr">${renderAlignedChunks(ex.kc, ex.kr)}</div>
                ${ex.rom ? `<div class="grammar-ex-rom">${escapeHtml(ex.rom)}</div>` : ""}
                ${ex.arti ? `<div class="grammar-ex-arti">${renderAlignedChunks(ex.ac, ex.arti)}</div>` : ""}
              </div>
              <button class="audio-chip" onclick="speakGrammarEx('${ex.exId}', this)">${UI_ICONS.volume} Dengar</button>
            </div>
          `).join("")}
        </div>
        <div class="grammar-card-footer-cta">
          <span class="grammar-card-footer-meta">
            ${rec.attempts > 0 ? `Dicoba ${rec.attempts}× · Skor terbaik ${rec.bestScore}% (syarat paham ≥ ${GRAMMAR_PASS_PCT}%)` : `Uji pemahaman pola ini dengan 4 soal cepat (syarat paham ≥ ${GRAMMAR_PASS_PCT}%)`}
          </span>
          <button type="button" class="g-drill-launch-btn ${rec.passed ? "passed-outline" : ""}" onclick="startGrammarMiniDrill(${babNum}, ${idx})">
            ${rec.passed ? "Latih Ulang Pola Ini" : "Mulai Mini-Drill (4 Soal)"}
          </button>
        </div>
      </div>
    `}).join("")}
  `;
}

// ==================== LIST / GLOSSARY MODE (Chunked for 2005-word 60fps perf) ====================
let _vocabListLimit = 120;
let _vocabListLastKey = "";

function renderVocabList(keepLimit = false) {
  const searchEl = document.getElementById("listSearch");
  const q = searchEl ? searchEl.value.trim().toLowerCase() : "";
  const curKey = `${state.deck}::${q}`;
  if (!keepLimit && curKey !== _vocabListLastKey) {
    _vocabListLimit = 120;
    _vocabListLastKey = curKey;
  }
  const words = getBaseWords().filter(w =>
    !q || w.kr.toLowerCase().includes(q) || w.rom.toLowerCase().includes(q) || w.arti.toLowerCase().includes(q)
  );
  const tbody = document.getElementById("vocabTbody");
  if (!tbody) return;
  if (words.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:28px;color:var(--text-muted)">Kosakata tidak ditemukan.</td></tr>`;
    return;
  }

  const visible = words.slice(0, _vocabListLimit);
  const rowsHtml = visible.map(w => {
    const st = state.progress[w.id];
    const spCls = st === "known" ? "sp-known" : st === "hard" ? "sp-hard" : st === "again" ? "sp-again" : "sp-none";
    const spTxt = st === "known" ? "✓ Hafal" : st === "hard" ? "~ Ragu" : st === "again" ? "✕ Belum" : "Baru";
    const star = state.starred[w.id];
    const note = state.notes[w.id];
    const km = getK3SignMetaForWord(w);
    return `
      <tr>
        <td style="color:var(--text-muted);font-weight:700">${typeof state.deck === 'string' ? `B${w.bab}.${w.no}` : w.no}</td>
        <td class="td-kr">
          ${km ? `<span style="width:26px;height:26px;display:inline-flex;vertical-align:middle;margin-right:6px;">${renderK3SignSvg(km)}</span>` : ""}<span class="${state.hideKr ? 'masked' : ''}" onclick="this.classList.toggle('revealed')">${escapeHtml(w.kr)}</span>
          <button class="audio-chip" style="padding:3px 6px;margin-left:4px;" onclick="speakById('${w.id}', 1.0, this)" title="Dengar">${UI_ICONS.volume}</button>
        </td>
        <td class="td-rom"><span class="${state.hideRom ? 'masked' : ''}" onclick="this.classList.toggle('revealed')">${escapeHtml(w.rom)}</span></td>
        <td>
          <span class="${state.hideArti ? 'masked' : ''}" onclick="this.classList.toggle('revealed')">${escapeHtml(w.arti)}</span>
          ${note ? `<div class="ico-inline" style="font-size:11.5px;color:var(--purple);margin-top:2px;">${UI_ICONS.note} ${escapeHtml(note)}</div>` : ""}
        </td>
        <td><button class="status-pill ${spCls}" onclick="cycleWordStatus('${w.id}')">${spTxt}</button></td>
        <td><button class="icon-btn ${star ? 'starred' : ''}" style="width:30px;height:30px;font-size:14px" onclick="toggleWordStar('${w.id}')">${star ? '★' : '☆'}</button></td>
      </tr>
    `;
  }).join("");

  const remaining = words.length - visible.length;
  const loadMoreRow = remaining > 0
    ? `<tr><td colspan="6" style="text-align:center;padding:16px;"><button class="ctrl-btn" onclick="loadMoreVocabList()">Tampilkan ${Math.min(120, remaining)} kata berikutnya (tersisa ${remaining})</button></td></tr>`
    : "";
  tbody.innerHTML = rowsHtml + loadMoreRow;
}

window.loadMoreVocabList = function() {
  _vocabListLimit += 120;
  renderVocabList(true);
};

window.cycleWordStatus = function(id) {
  const order = [undefined, "known", "hard", "again"];
  const cur = state.progress[id];
  const wasKnownList = cur === "known";
  const next = order[(order.indexOf(cur) + 1) % order.length];
  if (next) {
    state.progress[id] = next;
    state.srs[id] = { level: next === "known" ? 1 : 0, nextDue: todayStr(next === "again" ? 0 : 1) };
  } else {
    delete state.progress[id];
    delete state.srs[id];
  }
  recordDailyNewWord(id, next === "known", wasKnownList);
  logScheduleWord(id, next, cur);
  saveState(); renderSidebar(); renderHeader(); renderVocabList(true);
};

window.toggleWordStar = function(id) {
  if (state.starred[id]) delete state.starred[id];
  else state.starred[id] = true;
  saveState(); renderSidebar(); renderHeader(); renderVocabList(true);
};

// ==================== POMODORO TIMER & BREAK LOCK-SCREEN ====================
function formatMMSS(sec) {
  const s = Math.max(0, sec);
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

function showBreakLockOverlay() {
  const ov = document.getElementById("breakLockOverlay");
  if (!ov) return;
  const tipEl = document.getElementById("breakLockTipText");
  if (tipEl && !ov.classList.contains("open")) {
    tipEl.textContent = BREAK_REST_TIPS[Math.floor(Math.random() * BREAK_REST_TIPS.length)];
  }
  const tModal = document.getElementById("timerModal");
  if (tModal) tModal.classList.remove("open");
  ov.classList.add("open");
  document.body.classList.add("break-lock-active");
  updateBreakLockUI();
}

function hideBreakLockOverlay() {
  cancelBreakHoldSkip();
  const ov = document.getElementById("breakLockOverlay");
  if (ov) ov.classList.remove("open");
  document.body.classList.remove("break-lock-active");
}

function updateBreakLockUI() {
  const cd = document.getElementById("breakLockCountdown");
  const st = document.getElementById("breakLockStatusText");
  const pBtn = document.getElementById("breakLockPauseBtn");
  if (cd) cd.textContent = formatMMSS(timerSeconds);
  if (st) {
    st.textContent = timerInterval
      ? "Timer jeda sedang berjalan · Istirahatkan mata sejenak"
      : "Timer jeda dijeda · Tekan Lanjutkan atau tahan 2d untuk buka kunci";
  }
  if (pBtn) {
    pBtn.innerHTML = timerInterval
      ? (UI_ICONS.pause + "<span>Jeda Timer</span>")
      : (UI_ICONS.play + "<span>Lanjutkan</span>");
  }
}

function startBreakPhaseWithLock(customBreakMin) {
  if (customBreakMin) timerBreakMin = clampInt(customBreakMin, 1, 60, timerBreakMin);
  clearInterval(timerInterval);
  timerInterval = null;
  timerIsBreak = true;
  timerSeconds = timerBreakMin * 60;
  playBeep();
  toggleTimer();
  if (timerLockOnBreak) showBreakLockOverlay();
  showToast(`Sesi fokus selesai! Masuk fase jeda ${timerBreakMin} menit.`);
}

function skipBreakAndUnlock() {
  clearInterval(timerInterval);
  timerInterval = null;
  timerEndAt = 0;
  syncScreenWakeLock();
  timerIsBreak = false;
  timerSeconds = timerFocusMin * 60;
  hideBreakLockOverlay();
  updateTimerUI();
  showToast("Jeda dilewati · Layar dibuka kembali.");
}

function cancelBreakHoldSkip() {
  if (breakHoldTimerId) {
    clearInterval(breakHoldTimerId);
    breakHoldTimerId = null;
  }
  const fill = document.getElementById("breakHoldFill");
  if (fill) fill.style.transform = "scaleX(0)";
  const lbl = document.getElementById("breakHoldLabel");
  if (lbl) lbl.textContent = "Tahan 2d · Lewati Jeda";
}

function beginBreakHoldSkip() {
  cancelBreakHoldSkip();
  breakHoldStart = Date.now();
  const HOLD_MS = 2000;
  breakHoldTimerId = setInterval(() => {
    const elapsed = Date.now() - breakHoldStart;
    const ratio = Math.max(0, Math.min(1, elapsed / HOLD_MS));
    const fill = document.getElementById("breakHoldFill");
    const lbl = document.getElementById("breakHoldLabel");
    if (fill) fill.style.transform = `scaleX(${ratio.toFixed(3)})`;
    if (lbl) lbl.textContent = `Membuka... ${Math.max(1, Math.ceil((HOLD_MS - elapsed) / 1000))}d`;
    if (elapsed >= HOLD_MS) {
      skipBreakAndUnlock();
    }
  }, 50);
}

function updateTimerUI() {
  const txt = formatMMSS(timerSeconds);
  const lbl = document.getElementById("timerLabel");
  const modDisp = document.getElementById("timerModalDisplay");
  const phaseEl = document.getElementById("timerPhaseText");
  const spBtn = document.getElementById("timerStartPause");
  if (lbl) lbl.textContent = txt;
  if (modDisp) modDisp.textContent = txt;
  if (phaseEl) phaseEl.textContent = timerIsBreak ? "WAKTU JEDA · ISTIRAHAT" : "SESI FOKUS BELAJAR";
  if (spBtn) spBtn.innerHTML = timerInterval ? (UI_ICONS.pause + "<span>Jeda Timer</span>") : (UI_ICONS.play + "<span>Mulai</span>");
  const pill = document.getElementById("timerPill");
  if (pill) {
    pill.classList.remove("active-timer", "break-timer");
    if (timerInterval) pill.classList.add(timerIsBreak ? "break-timer" : "active-timer");
  }
  if (timerIsBreak && timerLockOnBreak && (timerInterval || document.body.classList.contains("break-lock-active"))) {
    updateBreakLockUI();
  } else if (!timerIsBreak && document.body.classList.contains("break-lock-active")) {
    hideBreakLockOverlay();
  }
}

function syncPomodoroFromClock() {
  if (!timerInterval || !timerEndAt) return;
  const rem = Math.max(0, Math.ceil((timerEndAt - Date.now()) / 1000));
  if (rem > 0) {
    if (rem !== timerSeconds) {
      timerSeconds = rem;
      updateTimerUI();
    }
  } else {
    playBeep();
    if (!timerIsBreak) {
      timerIsBreak = true;
      timerSeconds = timerBreakMin * 60;
      timerEndAt = Date.now() + timerSeconds * 1000;
      showToast(`Sesi fokus selesai! Istirahat ${timerBreakMin} menit.`);
      if (timerLockOnBreak) showBreakLockOverlay();
      updateTimerUI();
    } else {
      timerIsBreak = false;
      timerSeconds = timerFocusMin * 60;
      clearInterval(timerInterval);
      timerInterval = null;
      timerEndAt = 0;
      hideBreakLockOverlay();
      syncScreenWakeLock();
      updateTimerUI();
      showToast("Waktu jeda selesai! Siap fokus belajar lagi.");
    }
  }
}

function toggleTimer() {
  if (timerInterval) {
    syncPomodoroFromClock();
    clearInterval(timerInterval);
    timerInterval = null;
    timerEndAt = 0;
  } else {
    if (timerIsBreak && timerLockOnBreak) {
      showBreakLockOverlay();
    }
    timerEndAt = Date.now() + Math.max(1, timerSeconds) * 1000;
    timerInterval = setInterval(syncPomodoroFromClock, 400);
  }
  syncScreenWakeLock();
  updateTimerUI();
}


// ==================== CHAPTER LOCK & COMPREHENSIVE EXAM ENGINE ====================
const EXAM_PASS_PCT = 80;

const LOCK_SVG_SM = '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>';
const CHECK_SVG_SM = '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';

function isChapterUnlocked(babNum) {
  const n = Number(babNum);
  if (!n || n <= 1) return true;
  if (state.flexUnlock) return true;
  return Boolean(state.examsPassed && state.examsPassed[String(n - 1)] && state.examsPassed[String(n - 1)].passed);
}

function isChapterPassed(babNum) {
  return Boolean(state.examsPassed && state.examsPassed[String(babNum)] && state.examsPassed[String(babNum)].passed);
}

function getChapterBestScore(babNum) {
  const rec = state.examsPassed && state.examsPassed[String(babNum)];
  return rec ? (rec.bestScore || 0) : 0;
}

function getHighestUnlockedBab() {
  let highest = 1;
  for (let i = 1; i <= CHAPTERS.length; i++) {
    if (isChapterUnlocked(i)) highest = i;
    else break;
  }
  return highest;
}

function getPassedChapterCount() {
  let cnt = 0;
  for (let i = 1; i <= CHAPTERS.length; i++) {
    if (isChapterPassed(i)) cnt++;
  }
  return cnt;
}

function getUnlockedWords() {
  return ALL_WORDS.filter(w => isChapterUnlocked(w.bab));
}

async function promptLockedChapter(targetBab) {
  const reqBab = targetBab - 1;
  const reqCh = CHAPTERS.find(c => c.bab === reqBab);
  const ok = await askConfirm(
    `Bab ${targetBab} masih terkunci. Selesaikan dan lulus Ujian Bab ${reqBab} (${reqCh ? reqCh.title : ""}) dengan skor minimal ${EXAM_PASS_PCT}% untuk membuka Bab ${targetBab}.`,
    `Bab ${targetBab} Terkunci`,
    `Buka Ujian Bab ${reqBab}`,
    false
  );
  if (ok) {
    if (!isChapterUnlocked(reqBab)) {
      const h = getHighestUnlockedBab();
      selectDeck(h, true);
      switchMode("exam", true);
      showToast(`Selesaikan dulu Ujian Bab ${h} secara berurutan.`);
    } else {
      selectDeck(reqBab, true);
      switchMode("exam", true);
    }
  }
}

let examSession = null;

function shuffleArr(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickDistractors(pool, excludeFn, count) {
  const seenKr = new Set();
  const seenArti = new Set();
  const unique = [];
  for (const x of shuffleArr(pool)) {
    if (excludeFn(x)) continue;
    const krKey = (x.kr || "").trim().toLowerCase();
    const artiKey = (x.arti || "").trim().toLowerCase();
    if ((krKey && seenKr.has(krKey)) || (artiKey && seenArti.has(artiKey))) continue;
    if (krKey) seenKr.add(krKey);
    if (artiKey) seenArti.add(artiKey);
    unique.push(x);
    if (unique.length >= count) break;
  }
  return unique;
}

function normalizeExamInput(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/[.,!?~·()[\]{}"'`\-/]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function buildChapterExamQuestions(babNum) {
  const ch = CHAPTERS.find(c => c.bab === babNum);
  if (!ch) return [];
  const words = [...ch.words];
  const questions = [];

  // BAGIAN 1: SEMUA KOSAKATA BAB (100% kata diuji, 50% KR->ID & 50% ID->KR)
  const shuffledWords = shuffleArr(words);
  shuffledWords.forEach((w, idx) => {
    const askKrToId = idx % 2 === 0;
    const distWords = pickDistractors(
      words.length >= 4 ? words : ALL_WORDS,
      d => d.id === w.id || d.arti === w.arti || d.kr === w.kr,
      3
    );
    if (askKrToId) {
      const opts = shuffleArr([w, ...distWords]).map(o => ({
        label: o.arti,
        sub: "",
        isCorrect: o.id === w.id
      }));
      questions.push({
        sec: "vocab",
        secLabel: "Bagian 1/5 · Semua Kosakata (KR → ID)",
        type: "mcq",
        promptLabel: "Pilih arti bahasa Indonesia yang tepat:",
        promptMain: w.kr,
        promptSub: "",
        promptIsKr: true,
        audioText: w.kr,
        options: opts,
        correctDisplay: `${w.kr} (${w.rom}) = ${w.arti}`
      });
    } else {
      const opts = shuffleArr([w, ...distWords]).map(o => ({
        label: o.kr,
        sub: o.rom,
        isCorrect: o.id === w.id,
        isKr: true
      }));
      questions.push({
        sec: "vocab",
        secLabel: "Bagian 1/5 · Semua Kosakata (ID → KR)",
        type: "mcq",
        promptLabel: "Pilih penyebutan bahasa Korea yang tepat:",
        promptMain: w.arti,
        promptSub: "",
        promptIsKr: false,
        audioText: "",
        revealAudioText: w.kr,
        options: opts,
        correctDisplay: `${w.arti} = ${w.kr} (${w.rom})`
      });
    }
  });

  // BAGIAN 2: LISTENING / AUDIO (5 soal)
  const listenWords = shuffleArr(words).slice(0, Math.min(5, words.length));
  listenWords.forEach(w => {
    const distWords = pickDistractors(words, d => d.id === w.id || d.arti === w.arti, 3);
    const opts = shuffleArr([w, ...distWords]).map(o => ({
      label: o.arti,
      sub: `${o.kr} · ${o.rom}`,
      isCorrect: o.id === w.id
    }));
    questions.push({
      sec: "listening",
      secLabel: "Bagian 2/5 · Listening (듣기)",
      type: "listening",
      promptLabel: "Dengarkan pengucapan bahasa Korea, lalu pilih jawaban yang tepat:",
      audioText: w.kr,
      options: opts,
      correctDisplay: `${w.kr} (${w.rom}) = ${w.arti}`
    });
  });

  // BAGIAN 3: MENULIS / KETIK HANGUL ATAU CARA BACA (5 soal)
  const writeWords = shuffleArr(words).slice(0, Math.min(5, words.length));
  writeWords.forEach(w => {
    questions.push({
      sec: "writing",
      secLabel: "Bagian 3/5 · Menulis Korea (쓰기)",
      type: "typing",
      promptLabel: "Ketik bahasa Korea (Hangeul atau cara baca) untuk arti berikut:",
      promptMain: w.arti,
      expectedKr: w.kr,
      expectedRom: w.rom,
      audioText: w.kr,
      correctDisplay: `${w.kr} (${w.rom}) = ${w.arti}`
    });
  });

  // BAGIAN 4: TATA BAHASA BAB INI (5-6 soal penerapan pola aktif: 빈칸, jebakan benar/salah, konjugasi)
  const gObj = GRAMMAR[String(babNum)];
  if (gObj && Array.isArray(gObj.items) && gObj.items.length) {
    const perPattern = gObj.items.length >= 2 ? 3 : 5;
    const grammarPool = [];
    gObj.items.forEach((it, idx) => {
      const qs = buildGrammarPatternQuestions(babNum, idx, perPattern);
      qs.forEach(gq => {
        grammarPool.push({
          sec: "grammar",
          secLabel: "Bagian 4/5 · Tata Bahasa Bab Ini (문법)",
          type: "mcq",
          grammarKey: gq.grammarKey,
          grammarTitle: gq.grammarTitle,
          explanation: gq.explanation,
          promptLabel: `[${gq.kindLabel}] ${gq.promptLabel}`,
          promptMain: gq.promptMain,
          promptSub: gq.promptSub || "",
          promptIsKr: !!gq.promptIsKr,
          audioText: gq.audioText || "",
          revealAudioText: gq.revealAudioText || "",
          options: gq.options,
          correctDisplay: gq.correctDisplay
        });
      });
    });
    // Ensure 5-6 active grammar questions
    grammarPool.slice(0, 6).forEach(q => questions.push(q));
  }

  // BAGIAN 5: PEMAHAMAN KALIMAT & KONTEKS (4 soal dari SENTENCES[babNum])
  const sList = SENTENCES[String(babNum)] || [];
  const otherSentences = [];
  Object.keys(SENTENCES).forEach(k => {
    if (Number(k) !== babNum) (SENTENCES[k] || []).forEach(s => otherSentences.push(s));
  });
  const chosenSents = shuffleArr(sList).slice(0, Math.min(4, sList.length));
  chosenSents.forEach((s, idx) => {
    // Alternate between fill-in-the-blank (if a vocab chunk matches) and sentence comprehension
    let madeCloze = false;
    if (idx % 2 === 1 && s.vocab && s.vocab.length) {
      const targetKr = s.vocab.find(v => s.kr.includes(v) && v.length >= 2);
      if (targetKr) {
        const blanked = s.kr.replace(targetKr, "( ________ )");
        const distW = pickDistractors(words, d => d.kr === targetKr, 3);
        if (distW.length === 3) {
          const opts = shuffleArr([
            { label: targetKr, sub: "", isCorrect: true, isKr: true },
            ...distW.map(d => ({ label: d.kr, sub: "", isCorrect: false, isKr: true }))
          ]);
          questions.push({
            sec: "reading",
            secLabel: "Bagian 5/5 · Kalimat & Konteks (읽기)",
            type: "mcq",
            promptLabel: "Lengkapi bagian kosong pada kalimat sesuai artinya:",
            promptMain: blanked,
            promptSub: `Arti: ${s.arti}`,
            promptIsKr: true,
            revealAudioText: s.kr,
            options: opts,
            correctDisplay: `${s.kr} (${s.arti})`
          });
          madeCloze = true;
        }
      }
    }
    if (!madeCloze) {
      const distS = shuffleArr([...sList.filter(x => x.kr !== s.kr), ...otherSentences]).slice(0, 3);
      const opts = shuffleArr([
        { label: s.arti, sub: "", isCorrect: true },
        ...distS.map(d => ({ label: d.arti, sub: "", isCorrect: false }))
      ]);
      questions.push({
        sec: "reading",
        secLabel: "Bagian 5/5 · Kalimat & Konteks (읽기)",
        type: "mcq",
        promptLabel: "Pilih terjemahan yang paling tepat untuk kalimat berikut:",
        promptMain: s.kr,
        promptSub: s.rom,
        promptIsKr: true,
        audioText: s.kr,
        options: opts,
        correctDisplay: `${s.kr} = ${s.arti}`
      });
    }
  });

  return questions;
}

function getActiveExamBab() {
  if (typeof state.deck === "number" && isChapterUnlocked(state.deck)) return state.deck;
  return getHighestUnlockedBab();
}

function renderExamLobby() {
  const container = document.getElementById("examContainer");
  if (!container) return;
  const babNum = getActiveExamBab();
  const ch = CHAPTERS.find(c => c.bab === babNum);
  const nextCh = CHAPTERS.find(c => c.bab === babNum + 1);
  const passed = isChapterPassed(babNum);
  const best = getChapterBestScore(babNum);
  const wordCount = ch ? ch.words.length : 0;
  const gItemsLen = (GRAMMAR[String(babNum)] && GRAMMAR[String(babNum)].items) ? GRAMMAR[String(babNum)].items.length : 0;
  const gCount = gItemsLen >= 2 ? 6 : (gItemsLen === 1 ? 5 : 0);
  const sCount = Math.min(4, (SENTENCES[String(babNum)] || []).length);
  const totalEst = wordCount + Math.min(5, wordCount) + Math.min(5, wordCount) + gCount + sCount;
  const gStatus = getChapterGrammarStatus(babNum);
  const examLockedByGrammar = !gStatus.allPassed && !state.flexUnlock;

  container.innerHTML = `
    <div class="exam-lobby-card">
      <div class="exam-lobby-head">
        <div>
          <span class="ch-tag">UJIAN KELULUSAN BAB ${babNum}</span>
          <h3 style="margin:6px 0 4px;font-size:20px;">Ujian Komprehensif Bab ${babNum}: ${escapeHtml(ch.title)}</h3>
          <p style="font-size:13.5px;color:var(--text-muted);line-height:1.55;">
            Menguji <strong>seluruh materi Bab ${babNum}</strong> (100% kosakata, audio listening, menulis Korea, tata bahasa, dan pemahaman kalimat).
            ${nextCh ? `Skor minimal <strong>${EXAM_PASS_PCT}%</strong> untuk membuka <strong>Bab ${nextCh.bab}: ${escapeHtml(nextCh.title)}</strong>.` : `Skor minimal <strong>${EXAM_PASS_PCT}%</strong> untuk menuntaskan seluruh Jilid 1!`}
          </p>
        </div>
        <span class="exam-status-pill ${passed ? "passed" : ""}">
          ${passed ? `${CHECK_SVG_SM} Lulus · Terbaik ${best}%` : `${LOCK_SVG_SM} Belum Lulus`}
        </span>
      </div>

      <div class="exam-blueprint-grid">
        <div class="exam-bp-item">
          <div class="exam-bp-num">Bagian 1 · ${wordCount} Soal</div>
          <div class="exam-bp-title">Semua Kosakata Bab</div>
          <div class="exam-bp-desc">100% kosakata Bab ${babNum} diuji bolak-balik (KR → ID &amp; ID → KR).</div>
        </div>
        <div class="exam-bp-item">
          <div class="exam-bp-num">Bagian 2 · 5 Soal</div>
          <div class="exam-bp-title">Listening (듣기)</div>
          <div class="exam-bp-desc">Dengarkan audio Korea lalu pilih arti &amp; Hangeul yang benar.</div>
        </div>
        <div class="exam-bp-item">
          <div class="exam-bp-num">Bagian 3 · 5 Soal</div>
          <div class="exam-bp-title">Menulis (쓰기)</div>
          <div class="exam-bp-desc">Ketik Hangeul atau romanisasi dari kosakata Bab ${babNum}.</div>
        </div>
        <div class="exam-bp-item">
          <div class="exam-bp-num">Bagian 4 · ${gCount} Soal (Wajib ≥ ${GRAMMAR_PASS_PCT}%)</div>
          <div class="exam-bp-title">Tata Bahasa Bab Ini (문법)</div>
          <div class="exam-bp-desc">Isi bagian kosong (빈칸), deteksi jebakan benar/salah, dan penerapan rumus Bab ${babNum}.</div>
        </div>
        <div class="exam-bp-item">
          <div class="exam-bp-num">Bagian 5 · ${sCount} Soal</div>
          <div class="exam-bp-title">Kalimat &amp; Konteks (읽기)</div>
          <div class="exam-bp-desc">Terjemahan kalimat utuh &amp; melengkapi kalimat rumpang Bab ${babNum}.</div>
        </div>
      </div>

      <div class="exam-grammar-gate-box ${gStatus.allPassed ? "ready" : "locked"}">
        <div>
          <strong style="color:${gStatus.allPassed ? "var(--green)" : "var(--amber)"};">
            ${gStatus.allPassed
              ? `✓ Kesiapan Tata Bahasa: ${gStatus.passedCount}/${gStatus.total} pola sudah dipahami`
              : `Tata Bahasa: ${gStatus.passedCount}/${gStatus.total} pola sudah dilatih`}
          </strong>
          <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">
            ${gStatus.allPassed
              ? `Semua pola Tata Bahasa Bab ${babNum} siap diuji. Syarat lulus Ujian Bab: Skor Total ≥ ${EXAM_PASS_PCT}% DAN Seksi Tata Bahasa ≥ ${GRAMMAR_PASS_PCT}%.`
              : (state.flexUnlock
                ? `Mode "Buka Kunci Bab Fleksibel" aktif, namun kelulusan Ujian Bab tetap mewajibkan Skor Tata Bahasa ≥ ${GRAMMAR_PASS_PCT}%.`
                : `Selesaikan Mini-Drill semua pola Tata Bahasa Bab ${babNum} dulu agar tombol Ujian Bab terbuka.`)}
          </div>
        </div>
        ${!gStatus.allPassed ? `<button type="button" class="ctrl-btn" onclick="openGrammarForBab(${babNum})">Latih Tata Bahasa Bab ${babNum} →</button>` : ""}
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding-top:10px;border-top:1px solid var(--border);">
        <div style="font-size:13px;color:var(--text-muted);">
          Total: <strong>${totalEst} soal</strong> · Syarat Lulus: <strong>Total ≥ ${EXAM_PASS_PCT}% &amp; Tata Bahasa ≥ ${GRAMMAR_PASS_PCT}%</strong>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${passed && nextCh ? `<button class="nav-btn" onclick="selectDeck(${nextCh.bab})">Lanjut ke Bab ${nextCh.bab} →</button>` : ""}
          <button class="nav-btn flip-main" id="startChapterExamBtn" ${examLockedByGrammar ? "disabled" : ""} onclick="startChapterExam(${babNum})">
            ${examLockedByGrammar ? `${LOCK_SVG_SM} Mulai Ujian Bab ${babNum}` : (passed ? `Ulangi Ujian Bab ${babNum}` : `Mulai Ujian Bab ${babNum}`)}
          </button>
        </div>
      </div>
      ${examLockedByGrammar ? `
        <div class="exam-lock-note">
          <span>Selesaikan Mini-Drill Tata Bahasa bab ini dulu: <strong>${gStatus.passedCount}/${gStatus.total} pola</strong></span>
          <button type="button" class="g-drill-launch-btn" onclick="openGrammarForBab(${babNum})">Buka Tab Tata Bahasa →</button>
        </div>
      ` : ""}
    </div>
  `;
}

function startChapterExam(babNum) {
  const gCheck = getChapterGrammarStatus(babNum);
  if (!gCheck.allPassed && !state.flexUnlock) {
    showToast(`Selesaikan Mini-Drill Tata Bahasa Bab ${babNum} dulu (${gCheck.passedCount}/${gCheck.total} pola).`);
    renderExamLobby();
    return;
  }
  stopAutoPlay();
  stopSentencePlayAll();
  stopAllAudio();
  const qs = buildChapterExamQuestions(babNum);
  if (!qs.length) {
    showToast("Data ujian bab ini tidak tersedia.");
    return;
  }
  examSession = {
    bab: babNum,
    questions: qs,
    idx: 0,
    correct: 0,
    answered: false,
    secStats: {
      vocab: { label: "Semua Kosakata", ok: 0, total: 0 },
      listening: { label: "Listening (듣기)", ok: 0, total: 0 },
      writing: { label: "Menulis (쓰기)", ok: 0, total: 0 },
      grammar: { label: "Tata Bahasa (문법)", ok: 0, total: 0 },
      reading: { label: "Kalimat (읽기)", ok: 0, total: 0 }
    },
    missed: []
  };
  qs.forEach(q => {
    if (examSession.secStats[q.sec]) examSession.secStats[q.sec].total++;
  });
  renderExamQuestion();
}
window.startChapterExam = startChapterExam;

function renderExamQuestion() {
  const container = document.getElementById("examContainer");
  if (!examSession) { renderExamLobby(); return; }
  if (examSession.idx >= examSession.questions.length) {
    finishChapterExam();
    return;
  }

  const q = examSession.questions[examSession.idx];
  const total = examSession.questions.length;
  const pct = Math.round((examSession.idx / total) * 100);
  examSession.answered = false;

  let bodyHtml = "";
  if (q.type === "listening") {
    bodyHtml = `
      <div class="exam-audio-box">
        <div style="font-size:13px;color:var(--text-muted);font-weight:600;">${escapeHtml(q.promptLabel)}</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
          <button class="exam-audio-big-btn" id="examPlayAudioBtn">${UI_ICONS.volume} Putar Audio Korea</button>
          <button class="ctrl-btn" id="examSlowAudioBtn">${UI_ICONS.slow} Pelan (0.75x)</button>
        </div>
      </div>
      <div class="quiz-options" id="examOpts">
        ${q.options.map((o, i) => `
          <button class="quiz-opt" data-idx="${i}">
            <div style="font-weight:700;">${escapeHtml(o.label)}</div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;font-family:var(--font-kr);">${escapeHtml(o.sub)}</div>
          </button>
        `).join("")}
      </div>
    `;
  } else if (q.type === "typing") {
    const sylCount = q.expectedKr.replace(/\s+/g, "").length;
    bodyHtml = `
      <div style="margin:12px 0;">
        <div style="font-size:13px;color:var(--text-muted);margin-bottom:6px;">${escapeHtml(q.promptLabel)}</div>
        <div style="font-size:clamp(1.2rem,3vw,1.65rem);font-weight:800;line-height:1.35;">${escapeHtml(q.promptMain)}</div>
        <div style="font-size:12px;color:var(--text-muted);margin-top:6px;">Petunjuk: ${sylCount} karakter Hangeul (boleh ketik Hangeul atau cara baca/romanisasi)</div>
      </div>
      <div class="exam-type-wrap">
        <input type="text" class="exam-type-input" id="examTypeInput" placeholder="Ketik Hangeul atau romanisasi..." autocomplete="off" />
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="nav-btn flip-main" id="examTypeSubmitBtn">Periksa Jawaban</button>
          <button class="ctrl-btn" id="examTypeHintBtn">${UI_ICONS.lightbulb} Bantuan Awalan</button>
        </div>
      </div>
    `;
  } else {
    bodyHtml = `
      <div style="margin:10px 0 16px;">
        <div style="font-size:13px;color:var(--text-muted);margin-bottom:6px;">${escapeHtml(q.promptLabel)}</div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <div style="font-family:${q.promptIsKr ? "var(--font-kr)" : "var(--font-sans)"};font-size:${q.promptIsKr ? "clamp(1.35rem,3.6vw,2rem)" : "clamp(1.08rem,2.6vw,1.35rem)"};font-weight:800;line-height:1.4;">${escapeHtml(q.promptMain)}</div>
          ${q.audioText ? `<button class="audio-chip" id="examInlineAudioBtn">${UI_ICONS.volume} Dengar</button>` : ""}
        </div>
        ${q.promptSub ? `<div style="font-size:13px;color:var(--text-muted);margin-top:6px;">${escapeHtml(q.promptSub)}</div>` : ""}
      </div>
      <div class="quiz-options" id="examOpts">
        ${q.options.map((o, i) => `
          <button class="quiz-opt" data-idx="${i}">
            <div style="font-family:${o.isKr ? "var(--font-kr)" : "var(--font-sans)"};font-weight:700;font-size:${o.isKr ? "17px" : "14.5px"};">${escapeHtml(o.label)}</div>
            ${o.sub ? `<div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${escapeHtml(o.sub)}</div>` : ""}
          </button>
        `).join("")}
      </div>
    `;
  }

  container.innerHTML = `
    <div class="exam-q-card">
      <div class="exam-meta-bar">
        <span class="exam-sec-badge">${escapeHtml(q.secLabel)}</span>
        <div style="display:flex;align-items:center;gap:10px;">
          <span style="font-size:13px;font-weight:700;color:var(--text-muted);">Soal ${examSession.idx + 1} / ${total} · Benar ${examSession.correct}</span>
          <button class="ctrl-btn" id="examAbortBtn" style="padding:5px 10px;font-size:12px;">Keluar</button>
        </div>
      </div>
      <div class="progress-bar" style="margin-bottom:16px;"><div class="progress-fill" style="width:${pct}%"></div></div>
      ${bodyHtml}
      <div id="examFeedback"></div>
      <div id="examNextWrap" style="display:none;margin-top:14px;text-align:right;">
        <button class="nav-btn flip-main" id="examNextBtn">
          ${examSession.idx + 1 < total ? "Soal Berikutnya →" : "Lihat Hasil Ujian →"}
        </button>
      </div>
    </div>
  `;

  document.getElementById("examAbortBtn").onclick = async () => {
    if (await askConfirm("Keluar dari Ujian Bab ini? Progres soal saat ini tidak akan disimpan.", "Keluar Ujian", "Ya, Keluar", true)) {
      stopAllAudio();
      examSession = null;
      renderExamLobby();
    }
  };

  if (q.type === "listening") {
    const playBtn = document.getElementById("examPlayAudioBtn");
    const slowBtn = document.getElementById("examSlowAudioBtn");
    playBtn.onclick = () => speakKorean(q.audioText, 1.0, playBtn);
    slowBtn.onclick = () => speakKorean(q.audioText, 0.75, slowBtn);
    setTimeout(() => speakKorean(q.audioText, 1.0, playBtn), 180);
  } else if (q.audioText && document.getElementById("examInlineAudioBtn")) {
    const ab = document.getElementById("examInlineAudioBtn");
    ab.onclick = () => speakKorean(q.audioText, 1.0, ab);
  }

  if (q.type === "typing") {
    const inp = document.getElementById("examTypeInput");
    const subBtn = document.getElementById("examTypeSubmitBtn");
    const hintBtn = document.getElementById("examTypeHintBtn");
    let hintStep = 0;
    hintBtn.onclick = () => {
      hintStep++;
      const revealKr = q.expectedKr.slice(0, Math.min(hintStep, q.expectedKr.length));
      const revealRom = q.expectedRom.slice(0, Math.min(hintStep * 2, q.expectedRom.length));
      showToast(`Awalan: ${revealKr}... (${revealRom}...)`);
      inp.focus();
    };
    const checkTyped = () => {
      if (examSession.answered) return;
      const val = normalizeExamInput(inp.value);
      if (!val) { inp.focus(); return; }
      const okKr = normalizeExamInput(q.expectedKr);
      const okRom = normalizeExamInput(q.expectedRom);
      const isOk = val === okKr || val === okRom;
      submitExamAnswer(isOk, inp.value.trim(), q);
      inp.disabled = true;
      subBtn.disabled = true;
      hintBtn.disabled = true;
    };
    subBtn.onclick = checkTyped;
    inp.onkeydown = (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        if (!examSession.answered) checkTyped();
        else advanceExamQuestion();
      }
    };
    setTimeout(() => inp.focus(), 80);
  } else {
    document.querySelectorAll("#examOpts .quiz-opt").forEach(btn => {
      btn.onclick = () => {
        if (examSession.answered) return;
        const chosenIdx = Number(btn.dataset.idx);
        const chosenOpt = q.options[chosenIdx];
        document.querySelectorAll("#examOpts .quiz-opt").forEach((b, i) => {
          b.disabled = true;
          if (q.options[i].isCorrect) b.classList.add("correct");
          else if (i === chosenIdx) b.classList.add("wrong");
        });
        submitExamAnswer(chosenOpt.isCorrect, chosenOpt.label, q);
      };
    });
  }

  document.getElementById("examNextBtn").onclick = advanceExamQuestion;
}

function submitExamAnswer(isOk, userAns, q) {
  examSession.answered = true;
  if (isOk) {
    examSession.correct++;
    if (examSession.secStats[q.sec]) examSession.secStats[q.sec].ok++;
  } else {
    if (q.sec === "grammar" && q.grammarKey) {
      recordGrammarExamMiss(q.grammarKey);
    }
    examSession.missed.push({
      sec: q.sec,
      secLabel: q.secLabel,
      grammarKey: q.grammarKey || "",
      grammarTitle: q.grammarTitle || "",
      explanation: q.explanation || "",
      prompt: q.promptMain || "(Audio Listening)",
      userAns: userAns || "(kosong)",
      correctDisplay: q.correctDisplay,
      audioText: q.audioText || q.revealAudioText || q.expectedKr || ""
    });
  }
  const fb = document.getElementById("examFeedback");
  const expHtml = q.explanation ? `<div style="margin-top:4px;font-weight:500;opacity:0.95;">${escapeHtml(q.explanation)}</div>` : "";
  fb.innerHTML = isOk
    ? `<div class="exam-fb ok">✓ Benar! ${escapeHtml(q.correctDisplay)}${expHtml}</div>`
    : `<div class="exam-fb err">✕ Kurang tepat. Jawaban benar: ${escapeHtml(q.correctDisplay)}${expHtml}</div>`;
  document.getElementById("examNextWrap").style.display = "block";
}

function advanceExamQuestion() {
  if (!examSession) return;
  stopAllAudio();
  examSession.idx++;
  renderExamQuestion();
}

let _sfxAudioCtx = null;
function getSfxAudioCtx() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  if (!_sfxAudioCtx) _sfxAudioCtx = new AC();
  if (_sfxAudioCtx.state === "suspended") {
    try { _sfxAudioCtx.resume(); } catch (e) {}
  }
  return _sfxAudioCtx;
}

function playKnownChime() {
  try {
    const ctx = getSfxAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    [783.99, 1046.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.075);
      g.gain.setValueAtTime(0.0001, now + i * 0.075);
      g.gain.linearRampToValueAtTime(0.075, now + i * 0.075 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0008, now + i * 0.075 + 0.22);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + i * 0.075);
      osc.stop(now + i * 0.075 + 0.24);
    });
  } catch (e) {}
}

function playCelebrationChime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = freq;
      g.gain.setValueAtTime(0.08, ctx.currentTime + i * 0.11);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.11 + 0.35);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.11);
      osc.stop(ctx.currentTime + i * 0.11 + 0.36);
    });
  } catch (e) {}
}

function finishChapterExam() {
  const container = document.getElementById("examContainer");
  const ses = examSession;
  examSession = null;
  const total = ses.questions.length;
  const pct = total ? Math.round((ses.correct / total) * 100) : 0;
  const gSec = ses.secStats.grammar || { ok: 0, total: 0 };
  const grammarPct = gSec.total > 0 ? Math.round((gSec.ok / gSec.total) * 100) : 100;
  const totalPassed = pct >= EXAM_PASS_PCT;
  const grammarPassed = gSec.total > 0 ? (grammarPct >= GRAMMAR_PASS_PCT) : true;
  const passed = totalPassed && grammarPassed;
  const grammarGateFailed = totalPassed && !grammarPassed;
  const babNum = ses.bab;
  const nextCh = CHAPTERS.find(c => c.bab === babNum + 1);

  if (!state.examsPassed) state.examsPassed = {};
  const prev = state.examsPassed[String(babNum)] || { passed: false, bestScore: 0 };
  const newlyUnlocked = passed && !prev.passed;
  state.examsPassed[String(babNum)] = {
    passed: prev.passed || passed,
    bestScore: Math.max(prev.bestScore || 0, pct),
    lastScore: pct,
    grammarPassed: grammarPassed,
    grammarScore: grammarPct,
    passedAt: (prev.passed || passed) ? (prev.passedAt || Date.now()) : 0
  };
  recordDailyActivity();
  logScheduleExam({ kind: "bab", bab: babNum, score: pct, passed: passed });
  saveState(true);
  populateGrammarSelect();
  populateSentenceSelect();
  renderSidebar();
  renderHeader();

  if (passed) playCelebrationChime();

  const secCards = Object.values(ses.secStats).filter(s => s.total > 0).map(s => {
    const sp = Math.round((s.ok / s.total) * 100);
    return `
      <div class="exam-sec-score-card">
        <div style="font-size:12px;color:var(--text-muted);font-weight:600;">${escapeHtml(s.label)}</div>
        <div style="font-size:18px;font-weight:800;margin-top:3px;color:${sp >= EXAM_PASS_PCT ? "var(--green)" : "var(--amber)"};">${s.ok}/${s.total} (${sp}%)</div>
      </div>
    `;
  }).join("");

  const missedGrammar = ses.missed.filter(m => m.sec === "grammar");
  const missedOther = ses.missed.filter(m => m.sec !== "grammar");

  const grammarReviewHtml = missedGrammar.length ? `
    <div class="exam-grammar-review-box">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
        <h4>Rincian Kesalahan Tata Bahasa (${missedGrammar.length} soal)</h4>
        <button type="button" class="g-drill-launch-btn" onclick="openGrammarForBab(${babNum})">Buka &amp; Latih Ulang Tata Bahasa Bab Ini</button>
      </div>
      <div class="exam-review-list">
        ${missedGrammar.map(m => `
          <div class="exam-review-item">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span style="font-size:11px;font-weight:800;color:var(--primary);">${escapeHtml(m.grammarTitle || m.secLabel)}</span>
              ${m.audioText ? `<button class="audio-chip" style="padding:2px 7px;font-size:11px;" onclick="speakKorean(${JSON.stringify(m.audioText)}, 1.0, this)" title="Dengar">${UI_ICONS.volume}</button>` : ""}
            </div>
            <div style="margin-top:3px;"><strong>Soal:</strong> ${escapeHtml(m.prompt)}</div>
            <div style="color:var(--red);"><strong>Jawabanmu:</strong> ${escapeHtml(m.userAns)}</div>
            <div style="color:var(--green);"><strong>Benar:</strong> ${escapeHtml(m.correctDisplay)}</div>
            ${m.explanation ? `<div style="margin-top:4px;font-size:12.5px;color:var(--text-secondary);"><strong>Penjelasan:</strong> ${escapeHtml(m.explanation)}</div>` : ""}
          </div>
        `).join("")}
      </div>
    </div>
  ` : "";

  const missedHtml = missedOther.length ? `
    <div style="margin-top:18px;">
      <h4 style="font-size:14px;margin-bottom:6px;">Review Soal Lain yang Perlu Diulang (${missedOther.length} soal):</h4>
      <div class="exam-review-list">
        ${missedOther.map(m => `
          <div class="exam-review-item">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span style="font-size:11px;font-weight:700;color:var(--text-muted);">${escapeHtml(m.secLabel)}</span>
              ${m.audioText ? `<button class="audio-chip" style="padding:2px 7px;font-size:11px;" onclick="speakKorean(${JSON.stringify(m.audioText)}, 1.0, this)" title="Dengar">${UI_ICONS.volume}</button>` : ""}
            </div>
            <div style="margin-top:3px;"><strong>Soal:</strong> ${escapeHtml(m.prompt)}</div>
            <div style="color:var(--red);"><strong>Jawabanmu:</strong> ${escapeHtml(m.userAns)}</div>
            <div style="color:var(--green);"><strong>Benar:</strong> ${escapeHtml(m.correctDisplay)}</div>
          </div>
        `).join("")}
      </div>
    </div>
  ` : (!missedGrammar.length ? `<div class="exam-fb ok" style="margin-top:14px;">Sempurna! Tidak ada satu pun jawaban yang salah di Bab ${babNum}.</div>` : "");

  const statusPillText = passed
    ? `LULUS UJIAN BAB ${babNum}`
    : (grammarGateFailed
      ? `BELUM LULUS (Tata Bahasa Belum Tuntas)`
      : `BELUM LULUS (Total ≥ ${EXAM_PASS_PCT}% & Tata Bahasa ≥ ${GRAMMAR_PASS_PCT}%)`);

  container.innerHTML = `
    <div class="exam-res-card">
      <div style="text-align:center;padding:8px 0 14px;border-bottom:1px solid var(--border);">
        <span class="exam-status-pill ${passed ? "passed" : ""}" style="font-size:13px;padding:6px 14px;">
          ${statusPillText}
        </span>
        <div style="font-size:clamp(2.3rem,6vw,3.2rem);font-weight:900;margin:10px 0 4px;color:${passed ? "var(--green)" : (grammarGateFailed ? "var(--amber)" : "var(--red)")};">${pct}%</div>
        <div style="font-size:14px;color:var(--text-muted);">
          Skor Total: <strong>${ses.correct}/${total} (${pct}%)</strong> · Seksi Tata Bahasa: <strong style="color:${grammarPassed ? "var(--green)" : "var(--red)"};">${gSec.ok}/${gSec.total} (${grammarPct}%)</strong>
        </div>
        ${grammarGateFailed ? `
          <div class="exam-gate-fail-banner">
            <strong>Belum Lulus (Tata Bahasa Belum Tuntas):</strong> Skor total kamu sudah memenuhi KKM (${pct}%), tetapi Seksi Tata Bahasa baru <strong>${gSec.ok}/${gSec.total} (${grammarPct}%)</strong> — minimal wajib <strong>${GRAMMAR_PASS_PCT}%</strong>. ${!state.flexUnlock && nextCh ? `Kunci Bab ${nextCh.bab} belum dibuka sampai Tata Bahasa Bab ${babNum} tuntas.` : `Tuntaskan pemahaman Tata Bahasa Bab ${babNum} sebelum melanjutkan.`}
          </div>
        ` : ""}
        ${newlyUnlocked && nextCh ? `<div style="margin-top:10px;font-size:14px;font-weight:700;color:var(--primary);">${UI_ICONS.unlock} ${nextCh.bab === 31 ? "Jilid 1 Tuntas! Jilid 2 · " : ""}Bab ${nextCh.bab}: ${escapeHtml(nextCh.title)} sekarang sudah TERBUKA!</div>` : ""}
        ${passed && !nextCh ? `<div style="margin-top:10px;font-size:14px;font-weight:700;color:var(--green);">${UI_ICONS.trophy} Luar biasa! Kamu telah menuntaskan seluruh 60 Bab EPS-TOPIK Jilid 1 & 2!</div>` : ""}
      </div>

      <div class="exam-sec-scores">${secCards}</div>

      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:14px;">
        <button class="nav-btn" onclick="startChapterExam(${babNum})">Ulangi Ujian Bab ${babNum}</button>
        ${!grammarPassed ? `<button class="nav-btn flip-main" onclick="openGrammarForBab(${babNum})">Buka &amp; Latih Ulang Tata Bahasa Bab Ini</button>` : (passed && nextCh ? `<button class="nav-btn flip-main" onclick="selectDeck(${nextCh.bab});switchMode('flashcard');">Buka Bab ${nextCh.bab}: ${escapeHtml(nextCh.title)} →</button>` : `<button class="nav-btn flip-main" onclick="switchMode('flashcard')">Kembali Belajar Bab ${babNum}</button>`)}
      </div>
      ${grammarReviewHtml}
      ${missedHtml}
    </div>
  `;
}


// ==================== TRY OUT UBT EPS-TOPIK (FORMAT TERBARU 2025/2026 + UBT_EXTRA_BANK) ====================
const UBT_TARGET_SEC = 50 * 60; // 50 menit (waktu resmi UBT & target paling bagus)
const UBT_NEAR_SEC = 65 * 60;   // 65 menit (batas kuning)

let ubtSession = null;
let ubtTimerId = null;
let ubtReviewFilter = "all";
let lastUbtResult = null;

function formatUbtClock(sec) {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  const pad = n => String(n).padStart(2, "0");
  return h > 0 ? `${pad(h)}:${pad(m)}:${pad(r)}` : `${pad(m)}:${pad(r)}`;
}

function formatUbtDuration(sec) {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  if (h > 0) return `${h} jam ${m} mnt ${r} dtk`;
  if (m > 0) return `${m} mnt ${r} dtk`;
  return `${r} dtk`;
}

function getUbtTimeTier(sec) {
  if (sec <= UBT_TARGET_SEC) return { key: "ideal", label: "Paling Bagus (≤50 mnt)", cls: "ideal", color: "var(--green)" };
  if (sec <= UBT_NEAR_SEC) return { key: "near", label: "Mendekati (50–65 mnt)", cls: "warn", color: "#d97706" };
  return { key: "slow", label: "Perlu Percepatan (>65 mnt)", cls: "slow", color: "#dc2626" };
}

function stopUbtTimer() {
  if (ubtTimerId) {
    clearInterval(ubtTimerId);
    ubtTimerId = null;
  }
}

function getUbtElapsedSec() {
  if (!ubtSession) return 0;
  if (ubtSession.paused) return ubtSession.accumulatedSec;
  return ubtSession.accumulatedSec + Math.floor((Date.now() - ubtSession.resumedAt) / 1000);
}

function convertExtraBankItem(item, num) {
  const opts = item.options.slice();
  const ansText = opts[item.answer];
  let stimulus = "";
  if (item.type === "sign" && item.signMeta) {
    stimulus = renderK3SignCard(item.signMeta, false);
  } else if (item.passage) {
    stimulus = `<div class="ubt-passage-box">${escapeHtml(item.passage)}</div>`;
  }
  return {
    num,
    id: item.id,
    section: item.section,
    ubtType: item.type,
    tag: item.category,
    bab: item.bab,
    prompt: item.prompt,
    stimulus,
    audioText: item.audioScript || "",
    audioScript: item.audioScript || "",
    options: opts,
    answer: ansText,
    explain: item.explanation
  };
}

function buildUbtPaper(scope = "all") {
  // Special mode: Pure Authentic UBT_EXTRA_BANK (30 authentic questions)
  if (scope === "extra_bank") {
    const rExtra = shuffleArr(UBT_EXTRA_BANK.filter(x => x.section === "reading"));
    const lExtra = shuffleArr(UBT_EXTRA_BANK.filter(x => x.section === "listening"));
    const combined = rExtra.concat(lExtra);
    return combined.map((it, idx) => convertExtraBankItem(it, idx + 1));
  }

  let poolChapters = CHAPTERS.slice();
  if (scope === "vol1") poolChapters = CHAPTERS.filter(c => c.vol === 1);
  else if (scope === "vol2") poolChapters = CHAPTERS.filter(c => c.vol === 2);
  else if (scope === "mfg") poolChapters = CHAPTERS.filter(c => isMfgPriorityBab(c.bab));
  else if (scope === "unlocked") {
    poolChapters = CHAPTERS.filter(c => isChapterUnlocked(c.bab));
    if (poolChapters.length < 2) poolChapters = CHAPTERS.slice(0, 5);
  }

  const poolWords = poolChapters.flatMap(c => c.words);
  const poolBabs = poolChapters.map(c => c.bab);
  const poolBabSet = new Set(poolBabs);
  const poolSentences = [];
  poolBabs.forEach(b => {
    (SENTENCES[String(b)] || []).forEach(s => poolSentences.push({ ...s, bab: b }));
  });
  const poolGrammar = [];
  poolBabs.forEach(b => {
    const g = GRAMMAR[String(b)];
    if (g && g.items) {
      g.items.forEach(it => poolGrammar.push({ ...it, bab: b, chTitle: g.krTitle }));
    }
  });

  const usedWordKeys = new Set();
  const pickFreshWords = (count) => {
    const fresh = shuffleArr(poolWords.filter(w => !usedWordKeys.has(w.kr)));
    const picked = [];
    for (const w of fresh) {
      if (usedWordKeys.has(w.kr)) continue;
      usedWordKeys.add(w.kr);
      picked.push(w);
      if (picked.length >= count) break;
    }
    while (picked.length < count && poolWords.length > 0) {
      picked.push(poolWords[Math.floor(Math.random() * poolWords.length)]);
    }
    return picked;
  };

  // Pick proportional authentic UBT_EXTRA_BANK questions (target 12-14 questions: 8-9 Reading + 4-5 Listening)
  const matchingExtraR = UBT_EXTRA_BANK.filter(x => x.section === "reading" && (scope === "all" || scope === "mfg" || poolBabSet.has(x.bab)));
  const matchingExtraL = UBT_EXTRA_BANK.filter(x => x.section === "listening" && (scope === "all" || scope === "mfg" || poolBabSet.has(x.bab)));
  const extraRPool = matchingExtraR.length >= 6 ? matchingExtraR : UBT_EXTRA_BANK.filter(x => x.section === "reading");
  const extraLPool = matchingExtraL.length >= 3 ? matchingExtraL : UBT_EXTRA_BANK.filter(x => x.section === "listening");

  const pickedExtraR = shuffleArr(extraRPool).slice(0, 9);
  const pickedExtraL = shuffleArr(extraLPool).slice(0, 5);

  const readingQs = [];
  const listeningQs = [];

  // ===== BAGIAN 1: 읽기 (20 SOAL = 9 UBT_EXTRA_BANK + 11 Bab Vocab/Grammar/Cloze) =====
  // 4 Kosakata (2 KR->ID, 2 ID->KR)
  pickFreshWords(4).forEach((w, idx) => {
    const isKrToId = idx < 2;
    const dist = pickDistractors(poolWords, x => x.id === w.id || x.kr === w.kr || x.arti === w.arti, 3);
    if (isKrToId) {
      readingQs.push({
        section: "reading",
        tag: "읽기 · Kosakata (KR→ID)",
        bab: w.bab,
        prompt: "Apa arti kosakata berikut dalam bahasa Indonesia?",
        stimulus: `<div style="font-family:var(--font-kr);font-size:24px;font-weight:800;color:var(--primary);">${escapeHtml(w.kr)}</div>`,
        options: shuffleArr([w.arti, ...dist.map(d => d.arti)]),
        answer: w.arti,
        explain: `${w.kr} (${w.rom}) = ${w.arti} · Bab ${w.bab}`
      });
    } else {
      readingQs.push({
        section: "reading",
        tag: "읽기 · Kosakata (ID→KR)",
        bab: w.bab,
        prompt: "Pilih penulisan bahasa Korea yang tepat untuk arti berikut:",
        stimulus: `<div style="font-size:17px;font-weight:800;color:var(--text);">"${escapeHtml(w.arti)}"</div>`,
        options: shuffleArr([w.kr, ...dist.map(d => d.kr)]),
        answer: w.kr,
        explain: `"${w.arti}" = ${w.kr} (${w.rom}) · Bab ${w.bab}`
      });
    }
  });

  // 4 Tata Bahasa
  const allGramAll = Object.values(GRAMMAR).flatMap(g => g.items || []);
  shuffleArr(poolGrammar).slice(0, 4).forEach(g => {
    const cleanTitle = g.title.replace(/^\d+\.\s*/, "");
    const seenT = new Set([cleanTitle]);
    const distTitles = [];
    for (const d of shuffleArr(allGramAll)) {
      const dt = d.title.replace(/^\d+\.\s*/, "");
      if (seenT.has(dt)) continue;
      seenT.add(dt);
      distTitles.push(dt);
      if (distTitles.length >= 3) break;
    }
    const ex = (g.examples && g.examples[0]) ? g.examples[0] : null;
    readingQs.push({
      section: "reading",
      tag: "읽기 · Tata Bahasa",
      bab: g.bab,
      prompt: `Pola tata bahasa manakah yang berfungsi untuk: "${g.fungsi}"`,
      stimulus: ex ? `<div style="font-family:var(--font-kr);font-size:15px;font-weight:700;">Contoh: ${escapeHtml(ex.kr)}</div><div style="font-size:12.5px;color:var(--text-muted);margin-top:3px;">${escapeHtml(ex.arti)}</div>` : "",
      options: shuffleArr([cleanTitle, ...distTitles]),
      answer: cleanTitle,
      explain: `${cleanTitle} (Bab ${g.bab}): ${g.fungsi}`
    });
  });

  // 3 Melengkapi Kalimat (빈칸) dari SENTENCES
  let clozeAdded = 0;
  for (const s of shuffleArr(poolSentences)) {
    if (clozeAdded >= 3) break;
    const targetVocab = (s.vocab || []).find(v => v && s.kr.includes(v));
    if (!targetVocab) continue;
    const blanked = s.kr.replace(targetVocab, " ( ______ ) ");
    const distWords = pickDistractors(poolWords, w => w.kr === targetVocab, 3).map(w => w.kr);
    readingQs.push({
      section: "reading",
      tag: "읽기 · Melengkapi Kalimat (빈칸)",
      bab: s.bab,
      prompt: "Pilih kata yang paling tepat untuk melengkapi bagian kosong ( ______ ):",
      stimulus: `<div class="ubt-passage-box">${escapeHtml(blanked)}</div><div style="font-size:12.5px;color:var(--text-muted);margin-top:-6px;margin-bottom:8px;">Petunjuk arti: ${escapeHtml(s.arti)}</div>`,
      options: shuffleArr([targetVocab, ...distWords]),
      answer: targetVocab,
      explain: `Kalimat lengkap (Bab ${s.bab}): ${s.kr}`
    });
    clozeAdded++;
  }

  // Insert 9 authentic UBT_EXTRA_BANK reading items (sign, blank, passage)
  pickedExtraR.forEach(it => readingQs.push(convertExtraBankItem(it, 0)));

  while (readingQs.length < 20) {
    const w = pickFreshWords(1)[0];
    const dist = pickDistractors(poolWords, x => x.id === w.id || x.kr === w.kr || x.arti === w.arti, 3);
    readingQs.push({
      section: "reading",
      tag: "읽기 · Kosakata",
      bab: w.bab,
      prompt: "Apa arti kata berikut?",
      stimulus: `<div style="font-family:var(--font-kr);font-size:22px;font-weight:800;">${escapeHtml(w.kr)}</div>`,
      options: shuffleArr([w.arti, ...dist.map(d => d.arti)]),
      answer: w.arti,
      explain: `${w.kr} (${w.rom}) = ${w.arti} · Bab ${w.bab}`
    });
  }

  // ===== BAGIAN 2: 듣기 (20 SOAL = 5 UBT_EXTRA_BANK Dialog + 15 Listening Bab) =====
  // 6 Dengar Kosakata -> Pilih Arti
  pickFreshWords(6).forEach(w => {
    const dist = pickDistractors(poolWords, x => x.id === w.id || x.kr === w.kr || x.arti === w.arti, 3);
    listeningQs.push({
      section: "listening",
      tag: "듣기 · Dengar Kosakata → Arti",
      bab: w.bab,
      audioText: w.kr,
      prompt: "Dengarkan audio bahasa Korea, lalu pilih arti yang tepat:",
      stimulus: "",
      options: shuffleArr([w.arti, ...dist.map(d => d.arti)]),
      answer: w.arti,
      explain: `Audio: ${w.kr} (${w.rom}) = ${w.arti} · Bab ${w.bab}`
    });
  });

  // 4 Dengar Kalimat -> Pilih Maksud
  shuffleArr(poolSentences).slice(0, 4).forEach(s => {
    const seenArti = new Set([s.arti]);
    const distS = [];
    for (const d of shuffleArr(poolSentences)) {
      if (seenArti.has(d.arti)) continue;
      seenArti.add(d.arti);
      distS.push(d.arti);
      if (distS.length >= 3) break;
    }
    listeningQs.push({
      section: "listening",
      tag: "듣기 · Dengar Kalimat → Maksud",
      bab: s.bab,
      audioText: s.kr,
      prompt: "Dengarkan kalimat bahasa Korea berikut, lalu pilih maksud yang paling sesuai:",
      stimulus: "",
      options: shuffleArr([s.arti, ...distS]),
      answer: s.arti,
      explain: `Audio: ${s.kr} → ${s.arti} · Bab ${s.bab}`
    });
  });

  // 5 Dengar Kosakata -> Pilih Hangul
  pickFreshWords(5).forEach(w => {
    const dist = pickDistractors(poolWords, x => x.id === w.id || x.kr === w.kr || x.arti === w.arti, 3);
    listeningQs.push({
      section: "listening",
      tag: "듣기 · Dengar Audio → Pilih Hangul",
      bab: w.bab,
      audioText: w.kr,
      prompt: "Dengarkan audio dengan saksama, lalu pilih kata bahasa Korea yang diucapkan:",
      stimulus: "",
      options: shuffleArr([w.kr, ...dist.map(d => d.kr)]),
      answer: w.kr,
      explain: `Audio: ${w.kr} (${w.rom}) = ${w.arti} · Bab ${w.bab}`
    });
  });

  // 5 Authentic UBT_EXTRA_BANK Dialogs
  pickedExtraL.forEach(it => listeningQs.push(convertExtraBankItem(it, 0)));

  const finalQs = readingQs.slice(0, 20).concat(listeningQs.slice(0, 20));
  finalQs.forEach((q, idx) => { q.num = idx + 1; });
  return finalQs;
}

function openUbtFromSidebar() {
  closeDrawer();
  switchMode("ubt");
}

function updateSidebarUbtBtn() {
  const btn = document.getElementById("sidebarUbtBtn");
  const badge = document.getElementById("sidebarUbtBadge");
  if (!btn || !badge) return;
  btn.classList.toggle("active", state.mode === "ubt");
  if (typeof syncSidebarV10Pills === "function") {
    syncSidebarV10Pills(true);
  }
  const hist = Array.isArray(state.ubtHistory) ? state.ubtHistory : [];
  if (hist.length === 0) {
    badge.textContent = "Target ≤50m";
  } else {
    const bestSec = Math.min(...hist.map(x => x.durationSec));
    const bestMin = Math.round(bestSec / 60);
    badge.textContent = `${hist.length}x · Best ${bestMin}m`;
  }
}

function renderUbtLobby() {
  stopUbtTimer();
  const container = document.getElementById("ubtContainer");
  if (!container) return;

  const hist = Array.isArray(state.ubtHistory) ? state.ubtHistory : [];
  const nextAttempt = hist.length + 1;

  let bestTimeSec = null, bestScore = null, avgTimeSec = null, idealCount = 0;
  if (hist.length > 0) {
    bestTimeSec = Math.min(...hist.map(h => h.durationSec));
    bestScore = Math.max(...hist.map(h => h.score));
    avgTimeSec = Math.round(hist.reduce((a, b) => a + b.durationSec, 0) / hist.length);
    idealCount = hist.filter(h => h.durationSec <= UBT_TARGET_SEC).length;
  }

  const bestTimeTier = bestTimeSec !== null ? getUbtTimeTier(bestTimeSec) : null;
  const scopeLabels = {
    all: "Semua Bab (1–60)",
    mfg: "Prioritas Manufaktur",
    extra_bank: "Bank UBT Asli (30 Soal)",
    vol1: "Jilid 1 (1–30)",
    vol2: "Jilid 2 (31–60)",
    unlocked: "Bab Terbuka"
  };

  let historyHtml = "";
  if (hist.length === 0) {
    historyHtml = `
      <div style="text-align:center;padding:24px 12px;color:var(--text-muted);font-size:13.5px;">
        Belum ada catatan percobaan Try Out UBT.<br/>
        Mulai <strong>Percobaan #1</strong> sekarang untuk mencatat waktu pengerjaan dan skor awalmu!
      </div>
    `;
  } else {
    const rows = hist.slice().reverse().map((h, revIdx) => {
      const tier = getUbtTimeTier(h.durationSec);
      const isRecord = h.durationSec === bestTimeSec;
      const pctBar = Math.min(100, Math.round((h.durationSec / (90 * 60)) * 100));
      const origIdx = hist.length - 1 - revIdx;
      let deltaHtml = "";
      if (origIdx > 0) {
        const diff = h.durationSec - hist[origIdx - 1].durationSec;
        if (diff < 0) deltaHtml = `<span style="color:var(--green);font-size:11px;font-weight:700;">▼ ${formatUbtDuration(Math.abs(diff))} lebih cepat</span>`;
        else if (diff > 0) deltaHtml = `<span style="color:var(--red,#dc2626);font-size:11px;font-weight:700;">▲ +${formatUbtDuration(diff)}</span>`;
      }
      const mfgTier = getMfgScoreTier(h.score, h.sector);
      return `
        <tr>
          <td><strong>Percobaan #${h.attemptNo}</strong>${isRecord ? ' <span class="ubt-chip ideal" style="padding:2px 6px;font-size:10px;">Rekor</span>' : ""}</td>
          <td style="color:var(--text-muted);">${escapeHtml(h.date)}</td>
          <td>${escapeHtml(scopeLabels[h.scope] || h.scope)}</td>
          <td>
            <div class="ubt-dur-bar-wrap">
              <strong>${formatUbtDuration(h.durationSec)}</strong>
              <div class="ubt-dur-bar" title="Perbandingan durasi (skala 90 mnt)"><div class="ubt-dur-fill" style="width:${pctBar}%;background:${tier.color};"></div></div>
            </div>
            ${deltaHtml ? `<div>${deltaHtml}</div>` : ""}
          </td>
          <td><span class="ubt-chip ${tier.cls}">${tier.label}</span></td>
          <td><strong>${h.score.toFixed(1)}</strong> / 100 <span style="font-size:11px;color:var(--text-muted);">(읽기 ${h.readingCorrect} · 듣기 ${h.listeningCorrect})</span></td>
          <td><span class="ubt-chip ${mfgTier.cls}">${mfgTier.label}</span></td>
        </tr>
      `;
    }).join("");

    historyHtml = `
      <div class="ubt-history-wrap">
        <table class="ubt-history-tbl">
          <thead>
            <tr>
              <th>Percobaan</th>
              <th>Tanggal</th>
              <th>Cakupan</th>
              <th>Waktu Pengerjaan</th>
              <th>Evaluasi Waktu</th>
              <th>Skor UBT</th>
              <th>Status Manufaktur</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  }

  container.innerHTML = `
    <div class="ubt-card">
      <div class="ubt-hero">
        <div>
          <div style="font-size:11.5px;font-weight:800;color:var(--primary);text-transform:uppercase;letter-spacing:0.04em;">Simulasi Resmi HRD Korea · Target Zona Aman Manufaktur 95–100</div>
          <h2 style="font-size:21px;font-weight:800;margin:4px 0 6px;">Try Out UBT EPS-TOPIK (40 Soal + Bank Soal Asli)</h2>
          <p style="font-size:13.5px;color:var(--text-muted);max-width:600px;line-height:1.55;">
            Terintegrasi <strong>30 soal autentik UBT</strong> (빈칸, 표지판 K3 visual, 지문 slip gaji/pengumuman, dan 대화 dialog audio). Pilih <strong>Stopwatch</strong> (mencatat penuh meski >50m) atau <strong>Countdown 50m Auto-Submit</strong>.
          </p>
          <div class="ubt-badge-row">
            <span class="ubt-chip primary">40 Soal (20 읽기 + 20 듣기)</span>
            <span class="ubt-chip gold">${UI_ICONS.trophy} Zona Aman Manufaktur: ≥ 95 Poin</span>
            <span class="ubt-chip ideal">${UI_ICONS.timer} Target Waktu Terbaik: ≤ 50 Menit</span>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;align-items:flex-end;">
          <button class="nav-btn primary" style="padding:12px 20px;font-size:14.5px;font-weight:800;" onclick="startUbtFromLobby()">
            ▶ Mulai Try Out (Percobaan #${nextAttempt})
          </button>
          <span style="font-size:11.5px;color:var(--text-muted);">Soal &amp; pengecoh diacak bebas duplikat</span>
        </div>
      </div>

      <div class="ubt-config-grid" style="grid-template-columns:repeat(2,minmax(0,1fr));">
        <div class="ubt-field">
          <label for="ubtScopeSelect">Cakupan Materi Soal</label>
          <select id="ubtScopeSelect">
            <option value="all">Simulasi Penuh 40 Soal (Bab 1–60 + Bank UBT Asli)</option>
            <option value="mfg">Prioritas Manufaktur 40 Soal (Bab 1–42, 48, 53–60)</option>
            <option value="extra_bank">Bank Soal UBT Asli (30 Soal: 빈칸·표지판·지문·대화)</option>
            <option value="vol1">Khusus Jilid 1 (Bab 1–30)</option>
            <option value="vol2">Khusus Jilid 2 (Bab 31–60)</option>
            <option value="unlocked">Hanya Bab yang Sudah Terbuka</option>
          </select>
        </div>
        <div class="ubt-field">
          <label for="ubtTimerModeSelect">Mode Timer UBT</label>
          <select id="ubtTimerModeSelect">
            <option value="stopwatch">Latihan (Stopwatch — catat penuh meski &gt;50 mnt)</option>
            <option value="countdown">Ujian Ketat (Countdown 50 Menit Auto-Submit)</option>
          </select>
        </div>
        <div class="ubt-field">
          <label for="ubtSectorSelect">Sektor Target (Standar 2026)</label>
          <select id="ubtSectorSelect">
            <option value="manufacturing">Manufaktur (KKM ≥60 · Zona Aman ≥95)</option>
            <option value="other">Perikanan / Pertanian / Jasa (Lulus ≥45)</option>
          </select>
        </div>
        <div class="ubt-field">
          <label for="ubtAudioModeSelect">Aturan Putar Audio 듣기</label>
          <select id="ubtAudioModeSelect">
            <option value="strict">Mode UBT Resmi (Maks. 2x putar / soal)</option>
            <option value="free">Mode Latihan (Putar audio bebas)</option>
          </select>
        </div>
      </div>

      <div class="ubt-info-grid">
        <div class="ubt-info-box">
          <strong class="ico-inline">${UI_ICONS.pin} Skala Penilaian 3 Tingkat Manufaktur</strong><br/>
          • <span style="color:var(--green);font-weight:700;">≥ 95 poin</span>: Zona Aman Manufaktur (maks. salah 2 soal)<br/>
          • <span style="color:var(--amber,#d97706);font-weight:700;">60 – 94 poin</span>: Lulus KKM Minimum (masih rawan kuota)<br/>
          • <span style="color:var(--red,#dc2626);font-weight:700;">&lt; 60 poin</span>: Belum Lulus KKM 2026.
        </div>
        <div class="ubt-info-box">
          <strong class="ico-inline">${UI_ICONS.clock} Standar Waktu Try Out UBT</strong><br/>
          • <span style="color:var(--green);font-weight:700;">≤ 50 menit</span>: Waktu paling bagus (siap UBT tablet asli)<br/>
          • <span style="color:var(--amber,#d97706);font-weight:700;">50 – 65 menit</span>: Cukup baik, tinggal percepat baca<br/>
          • <span style="color:var(--red,#dc2626);font-weight:700;">&gt; 65 menit</span>: Mode Stopwatch tetap mencatat penuh (mis. 1j 30m).
        </div>
      </div>
    </div>

    <div class="ubt-kpi-grid">
      <div class="ubt-kpi">
        <div class="ubt-kpi-lbl">Total Percobaan</div>
        <div class="ubt-kpi-val">${hist.length}x</div>
        <div class="ubt-kpi-sub">${idealCount}x mencapai ≤ 50 menit</div>
      </div>
      <div class="ubt-kpi">
        <div class="ubt-kpi-lbl">Waktu Terbaik</div>
        <div class="ubt-kpi-val" style="color:${bestTimeTier ? bestTimeTier.color : "var(--text)"};">${bestTimeSec !== null ? formatUbtDuration(bestTimeSec) : "—"}</div>
        <div class="ubt-kpi-sub">${bestTimeTier ? bestTimeTier.label : "Target: ≤ 50 menit"}</div>
      </div>
      <div class="ubt-kpi">
        <div class="ubt-kpi-lbl">Skor Tertinggi</div>
        <div class="ubt-kpi-val">${bestScore !== null ? bestScore.toFixed(1) + " / 100" : "—"}</div>
        <div class="ubt-kpi-sub">Zona Aman Manufaktur: ≥ 95</div>
      </div>
      <div class="ubt-kpi">
        <div class="ubt-kpi-lbl">Rata-rata Waktu</div>
        <div class="ubt-kpi-val">${avgTimeSec !== null ? formatUbtDuration(avgTimeSec) : "—"}</div>
        <div class="ubt-kpi-sub">Seluruh percobaan tercatat</div>
      </div>
    </div>

    <div class="ubt-card">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
        <div>
          <h3 class="ico-inline" style="font-size:16px;font-weight:800;margin:0;">${UI_ICONS.chart} Riwayat Percobaan Try Out UBT</h3>
          <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">Setiap percobaan tersimpan lokal dan tersinkron ke sheet <code>Riwayat_TryOut_UBT</code> di Google Sheets.</div>
        </div>
        ${hist.length > 0 ? `<button class="ctrl-btn" onclick="clearUbtHistory()" style="color:var(--red,#dc2626);">Hapus Riwayat</button>` : ""}
      </div>
      ${historyHtml}
    </div>
  `;
}

function startUbtFromLobby() {
  const scope = (document.getElementById("ubtScopeSelect") || {}).value || "all";
  const timerMode = (document.getElementById("ubtTimerModeSelect") || {}).value || "stopwatch";
  const sector = (document.getElementById("ubtSectorSelect") || {}).value || "manufacturing";
  const audioMode = (document.getElementById("ubtAudioModeSelect") || {}).value || "strict";
  startUbtSession(scope, sector, audioMode, timerMode);
}

function startUbtSession(scope = "all", sector = "manufacturing", audioMode = "strict", timerMode = "stopwatch") {
  stopUbtTimer();
  stopAllAudio();
  const questions = buildUbtPaper(scope);
  const hist = Array.isArray(state.ubtHistory) ? state.ubtHistory : [];
  ubtSession = {
    attemptNo: hist.length + 1,
    scope,
    sector,
    timerMode,
    passScore: sector === "manufacturing" ? 60 : 45,
    audioMode: timerMode === "countdown" ? "strict" : audioMode,
    questions,
    answers: new Array(questions.length).fill(null),
    flagged: new Array(questions.length).fill(false),
    audioPlays: new Array(questions.length).fill(0),
    idx: 0,
    accumulatedSec: 0,
    resumedAt: Date.now(),
    paused: false
  };
  renderUbtLive();
  ubtTimerId = setInterval(updateUbtTimerUI, 1000);
}

function updateUbtTimerUI() {
  if (!ubtSession) return;
  const sec = getUbtElapsedSec();
  const pill = document.getElementById("ubtTimerPill");
  const clockEl = document.getElementById("ubtClockText");
  const statusEl = document.getElementById("ubtTimerStatus");
  const fillEl = document.getElementById("ubtTimeFill");
  if (!pill || !clockEl) return;

  pill.classList.remove("near", "over");
  if (fillEl) fillEl.classList.remove("near", "over");

  if (ubtSession.timerMode === "countdown") {
    const rem = Math.max(0, UBT_TARGET_SEC - sec);
    clockEl.textContent = formatUbtClock(rem);
    if (rem <= 0) {
      showToast("Waktu 50 menit habis! Jawaban Try Out UBT dikumpulkan otomatis.", "warn");
      finishUbtSession();
      return;
    }
    if (rem <= 5 * 60) {
      pill.classList.add("over");
      if (fillEl) fillEl.classList.add("over");
      statusEl.textContent = "Kurang dari 5 menit (Auto-Submit)";
    } else if (rem <= 10 * 60) {
      pill.classList.add("near");
      if (fillEl) fillEl.classList.add("near");
      statusEl.textContent = "Sisa <10 menit";
    } else {
      statusEl.textContent = "Countdown 50m (Ujian Ketat)";
    }
  } else {
    clockEl.textContent = formatUbtClock(sec);
    if (sec <= 40 * 60) {
      const rem = UBT_TARGET_SEC - sec;
      statusEl.textContent = `Target ≤50m (sisa ${formatUbtClock(rem)})`;
    } else if (sec <= UBT_TARGET_SEC) {
      pill.classList.add("near");
      if (fillEl) fillEl.classList.add("near");
      const rem = UBT_TARGET_SEC - sec;
      statusEl.textContent = `Sisa ${formatUbtClock(rem)} menuju 50m`;
    } else {
      pill.classList.add("over");
      if (fillEl) fillEl.classList.add("over");
      const over = sec - UBT_TARGET_SEC;
      statusEl.textContent = `Lewat 50m (+${formatUbtClock(over)}) · tetap dicatat`;
    }
  }

  if (fillEl) {
    const pct = Math.min(100, (sec / UBT_TARGET_SEC) * 100);
    fillEl.style.width = pct.toFixed(1) + "%";
  }
}

function toggleUbtPause() {
  if (!ubtSession) return;
  if (ubtSession.paused) {
    ubtSession.paused = false;
    ubtSession.resumedAt = Date.now();
  } else {
    ubtSession.accumulatedSec = getUbtElapsedSec();
    ubtSession.paused = true;
    stopAllAudio();
  }
  renderUbtLive();
}

function playUbtQuestionAudio(qIdx) {
  if (!ubtSession) return;
  const q = ubtSession.questions[qIdx];
  if (!q || !q.audioText) return;
  const maxPlays = ubtSession.audioMode === "strict" ? 2 : 99;
  if (ubtSession.audioPlays[qIdx] >= maxPlays) {
    showToast("Batas putar audio UBT resmi (2x) untuk soal ini sudah tercapai.", "warn");
    return;
  }
  ubtSession.audioPlays[qIdx]++;
  speakKorean(q.audioText);
  const badge = document.getElementById("ubtAudioPlayCount");
  if (badge) {
    badge.textContent = ubtSession.audioMode === "strict"
      ? `Diputar ${ubtSession.audioPlays[qIdx]}/2 kali`
      : `Diputar ${ubtSession.audioPlays[qIdx]}x (Mode Bebas)`;
  }
}

function selectUbtOption(qIdx, optIdx) {
  if (!ubtSession || ubtSession.paused) return;
  ubtSession.answers[qIdx] = ubtSession.questions[qIdx].options[optIdx];
  renderUbtLive();
}

function toggleUbtFlag(qIdx) {
  if (!ubtSession) return;
  ubtSession.flagged[qIdx] = !ubtSession.flagged[qIdx];
  renderUbtLive();
}

function jumpUbtQuestion(qIdx) {
  if (!ubtSession) return;
  stopAllAudio();
  ubtSession.idx = Math.max(0, Math.min(ubtSession.questions.length - 1, qIdx));
  renderUbtLive();
}

function renderUbtLive() {
  const container = document.getElementById("ubtContainer");
  if (!container || !ubtSession) return;

  const totalQ = ubtSession.questions.length;
  const q = ubtSession.questions[ubtSession.idx];
  const answeredCnt = ubtSession.answers.filter(a => a !== null).length;
  const circleNums = ["①", "②", "③", "④"];

  const rIndices = [];
  const lIndices = [];
  ubtSession.questions.forEach((it, i) => {
    if (it.section === "reading") rIndices.push(i);
    else lIndices.push(i);
  });

  const makeNavBtns = (idxs) => idxs.map(i => {
    const cls = "ubt-nav-btn"
      + (i === ubtSession.idx ? " current" : (ubtSession.answers[i] !== null ? " answered" : ""))
      + (ubtSession.flagged[i] ? " flagged" : "");
    return `<button class="${cls}" onclick="jumpUbtQuestion(${i})">${i + 1}</button>`;
  }).join("");

  const optsHtml = q.options.map((opt, oi) => {
    const sel = ubtSession.answers[ubtSession.idx] === opt;
    return `
      <button class="ubt-opt${sel ? " selected" : ""}" onclick="selectUbtOption(${ubtSession.idx}, ${oi})">
        <span class="ubt-opt-num">${circleNums[oi] || (oi + 1)}</span>
        <span style="flex:1;">${escapeHtml(opt)}</span>
      </button>
    `;
  }).join("");

  const audioHtml = q.section === "listening" ? `
    <div class="ubt-audio-box">
      <button class="nav-btn primary" onclick="playUbtQuestionAudio(${ubtSession.idx})">
        ${UI_ICONS.volume} Putar Audio Soal #${q.num}
      </button>
      <span id="ubtAudioPlayCount" style="font-size:12.5px;font-weight:700;color:var(--primary);">
        ${ubtSession.audioMode === "strict"
          ? `Diputar ${ubtSession.audioPlays[ubtSession.idx]}/2 kali`
          : `Diputar ${ubtSession.audioPlays[ubtSession.idx]}x (Mode Bebas)`}
      </span>
      ${q.ubtType === "dialog" ? `<span style="font-size:11.5px;color:var(--text-muted);">Transkrip dialog muncul saat pembahasan</span>` : ""}
    </div>
  ` : "";

  container.innerHTML = `
    <div class="ubt-live-bar">
      <div class="ubt-live-top">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <span class="ubt-chip primary">Try Out UBT #${ubtSession.attemptNo}</span>
          <div class="ubt-timer-pill" id="ubtTimerPill">
            <span>${UI_ICONS.timer}</span>
            <span id="ubtClockText">${formatUbtClock(ubtSession.timerMode === "countdown" ? Math.max(0, UBT_TARGET_SEC - getUbtElapsedSec()) : getUbtElapsedSec())}</span>
            <span class="ubt-timer-status" id="ubtTimerStatus"></span>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span style="font-size:12.5px;font-weight:700;color:var(--text-muted);">${answeredCnt}/${totalQ} terjawab</span>
          ${ubtSession.timerMode === "stopwatch" ? `<button class="ctrl-btn" onclick="toggleUbtPause()">${ubtSession.paused ? UI_ICONS.play + " Lanjut" : UI_ICONS.pause + " Jeda"}</button>` : ""}
          <button class="nav-btn primary" onclick="confirmSubmitUbt()">Selesai &amp; Nilai</button>
        </div>
      </div>
      <div class="ubt-time-track"><div class="ubt-time-fill" id="ubtTimeFill"></div></div>
    </div>

    ${ubtSession.paused ? `
      <div class="ubt-card" style="text-align:center;padding:40px 20px;">
        <h3 style="font-size:19px;font-weight:800;margin-bottom:8px;">⏸ Try Out Dijeda</h3>
        <p style="font-size:13.5px;color:var(--text-muted);margin-bottom:16px;">Stopwatch berhenti sementara di <strong>${formatUbtDuration(getUbtElapsedSec())}</strong>. Klik Lanjut untuk meneruskan soal.</p>
        <button class="nav-btn primary" onclick="toggleUbtPause()">▶ Lanjutkan Try Out</button>
      </div>
    ` : `
      <div class="ubt-work-grid">
        <div class="ubt-q-card">
          <div class="ubt-q-meta">
            <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;">
              <span class="ubt-chip primary">Soal ${q.num} / ${totalQ}</span>
              <span class="ubt-chip">${escapeHtml(q.tag)}</span>
              <span class="ubt-chip">Bab ${q.bab}</span>
            </div>
            <button class="ctrl-btn${ubtSession.flagged[ubtSession.idx] ? " on" : ""}" onclick="toggleUbtFlag(${ubtSession.idx})">
              ${ubtSession.flagged[ubtSession.idx] ? UI_ICONS.bookmarkFill + " Ditandai Ragu" : UI_ICONS.bookmark + " Tandai Ragu"}
            </button>
          </div>
          <div class="ubt-q-prompt">${escapeHtml(q.prompt)}</div>
          ${q.stimulus ? (q.stimulus.includes("ubt-passage-box") || q.stimulus.includes("k3-sign-card") ? q.stimulus : `<div class="ubt-q-sub">${q.stimulus}</div>`) : ""}
          ${audioHtml}
          <div class="ubt-opts">${optsHtml}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:18px;gap:10px;">
            <button class="nav-btn" ${ubtSession.idx === 0 ? "disabled" : ""} onclick="jumpUbtQuestion(${ubtSession.idx - 1})">← Sebelumnya</button>
            ${ubtSession.idx < totalQ - 1
              ? `<button class="nav-btn primary" onclick="jumpUbtQuestion(${ubtSession.idx + 1})">Berikutnya →</button>`
              : `<button class="nav-btn primary" onclick="confirmSubmitUbt()">✓ Kumpulkan Jawaban</button>`}
          </div>
        </div>

        <aside class="ubt-nav-panel">
          <div class="ubt-nav-sec"><span>읽기 · Reading (${rIndices.length})</span><span>${rIndices.filter(i => ubtSession.answers[i] !== null).length}/${rIndices.length}</span></div>
          <div class="ubt-nav-grid">${makeNavBtns(rIndices)}</div>
          <div class="ubt-nav-sec"><span>듣기 · Listening (${lIndices.length})</span><span>${lIndices.filter(i => ubtSession.answers[i] !== null).length}/${lIndices.length}</span></div>
          <div class="ubt-nav-grid">${makeNavBtns(lIndices)}</div>
          <div style="margin-top:12px;font-size:11px;color:var(--text-muted);display:flex;gap:8px;flex-wrap:wrap;">
            <span class="ico-inline"><span class="status-dot sq blue"></span> Terjawab</span><span class="ico-inline"><span class="status-dot sq amber"></span> Ragu</span><span class="ico-inline"><span class="status-dot sq muted"></span> Belum</span>
          </div>
        </aside>
      </div>
    `}
  `;
  updateUbtTimerUI();
}

async function confirmSubmitUbt() {
  if (!ubtSession) return;
  const totalQ = ubtSession.questions.length;
  const unanswered = ubtSession.answers.filter(a => a === null).length;
  const msg = unanswered > 0
    ? `Masih ada ${unanswered} soal belum dijawab. Yakin ingin mengakhiri Try Out UBT dan mencatat hasilnya sekarang?`
    : `Semua ${totalQ} soal sudah terjawab! Kumpulkan sekarang dan catat waktu pengerjaan (${formatUbtDuration(getUbtElapsedSec())})?`;
  if (!(await askConfirm(msg, "Kumpulkan Try Out UBT?", "Ya, Kumpulkan", false))) return;
  finishUbtSession();
}

function finishUbtSession() {
  if (!ubtSession) return;
  stopUbtTimer();
  stopAllAudio();

  const totalQ = ubtSession.questions.length;
  const durationSec = Math.max(1, Math.min(ubtSession.timerMode === "countdown" ? UBT_TARGET_SEC : 999999, getUbtElapsedSec()));
  let readingCorrect = 0, listeningCorrect = 0, readingTotal = 0, listeningTotal = 0;

  const reviewItems = ubtSession.questions.map((q, i) => {
    const userAns = ubtSession.answers[i];
    const ok = userAns === q.answer;
    if (q.section === "reading") { readingTotal++; if (ok) readingCorrect++; }
    else { listeningTotal++; if (ok) listeningCorrect++; }
    return {
      num: q.num,
      section: q.section,
      tag: q.tag,
      bab: q.bab,
      prompt: q.prompt,
      audioText: q.audioText || "",
      audioScript: q.audioScript || "",
      userAns: userAns || "(Tidak dijawab)",
      answer: q.answer,
      ok,
      explain: q.explain
    };
  });

  const correct = readingCorrect + listeningCorrect;
  const score = Math.round(((correct / totalQ) * 100) * 10) / 10;
  const passed = score >= ubtSession.passScore;
  const now = new Date();
  const dateStr = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}-${String(now.getDate()).padStart(2,"0")} ${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`;

  const hist = Array.isArray(state.ubtHistory) ? state.ubtHistory : [];
  const prevBestTime = hist.length > 0 ? Math.min(...hist.map(h => h.durationSec)) : null;
  const prevAttempt = hist.length > 0 ? hist[hist.length - 1] : null;

  const record = {
    attemptNo: ubtSession.attemptNo,
    date: dateStr,
    durationSec,
    score,
    correct,
    totalQ,
    readingCorrect,
    readingTotal,
    listeningCorrect,
    listeningTotal,
    passed,
    sector: ubtSession.sector,
    passScore: ubtSession.passScore,
    scope: ubtSession.scope,
    timerMode: ubtSession.timerMode,
    timeTier: getUbtTimeTier(durationSec).key
  };

  state.ubtHistory = [...hist, record];
  logScheduleExam({ kind: "ubt", attemptNo: record.attemptNo, score: record.score, passed: record.passed, durationSec: record.durationSec });
  saveState(true);

  const finishedSession = { record, reviewItems, prevBestTime, prevAttempt };
  ubtSession = null;
  ubtReviewFilter = "all";
  updateSidebarUbtBtn();
  renderUbtResult(finishedSession);
}

function setUbtReviewFilter(f) {
  ubtReviewFilter = f;
  if (lastUbtResult) renderUbtResult(lastUbtResult);
}

function renderUbtResult(res) {
  lastUbtResult = res;
  const container = document.getElementById("ubtContainer");
  if (!container) return;
  const { record, reviewItems, prevBestTime, prevAttempt } = res;
  const tier = getUbtTimeTier(record.durationSec);
  const mfgTier = getMfgScoreTier(record.score, record.sector);
  const totalQ = record.totalQ || reviewItems.length;

  let speedNote = "";
  if (prevBestTime !== null && record.durationSec < prevBestTime) {
    speedNote = `Rekor waktu tercepat baru — lebih cepat ${formatUbtDuration(prevBestTime - record.durationSec)} dari rekor sebelumnya.`;
  } else if (prevAttempt) {
    const diff = record.durationSec - prevAttempt.durationSec;
    if (diff < 0) speedNote = `Lebih cepat ${formatUbtDuration(Math.abs(diff))} dibanding Percobaan #${prevAttempt.attemptNo}.`;
    else if (diff > 0) speedNote = `Lebih lambat ${formatUbtDuration(diff)} dibanding Percobaan #${prevAttempt.attemptNo}.`;
  } else {
    speedNote = record.durationSec <= UBT_TARGET_SEC
      ? "Percobaan pertama langsung memenuhi target waktu ideal ≤ 50 menit."
      : "Baseline Percobaan #1 tercatat. Coba kurangi waktu di Percobaan #2 menuju target ≤ 50 menit.";
  }

  const filtered = reviewItems.filter(it => {
    if (ubtReviewFilter === "wrong") return !it.ok;
    if (ubtReviewFilter === "reading") return it.section === "reading";
    if (ubtReviewFilter === "listening") return it.section === "listening";
    return true;
  });

  const revHtml = filtered.map(it => `
    <div style="padding:11px 13px;border-radius:11px;border:1px solid var(--border);background:var(--surface-2);border-left:4px solid ${it.ok ? "var(--green)" : "var(--red,#dc2626)"};">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
        <span style="font-size:12px;font-weight:800;">Soal #${it.num} · ${escapeHtml(it.tag)} · Bab ${it.bab}</span>
        <div style="display:flex;align-items:center;gap:6px;">
          ${it.audioText ? `<button class="ctrl-btn" style="padding:3px 8px;font-size:11.5px;" onclick="speakKorean(${JSON.stringify(it.audioText).replace(/"/g, '&quot;')})">${UI_ICONS.volume} Putar</button>` : ""}
          <span class="ubt-chip ${it.ok ? "ideal" : "slow"}">${it.ok ? "✓ Benar" : "✗ Salah"}</span>
        </div>
      </div>
      ${it.audioScript ? `<div style="font-family:var(--font-kr);font-size:13px;background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:8px 10px;margin:6px 0;line-height:1.6;"><strong>Transkrip Dialog:</strong><br/>${escapeHtml(it.audioScript)}</div>` : ""}
      <div style="font-size:13px;margin-bottom:4px;">${escapeHtml(it.explain)}</div>
      <div style="font-size:12px;color:var(--text-muted);">
        Jawabanmu: <strong style="color:${it.ok ? "var(--green)" : "var(--red,#dc2626)"};">${escapeHtml(it.userAns)}</strong>
        ${!it.ok ? ` · Kunci: <strong style="color:var(--green);">${escapeHtml(it.answer)}</strong>` : ""}
      </div>
    </div>
  `).join("");

  container.innerHTML = `
    <div class="ubt-card" style="text-align:center;">
      <div class="ubt-badge-row" style="justify-content:center;margin-top:0;margin-bottom:8px;">
        <span class="ubt-chip primary">Percobaan #${record.attemptNo} Selesai</span>
        <span class="ubt-chip ${mfgTier.cls}">${mfgTier.label}</span>
      </div>
      <div style="font-size:40px;font-weight:900;color:${record.score >= 95 ? "var(--green)" : (record.passed ? "var(--amber,#d97706)" : "var(--red,#dc2626)")};line-height:1.1;">
        ${record.score.toFixed(1)} <span style="font-size:18px;color:var(--text-muted);font-weight:700;">/ 100</span>
      </div>
      <div style="font-size:14px;color:var(--text-muted);margin-top:4px;">
        Benar <strong>${record.correct}/${totalQ}</strong> soal · 읽기 <strong>${record.readingCorrect}/${record.readingTotal || 20}</strong> · 듣기 <strong>${record.listeningCorrect}/${record.listeningTotal || 20}</strong>
      </div>

      <div style="margin:14px auto;max-width:560px;padding:12px 16px;border-radius:12px;background:var(--surface-2);border:1px solid var(--border);">
        <div style="font-size:12px;font-weight:700;color:var(--text-muted);text-transform:uppercase;">Waktu Pengerjaan Tercatat</div>
        <div style="font-size:24px;font-weight:900;color:${tier.color};margin:3px 0;">${formatUbtDuration(record.durationSec)}</div>
        <div style="margin-bottom:4px;"><span class="ubt-chip ${tier.cls}">${tier.label}</span></div>
        <div style="font-size:12.5px;color:var(--text-muted);">${speedNote}</div>
      </div>

      <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:14px;">
        <button class="nav-btn primary" onclick="startUbtSession('${record.scope}','${record.sector}','strict','${record.timerMode || "stopwatch"}')">↻ Coba Lagi (Percobaan #${record.attemptNo + 1})</button>
        <button class="nav-btn" onclick="renderUbtLobby()">${UI_ICONS.chart} Lihat Riwayat &amp; Statistik</button>
      </div>
    </div>

    <div class="ubt-card">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
        <h3 class="ico-inline" style="font-size:16px;font-weight:800;margin:0;">${UI_ICONS.fileText} Pembahasan Soal (${filtered.length})</h3>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="ctrl-btn${ubtReviewFilter === "all" ? " on" : ""}" onclick="setUbtReviewFilter('all')">Semua (${totalQ})</button>
          <button class="ctrl-btn${ubtReviewFilter === "wrong" ? " on" : ""}" onclick="setUbtReviewFilter('wrong')">Salah Saja (${totalQ - record.correct})</button>
          <button class="ctrl-btn${ubtReviewFilter === "reading" ? " on" : ""}" onclick="setUbtReviewFilter('reading')">읽기 (${record.readingTotal || 20})</button>
          <button class="ctrl-btn${ubtReviewFilter === "listening" ? " on" : ""}" onclick="setUbtReviewFilter('listening')">듣기 (${record.listeningTotal || 20})</button>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${revHtml || `<div style="text-align:center;padding:18px;color:var(--green);font-weight:700;">${UI_ICONS.checkCircle} Sempurna! Tidak ada jawaban salah pada filter ini.</div>`}
      </div>
    </div>
  `;
}

async function clearUbtHistory() {
  if (!(await askConfirm("Hapus seluruh catatan riwayat Try Out UBT? Tindakan ini tidak bisa dibatalkan.", "Hapus Riwayat Try Out?", "Ya, Hapus", true))) return;
  state.ubtHistory = [];
  saveState(true);
  updateSidebarUbtBtn();
  renderUbtLobby();
  showToast("Riwayat Try Out UBT telah dihapus.", "info");
}

// ==================== MODE SWITCH & EVENTS ====================
async function switchMode(mode, skipExamConfirm = false) {
  if (examSession && mode !== "exam" && !skipExamConfirm) {
    if (!(await askConfirm("Ujian Bab sedang berlangsung. Pindah tab akan membatalkan ujian saat ini. Lanjutkan?", "Batalkan Ujian?", "Ya, Pindah", true))) return;
    examSession = null;
  }
  if (ubtSession && mode !== "ubt" && !skipExamConfirm) {
    if (!(await askConfirm("Try Out UBT sedang berlangsung (stopwatch aktif). Pindah tab akan membatalkan percobaan ini. Lanjutkan?", "Batalkan Try Out UBT?", "Ya, Pindah", true))) return;
    stopUbtTimer();
    ubtSession = null;
  }
  stopAutoPlay();
  stopSentencePlayAll();
  stopAllAudio();
  if (mode !== "translet") window._lastStudyMode = mode;
  state.mode = mode;
  syncAppModeState(mode);
  if (mode === "flashcard") renderFlashcard();
  if (mode === "quiz") startQuiz();
  if (mode === "typing") startTyping();
  if (mode === "sentences") {
    if (typeof state.deck === "number") document.getElementById("sentenceBabSelect").value = String(state.deck);
    renderSentences();
  }
  if (mode === "grammar") {
    if (typeof state.deck === "number") document.getElementById("grammarBabSelect").value = String(state.deck);
    renderGrammar();
  }
  if (mode === "list") renderVocabList();
  if (mode === "exam" && !examSession) renderExamLobby();
  if (mode === "ubt") { if (ubtSession) setUbtSubView("sim"); else if (ubtSubView === "drill") setUbtSubView("drill"); else if (ubtSubView === "comp") setUbtSubView("comp"); else setUbtSubView("sim"); }
  if (mode === "translet" && typeof renderTransletView === "function") renderTransletView();
}
function syncAppModeState(mode) {
  const isJemah = mode === "translet";
  if (document.body) {
    document.body.dataset.mode = mode;
    document.body.classList.toggle("jemah-mode-active", isJemah);
  }
  document.querySelectorAll(".tab-btn").forEach(b => {
    const isActive = !isJemah && b.dataset.mode === mode;
    b.classList.toggle("active", isActive);
    b.setAttribute("aria-selected", isActive ? "true" : "false");
  });
  const trPill = document.getElementById("transletPill");
  if (trPill) {
    trPill.classList.toggle("active", isJemah);
    trPill.setAttribute("aria-pressed", isJemah ? "true" : "false");
    if (!isJemah && typeof trPill.blur === "function") trPill.blur();
  }
  const sb = document.getElementById("sidebar");
  const overlay = document.getElementById("drawerOverlay");
  if (isJemah) {
    if (sb) {
      sb.classList.remove("open");
      sb.setAttribute("aria-hidden", "true");
    }
    if (overlay) overlay.classList.remove("open");
  } else if (sb) {
    sb.setAttribute("aria-hidden", sidebarCollapsed && window.innerWidth > 900 ? "true" : "false");
  }
  const brandBtn = document.getElementById("brandLogoToggle");
  if (brandBtn) {
    brandBtn.setAttribute("aria-expanded", !isJemah && !sidebarCollapsed ? "true" : "false");
  }
  const chHead = document.querySelector(".chapter-header");
  if (chHead) {
    chHead.style.display = isJemah ? "none" : "";
    chHead.setAttribute("aria-hidden", isJemah ? "true" : "false");
  }
  const tabsShell = document.querySelector(".tabs-shell");
  if (tabsShell) {
    tabsShell.style.display = isJemah ? "none" : "";
    tabsShell.setAttribute("aria-hidden", isJemah ? "true" : "false");
  }
  if (!isJemah && typeof updateTabGlassLens === "function") updateTabGlassLens(true);
  if (typeof updateSidebarUbtBtn === "function") updateSidebarUbtBtn();
  const mapId = {
    flashcard: "modeFlashcard", quiz: "modeQuiz", typing: "modeTyping",
    sentences: "modeSentences", grammar: "modeGrammar", list: "modeList",
    exam: "modeExam", ubt: "modeUbt", translet: "modeTranslet"
  };
  const activePanelId = mapId[mode] || "modeFlashcard";
  Object.values(mapId).forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    const isTarget = id === activePanelId;
    el.style.display = isTarget ? (id === "modeTranslet" ? "flex" : "block") : "none";
    el.setAttribute("aria-hidden", isTarget ? "false" : "true");
  });
}
window.syncAppModeState = syncAppModeState;
window.switchMode = switchMode;

const SIDEBAR_UI_KEY = "eps_topik_sidebar_ui";
let sidebarCollapsed = false;
let sidebarWidth = 296;
let _sbMorphBusy = false;
let _sbMorphTimer = null;
let _chapterPillPrevY = null;

function _prefersReducedMotion() {
  return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
}

function loadSidebarUI() {
  try {
    const raw = localStorage.getItem(SIDEBAR_UI_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (typeof parsed.collapsed === "boolean") sidebarCollapsed = parsed.collapsed;
      if (typeof parsed.width === "number" && parsed.width >= 240 && parsed.width <= 400) {
        sidebarWidth = parsed.width;
      }
    }
  } catch (e) {}
  applySidebarUI();
}

function saveSidebarUI() {
  try {
    localStorage.setItem(SIDEBAR_UI_KEY, JSON.stringify({ collapsed: sidebarCollapsed, width: sidebarWidth }));
  } catch (e) {}
}

function updateChapterActivePill(animate = true) {
  const wrap = document.getElementById("chapterListWrap");
  const list = document.getElementById("chapterList");
  const pill = document.getElementById("chapterActivePill");
  if (!wrap || !list || !pill) return;

  const activeItem = list.querySelector(".chapter-item.active");
  if (!activeItem || (window.innerWidth > 900 && sidebarCollapsed)) {
    pill.style.opacity = "0";
    wrap.classList.remove("has-sliding-pill");
    return;
  }

  // Exact pixel-accurate geometry relative to #chapterListWrap (immune to offsetParent/padding quirks)
  const wrapRect = wrap.getBoundingClientRect();
  const itemRect = activeItem.getBoundingClientRect();
  const targetH = Math.round(itemRect.height);
  if (!targetH || !wrapRect.width) return;

  const targetY = Math.round(itemRect.top - wrapRect.top);
  const targetX = Math.round(itemRect.left - wrapRect.left);
  const targetW = Math.round(itemRect.width);

  wrap.classList.add("has-sliding-pill");
  pill.style.left = targetX + "px";
  pill.style.right = "auto";
  pill.style.width = targetW + "px";
  pill.style.height = targetH + "px";

  // Cancel any in-flight WAAPI animation to prevent competing offsets
  if (typeof pill.getAnimations === "function") {
    pill.getAnimations().forEach(a => { try { a.cancel(); } catch (e) {} });
  }

  const reduced = _prefersReducedMotion();

  if (!animate || reduced || _chapterPillPrevY === null) {
    pill.style.transition = "none";
    pill.style.transform = `translate3d(0, ${targetY}px, 0)`;
    pill.style.opacity = "1";
    void pill.offsetWidth;
    pill.style.transition = "";
  } else {
    const dy = targetY - _chapterPillPrevY;
    pill.style.opacity = "1";
    pill.style.transform = `translate3d(0, ${targetY}px, 0)`;
    if (Math.abs(dy) > 4 && typeof pill.animate === "function") {
      const midY = _chapterPillPrevY + dy * 0.52;
      const stretchY = Math.min(1.12, 1 + Math.min(Math.abs(dy), 220) / 1800);
      const squashX = 1 / Math.sqrt(stretchY);
      pill.animate([
        { transform: `translate3d(0, ${_chapterPillPrevY}px, 0) scale(1, 1)` },
        { transform: `translate3d(0, ${midY.toFixed(1)}px, 0) scale(${squashX.toFixed(3)}, ${stretchY.toFixed(3)})`, offset: 0.45 },
        { transform: `translate3d(0, ${targetY}px, 0) scale(1, 1)` }
      ], {
        duration: 280,
        easing: "cubic-bezier(0.25, 1, 0.5, 1)"
      });
    }
  }
  _chapterPillPrevY = targetY;
}

// Auto re-align active chapter pill whenever web fonts finish loading or sidebar width/item heights change
(function initChapterPillAutoSync() {
  const resync = () => {
    requestAnimationFrame(() => {
      if (typeof updateChapterActivePill === "function") updateChapterActivePill(false);
    });
  };
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(resync).catch(() => {});
  }
  if (typeof ResizeObserver === "function") {
    const listEl = document.getElementById("chapterList");
    if (listEl) {
      let _roRaf = 0;
      const ro = new ResizeObserver(() => {
        if (_roRaf) return;
        _roRaf = requestAnimationFrame(() => {
          _roRaf = 0;
          if (typeof updateChapterActivePill === "function") updateChapterActivePill(false);
        });
      });
      ro.observe(listEl);
    }
  }
})();

function syncSidebarV10Pills(animate = true) {
  updateChapterActivePill(animate);
}
window.syncSidebarV10Pills = syncSidebarV10Pills;

function applySidebarUI() {
  document.documentElement.style.setProperty("--sidebar-w", sidebarWidth + "px");
  document.body.classList.toggle("sidebar-collapsed", sidebarCollapsed);
  if (typeof updateTabGlassLens === "function") {
    requestAnimationFrame(() => updateTabGlassLens(false));
  }
  requestAnimationFrame(() => syncSidebarV10Pills(false));
}

function toggleSidebarPanel() {
  if (state.mode === "translet") {
    switchMode(window._lastStudyMode || "flashcard");
    return;
  }
  const sb = document.getElementById("sidebar");
  if (!sb) return;

  if (window.innerWidth <= 900) {
    if (sb.classList.contains("open")) closeDrawer();
    else openDrawer();
    return;
  }

  const reduced = _prefersReducedMotion();
  const canAnimate = !reduced && typeof sb.animate === "function";

  if (!canAnimate) {
    sidebarCollapsed = !sidebarCollapsed;
    applySidebarUI();
    saveSidebarUI();
    return;
  }

  if (_sbMorphBusy) return;
  _sbMorphBusy = true;
  clearTimeout(_sbMorphTimer);
  sb.classList.remove("sidebar-just-expanded", "sidebar-just-collapsed", "sidebar-collapsing");

  const mainEl = document.getElementById("workspaceCol") || document.querySelector(".main");
  const nextCollapsed = !sidebarCollapsed;

  const elegantEase = "cubic-bezier(0.25, 1, 0.5, 1)";
  sb.classList.remove("sidebar-closing-ghost");

  if (!nextCollapsed) {
    // EXPANDING: Calm, restrained editorial reveal (16px glide + soft fade, zero clipping or collision)
    sidebarCollapsed = false;
    document.body.classList.remove("sidebar-collapsed");
    saveSidebarUI();

    sb.animate([
      { opacity: 0, transform: "translate3d(-16px, 0, 0)" },
      { opacity: 1, transform: "translate3d(0, 0, 0)" }
    ], {
      duration: 240,
      easing: elegantEase
    });

    if (mainEl) {
      mainEl.animate([
        { opacity: 0.94, transform: "translate3d(-10px, 0, 0)" },
        { opacity: 1, transform: "translate3d(0, 0, 0)" }
      ], {
        duration: 240,
        easing: elegantEase
      });
    }

    requestAnimationFrame(() => {
      syncSidebarV10Pills(false);
      if (typeof updateTabGlassLens === "function") updateTabGlassLens(false);
    });

    _sbMorphTimer = setTimeout(() => {
      _sbMorphBusy = false;
      if (typeof updateTabGlassLens === "function") updateTabGlassLens(false);
    }, 255);
  } else {
    // COLLAPSING: Quiet, effortless fade-slide out (14px glide, workspace settles cleanly without flying off-screen)
    sb.classList.add("sidebar-closing-ghost");
    sidebarCollapsed = true;
    document.body.classList.add("sidebar-collapsed");
    saveSidebarUI();

    sb.animate([
      { opacity: 1, transform: "translate3d(0, 0, 0)" },
      { opacity: 0, transform: "translate3d(-14px, 0, 0)" }
    ], {
      duration: 180,
      easing: "ease-out"
    });

    if (mainEl) {
      mainEl.animate([
        { opacity: 0.94, transform: "translate3d(10px, 0, 0)" },
        { opacity: 1, transform: "translate3d(0, 0, 0)" }
      ], {
        duration: 220,
        easing: elegantEase
      });
    }

    requestAnimationFrame(() => {
      if (typeof updateTabGlassLens === "function") updateTabGlassLens(false);
    });

    _sbMorphTimer = setTimeout(() => {
      sb.classList.remove("sidebar-closing-ghost");
      _sbMorphBusy = false;
      if (typeof updateTabGlassLens === "function") updateTabGlassLens(false);
    }, 230);
  }
}

function openDrawer() {
  if (state.mode === "translet") return;
  document.getElementById("sidebar").classList.add("open");
  document.getElementById("drawerOverlay").classList.add("open");
  requestAnimationFrame(() => syncSidebarV10Pills(false));
}
function closeDrawer() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("drawerOverlay").classList.remove("open");
}
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

// Wire listeners
const _menuBtnEl = document.getElementById("menuBtn"); if (_menuBtnEl) _menuBtnEl.onclick = toggleSidebarPanel;
loadSidebarUI();

// Drag-to-resize & drag-to-collapse sidebar handle (supports mouse + touch/pen)
(function initSidebarGestures() {
  const resizer = document.getElementById("sidebarResizer");
  const sidebarEl = document.getElementById("sidebar");
  let dragging = false;

  if (resizer) {
    resizer.addEventListener("pointerdown", (e) => {
      if (window.innerWidth <= 900) return;
      dragging = true;
      document.body.classList.add("sidebar-resizing");
      try { resizer.setPointerCapture(e.pointerId); } catch (err) {}
    });

    resizer.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const x = e.clientX;
      if (x < 145) {
        sidebarCollapsed = true;
        applySidebarUI();
      } else {
        sidebarCollapsed = false;
        sidebarWidth = Math.max(240, Math.min(400, Math.round(x)));
        applySidebarUI();
      }
    });

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      document.body.classList.remove("sidebar-resizing");
      saveSidebarUI();
    };
    resizer.addEventListener("pointerup", endDrag);
    resizer.addEventListener("pointercancel", endDrag);
  }

  // Touch swipe left on sidebar to slide it closed
  let sbTouchX = 0, sbTouchY = 0;
  sidebarEl.addEventListener("touchstart", (e) => {
    sbTouchX = e.changedTouches[0].clientX;
    sbTouchY = e.changedTouches[0].clientY;
  }, { passive: true });
  sidebarEl.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - sbTouchX;
    const dy = e.changedTouches[0].clientY - sbTouchY;
    if (dx < -55 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      if (window.innerWidth <= 900) closeDrawer();
      else {
        sidebarCollapsed = true;
        applySidebarUI();
        saveSidebarUI();
      }
    }
  }, { passive: true });

  // Touch swipe right from left screen edge (< 32px) to slide sidebar back open
  let edgeStartX = -1, edgeStartY = 0;
  document.addEventListener("touchstart", (e) => {
    const x = e.changedTouches[0].clientX;
    if (x <= 32) {
      edgeStartX = x;
      edgeStartY = e.changedTouches[0].clientY;
    } else {
      edgeStartX = -1;
    }
  }, { passive: true });
  document.addEventListener("touchend", (e) => {
    if (edgeStartX < 0) return;
    const dx = e.changedTouches[0].clientX - edgeStartX;
    const dy = e.changedTouches[0].clientY - edgeStartY;
    edgeStartX = -1;
    if (dx > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      if (state.mode === "translet") return;
      if (window.innerWidth <= 900) openDrawer();
      else if (sidebarCollapsed) {
        sidebarCollapsed = false;
        applySidebarUI();
        saveSidebarUI();
      }
    }
  }, { passive: true });
})();
document.getElementById("drawerOverlay").onclick = closeDrawer;
document.querySelectorAll(".special-btn").forEach(btn => { btn.onclick = () => selectDeck(btn.dataset.deck); });
document.querySelectorAll(".tab-btn").forEach(btn => { btn.onclick = () => switchMode(btn.dataset.mode); });

document.getElementById("filterSelect").onchange = (e) => { state.filter = e.target.value; rebuildFlashcardDeck(); };
document.getElementById("dirBtn").onclick = () => {
  state.dir = state.dir === "kr2id" ? "id2kr" : "kr2id";
  document.getElementById("dirBtn").textContent = state.dir === "kr2id" ? "KR → ID" : "ID → KR";
  saveState(false); isFlipped = false; renderFlashcard();
};
document.getElementById("romBtn").onclick = () => {
  state.showRomFront = !state.showRomFront;
  const b = document.getElementById("romBtn");
  b.textContent = `Baca: ${state.showRomFront ? "ON" : "OFF"}`;
  b.classList.toggle("on", state.showRomFront);
  saveState(false); renderFlashcard();
};
document.getElementById("autoAudioBtn").onclick = () => {
  state.autoAudio = !state.autoAudio;
  const b = document.getElementById("autoAudioBtn");
  b.innerHTML = UI_ICONS.volume + `<span>Auto: ${state.autoAudio ? "ON" : "OFF"}</span>`;
  b.classList.toggle("on", state.autoAudio);
  saveState(false);
};
document.getElementById("autoPlayBtn").onclick = () => {
  if (autoPlayRunning) stopAutoPlay();
  else startAutoPlay();
};
document.getElementById("shuffleBtn").onclick = () => {
  state.shuffled = !state.shuffled;
  document.getElementById("shuffleBtn").classList.toggle("on", state.shuffled);
  rebuildFlashcardDeck();
  showToast(state.shuffled ? "Urutan kartu diacak." : "Urutan kartu normal.");
};

document.getElementById("flashcard").onclick = (e) => { if (e.target.closest("button") || justSwiped) return; flipCard(); };
document.getElementById("flipBtn").onclick = flipCard;
document.getElementById("prevBtn").onclick = () => { stopAutoPlay(); if (fcIndex > 0) { fcIndex--; isFlipped = false; renderFlashcard(); } };
document.getElementById("nextBtn").onclick = () => { stopAutoPlay(); if (fcIndex < fcDeck.length - 1) { fcIndex++; isFlipped = false; renderFlashcard(); } };
document.getElementById("starBtnFront").onclick = toggleStarCurrent;
document.getElementById("starBtnBack").onclick = toggleStarCurrent;
document.getElementById("noteBtnFront").onclick = openNoteModal;
document.getElementById("noteBtnBack").onclick = openNoteModal;

document.querySelectorAll(".audio-bar .audio-chip").forEach(btn => {
  btn.onclick = (e) => {
    e.stopPropagation();
    if (fcDeck[fcIndex]) speakKorean(fcDeck[fcIndex].kr, parseFloat(btn.dataset.rate), btn);
  };
});
document.querySelectorAll(".rate-btn").forEach(btn => { btn.onclick = () => rateCard(btn.dataset.rateStatus); });

document.getElementById("resetChapterBtn").onclick = async () => {
  if (typeof state.deck !== "number") return;
  if (!(await askConfirm(`Reset semua status hafalan di Bab ${state.deck}?`, "Reset Progres Bab", "Reset Bab", true))) return;
  const ch = CHAPTERS.find(c => c.bab === state.deck);
  if (ch) ch.words.forEach(w => { delete state.progress[w.id]; delete state.srs[w.id]; });
  saveState(); renderSidebar(); renderHeader(); rebuildFlashcardDeck();
  if (state.mode === "list") renderVocabList();
  showToast(`Progres Bab ${state.deck} telah direset`);
};

// Note modal buttons
document.getElementById("saveNoteBtn").onclick = () => {
  if (!activeNoteWordId) return;
  const txt = document.getElementById("noteTextarea").value.trim();
  if (txt) state.notes[activeNoteWordId] = txt;
  else delete state.notes[activeNoteWordId];
  saveState(); renderFlashcard();
  document.getElementById("noteModal").classList.remove("open");
  showToast(txt ? "Catatan disimpan." : "Catatan dihapus.");
};
document.getElementById("deleteNoteBtn").onclick = () => {
  if (activeNoteWordId) delete state.notes[activeNoteWordId];
  saveState(); renderFlashcard();
  document.getElementById("noteModal").classList.remove("open");
  showToast("Catatan dihapus");
};
document.getElementById("closeNoteModal").onclick = () => document.getElementById("noteModal").classList.remove("open");

// Audio settings modal
document.getElementById("audioSettingsBtn").onclick = () => {
  refreshVoices();
  document.getElementById("audioEngineSelect").value = state.audioEngine;
  document.getElementById("audioRateRange").value = String(state.audioRate);
  document.getElementById("audioRateVal").textContent = `${state.audioRate}x`;
  document.getElementById("audioModal").classList.add("open");
};
document.getElementById("closeAudioModal").onclick = () => document.getElementById("audioModal").classList.remove("open");
document.getElementById("audioEngineSelect").onchange = (e) => {
  state.audioEngine = e.target.value; saveState(false); updateAudioStatusBox();
};
document.getElementById("offlineVoiceSelect").onchange = (e) => {
  state.audioVoiceURI = e.target.value; saveState(false);
};
document.getElementById("audioRateRange").oninput = (e) => {
  state.audioRate = parseFloat(e.target.value);
  document.getElementById("audioRateVal").textContent = `${state.audioRate.toFixed(1)}x`;
  saveState(false);
};
document.getElementById("testAudioBtn").onclick = () => { onlineTTSBlockedUntil = 0; speakKorean("안녕하세요, 반갑습니다", 1.0); };
document.getElementById("testJamoBtn").onclick = () => { onlineTTSBlockedUntil = 0; speakKorean("안녕하세요. 만나서 반갑습니다.", 1.0); };

// Quiz, Typing, Grammar, List controls
document.getElementById("startQuizBtn").onclick = () => startQuiz();
document.getElementById("quizTypeSelect").onchange = () => startQuiz();
document.getElementById("quizCountSelect").onchange = () => startQuiz();

document.getElementById("startTypingBtn").onclick = () => startTyping();
document.getElementById("typeModeSelect").onchange = () => startTyping();
document.getElementById("typeCountSelect").onchange = () => startTyping();

document.getElementById("sentenceBabSelect").onchange = renderSentences;
document.getElementById("sentenceSearch").oninput = renderSentences;
document.getElementById("sentHideArtiBtn").onclick = () => {
  state.sentHideArti = !state.sentHideArti;
  document.getElementById("sentHideArtiBtn").classList.toggle("on", state.sentHideArti);
  renderSentences();
};
document.getElementById("sentHideRomBtn").onclick = () => {
  state.sentHideRom = !state.sentHideRom;
  document.getElementById("sentHideRomBtn").classList.toggle("on", state.sentHideRom);
  renderSentences();
};
document.getElementById("sentColorBtn").onclick = toggleColorWords;
document.getElementById("gramColorBtn").onclick = toggleColorWords;
document.getElementById("sentPlayAllBtn").onclick = () => {
  if (sentPlayAllRunning) stopSentencePlayAll();
  else startSentencePlayAll();
};

document.getElementById("grammarBabSelect").onchange = renderGrammar;
document.getElementById("toggleIrregularBtn").onclick = (e) => {
  showIrregular = !showIrregular; e.target.classList.toggle("on", showIrregular); renderGrammar();
};
document.getElementById("toggleSopBtn").onclick = (e) => {
  showSop = !showSop; e.target.classList.toggle("on", showSop); renderGrammar();
};

let _vocabSearchDebounce = null;
document.getElementById("listSearch").oninput = () => {
  clearTimeout(_vocabSearchDebounce);
  _vocabSearchDebounce = setTimeout(renderVocabList, 160);
};
document.getElementById("hideArtiBtn").onclick = () => {
  state.hideArti = !state.hideArti; document.getElementById("hideArtiBtn").classList.toggle("on", state.hideArti); renderVocabList();
};
document.getElementById("hideRomBtn").onclick = () => {
  state.hideRom = !state.hideRom; document.getElementById("hideRomBtn").classList.toggle("on", state.hideRom); renderVocabList();
};
document.getElementById("hideKrBtn").onclick = () => {
  state.hideKr = !state.hideKr; document.getElementById("hideKrBtn").classList.toggle("on", state.hideKr); renderVocabList();
};

function getCurrentDeckDownloadInfo() {
  const words = getBaseWords();
  let label = "";
  let fileSlug = "";
  if (typeof state.deck === "number") {
    const ch = CHAPTERS.find(c => c.bab === state.deck);
    const cleanTitle = (ch ? ch.title : "").replace(/[^a-zA-Z0-9]+/g, "_").replace(/^_|_$/g, "").slice(0, 32);
    label = ch ? `Bab ${ch.bab}: ${ch.title}` : `Bab ${state.deck}`;
    fileSlug = `Kosakata_EPS_TOPIK_Bab_${state.deck}${cleanTitle ? "_" + cleanTitle : ""}`;
  } else {
    const map = {
      srs: ["Review SRS", "Kosakata_EPS_TOPIK_Review_SRS"],
      starred: ["Ditandai Sulit", "Kosakata_EPS_TOPIK_Sulit"],
      review: ["Perlu Diulangi", "Kosakata_EPS_TOPIK_Ulangi"],
      all: ["Semua Bab (1-60)", "Kosakata_EPS_TOPIK_Semua_Bab_1-60_2024"]
    };
    const info = map[state.deck] || ["Daftar Kosakata", "Kosakata_EPS_TOPIK"];
    label = info[0];
    fileSlug = info[1];
  }
  return { words, label, fileSlug };
}

function triggerFileDownload(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 2500);
}

function downloadCurrentVocab(format) {
  const { words, label, fileSlug } = getCurrentDeckDownloadInfo();
  if (!words.length) {
    showToast("Tidak ada kosakata untuk diunduh pada deck ini.");
    return;
  }
  const statusText = (id) => {
    const st = state.progress[id];
    return st === "known" ? "Sudah Hafal" : st === "hard" ? "Ragu-ragu" : st === "again" ? "Belum Hafal" : "Baru";
  };

  if (format === "csv") {
    const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const header = ["No", "Bab", "Hangeul", "Cara Baca", "Arti Bahasa Indonesia", "Status", "Sulit", "Catatan"];
    const rows = words.map((w, i) => [
      i + 1,
      `Bab ${w.bab}`,
      w.kr,
      w.rom,
      w.arti,
      statusText(w.id),
      state.starred[w.id] ? "Ya" : "",
      state.notes[w.id] || ""
    ].map(esc).join(","));
    // UTF-8 BOM so Korean Hangeul displays properly in Microsoft Excel & Google Sheets
    const csvContent = "\uFEFF" + [header.map(esc).join(","), ...rows].join("\r\n");
    triggerFileDownload(csvContent, `${fileSlug}.csv`, "text/csv;charset=utf-8");
    showToast(`Berhasil mengunduh ${words.length} kosakata (.csv)`);
  } else {
    const lines = [
      `EPS-TOPIK Study Hub — ${label}`,
      `Total: ${words.length} kosakata`,
      "=".repeat(44),
      ""
    ];
    words.forEach((w, i) => {
      const starMark = state.starred[w.id] ? " [SULIT]" : "";
      const noteTxt = state.notes[w.id] ? `\n    Catatan: ${state.notes[w.id]}` : "";
      lines.push(`${i + 1}. ${w.kr} (${w.rom}) — ${w.arti} [${statusText(w.id)}]${starMark}${noteTxt}`);
    });
    triggerFileDownload(lines.join("\n"), `${fileSlug}.txt`, "text/plain;charset=utf-8");
    showToast(`Berhasil mengunduh ${words.length} kosakata (.txt)`);
  }
  document.getElementById("downloadVocabModal").classList.remove("open");
}

document.getElementById("downloadVocabBtn").onclick = () => {
  const { words, label } = getCurrentDeckDownloadInfo();
  if (!words.length) {
    showToast("Tidak ada kosakata untuk diunduh pada deck ini.");
    return;
  }
  document.getElementById("downloadVocabDesc").textContent = `${label} · ${words.length} kosakata siap diunduh.`;
  document.getElementById("downloadVocabModal").classList.add("open");
};
document.getElementById("dlVocabCsvBtn").onclick = () => downloadCurrentVocab("csv");
document.getElementById("dlVocabTxtBtn").onclick = () => downloadCurrentVocab("txt");
document.getElementById("closeDownloadVocabModal").onclick = () => document.getElementById("downloadVocabModal").classList.remove("open");

// Embedded Kosakata_EPS_TOPIK_Bab_1-60_2024.docx for instant topbar download
const EMBEDDED_KOSAKATA_DOCX_B64 = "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";

// Theme
document.getElementById("themeBtn").onclick = () => {
  state.theme = state.theme === "dark" ? "light" : "dark"; applyTheme(); saveState(false);
};

// Timer modal & Break Lock-Screen listeners
document.getElementById("timerPill").onclick = () => {
  syncTimerSettingsUI();
  document.getElementById("timerModal").classList.add("open");
};
document.getElementById("closeTimerModal").onclick = () => document.getElementById("timerModal").classList.remove("open");
document.getElementById("closeTimerModalTop").onclick = () => document.getElementById("timerModal").classList.remove("open");
document.getElementById("timerModal").addEventListener("click", (e) => {
  if (e.target.id === "timerModal") e.target.classList.remove("open");
});
document.getElementById("timerStartPause").onclick = toggleTimer;
document.getElementById("timerReset").onclick = () => {
  clearInterval(timerInterval);
  timerInterval = null;
  timerEndAt = 0;
  syncScreenWakeLock();
  timerSeconds = (timerIsBreak ? timerBreakMin : timerFocusMin) * 60;
  if (!timerIsBreak) hideBreakLockOverlay();
  updateTimerUI();
};
document.getElementById("timerSwitchPhase").onclick = () => {
  clearInterval(timerInterval);
  timerInterval = null;
  timerEndAt = 0;
  syncScreenWakeLock();
  timerIsBreak = !timerIsBreak;
  timerSeconds = (timerIsBreak ? timerBreakMin : timerFocusMin) * 60;
  if (!timerIsBreak) hideBreakLockOverlay();
  updateTimerUI();
};
document.querySelectorAll("#timerModalPresets .timer-preset-btn").forEach(btn => {
  btn.onclick = () => {
    const [f, b] = btn.dataset.preset.split(",").map(Number);
    applyTimerConfig(f, b, true);
    showToast(`Timer diatur ke ${f}m fokus / ${b}m jeda.`);
  };
});
document.getElementById("timerApplyCustomBtn").onclick = () => {
  const f = document.getElementById("timerFocusInput").value;
  const b = document.getElementById("timerBreakInput").value;
  applyTimerConfig(f, b, true);
  showToast(`Durasi kustom disimpan: ${timerFocusMin}m fokus / ${timerBreakMin}m jeda.`);
};
["timerFocusInput", "timerBreakInput"].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener("keydown", (e) => {
    if (e.key === "Enter") document.getElementById("timerApplyCustomBtn").click();
  });
});
document.getElementById("timerBreakLockToggle").onchange = (e) => {
  timerLockOnBreak = !!e.target.checked;
  saveTimerSettings();
  syncTimerSettingsUI();
  if (!timerLockOnBreak) hideBreakLockOverlay();
};
document.getElementById("breakLockPauseBtn").onclick = toggleTimer;
const _bSkipBtn = document.getElementById("breakLockSkipBtn");
_bSkipBtn.addEventListener("pointerdown", beginBreakHoldSkip);
_bSkipBtn.addEventListener("pointerup", cancelBreakHoldSkip);
_bSkipBtn.addEventListener("pointerleave", cancelBreakHoldSkip);
_bSkipBtn.addEventListener("pointercancel", cancelBreakHoldSkip);

// Stats & Backup Modal
function openBackupModal() {
  const st = getChapterStats(ALL_WORDS);
  const pct = Math.round((st.known / st.total) * 100);
  const dueCnt = getDueSrsWords().length;
  document.getElementById("statsSummaryText").innerHTML =
    `Total Hafal: <strong>${st.known}/${st.total} (${pct}%)</strong> • Ragu: <strong>${st.hard}</strong> • Belum: <strong>${st.again}</strong> • SRS Jatuh Tempo: <strong>${dueCnt}</strong> • Streak: <strong> ${state.streak.count} hari</strong>.`;
  document.getElementById("dailyGoalInput").value = state.dailyGoal || 30;
  document.getElementById("backupModal").classList.add("open");
}
document.getElementById("globalStatsBtn").onclick = openBackupModal;
document.getElementById("focusModeBtn").onclick = () => {
  syncTimerSettingsUI();
  document.getElementById("focusStartModal").classList.add("open");
};
document.getElementById("closeFocusStartModal").onclick = () => document.getElementById("focusStartModal").classList.remove("open");
document.getElementById("closeFocusStartModalTop").onclick = () => document.getElementById("focusStartModal").classList.remove("open");
document.getElementById("focusStartModal").addEventListener("click", (e) => {
  if (e.target.id === "focusStartModal") e.target.classList.remove("open");
});
document.querySelectorAll("#focusGoalTypeGrid .focus-opt-btn").forEach(btn => {
  btn.onclick = () => {
    focusGoalChoice = btn.dataset.fgoal || "either";
    document.querySelectorAll("#focusGoalTypeGrid .focus-opt-btn").forEach(b => b.classList.toggle("active", b === btn));
  };
});
document.querySelectorAll("#focusDurationPresets .timer-preset-btn").forEach(btn => {
  btn.onclick = () => {
    const f = Number(btn.dataset.fmin) || 25;
    const b = Number(btn.dataset.bmin) || 5;
    applyTimerConfig(f, b, !timerInterval);
  };
});
["focusCustomMinInput", "focusBreakMinInput"].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.onchange = () => {
    const f = document.getElementById("focusCustomMinInput").value;
    const b = document.getElementById("focusBreakMinInput").value;
    applyTimerConfig(f, b, !timerInterval);
  };
});
document.getElementById("focusBreakLockToggle").onchange = (e) => {
  timerLockOnBreak = !!e.target.checked;
  saveTimerSettings();
  syncTimerSettingsUI();
};
document.getElementById("confirmStartFocusBtn").onclick = startFocusMode;
document.getElementById("focusResumeBtn").onclick = () => {
  document.getElementById("focusDistractOverlay").classList.remove("open");
  requestAppFullscreen();
};
const _fExitBtn = document.getElementById("focusExitHoldBtn");
_fExitBtn.addEventListener("pointerdown", beginFocusHoldExit);
_fExitBtn.addEventListener("pointerup", cancelFocusHoldExit);
_fExitBtn.addEventListener("pointerleave", cancelFocusHoldExit);
_fExitBtn.addEventListener("pointercancel", cancelFocusHoldExit);

document.getElementById("schedulePill").onclick = () => {
  renderScheduleModal();
  document.getElementById("scheduleModal").classList.add("open");
};
document.getElementById("closeScheduleModal").onclick = () => document.getElementById("scheduleModal").classList.remove("open");
document.getElementById("closeScheduleModalTop").onclick = () => document.getElementById("scheduleModal").classList.remove("open");
document.getElementById("scheduleModal").addEventListener("click", (e) => {
  if (e.target.id === "scheduleModal") e.target.classList.remove("open");
});
document.querySelectorAll(".sched-filter-btn").forEach(btn => {
  btn.onclick = () => {
    schedFilterMode = btn.dataset.sfilter || "all";
    document.querySelectorAll(".sched-filter-btn").forEach(b => b.classList.toggle("active", b === btn));
    renderScheduleModal();
  };
});
document.getElementById("schedBabFilter").onchange = (e) => {
  schedFilterBab = e.target.value || "";
  renderScheduleModal();
};
document.getElementById("reconcileSchedBtn").onclick = () => reconcileScheduleData(true);
document.getElementById("exportSchedCsvBtn").onclick = () => exportScheduleHistory("csv");
document.getElementById("exportSchedJsonBtn").onclick = () => exportScheduleHistory("json");
function triggerCalendarSlideAnim(dir) {
  const g = document.getElementById("schedCalGrid");
  if (!g) return;
  g.classList.remove("cal-anim-next", "cal-anim-prev");
  void g.offsetWidth;
  g.classList.add(dir === "prev" ? "cal-anim-prev" : "cal-anim-next");
}
document.getElementById("schedCalPrev").onclick = () => {
  schedCalMonth -= 1;
  if (schedCalMonth < 0) { schedCalMonth = 11; schedCalYear -= 1; }
  renderScheduleCalendar();
  triggerCalendarSlideAnim("prev");
};
document.getElementById("schedCalNext").onclick = () => {
  schedCalMonth += 1;
  if (schedCalMonth > 11) { schedCalMonth = 0; schedCalYear += 1; }
  renderScheduleCalendar();
  triggerCalendarSlideAnim("next");
};
document.getElementById("schedCalToday").onclick = () => {
  const now = new Date();
  schedCalYear = now.getFullYear();
  schedCalMonth = now.getMonth();
  schedSelectedDate = todayStr(0);
  renderScheduleCalendar();
};

document.getElementById("streakPill").onclick = openBackupModal;
document.getElementById("closeBackupModal").onclick = () => document.getElementById("backupModal").classList.remove("open");

document.getElementById("saveGoalBtn").onclick = () => {
  const v = parseInt(document.getElementById("dailyGoalInput").value, 10);
  if (v >= 5 && v <= 300) {
    state.dailyGoal = v; saveState(); renderHeader();
    showToast(`Target harian diubah ke ${v} kartu/hari.`);
  }
};
document.getElementById("exportBtn").onclick = () => {
  const payload = JSON.stringify({
    progress: state.progress, srs: state.srs, starred: state.starred, notes: state.notes, examsPassed: state.examsPassed, grammarMastery: state.grammarMastery || {},
    daily: state.daily, streak: state.streak, dailyGoal: state.dailyGoal,
    customSentences: typeof loadTransletItems === "function" ? loadTransletItems() : [],
    jemahGlossCache: typeof loadJemahGlossCache === "function" ? loadJemahGlossCache() : {},
    exportedAt: new Date().toISOString()
  }, null, 2);
  const blob = new Blob([payload], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = "progres_eps_topik_bab1-30_2024.json"; a.click();
  URL.revokeObjectURL(url);
  showToast("File backup berhasil diunduh.");
};
document.getElementById("importTriggerBtn").onclick = () => document.getElementById("importFileInput").click();
document.getElementById("importFileInput").onchange = (e) => {
  const file = e.target.files[0]; if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (data.progress) state.progress = data.progress;
      if (data.srs) state.srs = data.srs;
      if (data.starred) state.starred = data.starred;
      if (data.notes) state.notes = data.notes;
      if (data.examsPassed) state.examsPassed = data.examsPassed;
      if (data.grammarMastery && typeof data.grammarMastery === "object") state.grammarMastery = data.grammarMastery;
      if (data.streak) state.streak = data.streak;
      if (data.dailyGoal) state.dailyGoal = data.dailyGoal;
  if (Array.isArray(data.customSentences) && typeof saveTransletItems === "function") {
    saveTransletItems(data.customSentences, false);
    if (typeof updateTransletBadge === "function") updateTransletBadge();
  }
  if (data.jemahGlossCache && typeof data.jemahGlossCache === "object" && typeof mergeJemahGlossCache === "function") {
    mergeJemahGlossCache(data.jemahGlossCache, false);
  }
  if (state.mode === "translet" && typeof renderTransletView === "function") renderTransletView();
      if (Array.isArray(data.customSentences) && typeof saveTransletItems === "function") {
        saveTransletItems(data.customSentences, false);
        if (typeof updateTransletBadge === "function") updateTransletBadge();
      }
      if (data.jemahGlossCache && typeof data.jemahGlossCache === "object" && typeof mergeJemahGlossCache === "function") {
        mergeJemahGlossCache(data.jemahGlossCache, false);
      }
      if (state.mode === "translet" && typeof renderTransletView === "function") renderTransletView();
      saveState(); renderSidebar(); renderHeader(); rebuildFlashcardDeck();
      if (state.mode === "list") renderVocabList();
      if (state.mode === "grammar") renderGrammar();
      if (state.mode === "exam" && !examSession) renderExamLobby();
      document.getElementById("backupModal").classList.remove("open");
      showToast("Progres berhasil dimuat.");
    } catch (err) { showToast("File JSON tidak valid."); }
  };
  reader.readAsText(file); e.target.value = "";
};
document.getElementById("resetAllBtn").onclick = async () => {
  if (!(await askConfirm("Hapus SEMUA progres hafalan, jadwal SRS, bintang, dan catatan?", "Hapus Semua Progres", "Hapus Total", true))) return;
  state.progress = {}; state.srs = {}; state.starred = {}; state.notes = {}; state.examsPassed = {}; state.grammarMastery = {}; state.deck = 1;
  saveState(); renderSidebar(); renderHeader(); rebuildFlashcardDeck();
  if (state.mode === "list") renderVocabList();
  document.getElementById("backupModal").classList.remove("open");
  showToast("Semua progres telah dihapus.");
};

document.querySelectorAll(".modal-backdrop").forEach(m => {
  if (m.id === "confirmModal") return;
  m.onclick = (e) => { if (e.target === m) m.classList.remove("open"); };
});

// Keyboard shortcuts
document.addEventListener("keydown", (e) => {
  if (document.body.classList.contains("break-lock-active")) {
    e.preventDefault();
    return;
  }
  const distractOv = document.getElementById("focusDistractOverlay");
  if (distractOv && distractOv.classList.contains("open")) {
    e.preventDefault();
    return;
  }
  const openModal = document.querySelector(".modal-backdrop.open");
  if (openModal) {
    if (e.key === "Escape") {
      if (openModal.id === "confirmModal") document.getElementById("confirmCancelBtn").click();
      else openModal.classList.remove("open");
    }
    return;
  }
  if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.tagName === "SELECT") return;
  if (e.key === "[") { toggleSidebarPanel(); return; }
  if (state.mode === "quiz") {
    const mapKey = { "1": 0, "2": 1, "3": 2, "4": 3, "a": 0, "b": 1, "c": 2, "d": 3 };
    const k = e.key.toLowerCase();
    if (!quizAnswered && k in mapKey) {
      const opts = document.querySelectorAll(".quiz-opt");
      if (opts[mapKey[k]]) opts[mapKey[k]].click();
    } else if (quizAnswered && (e.key === "Enter" || e.code === "Space")) {
      e.preventDefault(); const nb = document.getElementById("quizNextBtn"); if (nb) nb.click();
    }
    return;
  }
  if (state.mode !== "flashcard") return;
  if (e.code === "Space" || e.key === "Enter") { e.preventDefault(); flipCard(); }
  else if (e.key === "ArrowRight") { stopAutoPlay(); if (fcIndex < fcDeck.length - 1) { fcIndex++; isFlipped = false; renderFlashcard(); } }
  else if (e.key === "ArrowLeft") { stopAutoPlay(); if (fcIndex > 0) { fcIndex--; isFlipped = false; renderFlashcard(); } }
  else if (e.key === "1") rateCard("again");
  else if (e.key === "2") rateCard("hard");
  else if (e.key === "3") rateCard("known");
  else if (e.key.toLowerCase() === "a" && fcDeck[fcIndex]) speakKorean(fcDeck[fcIndex].kr, 1.0);
  else if (e.key.toLowerCase() === "b") toggleStarCurrent();
  else if (e.key.toLowerCase() === "n") openNoteModal();
  else if (e.key.toLowerCase() === "z" && (!e.altKey)) { e.preventDefault(); undoLastFlashcardRating(); }
});

// Touch swipe
let touchStartX = 0, touchStartY = 0, justSwiped = false;
const cardScene = document.getElementById("cardScene");
cardScene.addEventListener("touchstart", e => {
  touchStartX = e.changedTouches[0].clientX; touchStartY = e.changedTouches[0].clientY;
}, { passive: true });
cardScene.addEventListener("touchend", e => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;
  if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.3) {
    justSwiped = true;
    setTimeout(() => { justSwiped = false; }, 280);
    stopAutoPlay();
    if (dx < 0 && fcIndex < fcDeck.length - 1) { fcIndex++; isFlipped = false; renderFlashcard(); }
    else if (dx > 0 && fcIndex > 0) { fcIndex--; isFlipped = false; renderFlashcard(); }
  }
}, { passive: true });


// ==================== GOOGLE SHEETS CLOUD SYNC ENGINE ====================
let cloudSyncTimer = null;
let cloudSyncState = "idle"; // 'idle' | 'syncing' | 'ok' | 'warn' | 'err'
let cloudLastMsg = "Belum terhubung ke Google Sheets.";

function formatTimeShort(ts) {
  if (!ts) return "-";
  try {
    return new Date(ts).toLocaleString("id-ID", {
      day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", second: "2-digit"
    });
  } catch (e) { return String(ts); }
}

function buildCloudPayload() {
  const globalStats = getChapterStats(ALL_WORDS);
  globalStats.srsDue = getDueSrsWords().length;
  const chapterRows = CHAPTERS.map(c => {
    const st = getChapterStats(c.words);
    const ex = state.examsPassed && state.examsPassed[String(c.bab)];
    return {
      vol: c.vol || (c.bab <= 30 ? 1 : 2),
      bab: c.bab,
      title: c.title,
      total: st.total,
      known: st.known,
      hard: st.hard,
      again: st.again,
      unseen: st.unseen,
      examPassed: !!(ex && ex.passed),
      examBest: ex ? (ex.bestScore || 0) : 0
    };
  });
  return {
    action: "save",
    stats: globalStats,
    chapters: chapterRows,
    data: {
      progress: state.progress,
      srs: state.srs,
      starred: state.starred,
      notes: state.notes,
      examsPassed: state.examsPassed,
      grammarMastery: state.grammarMastery || {},
      ubtHistory: state.ubtHistory,
      mfgFocus: state.mfgFocus,
      flexUnlock: state.flexUnlock,
      newWordGoal: state.newWordGoal,
      dailyNew: state.dailyNew,
      dailyScheduleLog: state.dailyScheduleLog || {},
      everKnown: state.everKnown || {},
      daily: state.daily,
      streak: state.streak,
      dailyGoal: state.dailyGoal,
      customSentences: typeof loadTransletItems === "function" ? loadTransletItems() : [],
      jemahGlossCache: typeof loadJemahGlossCache === "function" ? loadJemahGlossCache() : {},
      updatedAt: state.updatedAt || Date.now()
    }
  };
}

function updateCloudUI() {
  const pill = document.getElementById("cloudPill");
  const label = document.getElementById("cloudPillLabel");
  const box = document.getElementById("cloudStatusBox");
  if (!pill || !label) return;

  pill.classList.remove("cloud-ok", "cloud-syncing", "cloud-warn", "cloud-err");

  if (!state.cloudUrl) {
    label.textContent = "Cloud: Off";
  } else if (cloudSyncState === "syncing") {
    pill.classList.add("cloud-syncing");
    label.textContent = "Sync...";
  } else if (cloudSyncState === "err") {
    pill.classList.add("cloud-err");
    label.textContent = "Gagal";
  } else if (state.pendingSync || !navigator.onLine) {
    pill.classList.add("cloud-warn");
    label.textContent = navigator.onLine ? "Antre" : "Offline";
  } else {
    pill.classList.add("cloud-ok");
    label.textContent = "Tersinkron";
  }

  if (box) {
    const connText = state.cloudUrl
      ? (navigator.onLine ? "URL Terpasang (Online)" : "URL Terpasang (Sedang Offline)")
      : "Belum dihubungkan";
    box.innerHTML = `
      <div><strong>Koneksi:</strong> ${connText}</div>
      <div><strong>Terakhir Tersinkron:</strong> ${formatTimeShort(state.lastSyncedAt)}</div>
      <div style="margin-top:4px;color:var(--primary)"><strong>Status:</strong> ${escapeHtml(cloudLastMsg)}</div>
    `;
  }
}

function scheduleCloudSync() {
  if (!state.cloudUrl || !state.cloudAuto) return;
  clearTimeout(cloudSyncTimer);
  cloudSyncState = "warn";
  cloudLastMsg = "Menunggu jeda 2,5 detik sebelum menyimpan ke Google Sheets...";
  updateCloudUI();
  cloudSyncTimer = setTimeout(() => {
    cloudPush(false);
  }, 2500);
}

async function cloudPush(isManual = false, force = false) {
  if (!state.cloudUrl) {
    if (isManual) showToast("Tempel URL Web App Google Sheets terlebih dahulu.");
    return false;
  }
  if (!navigator.onLine) {
    state.pendingSync = true;
    saveState(false);
    cloudLastMsg = "Sedang offline. Progres aman di perangkat & akan otomatis terkirim saat online.";
    updateCloudUI();
    if (isManual) showToast("Tidak ada internet — akan otomatis sync saat online.");
    return false;
  }

  clearTimeout(cloudSyncTimer);
  cloudSyncState = "syncing";
  cloudLastMsg = "Mengunggah progres ke Google Sheets...";
  updateCloudUI();

  try {
    const payload = buildCloudPayload();
    if (force) payload.force = true;
    const res = await fetch(state.cloudUrl, {
      method: "POST",
      mode: "cors",
      redirect: "follow",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    const text = await res.text();
    let json = null;
    try { json = JSON.parse(text); } catch (e) {}

    if (json && json.ok) {
      state.lastSyncedAt = Date.now();
      state.pendingSync = false;
      cloudSyncState = "ok";
      cloudLastMsg = `Tersimpan ke Google Sheets (${json.syncedWib || formatTimeShort(state.lastSyncedAt)}).`;
      saveState(false);
      if (isManual) showToast("Berhasil disimpan ke Google Sheets.");
      return true;
    } else if (json && json.conflict) {
      cloudSyncState = "warn";
      cloudLastMsg = `Konflik Sync: Data di Google Sheets (${json.cloudWib || formatTimeShort(json.cloudUpdatedAt)}) lebih baru daripada perangkat ini.`;
      updateCloudUI();
      const pullInstead = await askConfirm(
        `Data di Google Sheets (${json.cloudWib || formatTimeShort(json.cloudUpdatedAt)}) lebih baru daripada perangkat ini. Pilih "Tarik Data Cloud" agar progres terbaru tidak tertimpa, atau klik Batal untuk tetap menimpa Cloud dengan data perangkat ini.`,
        "Konflik Data Cloud Terdeteksi",
        "Tarik Data Cloud (Aman)",
        false
      );
      if (pullInstead && json.data) {
        applyCloudData(json.data, json.cloudUpdatedAt);
        showToast("Data terbaru dari Google Sheets berhasil ditarik.", "ok");
        return true;
      } else if (!pullInstead) {
        const forceOverwrite = await askConfirm(
          "Yakin ingin PAKSA TIMPA data Google Sheets yang lebih baru dengan data lokal perangkat ini?",
          "Paksa Timpa Google Sheets?",
          "Ya, Paksa Timpa",
          true
        );
        if (forceOverwrite) return cloudPush(true, true);
      }
      return false;
    } else {
      throw new Error((json && json.error) ? json.error : "Respons Apps Script tidak valid (cek izin akses 'Anyone').");
    }
  } catch (err) {
    cloudSyncState = "err";
    cloudLastMsg = `Gagal upload: ${err.message || err}`;
    updateCloudUI();
    if (isManual) showToast("Gagal upload ke Google Sheets. Cek URL & izin Deploy.");
    return false;
  }
}

function applyCloudData(data, cloudUpdatedAt) {
  if (!data) return;
  state.progress = data.progress || {};
  state.srs = data.srs || {};
  state.starred = data.starred || {};
  state.notes = data.notes || {};
  if (data.examsPassed && typeof data.examsPassed === "object") state.examsPassed = data.examsPassed;
  if (data.grammarMastery && typeof data.grammarMastery === "object") state.grammarMastery = data.grammarMastery;
  if (Array.isArray(data.ubtHistory)) state.ubtHistory = data.ubtHistory;
  if (typeof data.mfgFocus === "boolean") state.mfgFocus = data.mfgFocus;
  if (typeof data.flexUnlock === "boolean") state.flexUnlock = data.flexUnlock;
  if (data.newWordGoal) state.newWordGoal = Number(data.newWordGoal) || 15;
  if (data.dailyNew && data.dailyNew.date === todayStr(0) && Array.isArray(data.dailyNew.ids)) state.dailyNew = data.dailyNew;
  if (data.dailyScheduleLog && typeof data.dailyScheduleLog === "object") state.dailyScheduleLog = data.dailyScheduleLog;
  if (data.everKnown && typeof data.everKnown === "object") state.everKnown = data.everKnown;
  reconcileScheduleData(false);
  if (data.daily && data.daily.date === todayStr(0)) state.daily = data.daily;
  if (data.streak) state.streak = data.streak;
  if (data.dailyGoal) state.dailyGoal = data.dailyGoal;
  state.updatedAt = Number(cloudUpdatedAt) || Number(data.updatedAt) || Date.now();
  state.lastSyncedAt = Date.now();
  state.pendingSync = false;
  saveState(false);
  populateSentenceSelect();
  populateGrammarSelect();
  renderSidebar();
  renderHeader();
  rebuildFlashcardDeck();
  if (state.mode === "list") renderVocabList();
  if (state.mode === "grammar") renderGrammar();
  if (state.mode === "exam" && !examSession) renderExamLobby();
  if (state.mode === "ubt" && !ubtSession) renderUbtLobby();
}

async function cloudPull(isAutoBoot = false) {
  if (!state.cloudUrl) {
    if (!isAutoBoot) showToast("Tempel URL Web App Google Sheets terlebih dahulu.");
    return false;
  }
  if (!navigator.onLine) {
    cloudLastMsg = "Offline — menggunakan data lokal perangkat.";
    updateCloudUI();
    return false;
  }

  cloudSyncState = "syncing";
  cloudLastMsg = "Memeriksa data terbaru di Google Sheets...";
  updateCloudUI();

  try {
    const sep = state.cloudUrl.includes("?") ? "&" : "?";
    const res = await fetch(`${state.cloudUrl}${sep}action=load&t=${Date.now()}`, {
      method: "GET",
      mode: "cors",
      redirect: "follow"
    });
    const text = await res.text();
    const json = JSON.parse(text);
    if (!json || !json.ok) {
      throw new Error((json && json.error) ? json.error : "Respons tidak valid.");
    }

    const localCount = Object.keys(state.progress).length + Object.keys(state.starred).length + Object.keys(state.notes).length + Object.keys(state.examsPassed || {}).length + (state.ubtHistory || []).length;
    const cloudUpdated = Number(json.updatedAt) || 0;

    if (!json.hasData || !json.data) {
      if (localCount > 0) {
        cloudLastMsg = "Sheet masih kosong — mengunggah progres lokal ke Cloud...";
        updateCloudUI();
        return await cloudPush(!isAutoBoot);
      }
      cloudSyncState = "ok";
      cloudLastMsg = "Terhubung! Google Sheets masih kosong dan siap menerima progres.";
      updateCloudUI();
      if (!isAutoBoot) showToast("Google Sheets belum berisi data progres.");
      return true;
    }

    if (isAutoBoot) {
      if (localCount === 0 || cloudUpdated > (state.updatedAt || 0)) {
        applyCloudData(json.data, cloudUpdated);
        cloudSyncState = "ok";
        cloudLastMsg = "Progres terbaru berhasil ditarik dari Google Sheets.";
        updateCloudUI();
        showToast("Progres terbaru disinkronkan dari Google Sheets.");
      } else if ((state.updatedAt || 0) > cloudUpdated || state.pendingSync) {
        await cloudPush(false);
      } else {
        cloudSyncState = "ok";
        cloudLastMsg = "Data perangkat sudah sama dengan Google Sheets.";
        updateCloudUI();
      }
      return true;
    } else {
      if (localCount > 0 && (state.updatedAt || 0) > cloudUpdated) {
        if (!(await askConfirm("Data di perangkat ini lebih baru daripada Google Sheets. Tetap timpa dengan data dari Google Sheets?", "Timpa Data Lokal", "Tetap Timpa", false))) {
          cloudSyncState = "ok";
          cloudLastMsg = "Penarikan data dibatalkan.";
          updateCloudUI();
          return false;
        }
      }
      applyCloudData(json.data, cloudUpdated);
      cloudSyncState = "ok";
      cloudLastMsg = "Data berhasil ditarik dari Google Sheets.";
      updateCloudUI();
      showToast("Data berhasil dipulihkan dari Google Sheets.");
      return true;
    }
  } catch (err) {
    cloudSyncState = "err";
    cloudLastMsg = `Gagal terhubung: ${err.message || err}`;
    updateCloudUI();
    if (!isAutoBoot) showToast("Gagal menarik data dari Google Sheets.");
    return false;
  }
}

async function testAndSaveCloudUrl() {
  const rawUrl = document.getElementById("cloudUrlInput").value.trim();
  if (!rawUrl || !rawUrl.startsWith("https://script.google.com/")) {
    showToast("URL harus dimulai dengan https://script.google.com/...");
    return;
  }
  cloudSyncState = "syncing";
  cloudLastMsg = "Menguji koneksi ke Google Apps Script...";
  updateCloudUI();

  try {
    const sep = rawUrl.includes("?") ? "&" : "?";
    const res = await fetch(`${rawUrl}${sep}action=ping&t=${Date.now()}`, {
      method: "GET",
      mode: "cors",
      redirect: "follow"
    });
    const text = await res.text();
    const json = JSON.parse(text);
    if (!json || !json.ok) throw new Error("Apps Script menolak koneksi.");

    state.cloudUrl = rawUrl;
    state.cloudAuto = document.getElementById("cloudAutoToggle").checked;
    saveState(false);
    cloudLastMsg = `Terhubung ke Spreadsheet "${json.sheetName || 'Google Sheets'}"! Menyelaraskan data...`;
    updateCloudUI();
    showToast(`Terhubung ke "${json.sheetName || 'Google Sheets'}"!`);
    await cloudPull(true);
  } catch (err) {
    cloudSyncState = "err";
    cloudLastMsg = `Koneksi gagal. Pastikan Deploy sebagai Web App & akses diatur ke "Siapa saja (Anyone)".`;
    updateCloudUI();
    showToast("Gagal terhubung! Cek URL /exec & izin Deploy 'Anyone'.");
  }
}

// Open/Close & wire Cloud Modal
document.getElementById("cloudPill").onclick = () => {
  document.getElementById("cloudUrlInput").value = state.cloudUrl || "";
  document.getElementById("cloudAutoToggle").checked = !!state.cloudAuto;
  updateCloudUI();
  document.getElementById("cloudModal").classList.add("open");
};
document.getElementById("closeCloudModal").onclick = () => document.getElementById("cloudModal").classList.remove("open");
document.getElementById("cloudAutoToggle").onchange = (e) => {
  state.cloudAuto = e.target.checked;
  saveState(false);
  showToast(state.cloudAuto ? "Auto-Sync diaktifkan." : "Auto-Sync dimatikan (gunakan tombol manual).");
};
document.getElementById("cloudTestSaveBtn").onclick = testAndSaveCloudUrl;
document.getElementById("cloudPushNowBtn").onclick = () => cloudPush(true);
document.getElementById("cloudPullNowBtn").onclick = () => cloudPull(false);
document.getElementById("cloudDisconnectBtn").onclick = async () => {
  if (!state.cloudUrl) return;
  if (!(await askConfirm("Putuskan sinkronisasi Google Sheets di perangkat ini? Data di Google Sheets tetap aman.", "Putuskan Sinkronisasi", "Putuskan", true))) return;
  clearTimeout(cloudSyncTimer);
  state.cloudUrl = "";
  state.pendingSync = false;
  cloudSyncState = "idle";
  cloudLastMsg = "Koneksi diputuskan. Penyimpanan kembali ke lokal browser.";
  document.getElementById("cloudUrlInput").value = "";
  saveState(false);
  showToast("Sinkronisasi Cloud dimatikan.");
};
document.getElementById("copyGasCodeBtn").onclick = () => {
  const codeText = document.getElementById("gasCodePreview").textContent;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(codeText).then(() => showToast("Kode Apps Script berhasil disalin."))
      .catch(() => fallbackCopyText(codeText));
  } else {
    fallbackCopyText(codeText);
  }
};
function fallbackCopyText(txt) {
  const ta = document.createElement("textarea");
  ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta); ta.select();
  try { document.execCommand("copy"); showToast("Kode Apps Script berhasil disalin."); }
  catch (e) { showToast("Silakan pilih & salin kode secara manual."); }
  document.body.removeChild(ta);
}

// Auto-flush pending sync when coming back online or closing/hiding tab
window.addEventListener("online", () => {
  updateCloudUI();
  updateAudioStatusBox();
  if (state.cloudUrl && state.pendingSync && state.cloudAuto) {
    cloudPush(false);
  }
});
window.addEventListener("offline", () => {
  updateCloudUI();
  updateAudioStatusBox();
});
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden" && state.cloudUrl && state.pendingSync && state.cloudAuto && navigator.onLine) {
    try {
      const blob = new Blob([JSON.stringify(buildCloudPayload())], { type: "text/plain;charset=utf-8" });
      navigator.sendBeacon(state.cloudUrl, blob);
    } catch (e) {}
  }
});

// Boot
document.getElementById("headerExamBtn").onclick = () => {
  switchMode("exam");
};
document.getElementById("volBtn1").onclick = () => setActiveVolume(1);
const _mfgTog = document.getElementById("mfgFocusToggle");
if (_mfgTog) {
  _mfgTog.onchange = () => {
    state.mfgFocus = _mfgTog.checked;
    saveState(true);
    renderSidebar();
    showToast(state.mfgFocus ? "Mode Fokus Manufaktur aktif (Bab 1–42, 48, 53–60 ditandai)." : "Mode Fokus Manufaktur dimatikan.");
  };
}
const _flexTog = document.getElementById("flexUnlockToggle");
if (_flexTog) {
  _flexTog.onchange = () => {
    state.flexUnlock = _flexTog.checked;
    saveState(true);
    populateSentenceSelect();
    populateGrammarSelect();
    renderSidebar();
    renderHeader();
    if (state.mode === "exam" && !examSession) renderExamLobby();
    if (state.mode === "grammar") renderGrammar();
    showToast(state.flexUnlock ? "Kunci Fleksibel aktif — Bab 53–60 (K3 & UU) bisa langsung dibuka." : "Kunci berurutan Ujian Bab diaktifkan kembali.");
  };
}
const _saveNewGoalBtn = document.getElementById("saveNewGoalBtn");
if (_saveNewGoalBtn) {
  _saveNewGoalBtn.onclick = () => {
    const val = Math.max(5, Math.min(100, parseInt(document.getElementById("newWordGoalInput").value, 10) || 15));
    state.newWordGoal = val;
    document.getElementById("newWordGoalInput").value = val;
    saveState(true);
    renderHeader();
    showToast(`Target kata baru harian diatur ke ${val} kata/hari.`);
  };
}

// Grammar Filter Chips & Mini-Drill Modal wiring
const _gFilterChapBtn = document.getElementById("gramFilterChapterBtn");
const _gFilterWeakBtn = document.getElementById("gramFilterWeakBtn");
if (_gFilterChapBtn) {
  _gFilterChapBtn.onclick = () => {
    grammarFilterMode = "chapter";
    renderGrammar();
  };
}
if (_gFilterWeakBtn) {
  _gFilterWeakBtn.onclick = () => {
    grammarFilterMode = "weak";
    renderGrammar();
  };
}
const _closeGDrillBtn = document.getElementById("closeGrammarDrillBtn");
if (_closeGDrillBtn) _closeGDrillBtn.onclick = closeGrammarMiniDrill;
const _gDrillModal = document.getElementById("grammarDrillModal");
if (_gDrillModal) {
  _gDrillModal.addEventListener("click", (e) => {
    if (e.target === _gDrillModal) closeGrammarMiniDrill();
  });
}



// ==================== LIQUID GLASS NAVIGATION BAR CONTROLLER ====================
let _tabLensStretchTimer = null;
let _lastTabLensLeft = null;

function updateTabGlassLens(animate = true) {
  const tabsBar = document.querySelector(".tabs");
  const lens = document.getElementById("tabGlassLens");
  const inner = document.getElementById("tabGlassLensInner");
  if (!tabsBar || !lens || !inner) return;
  const activeBtn = tabsBar.querySelector(".tab-btn.active");
  if (!activeBtn) {
    lens.style.opacity = "0";
    return;
  }
  const targetLeft = activeBtn.offsetLeft;
  const targetWidth = activeBtn.offsetWidth;
  if (!targetWidth) return;

  const moved = _lastTabLensLeft !== null && Math.abs(_lastTabLensLeft - targetLeft) > 2;
  _lastTabLensLeft = targetLeft;

  if (!animate) {
    lens.classList.add("no-anim");
  } else {
    lens.classList.remove("no-anim");
  }

  lens.style.width = `${targetWidth}px`;
  lens.style.transform = `translate3d(${targetLeft}px, 0, 0)`;
  lens.style.opacity = "1";

  if (!animate) {
    void lens.offsetWidth;
    lens.classList.remove("no-anim");
  } else if (moved) {
    inner.classList.remove("stretching");
    void inner.offsetWidth;
    inner.classList.add("stretching");
    if (_tabLensStretchTimer) clearTimeout(_tabLensStretchTimer);
    _tabLensStretchTimer = setTimeout(() => inner.classList.remove("stretching"), 430);
  }

  // Keep active tab comfortably visible when horizontally scrollable on mobile
  if (tabsBar.scrollWidth > tabsBar.clientWidth + 4) {
    try {
      activeBtn.scrollIntoView({ behavior: animate ? "smooth" : "auto", inline: "center", block: "nearest" });
    } catch (e) {}
  }
}

let _resizeLensRaf = 0;
window.addEventListener("resize", () => {
  if (_resizeLensRaf) return;
  _resizeLensRaf = requestAnimationFrame(() => { _resizeLensRaf = 0; updateTabGlassLens(false); });
});
if (typeof ResizeObserver !== "undefined") {
  const _tabsObsEl = document.querySelector(".tabs");
  if (_tabsObsEl) {
    new ResizeObserver(() => updateTabGlassLens(false)).observe(_tabsObsEl);
  }
}
document.querySelectorAll(".tabs .tab-btn").forEach(btn => {
  const lbl = btn.querySelector("span");
  if (lbl && !btn.getAttribute("title")) {
    btn.setAttribute("title", lbl.textContent.trim());
    btn.setAttribute("aria-label", lbl.textContent.trim());
  }
});
requestAnimationFrame(() => updateTabGlassLens(false));
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => updateTabGlassLens(false));
}

document.getElementById("volBtn2").onclick = () => setActiveVolume(2);
loadState();
if (typeof state.deck === "number") state.activeVolume = state.deck <= 30 ? 1 : 2;
if (document.getElementById("mfgFocusToggle")) document.getElementById("mfgFocusToggle").checked = !!state.mfgFocus;
if (document.getElementById("flexUnlockToggle")) document.getElementById("flexUnlockToggle").checked = !!state.flexUnlock;
if (document.getElementById("newWordGoalInput")) document.getElementById("newWordGoalInput").value = state.newWordGoal || 15;
applyColorWordsUI();
populateGrammarSelect();
populateSentenceSelect();
if (typeof state.deck === "number") {
  document.getElementById("grammarBabSelect").value = String(state.deck);
  document.getElementById("sentenceBabSelect").value = String(state.deck);
}
document.getElementById("dirBtn").textContent = state.dir === "kr2id" ? "KR → ID" : "ID → KR";
document.getElementById("romBtn").textContent = `Baca: ${state.showRomFront ? "ON" : "OFF"}`;
document.getElementById("romBtn").classList.toggle("on", state.showRomFront);
document.getElementById("autoAudioBtn").innerHTML = UI_ICONS.volume + `<span>Auto: ${state.autoAudio ? "ON" : "OFF"}</span>`;
document.getElementById("autoAudioBtn").classList.toggle("on", state.autoAudio);

// Wire Undo button, Multi-Tab Storage Sync, Pending Cloud Flush & Visibility Timer/WakeLock Sync
const _fcUndoBtn = document.getElementById("fcUndoBtn");
if (_fcUndoBtn) _fcUndoBtn.onclick = undoLastFlashcardRating;

window.addEventListener("storage", (e) => {
  if (e.key === STORAGE_KEY && e.newValue) {
    loadState();
    applyTheme();
    renderSidebar();
    renderHeader();
    if (state.mode === "flashcard") renderFlashcard();
    else if (state.mode === "list") renderVocabList();
    showToast("Progres disinkronkan dari tab lain.");
  } else if (e.key === TIMER_SETTINGS_KEY && e.newValue) {
    loadTimerSettings();
    syncTimerSettingsUI();
    updateTimerUI();
  }
});

function flushPendingCloudSync() {
  if (state.pendingSync && state.cloudUrl && state.cloudAuto && navigator.onLine) {
    clearTimeout(cloudSyncTimer);
    cloudPush(false);
  }
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    flushPendingCloudSync();
  } else {
    syncPomodoroFromClock();
    if (focusSession) {
      const rem = Math.max(0, Math.ceil((focusSession.endAt - Date.now()) / 1000));
      focusSession.remainingSec = rem;
      updateFocusLiveUI();
    }
    syncScreenWakeLock();
  }
});

window.addEventListener("pagehide", () => {
  flushPendingCloudSync();
});


// ==================== DRILL UBT: ANGKA (NATIVE VS SINO) & VISUAL SVG ====================
let drillSubMode = "numbers"; // "numbers" | "visual"
let drillScore = 0, drillTotal = 0;
let currentDrillQ = null;
let drillAnswered = false;
let drillAudioPlaysLeft = 2;
let drillTextRevealed = false;
let drillVisualOrder = [];
let drillVisualCursor = 0;

const SINO_DIGITS = ["영", "일", "이", "삼", "사", "오", "육", "칠", "팔", "구"];
const NATIVE_HOURS = ["", "한", "두", "세", "네", "다섯", "여섯", "일곱", "여덟", "아홉", "열", "열한", "열두"];
const NATIVE_COUNT = ["", "한", "두", "세", "네", "다섯", "여섯", "일곱", "여덟", "아홉", "열", "열한", "열두", "열세", "열네", "열다섯"];

function toSinoUnder10000(n) {
  if (n === 0) return "";
  let s = "";
  const th = Math.floor(n / 1000);
  const hu = Math.floor((n % 1000) / 100);
  const te = Math.floor((n % 100) / 10);
  const on = n % 10;
  if (th > 0) s += (th === 1 ? "" : SINO_DIGITS[th]) + "천";
  if (hu > 0) s += (hu === 1 ? "" : SINO_DIGITS[hu]) + "백";
  if (te > 0) s += (te === 1 ? "" : SINO_DIGITS[te]) + "십";
  if (on > 0) s += SINO_DIGITS[on];
  return s;
}

function toSinoKorean(n) {
  if (n === 0) return "영";
  const man = Math.floor(n / 10000);
  const rem = n % 10000;
  let out = "";
  if (man > 0) out += (man === 1 ? "" : toSinoUnder10000(man)) + "만";
  if (rem > 0) out += (out ? " " : "") + toSinoUnder10000(rem);
  return out;
}

function monthToKorean(m) {
  if (m === 6) return "유월";
  if (m === 10) return "시월";
  return toSinoKorean(m) + "월";
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateNumberDrillQuestion(cat) {
  const cats = ["time", "price", "date", "count", "phone"];
  const picked = cat === "mix" ? cats[randInt(0, cats.length - 1)] : cat;

  if (picked === "time") {
    const h = randInt(1, 12);
    const mins = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];
    const m = mins[randInt(0, mins.length - 1)];
    const kr = m === 0
      ? `${NATIVE_HOURS[h]} 시예요.`
      : (m === 30 && Math.random() < 0.45 ? `${NATIVE_HOURS[h]} 시 반이에요.` : `${NATIVE_HOURS[h]} 시 ${toSinoKorean(m)} 분이에요.`);
    const fmt = (hh, mm) => `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
    const ans = fmt(h, m);
    const opts = new Set([ans]);
    while (opts.size < 4) {
      const dh = randInt(1, 12);
      const dm = mins[randInt(0, mins.length - 1)];
      opts.add(fmt(dh, dm));
    }
    const optArr = shuffleArr([...opts]);
    return {
      category: "Jam & Menit (Native 시 + Sino 분)",
      prompt: "Dengarkan audio jam berikut, lalu pilih waktu yang tepat:",
      audioKr: kr,
      displayKr: kr,
      options: optArr,
      answer: optArr.indexOf(ans),
      explanation: `Jam memakai angka asli Korea (${NATIVE_HOURS[h]} 시 = ${h}), sedangkan menit memakai Sino-Korea (${m === 0 ? "tepat" : toSinoKorean(m) + " 분 = " + m}). Jawaban: ${ans}.`
    };
  }

  if (picked === "price") {
    const presets = [1500, 2300, 3500, 4800, 5500, 7000, 8500, 12000, 15500, 18000, 24000, 35000, 42500, 58000, 75000, 120000];
    const val = presets[randInt(0, presets.length - 1)];
    const kr = `${toSinoKorean(val)} 원이에요.`;
    const fmtW = v => v.toLocaleString("id-ID") + " 원";
    const ans = fmtW(val);
    const opts = new Set([ans]);
    while (opts.size < 4) {
      opts.add(fmtW(presets[randInt(0, presets.length - 1)]));
    }
    const optArr = shuffleArr([...opts]);
    return {
      category: "Harga & Mata Uang (Sino-Korea · 원)",
      prompt: "Dengarkan harga berikut, lalu pilih nominal yang benar:",
      audioKr: kr,
      displayKr: kr,
      options: optArr,
      answer: optArr.indexOf(ans),
      explanation: `Nominal uang selalu memakai Sino-Korea. 10.000 = 만, 1.000 = 천, 100 = 백. "${kr}" = ${ans}.`
    };
  }

  if (picked === "date") {
    const m = randInt(1, 12);
    const d = randInt(1, 28);
    const kr = `${monthToKorean(m)} ${toSinoKorean(d)} 일이에요.`;
    const bulanId = ["", "Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    const fmtD = (mm, dd) => `${dd} ${bulanId[mm]}`;
    const ans = fmtD(m, d);
    const opts = new Set([ans]);
    while (opts.size < 4) {
      opts.add(fmtD(randInt(1, 12), randInt(1, 28)));
    }
    const optArr = shuffleArr([...opts]);
    return {
      category: "Tanggal & Bulan (Sino-Korea · 월/일)",
      prompt: "Dengarkan tanggal berikut, lalu pilih jawaban yang sesuai:",
      audioKr: kr,
      displayKr: kr,
      options: optArr,
      answer: optArr.indexOf(ans),
      explanation: `Tanggal memakai Sino-Korea. Perhatikan pengecualian bulan 6 = 유월 dan bulan 10 = 시월. "${kr}" = ${ans}.`
    };
  }

  if (picked === "count") {
    const units = [
      { u: "개", id: "buah", obj: "상자 (kotak)" },
      { u: "명", id: "orang", obj: "근로자 (pekerja)" },
      { u: "대", id: "unit mesin", obj: "기계 (mesin)" },
      { u: "병", id: "botol", obj: "물 (air)" }
    ];
    const u = units[randInt(0, units.length - 1)];
    const n = randInt(1, 12);
    const kr = `${NATIVE_COUNT[n]} ${u.u} 있어요.`;
    const ans = `${n} ${u.id}`;
    const opts = new Set([ans]);
    while (opts.size < 4) {
      opts.add(`${randInt(1, 12)} ${u.id}`);
    }
    const optArr = shuffleArr([...opts]);
    return {
      category: `Satuan Benda (Native Korea · ${u.u})`,
      prompt: `Dengarkan jumlah ${u.obj} berikut:`,
      audioKr: kr,
      displayKr: kr,
      options: optArr,
      answer: optArr.indexOf(ans),
      explanation: `Satuan ${u.u} (${u.id}) menggunakan angka asli Korea (한/두/세/네/다섯...). "${kr}" = ${ans}.`
    };
  }

  // phone
  const mid = `${randInt(2, 9)}${randInt(0, 9)}${randInt(0, 9)}${randInt(0, 9)}`;
  const end = `${randInt(1, 9)}${randInt(0, 9)}${randInt(0, 9)}${randInt(0, 9)}`;
  const speakDigits = str => str.split("").map(c => c === "0" ? "공" : SINO_DIGITS[Number(c)]).join(" ");
  const kr = `공일공에 ${speakDigits(mid)}에 ${speakDigits(end)}이에요.`;
  const ans = `010-${mid}-${end}`;
  const opts = new Set([ans]);
  while (opts.size < 4) {
    const m2 = `${randInt(2, 9)}${randInt(0, 9)}${randInt(0, 9)}${randInt(0, 9)}`;
    const e2 = `${randInt(1, 9)}${randInt(0, 9)}${randInt(0, 9)}${randInt(0, 9)}`;
    opts.add(`010-${m2}-${e2}`);
  }
  const optArr = shuffleArr([...opts]);
  return {
    category: "Nomor Telepon (Sino-Korea · 공/에)",
    prompt: "Dengarkan nomor telepon berikut, lalu pilih angka yang tepat:",
    audioKr: kr,
    displayKr: kr,
    options: optArr,
    answer: optArr.indexOf(ans),
    explanation: `Nomor telepon dibaca per digit dengan Sino-Korea (0 dibaca 공, tanda strip '-' dibaca 에). Jawaban: ${ans}.`
  };
}


function nextDrillQuestion() {
  drillAnswered = false;
  drillAudioPlaysLeft = 2;
  drillTextRevealed = false;
  if (drillSubMode === "numbers") {
    const cat = (document.getElementById("drillNumCatSelect") && document.getElementById("drillNumCatSelect").value) || "mix";
    currentDrillQ = generateNumberDrillQuestion(cat);
  } else {
    if (drillVisualOrder.length === 0 || drillVisualCursor >= drillVisualOrder.length) {
      drillVisualOrder = shuffleArr(VISUAL_UBT_BANK.map((_, i) => i));
      drillVisualCursor = 0;
    }
    currentDrillQ = VISUAL_UBT_BANK[drillVisualOrder[drillVisualCursor++]];
  }
  renderDrillStage(true);
}

window.playDrillAudio = function(btn) {
  if (!currentDrillQ || !currentDrillQ.audioKr) return;
  if (drillSubMode === "numbers" && !drillAnswered && drillAudioPlaysLeft <= 0) {
    showToast("Batas putar 2× habis. Pilih jawaban atau buka teks.");
    return;
  }
  if (drillSubMode === "numbers" && !drillAnswered) {
    drillAudioPlaysLeft = Math.max(0, drillAudioPlaysLeft - 1);
    const el = document.getElementById("drillPlaysLeft");
    if (el) el.textContent = String(drillAudioPlaysLeft);
    if (btn && drillAudioPlaysLeft === 0) btn.disabled = true;
  }
  speakKorean(currentDrillQ.audioKr, 1.0, btn);
};

window.toggleDrillReveal = function() {
  drillTextRevealed = !drillTextRevealed;
  const el = document.getElementById("drillKrText");
  if (el) el.classList.toggle("masked", !drillTextRevealed && !drillAnswered);
};

window.answerDrillOption = function(idx) {
  if (drillAnswered || !currentDrillQ) return;
  drillAnswered = true;
  drillTotal++;
  const isRight = idx === currentDrillQ.answer;
  if (isRight) {
    drillScore++;
    playKnownChime();
  }
  renderDrillStage(false, idx);
};

function renderDrillStage(autoPlay = false, pickedIdx = -1) {
  const host = document.getElementById("drillStageContainer");
  if (!host) return;
  if (!currentDrillQ) {
    nextDrillQuestion();
    return;
  }
  const q = currentDrillQ;
  const isNum = drillSubMode === "numbers";
  const showKr = drillAnswered || drillTextRevealed;

  host.innerHTML = `
    <div class="drill-card">
      <div class="drill-meta-row">
        <span class="drill-badge">${escapeHtml(q.category)}</span>
        <span class="drill-score-pill">Skor Sesi: ${drillScore} / ${drillTotal}</span>
      </div>
      <div style="font-size:14.5px;font-weight:700;color:var(--text);margin-bottom:8px;">${escapeHtml(q.prompt)}</div>
      ${isNum ? `
        <div class="drill-audio-box">
          <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
            <button type="button" class="audio-chip" id="drillPlayBtn" ${(!drillAnswered && drillAudioPlaysLeft <= 0) ? "disabled" : ""} onclick="playDrillAudio(this)">
              ${UI_ICONS.volume} Putar Audio (<span id="drillPlaysLeft">${drillAudioPlaysLeft}</span>/2)
            </button>
            <button type="button" class="ctrl-btn" onclick="toggleDrillReveal()">${showKr ? "Tutup Teks" : "Intip Teks Hangeul"}</button>
          </div>
          <div id="drillKrText" class="drill-kr-reveal ${showKr ? "" : "masked"}">${escapeHtml(q.displayKr)}</div>
        </div>
      ` : `
        <div class="drill-visual-stage">${q.svg}</div>
        <div style="display:flex;justify-content:center;margin-bottom:14px;">
          <button type="button" class="audio-chip" onclick="playDrillAudio(this)">${UI_ICONS.volume} Dengarkan Audio Soal</button>
        </div>
      `}
      <div class="drill-opts-grid">
        ${q.options.map((opt, i) => {
          let cls = "drill-opt-btn";
          if (drillAnswered) {
            if (i === q.answer) cls += " correct";
            else if (i === pickedIdx) cls += " wrong";
          }
          return `<button type="button" class="${cls}" ${drillAnswered ? "disabled" : ""} onclick="answerDrillOption(${i})">
            <span class="drill-opt-num">${i + 1}</span>
            <span>${escapeHtml(opt)}</span>
          </button>`;
        }).join("")}
      </div>
      ${drillAnswered ? `
        <div class="drill-explain">
          <strong>${pickedIdx === q.answer ? "Benar!" : "Kurang tepat."}</strong> ${escapeHtml(q.explanation)}
        </div>
        <div style="display:flex;justify-content:flex-end;margin-top:12px;">
          <button type="button" class="nav-btn flip-main" onclick="nextDrillQuestion()">Soal Berikutnya →</button>
        </div>
      ` : ""}
    </div>
  `;
  if (autoPlay && isNum) {
    setTimeout(() => {
      const b = document.getElementById("drillPlayBtn");
      if (b) playDrillAudio(b);
    }, 180);
  }
}

// Wire Drill UBT controls & Sentence Blind toggle


// ==================== UBT BACAAN PANJANG (안내문/PARAGRAF) & DIALOG 2-SUARA ====================

// Enrich UBT_EXTRA_BANK so full 40-question Simulasi Try Out UBT also draws from these 24 authentic items
(function enrichUbtExtraBank() {
  if (!Array.isArray(UBT_EXTRA_BANK)) return;
  const existingIds = new Set(UBT_EXTRA_BANK.map(x => x.id));
  UBT_LONG_READING_BANK.forEach(item => {
    if (!existingIds.has(item.id)) {
      UBT_EXTRA_BANK.push({
        id: item.id,
        section: "reading",
        type: "passage",
        bab: item.bab,
        category: item.category,
        prompt: item.prompt,
        passage: (item.title ? item.title + "\n" : "") + item.passage,
        options: item.options,
        answer: item.answer,
        explanation: item.explanation
      });
    }
  });
  UBT_DIALOG_2P_BANK.forEach(item => {
    if (!existingIds.has(item.id)) {
      UBT_EXTRA_BANK.push({
        id: item.id,
        section: "listening",
        type: "dialog",
        bab: item.bab,
        category: item.category,
        prompt: item.prompt,
        audioScript: item.audioScript,
        options: item.options,
        answer: item.answer,
        explanation: item.explanation
      });
    }
  });
})();

let compFilter = "all"; // "all" | "reading" | "dialog"
let compBlindMode = true;
let compQueue = [];
let compIdx = 0;
let compCorrect = 0;
let compAttempted = 0;
let compAnswered = false;
let compPaceTimer = null;
let compPaceStart = 0;

function stopCompPaceTimer() {
  if (compPaceTimer) {
    clearInterval(compPaceTimer);
    compPaceTimer = null;
  }
}

function startCompPaceTimer() {
  stopCompPaceTimer();
  compPaceStart = Date.now();
  const update = () => {
    const el = document.getElementById("compPaceClock");
    if (!el) return;
    const sec = Math.floor((Date.now() - compPaceStart) / 1000);
    el.textContent = `Waktu: ${sec} dtk (Target ≤75 dtk)`;
    el.classList.toggle("warn", sec > 60 && sec <= 75);
    el.classList.toggle("slow", sec > 75);
  };
  update();
  compPaceTimer = setInterval(update, 500);
}

function playTwoSpeakerDialog(turns, repeatCount = 2, rate = 1.0) {
  if (!Array.isArray(turns) || !turns.length) return;
  stopAllAudio();
  const myToken = ++dialogSeqToken;
  const badgeM = document.getElementById("compSpkBadgeM");
  const badgeF = document.getElementById("compSpkBadgeF");
  const statusEl = document.getElementById("compDialogStatus");

  const setActiveSpk = (spk, round, turnIdx) => {
    if (badgeM) badgeM.classList.toggle("active-m", spk === "M");
    if (badgeF) badgeF.classList.toggle("active-f", spk === "F");
    if (statusEl) {
      if (!spk) statusEl.textContent = "Selesai diputar. Pilih jawaban yang paling tepat.";
      else {
        const who = spk === "M" ? "남자 (Pria)" : "여자 (Wanita)";
        statusEl.textContent = `Putaran ${round}/${repeatCount} · ${who} berbicara (${turnIdx + 1}/${turns.length})`;
      }
    }
  };

  const playTurn = (round, turnIdx) => {
    if (myToken !== dialogSeqToken) return;
    if (turnIdx >= turns.length) {
      if (round < repeatCount) {
        if (badgeM) badgeM.classList.remove("active-m");
        if (badgeF) badgeF.classList.remove("active-f");
        if (statusEl) statusEl.textContent = `Jeda sebentar… memulai Putaran ${round + 1}/${repeatCount}`;
        dialogTurnTimer = setTimeout(() => playTurn(round + 1, 0), 1050);
      } else {
        setActiveSpk(null, round, turnIdx);
      }
      return;
    }
    const t = turns[turnIdx];
    setActiveSpk(t.spk, round, turnIdx);
    // Slight natural rate nuance between speakers so M/F feel distinct even on single-voice TTS
    const spkRate = rate === 1.0 ? (t.spk === "M" ? 0.96 : 1.03) : rate;
    speakKorean(t.kr, spkRate, null, () => {
      if (myToken !== dialogSeqToken) return;
      dialogTurnTimer = setTimeout(() => playTurn(round, turnIdx + 1), 420);
    });
  };

  playTurn(1, 0);
}

function buildCompQueue() {
  let pool = [];
  if (compFilter === "reading") pool = UBT_LONG_READING_BANK.slice();
  else if (compFilter === "dialog") pool = UBT_DIALOG_2P_BANK.slice();
  else pool = [...UBT_LONG_READING_BANK, ...UBT_DIALOG_2P_BANK];
  compQueue = shuffleArr(pool);
  compIdx = 0;
}

function updateCompScorePill() {
  const el = document.getElementById("compScorePill");
  if (!el) return;
  const pct = compAttempted ? Math.round((compCorrect / compAttempted) * 100) : 0;
  el.textContent = compAttempted ? `Skor: ${compCorrect}/${compAttempted} (${pct}%)` : "Skor: 0/0";
}

function renderCompStage() {
  const stage = document.getElementById("ubtCompStage");
  if (!stage) return;
  stopAllAudio();
  stopCompPaceTimer();

  if (!compQueue.length) buildCompQueue();
  if (compIdx >= compQueue.length) {
    const pct = compAttempted ? Math.round((compCorrect / compAttempted) * 100) : 0;
    stage.innerHTML = `
      <div class="ubt-comp-card" style="text-align:center;padding:24px 18px;">
        <span class="g-mastery-badge ${pct >= 80 ? "passed" : "retry"}" style="font-size:13px;padding:6px 14px;">
          ${pct >= 80 ? "✓ SESI TUNTAS · SIAP UBT" : "PERLU LATIHAN ULANG (Target ≥80%)"}
        </span>
        <div style="font-size:2.4rem;font-weight:900;margin:10px 0 4px;color:${pct >= 80 ? "var(--green)" : "var(--amber)"};">${pct}%</div>
        <div style="font-size:14px;color:var(--text-muted);margin-bottom:16px;">
          Kamu menyelesaikan seluruh ${compQueue.length} soal pada filter ini (Benar <strong>${compCorrect}/${compAttempted}</strong>).
        </div>
        <button type="button" class="nav-btn flip-main" id="compRestartBtn">Acak &amp; Latih Ulang Semua</button>
      </div>
    `;
    document.getElementById("compRestartBtn").onclick = () => {
      compCorrect = 0;
      compAttempted = 0;
      updateCompScorePill();
      buildCompQueue();
      renderCompStage();
    };
    return;
  }

  const q = compQueue[compIdx];
  compAnswered = false;
  const isDialog = q.type === "dialog2p";

  // Shuffle options safely while tracking correct index
  const indexedOpts = q.options.map((lbl, origIdx) => ({
    label: lbl,
    isCorrect: origIdx === q.answer
  }));
  const shuffledOpts = shuffleArr(indexedOpts);

  let bodyContent = "";
  if (isDialog) {
    const showTranscriptNow = !compBlindMode;
    bodyContent = `
      <div class="ubt-dialog-player">
        <div class="ubt-speakers-row">
          <span class="ubt-spk-badge" id="compSpkBadgeM">남자 · Pembicara Pria</span>
          <span class="ubt-spk-badge" id="compSpkBadgeF">여자 · Pembicara Wanita</span>
        </div>
        <div class="ubt-dialog-status" id="compDialogStatus">Tekan "Putar 2× (Format UBT)" untuk mendengarkan percakapan 2 orang.</div>
        <div class="ubt-dialog-controls">
          <button type="button" class="nav-btn flip-main" id="compPlay2xBtn">${UI_ICONS.volume} Putar 2× (Format UBT)</button>
          <button type="button" class="ctrl-btn" id="compPlay1xBtn">Putar 1×</button>
          <button type="button" class="ctrl-btn" id="compPlaySlowBtn">${UI_ICONS.slow} Pelan (0.8×)</button>
          <button type="button" class="ctrl-btn" id="compStopAudioBtn">Stop</button>
        </div>
      </div>
      <div id="compTranscriptWrap" style="display:${showTranscriptNow ? "block" : "none"};">
        <div class="ubt-transcript-box">
          ${q.turns.map(t => `
            <div class="ubt-turn-row">
              <span class="ubt-turn-tag ${t.spk === "M" ? "m" : "f"}">${t.spk === "M" ? "남" : "여"}</span>
              <div>
                <div class="ubt-turn-kr">${escapeHtml(t.kr)}</div>
                <div class="ubt-turn-id" data-id-trans="1" style="display:none;">${escapeHtml(t.id)}</div>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  } else {
    bodyContent = `
      <div class="ubt-passage-box">
        ${q.title ? `<div class="ubt-passage-title">${escapeHtml(q.title)}</div>` : ""}
        <div>${escapeHtml(q.passage)}</div>
      </div>
    `;
  }

  stage.innerHTML = `
    <div class="ubt-comp-card">
      <div class="ubt-comp-head">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="gdrill-type-pill">${escapeHtml(q.category)}</span>
          <span style="font-size:12.5px;font-weight:700;color:var(--text-muted);">Soal ${compIdx + 1} / ${compQueue.length} · Bab ${q.bab}</span>
        </div>
        <span class="ubt-pace-pill" id="compPaceClock">Waktu: 0 dtk (Target ≤75 dtk)</span>
      </div>
      <div style="font-family:var(--font-kr);font-size:16.5px;font-weight:800;line-height:1.45;margin-bottom:6px;">
        ${escapeHtml(q.prompt)}
      </div>
      ${bodyContent}
      <div class="quiz-options" id="compOpts">
        ${shuffledOpts.map((o, i) => `
          <button type="button" class="quiz-opt" data-idx="${i}">
            <div style="font-family:var(--font-kr);font-weight:700;font-size:15.5px;text-align:left;">
              <span style="color:var(--text-muted);margin-right:6px;">${i + 1}.</span>${escapeHtml(o.label)}
            </div>
          </button>
        `).join("")}
      </div>
      <div id="compFeedback"></div>
      <div id="compNextWrap" style="margin-top:14px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
        <button type="button" class="ctrl-btn" id="compReadAloudBtn" style="display:${isDialog ? "none" : "inline-flex"};">${UI_ICONS.volume} Dengar Teks Bacaan</button>
        <button type="button" class="nav-btn flip-main" id="compNextBtn" style="margin-left:auto;display:none;">
          ${compIdx + 1 < compQueue.length ? "Soal Berikutnya →" : "Lihat Ringkasan Sesi →"}
        </button>
      </div>
    </div>
  `;

  startCompPaceTimer();

  if (isDialog) {
    document.getElementById("compPlay2xBtn").onclick = () => playTwoSpeakerDialog(q.turns, 2, 1.0);
    document.getElementById("compPlay1xBtn").onclick = () => playTwoSpeakerDialog(q.turns, 1, 1.0);
    document.getElementById("compPlaySlowBtn").onclick = () => playTwoSpeakerDialog(q.turns, 1, 0.8);
    document.getElementById("compStopAudioBtn").onclick = () => {
      stopAllAudio();
      const s = document.getElementById("compDialogStatus");
      if (s) s.textContent = "Audio dihentikan.";
    };
  } else {
    const raBtn = document.getElementById("compReadAloudBtn");
    if (raBtn) raBtn.onclick = () => speakKorean(q.passage, 0.95, raBtn);
  }

  stage.querySelectorAll("#compOpts .quiz-opt").forEach(btn => {
    btn.onclick = () => {
      if (compAnswered) return;
      compAnswered = true;
      stopCompPaceTimer();
      compAttempted++;
      const chosenIdx = Number(btn.dataset.idx);
      const isOk = !!shuffledOpts[chosenIdx].isCorrect;
      if (isOk) {
        compCorrect++;
        playKnownChime();
      }
      recordDailyActivity();
      updateCompScorePill();

      stage.querySelectorAll("#compOpts .quiz-opt").forEach((b, i) => {
        b.disabled = true;
        if (shuffledOpts[i].isCorrect) b.classList.add("correct");
        else if (i === chosenIdx) b.classList.add("wrong");
      });

      // Reveal full transcript + Indonesian translation for Dialogs
      const tw = document.getElementById("compTranscriptWrap");
      if (tw) {
        tw.style.display = "block";
        tw.querySelectorAll('[data-id-trans="1"]').forEach(el => { el.style.display = "block"; });
      }

      const fb = document.getElementById("compFeedback");
      const transBlock = (!isDialog && q.translation)
        ? `<div style="margin-top:8px;padding-top:8px;border-top:1px dashed var(--border);font-size:12.5px;color:var(--text-secondary);"><strong>Terjemahan Teks:</strong> ${escapeHtml(q.translation)}</div>`
        : "";
      fb.innerHTML = `
        <div class="gdrill-explain-box ${isOk ? "ok" : "err"}">
          <div class="gdrill-explain-title">${isOk ? "✓ Jawaban Tepat!" : "✕ Belum Tepat"}</div>
          <div>${escapeHtml(q.explanation)}</div>
          ${transBlock}
        </div>
      `;
      const nb = document.getElementById("compNextBtn");
      if (nb) nb.style.display = "inline-flex";
    };
  });

  document.getElementById("compNextBtn").onclick = () => {
    stopAllAudio();
    stopCompPaceTimer();
    compIdx++;
    renderCompStage();
  };
}

let ubtSubView = "sim"; // "sim" | "drill" | "comp"
async function setUbtSubView(view) {
  if (view !== "sim" && ubtSession) {
    if (!(await askConfirm("Try Out UBT sedang berlangsung. Pindah tab akan membatalkan percobaan ini. Lanjutkan?", "Batalkan Try Out UBT?", "Ya, Pindah", true))) return;
    stopUbtTimer();
    ubtSession = null;
  }
  stopAllAudio();
  stopCompPaceTimer();
  ubtSubView = (view === "drill" || view === "comp") ? view : "sim";
  const simBtn = document.getElementById("ubtViewSimBtn");
  const drBtn = document.getElementById("ubtViewDrillBtn");
  const cmpBtn = document.getElementById("ubtViewCompBtn");
  const simWrap = document.getElementById("ubtContainer");
  const drWrap = document.getElementById("ubtDrillPanel");
  const cmpWrap = document.getElementById("ubtCompPanel");
  if (simBtn) simBtn.classList.toggle("on", ubtSubView === "sim");
  if (drBtn) drBtn.classList.toggle("on", ubtSubView === "drill");
  if (cmpBtn) cmpBtn.classList.toggle("on", ubtSubView === "comp");
  if (simWrap) simWrap.style.display = ubtSubView === "sim" ? "" : "none";
  if (drWrap) drWrap.style.display = ubtSubView === "drill" ? "flex" : "none";
  if (cmpWrap) cmpWrap.style.display = ubtSubView === "comp" ? "flex" : "none";
  if (ubtSubView === "drill") {
    renderDrillStage();
  } else if (ubtSubView === "comp") {
    renderCompStage();
  } else if (!ubtSession) {
    renderUbtLobby();
  }
}
const _ubtViewSimBtn = document.getElementById("ubtViewSimBtn");
const _ubtViewDrillBtn = document.getElementById("ubtViewDrillBtn");
const _ubtViewCompBtn = document.getElementById("ubtViewCompBtn");
if (_ubtViewSimBtn) _ubtViewSimBtn.onclick = () => setUbtSubView("sim");
if (_ubtViewDrillBtn) _ubtViewDrillBtn.onclick = () => setUbtSubView("drill");
if (_ubtViewCompBtn) _ubtViewCompBtn.onclick = () => setUbtSubView("comp");

// Wire Bacaan & Dialog 2-Suara filter buttons
const _compFilterAllBtn = document.getElementById("compFilterAllBtn");
const _compFilterReadBtn = document.getElementById("compFilterReadBtn");
const _compFilterDlgBtn = document.getElementById("compFilterDlgBtn");
const _compBlindToggleBtn = document.getElementById("compBlindToggleBtn");
function setCompFilter(mode) {
  compFilter = mode;
  if (_compFilterAllBtn) _compFilterAllBtn.classList.toggle("on", mode === "all");
  if (_compFilterReadBtn) _compFilterReadBtn.classList.toggle("on", mode === "reading");
  if (_compFilterDlgBtn) _compFilterDlgBtn.classList.toggle("on", mode === "dialog");
  buildCompQueue();
  renderCompStage();
}
if (_compFilterAllBtn) _compFilterAllBtn.onclick = () => setCompFilter("all");
if (_compFilterReadBtn) _compFilterReadBtn.onclick = () => setCompFilter("reading");
if (_compFilterDlgBtn) _compFilterDlgBtn.onclick = () => setCompFilter("dialog");
if (_compBlindToggleBtn) {
  _compBlindToggleBtn.onclick = () => {
    compBlindMode = !compBlindMode;
    _compBlindToggleBtn.classList.toggle("on", compBlindMode);
    _compBlindToggleBtn.textContent = compBlindMode ? "Blind 2×: ON" : "Blind 2×: OFF";
    const tw = document.getElementById("compTranscriptWrap");
    if (tw && !compAnswered) tw.style.display = compBlindMode ? "none" : "block";
  };
}

const _drillNumBtn = document.getElementById("drillSubNumBtn");
const _drillVisBtn = document.getElementById("drillSubVisBtn");
const _drillCatSel = document.getElementById("drillNumCatSelect");
const _drillNumFilter = document.getElementById("drillNumFilterGroup");
if (_drillNumBtn && _drillVisBtn) {
  _drillNumBtn.onclick = () => {
    drillSubMode = "numbers";
    _drillNumBtn.classList.add("on");
    _drillVisBtn.classList.remove("on");
    if (_drillNumFilter) _drillNumFilter.style.display = "flex";
    nextDrillQuestion();
  };
  _drillVisBtn.onclick = () => {
    drillSubMode = "visual";
    _drillVisBtn.classList.add("on");
    _drillNumBtn.classList.remove("on");
    if (_drillNumFilter) _drillNumFilter.style.display = "none";
    nextDrillQuestion();
  };
}
if (_drillCatSel) {
  _drillCatSel.onchange = () => {
    if (drillSubMode === "numbers") nextDrillQuestion();
  };
}
const _sentBlindBtn = document.getElementById("sentBlindBtn");
if (_sentBlindBtn) {
  _sentBlindBtn.onclick = () => {
    sentBlindMode = !sentBlindMode;
    sentBlindPlays = {};
    sentBlindRevealed = {};
    _sentBlindBtn.classList.toggle("on", sentBlindMode);
    _sentBlindBtn.textContent = `Blind 2×: ${sentBlindMode ? "ON" : "OFF"}`;
    renderSentences();
  };
}


// Auto immersive fullscreen on first tap when launched as installed PWA (hides Android status bar/battery/notifications)
(function setupPwaImmersiveFullscreen() {
  const isInstalledPwa =
    (window.matchMedia && (window.matchMedia("(display-mode: fullscreen)").matches || window.matchMedia("(display-mode: standalone)").matches)) ||
    window.navigator.standalone === true;
  if (!isInstalledPwa) return;
  const enterOnce = () => {
    if (!document.fullscreenElement && !document.webkitFullscreenElement) {
      requestAppFullscreen();
    }
  };
  document.addEventListener("pointerdown", enterOnce, { once: true, passive: true });
})();

// PWA Service Worker registration (activates gracefully on GitHub Pages HTTPS)
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js?v=3").catch(() => {});
  });
}

loadTimerSettings();
syncTimerSettingsUI();
updateTimerUI();
updateFlashcardUndoBtn();
renderSidebar();
renderHeader();
rebuildFlashcardDeck();
updateCloudUI();
if (state.cloudUrl && state.cloudAuto && navigator.onLine) {
  cloudPull(true);
}

// ==================== 3-STAGE OPENING SEQUENCE & WEB MOTION ENGINE ====================
function triggerMicroPop(el, cls = "micro-pop") {
  if (!el || (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
}
function triggerTextReveal(el) {
  triggerMicroPop(el, "text-reveal-in");
}
window.triggerMicroPop = triggerMicroPop;
window.triggerTextReveal = triggerTextReveal;

// 1. 3-Stage Opening Sequence (~2.4s, starts on first visible frame, tap anywhere to skip)
function playOpeningSequence() {
  const veil = document.getElementById("appIntroVeil");
  if (!veil) return;

  const s1 = document.getElementById("introStage1");
  const s2 = document.getElementById("introStage2");
  const s3 = document.getElementById("introStage3");
  const counterEl = document.getElementById("introCounter");
  const barFill = document.getElementById("introBarFill");

  // Reset cleanly in case replayed
  veil.classList.remove("done", "leaving");
  [s1, s2, s3].forEach(el => { if (el) el.classList.remove("is-active", "is-exiting"); });
  if (s1) s1.classList.add("is-active");
  if (counterEl) counterEl.textContent = "0%";
  if (barFill) barFill.style.transform = "scaleX(0)";

  let dismissed = false;
  let started = false;
  let rafId = 0;
  const timers = [];

  function dismissVeil() {
    if (dismissed) return;
    dismissed = true;
    cancelAnimationFrame(rafId);
    timers.forEach(t => clearTimeout(t));
    document.body.classList.add("app-entering");
    veil.classList.add("leaving");
    setTimeout(() => {
      veil.classList.add("done");
      if (typeof updateTabGlassLens === "function") updateTabGlassLens(false);
      if (typeof updateChapterActivePill === "function") updateChapterActivePill(false);
    }, 420);
    setTimeout(() => {
      document.body.classList.remove("app-entering");
      if (typeof updateTabGlassLens === "function") updateTabGlassLens(false);
    }, 920);
  }
  window._dismissIntroVeil = dismissVeil;

  function startSequence() {
    if (started || dismissed) return;
    started = true;

    let startT = null;
    const stage1Dur = 460;
    function tickCounter(now) {
      if (dismissed) return;
      if (startT === null) startT = now;
      const raw = Math.min(1, (now - startT) / stage1Dur);
      const eased = 1 - Math.pow(1 - raw, 3);
      const pct = Math.round(eased * 100);
      if (counterEl) counterEl.textContent = pct + "%";
      if (barFill) barFill.style.transform = `scaleX(${eased.toFixed(4)})`;
      if (raw < 1) {
        rafId = requestAnimationFrame(tickCounter);
      } else {
        // Stage 2: Welcome Reveal
        timers.push(setTimeout(() => {
          if (dismissed) return;
          if (s1) { s1.classList.remove("is-active"); s1.classList.add("is-exiting"); }
          if (s2) s2.classList.add("is-active");
        }, 70));
        // Stage 3: Brand Signature Reveal
        timers.push(setTimeout(() => {
          if (dismissed) return;
          if (s2) { s2.classList.remove("is-active"); s2.classList.add("is-exiting"); }
          if (s3) s3.classList.add("is-active");
        }, 440));
        // Curtain lift into dashboard
        timers.push(setTimeout(dismissVeil, 800));
      }
    }
    rafId = requestAnimationFrame(tickCounter);
  }

  // Wait until tab/Canvas frame is actually visible so opening never finishes off-screen
  if (document.visibilityState === "hidden") {
    const onVis = () => {
      if (document.visibilityState === "visible") {
        document.removeEventListener("visibilitychange", onVis);
        requestAnimationFrame(() => requestAnimationFrame(startSequence));
      }
    };
    document.addEventListener("visibilitychange", onVis);
  } else {
    requestAnimationFrame(() => requestAnimationFrame(startSequence));
  }
}
window.playOpeningSequence = playOpeningSequence;
playOpeningSequence();

// 2. Static Ambient Depth Layer (zero scroll-time JS/GPU overhead)

// 3. Lightweight Scroll Reveal (1 shared IntersectionObserver, trigger-once on content cards)
(function initScrollReveal() {
  if (typeof IntersectionObserver !== "function") return;
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  const REVEAL_SELECTOR = ".sent-card, .grammar-card, .ubt-mode-card, .ubt-hist-item, .stat-card";
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove("sr-pending");
        entry.target.classList.add("sr-visible");
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -18px 0px", threshold: 0.05 });

  function scanRevealTargets(root = document) {
    const els = root.querySelectorAll(REVEAL_SELECTOR);
    els.forEach(el => {
      if (el.dataset.srBound) return;
      el.dataset.srBound = "1";
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add("sr-visible");
      } else {
        el.classList.add("sr-pending");
        io.observe(el);
      }
    });
  }

  const mainEl = document.querySelector(".main");
  if (mainEl && typeof MutationObserver === "function") {
    let moRaf = 0;
    const mo = new MutationObserver(() => {
      if (moRaf) return;
      moRaf = requestAnimationFrame(() => {
        moRaf = 0;
        scanRevealTargets(mainEl);
      });
    });
    mo.observe(mainEl, { childList: true, subtree: true });
  }
  requestAnimationFrame(() => scanRevealTargets(document));
})();

// 4. Tactile Microinteractions (Star, Flashcard Rating, Audio TTS, Streak badge)
(function initMicrointeractions() {
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("#starBtn, .rate-btn, .audio-btn, .sent-audio-btn, .tts-btn, .streak-pill");
    if (!btn) return;
    triggerMicroPop(btn, "micro-pop");
    const cnt = btn.querySelector("strong, #streakLabel");
    if (cnt) triggerMicroPop(cnt, "micro-num-pop");
  }, { passive: true });
})();


/* ==================== JEMAH V27: ZERO-EMPTY GLOSS, 12-COLOR + NEUTRAL ALIGNMENT, POPOVER & GRAMMAR MODAL ==================== */
const TRANSLET_STORAGE_KEY = "eps_topik_custom_sentences_v1";
const JEMAH_GLOSS_CACHE_KEY = "eps_topik_jemah_gloss_cache_v1";
const TRANSLET_COLOR_COUNT = 12;

let transletEditingId = null;
let transletEditingSnapshot = null;
let transletHideMeaning = false;
let transletDraftOverrides = { kr: {}, id: {} }; // manual color index 0..11 or "neutral"
let _jemahActiveGrammarBab = null;
let _jemahResolveSeq = 0;

function _normalizeOverrides(ov) {
  if (!ov || typeof ov !== "object") return { kr: {}, id: {} };
  return {
    kr: (ov.kr && typeof ov.kr === "object") ? { ...ov.kr } : {},
    id: (ov.id && typeof ov.id === "object") ? { ...ov.id } : {}
  };
}

let _jemahMemoryItems = null;
let _jemahMemoryGlossCache = {};

function loadTransletItems() {
  try {
    const raw = localStorage.getItem(TRANSLET_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        _jemahMemoryItems = parsed;
        return parsed;
      }
    }
  } catch (e) {}
  return Array.isArray(_jemahMemoryItems) ? _jemahMemoryItems.slice() : [];
}

function saveTransletItems(items, triggerSync = true) {
  _jemahMemoryItems = Array.isArray(items) ? items.slice() : [];
  try {
    localStorage.setItem(TRANSLET_STORAGE_KEY, JSON.stringify(_jemahMemoryItems));
  } catch (e) {}
  if (triggerSync && typeof scheduleCloudSync === "function") scheduleCloudSync();
}

function loadJemahGlossCache() {
  let lsObj = {};
  try {
    const raw = localStorage.getItem(JEMAH_GLOSS_CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) lsObj = parsed;
    }
  } catch (e) {}
  return Object.assign({}, _jemahMemoryGlossCache, lsObj);
}

function saveJemahGlossCache(cacheObj, triggerSync = true) {
  const safeObj = (cacheObj && typeof cacheObj === "object" && !Array.isArray(cacheObj)) ? Object.assign({}, cacheObj) : {};
  _jemahMemoryGlossCache = safeObj;
  try {
    localStorage.setItem(JEMAH_GLOSS_CACHE_KEY, JSON.stringify(safeObj));
  } catch (e) {}
  if (triggerSync && typeof scheduleCloudSync === "function") scheduleCloudSync();
}

function mergeJemahGlossCache(entries, triggerSync = true) {
  if (!entries || typeof entries !== "object") return loadJemahGlossCache();
  const current = loadJemahGlossCache();
  let changed = false;
  Object.entries(entries).forEach(([k, v]) => {
    const key = String(k || "").trim();
    const val = String(v || "").trim();
    if (key && val && current[key] !== val) {
      current[key] = val;
      changed = true;
    }
  });
  if (changed) saveJemahGlossCache(current, triggerSync);
  return current;
}

function updateTransletBadge() {
  const badge = document.getElementById("transletCountBadge");
  if (!badge) return;
  const count = loadTransletItems().length;
  badge.textContent = String(count);
  badge.hidden = count === 0;
}

const TL_NO_SPLIT_WORDS = new Set([
  "같이", "많이", "빨리", "천천히", "열심히", "조용히", "깨끗이", "따뜻이",
  "어디", "여기", "거기", "저기", "우리", "나이", "아기", "고기", "가게",
  "언제", "어제", "오늘", "내일", "모두", "아주", "매우", "너무", "정말", "진짜",
  "그리고", "그러나", "그래서", "하지만", "그런데", "또", "또는", "만약", "먼저",
  "자주", "항상", "가끔", "보통", "조금", "아직", "벌써", "이미", "방금",
  "그냥", "다시", "함께", "혼자", "서로", "바로", "곧", "제일", "가장", "더",
  "베개", "담요", "아침", "점심", "저녁", "커피", "한국어"
]);

const TL_AUX_STANDALONE = new Set([
  "수", "있어요", "없어요", "있습니다", "없습니다", "있다", "없다",
  "싶어요", "싶습니다", "싶다", "해요", "합니다", "하다", "돼요", "됩니다",
  "주세요", "주십시오", "줘요", "보세요", "같아요", "같습니다",
  "거예요", "것", "줄", "뿐", "때문이에요", "때문에", "마세요", "안", "못"
]);

// Politeness & tense endings that carry no separate content-word color (NEUTRAL)
const TL_NEUTRAL_AUX_SET = new Set([
  "아요", "어요", "해요", "요", "습니다", "ㅂ니다", "습니까", "ㅂ니까",
  "입니다", "입니까", "이에요", "예요", "았어요", "었어요", "했어요",
  "았습니다", "었습니다", "했습니다", "았다", "었다", "했다", "는다", "한다", "다"
]);

const TL_AUX_ENDINGS = [
  "았었습니다", "었었습니다", "했었습니다", "으시겠어요", "시겠어요",
  "았습니다", "었습니다", "했습니다", "겠습니다", "으십시오", "하십시오",
  "았어요", "었어요", "했어요", "겠어요", "으세요", "하세요", "잖아요",
  "습니다", "ㅂ니다", "습니까", "ㅂ니까", "입니다", "입니까",
  "을까요", "ㄹ까요", "을게요", "ㄹ게요", "을래요", "ㄹ래요",
  "으면서", "으려고", "으니까", "어야", "아야", "해야",
  "이에요", "예요", "아요", "어요", "해요", "세요", "네요", "지요", "군요", "래요",
  "면서", "려고", "니까", "으면", "지만", "는데", "은데", "어서", "아서", "해서",
  "았다", "었다", "했다", "는다", "한다", "하기", "고", "면", "죠", "요", "기", "다"
];

// Noun-only connectors (와/과/하고/이랑/랑) strictly separated from verb -고!
const TL_NOUN_CONJ_PARTICLES = ["하고", "이랑", "와", "과", "랑"];

const TL_ADV_PARTICLES = [
  "에서부터", "으로부터", "에게서", "한테서", "에서는", "에서도", "으로는", "으로도",
  "까지는", "까지도", "부터는", "부터도", "에게는", "한테는",
  "에서", "으로", "부터", "까지", "에게", "한테", "처럼", "보다",
  "마다", "밖에", "이나", "께서", "에도", "에는", "에만",
  "에", "로", "도", "만", "의", "나"
];

const TL_SUBJ_PARTICLES = ["은", "는", "이", "가"];
const TL_OBJ_PARTICLES = ["을", "를"];

const TL_PARTICLE_FUNCTIONS = {
  "은": "Partikel topik (setelah konsonan) — netral",
  "는": "Partikel topik (setelah vokal) — netral",
  "이": "Partikel subjek (setelah konsonan) — netral",
  "가": "Partikel subjek (setelah vokal) — netral",
  "을": "Partikel objek (setelah konsonan) — netral",
  "를": "Partikel objek (setelah vokal) — netral",
  "와": "Partikel penghubung kata benda ('dan', setelah vokal)",
  "과": "Partikel penghubung kata benda ('dan', setelah konsonan)",
  "하고": "Partikel penghubung kata benda ('dan / bersama')",
  "랑": "Partikel penghubung kata benda ('dan', akrab)",
  "이랑": "Partikel penghubung kata benda ('dan', akrab)",
  "고": "Akhiran penghubung kata kerja/sifat ('lalu / sambil / dan')",
  "에서": "Partikel lokasi aktivitas ('di / dari')",
  "에": "Partikel waktu/lokasi statis/tujuan ('di / pada / ke')",
  "으로": "Partikel arah/alat ('ke / dengan / naik')",
  "로": "Partikel arah/alat ('ke / dengan / naik')",
  "부터": "Partikel batas awal ('mulai / dari')",
  "까지": "Partikel batas akhir ('sampai / hingga')",
  "도": "Partikel penambah ('juga')",
  "만": "Partikel pembatas ('hanya / saja')",
  "아요": "Akhiran kalimat sopan (해요체) — netral",
  "어요": "Akhiran kalimat sopan (해요체) — netral",
  "해요": "Akhiran kalimat sopan (해요체) — netral",
  "요": "Akhiran kesopanan (해요체) — netral",
  "습니다": "Akhiran kalimat formal (하십시오체) — netral",
  "ㅂ니다": "Akhiran kalimat formal (하십시오체) — netral"
};

function _isHangul(ch) {
  if (!ch) return false;
  const code = ch.charCodeAt(0);
  return code >= 0xAC00 && code <= 0xD7A3;
}

function tokenizeKoreanSentence(sentence) {
  const text = String(sentence || "").trim();
  if (!text) return [];
  const words = text.split(/\s+/).filter(Boolean);
  const groups = [];

  words.forEach((rawWord) => {
    const m = rawWord.match(/^([\(\[\"\'“‘«]*)([^\s.,?!~;:\)\]\'\"”’»]+)([.,?!~;:\)\]\'\"”’»]*)$/);
    const leadPunct = m ? m[1] : "";
    const body = m ? m[2] : rawWord;
    const trailPunct = m ? m[3] : "";

    const parts = [];
    if (leadPunct) parts.push({ text: leadPunct, type: "punct" });

    const hasHangul = Array.from(body).some(_isHangul);
    if (!hasHangul || TL_NO_SPLIT_WORDS.has(body)) {
      parts.push({ text: body, type: "core" });
    } else if (TL_AUX_STANDALONE.has(body)) {
      parts.push({ text: body, type: "aux" });
    } else {
      let matched = false;
      // 1. Check verb/adj endings (including -고 as conj-verb, -아요/어요 as aux)
      for (const end of TL_AUX_ENDINGS) {
        if (body.length > end.length && body.endsWith(end)) {
          const stem = body.slice(0, body.length - end.length);
          if (stem.length >= 1 && _isHangul(stem[stem.length - 1])) {
            const endType = end === "고" ? "conj-verb" : "aux";
            parts.push({ text: stem, type: "core" });
            parts.push({ text: end, type: endType });
            matched = true;
            break;
          }
        }
      }
      // 2. Check noun connectors (와/과/하고/랑/이랑) strictly as conj-noun
      if (!matched) {
        for (const p of TL_NOUN_CONJ_PARTICLES) {
          if (body.length > p.length && body.endsWith(p)) {
            const stem = body.slice(0, body.length - p.length);
            if (stem.length >= 1 && _isHangul(stem[stem.length - 1])) {
              parts.push({ text: stem, type: "core" });
              parts.push({ text: p, type: "conj-noun" });
              matched = true;
              break;
            }
          }
        }
      }
      // 3. Check adverbial particles
      if (!matched) {
        for (const p of TL_ADV_PARTICLES) {
          if (body.length > p.length && body.endsWith(p)) {
            const stem = body.slice(0, body.length - p.length);
            if (stem.length >= 1 && _isHangul(stem[stem.length - 1])) {
              parts.push({ text: stem, type: "core" });
              parts.push({ text: p, type: "adv" });
              matched = true;
              break;
            }
          }
        }
      }
      // 4. Check subject/topic particles (NEUTRAL)
      if (!matched) {
        for (const p of TL_SUBJ_PARTICLES) {
          if (body.length > p.length && body.endsWith(p)) {
            const stem = body.slice(0, body.length - p.length);
            if (stem.length >= 1 && _isHangul(stem[stem.length - 1])) {
              parts.push({ text: stem, type: "core" });
              parts.push({ text: p, type: "subj" });
              matched = true;
              break;
            }
          }
        }
      }
      // 5. Check object particles (NEUTRAL)
      if (!matched) {
        for (const p of TL_OBJ_PARTICLES) {
          if (body.length > p.length && body.endsWith(p)) {
            const stem = body.slice(0, body.length - p.length);
            if (stem.length >= 1 && _isHangul(stem[stem.length - 1])) {
              parts.push({ text: stem, type: "core" });
              parts.push({ text: p, type: "obj" });
              matched = true;
              break;
            }
          }
        }
      }
      if (!matched) {
        parts.push({ text: body, type: "core" });
      }
    }

    if (trailPunct) parts.push({ text: trailPunct, type: "punct" });
    groups.push(parts);
  });

  return groups;
}

// Indonesian morphological stemmer/lemmatizer (handles mem-/men-/meng-/ber-/di-/ter-/pe- and -kan/-i/-an/-nya)
function indonesianStemVariants(rawWord) {
  const w = String(rawWord || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  if (!w) return [];
  const out = new Set([w]);
  const stripSuffix = (s) => {
    const res = [s];
    for (const suf of ["kannya", "nya", "kan", "lah", "kah", "ku", "mu", "an", "i"]) {
      if (s.length > suf.length + 2 && s.endsWith(suf)) {
        res.push(s.slice(0, -suf.length));
      }
    }
    return res;
  };
  const baseForms = stripSuffix(w);
  baseForms.forEach(b => out.add(b));

  for (const b of baseForms) {
    // mem- + p-deletion (memakai -> pakai) or standard mem- (membaca -> baca)
    if (b.startsWith("mem") && b.length > 5) {
      out.add(b.slice(3));
      out.add("p" + b.slice(3));
    }
    // men- + t-deletion (menidurkan -> tidur) or standard men- (mendengar -> dengar)
    if (b.startsWith("men") && b.length > 5) {
      out.add(b.slice(3));
      out.add("t" + b.slice(3));
    }
    // meng- + k-deletion (mengambil -> ambil, mengunci -> kunci)
    if (b.startsWith("meng") && b.length > 6) {
      out.add(b.slice(4));
      out.add("k" + b.slice(4));
    }
    // meny- + s-deletion (menyelimuti -> selimut)
    if (b.startsWith("meny") && b.length > 6) {
      out.add("s" + b.slice(4));
    }
    // me- (melihat -> lihat, memakai -> pakai)
    if (b.startsWith("me") && b.length > 4) {
      out.add(b.slice(2));
    }
    // ber- / be- (berselimut -> selimut, bekerja -> kerja, belajar -> ajar/belajar)
    if (b.startsWith("ber") && b.length > 5) {
      out.add(b.slice(3));
    } else if (b.startsWith("be") && b.length > 4) {
      out.add(b.slice(2));
    }
    // di- / ter- / ke- / pe-
    for (const pre of ["ter", "di", "ke", "pe"]) {
      if (b.startsWith(pre) && b.length > pre.length + 2) {
        out.add(b.slice(pre.length));
      }
    }
  }
  return Array.from(out).filter(x => x.length >= 2);
}

// Fast bilingual stem + dictionary lookup built once from ALL_WORDS + curated core map
let _jemahVocabIndex = null;
let _jemahWordInfoMap = null;

const _JEMAH_CORE_MAP = {
  "저": ["saya", "aku"], "나": ["aku", "saya"], "제": ["saya", "aku"], "우리": ["kita", "kami"],
  "공장": ["pabrik"], "회사": ["perusahaan", "kantor"], "기숙사": ["asrama"], "집": ["rumah"],
  "일": ["kerja", "bekerja", "pekerjaan"], "일하": ["kerja", "bekerja"], "일하다": ["kerja", "bekerja"],
  "하다": ["lakukan", "melakukan"],
  "친구": ["teman", "sahabat"], "한국어": ["korea", "bahasa"], "한국": ["korea"], "인도네시아": ["indonesia"],
  "공부하": ["belajar"], "공부하다": ["belajar"], "공부": ["belajar"], "열심히": ["giat", "rajin", "sungguh"],
  "먹": ["makan"], "먹다": ["makan"], "마시": ["minum"], "마셔": ["minum"], "마시다": ["minum"], "술": ["alkohol", "miras", "bir", "arak", "soju"], "의자": ["kursi"],
  "가": ["pergi"], "가다": ["pergi"], "오": ["datang"], "오다": ["datang"],
  "살": ["tinggal", "hidup"], "살다": ["tinggal", "hidup"], "자": ["tidur"], "자다": ["tidur"],
  "보": ["lihat", "melihat", "tonton", "menonton"], "보다": ["lihat", "melihat", "menonton"],
  "사": ["beli", "membeli"], "사다": ["beli", "membeli"],
  "읽": ["baca", "membaca"], "읽다": ["baca", "membaca"], "쓰": ["tulis", "pakai"], "쓰다": ["tulis", "pakai"],
  "듣": ["dengar", "mendengar"], "듣다": ["dengar", "mendengar"], "만나": ["temu", "bertemu", "ketemu"], "만나다": ["temu", "bertemu"],
  "베개": ["bantal"], "베": ["pakai", "memakai", "berbantal"], "베다": ["pakai", "memakai", "berbantal"],
  "담요": ["selimut", "berselimut"], "덮": ["selimut", "berselimut", "tutup", "menutup"], "덮다": ["selimut", "berselimut", "tutup", "menutup"],
  "밥": ["nasi", "makanan"], "아침": ["pagi", "sarapan"], "점심": ["siang"], "저녁": ["sore", "malam"],
  "커피": ["kopi"], "빵": ["roti"], "물": ["air"], "우유": ["susu"],
  "오늘": ["hari", "ini"], "내일": ["besok"], "어제": ["kemarin"], "지금": ["sekarang"],
  "같이": ["bersama", "bareng"], "함께": ["bersama"], "많이": ["banyak"], "조금": ["sedikit"],
  "싶어요": ["ingin", "mau"], "싶습니다": ["ingin", "mau"], "싶다": ["ingin", "mau"],
  "수": ["bisa", "dapat"], "안": ["tidak"], "못": ["tidak"],
  "에서": ["di", "dari"], "에": ["di", "ke", "pada"], "부터": ["mulai", "dari", "sejak"],
  "까지": ["sampai", "hingga"], "으로": ["ke", "dengan", "naik"], "로": ["ke", "dengan", "naik"],
  "와": ["dan"], "과": ["dan"], "하고": ["dan", "dengan", "bersama"], "랑": ["dan"], "이랑": ["dan"],
  "고": ["lalu", "kemudian", "sambil", "dan"],
  "도": ["juga", "pun"], "만": ["hanya", "saja"],
  "침실": ["kamar", "tidur"], "식사": ["makan", "makanan"], "식사하다": ["makan"],
  "방": ["kamar", "ruangan"], "화장실": ["toilet", "mandi"], "부엌": ["dapur"],
  "식당": ["kantin", "restoran"], "병원": ["rumah", "sakit"], "학교": ["sekolah"]
};

const _JEMAH_FALLBACK_GLOSS = {
  "침실": "Kamar tidur",
  "한국어": "Bahasa Korea",
  "담요": "Selimut",
  "술": "Alkohol",
  "덮다": "Menyelimuti / menutupi",
  "저": "Saya (sopan)",
  "나": "Aku (informal)",
  "제": "Saya / milik saya (sopan)",
  "먹다": "Makan",
  "마시다": "Minum",
  "가다": "Pergi",
  "오다": "Datang",
  "하다": "Melakukan",
  "일하다": "Bekerja",
  "공부하다": "Belajar",
  "식사하다": "Makan (formal)",
  "살다": "Tinggal",
  "자다": "Tidur",
  "보다": "Melihat / menonton",
  "사다": "Membeli",
  "읽다": "Membaca",
  "쓰다": "Menulis / memakai",
  "듣다": "Mendengar",
  "만나다": "Bertemu",
  "있다": "Ada / punya",
  "없다": "Tidak ada",
  "싶다": "Ingin"
};

const _JEMAH_IRREG_STEM_TO_LEMMA = {
  "해": "하다", "하": "하다", "와": "오다", "봐": "보다", "줘": "주다",
  "마셔": "마시다", "배워": "배우다", "들어": "듣다", "써": "쓰다",
  "걸어": "걷다", "도와": "돕다", "추워": "춥다", "더워": "덥다",
  "어려워": "어렵다", "쉬워": "쉽다", "가까워": "가깝다", "매워": "맵다",
  "불러": "부르다", "몰라": "모르다", "달라": "다르다", "빨라": "빠르다",
  "가": "가다", "자": "자다", "사": "사다", "만나": "만나다", "일어나": "일어나다",
  "산": "살다", "간": "가다", "온": "오다", "본": "보다", "한": "하다",
  "잔": "자다", "마신": "마시다", "먹": "먹다", "읽": "읽다", "앉": "앉다",
  "입": "입다", "신": "신다", "씻": "씻다", "찾": "찾다", "닫": "닫다", "열": "열다",
  "베": "베다", "덮": "덮다"
};

// Implied / function words in Indonesian that default to NEUTRAL when unmapped
const _ID_IMPLIED_NEUTRAL = new Set(["saya", "aku", "sedang", "itu", "ini", "yang", "hari", "dengan", "akan", "sudah", "telah"]);

function _getJemahVocabIndex() {
  if (_jemahVocabIndex && _jemahWordInfoMap) return { vocabIdx: _jemahVocabIndex, wordInfo: _jemahWordInfoMap };
  const map = new Map();
  const infoMap = new Map();
  Object.entries(_JEMAH_CORE_MAP).forEach(([k, arr]) => map.set(k, new Set(arr)));
  if (typeof ALL_WORDS !== "undefined" && Array.isArray(ALL_WORDS)) {
    for (const w of ALL_WORDS) {
      if (!w || !w.kr || !w.arti) continue;
      const cleanKr = w.kr.replace(/\s*\(.*?\)\s*/g, "").trim();
      const stem = cleanKr.endsWith("다") && cleanKr.length > 1 ? cleanKr.slice(0, -1) : cleanKr;
      if (cleanKr && !infoMap.has(cleanKr)) {
        infoMap.set(cleanKr, { base: cleanKr, arti: w.arti, bab: w.bab });
      }
      if (stem && stem !== cleanKr && !infoMap.has(stem)) {
        infoMap.set(stem, { base: cleanKr, arti: w.arti, bab: w.bab });
      }
      const idTokens = w.arti.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(t => t.length >= 2);
      if (!idTokens.length) continue;
      [cleanKr, stem].forEach(key => {
        if (!key) return;
        if (!map.has(key)) map.set(key, new Set());
        const set = map.get(key);
        idTokens.forEach(t => indonesianStemVariants(t).forEach(v => set.add(v)));
      });
    }
  }
  _jemahVocabIndex = map;
  _jemahWordInfoMap = infoMap;
  return { vocabIdx: map, wordInfo: infoMap };
}

function resolveKoreanVocabInfo(stemText, attachedAuxText = "", sentenceContext = "") {
  const { wordInfo } = _getJemahVocabIndex();
  const glossCache = loadJemahGlossCache();
  const clean = String(stemText || "").trim();
  const aux = String(attachedAuxText || "").trim();
  if (!clean) return null;

  const candidates = [];
  if (aux && (aux.startsWith("하") || aux.startsWith("해") || aux.startsWith("했"))) {
    candidates.push(clean + "하다");
  }
  if (clean.endsWith("하") && clean.length >= 2) {
    candidates.push(clean + "다");
  }
  if (clean.endsWith("해") && clean.length >= 2) {
    candidates.push(clean.slice(0, -1) + "하다");
  }
  if (_JEMAH_IRREG_STEM_TO_LEMMA[clean]) {
    candidates.push(_JEMAH_IRREG_STEM_TO_LEMMA[clean]);
  }
  if (aux) {
    candidates.push(clean + "다");
  }
  candidates.push(clean);
  if (!aux && clean.length >= 2) {
    candidates.push(clean + "다");
  }

  // Context-sensitive homonym disambiguation (e.g., 베개를 베다 = memakai bantal, not menyabit padi)
  if ((clean === "베" || clean === "베다") && sentenceContext.includes("베개")) {
    const cached = glossCache["베다"];
    return { base: "베다", arti: cached || "Memakai (bantal) / berbantal", bab: null, source: cached ? "cache" : "context" };
  }

  // 1. Check data.js ALL_WORDS (and allow user cache override for arti while preserving bab)
  for (const c of candidates) {
    if (wordInfo.has(c)) {
      const info = wordInfo.get(c);
      const cachedArti = glossCache[info.base];
      return { base: info.base, arti: cachedArti || info.arti, bab: info.bab, source: cachedArti ? "cache" : "data" };
    }
  }
  // 2. Check user/online localStorage gloss cache
  for (const c of candidates) {
    if (glossCache[c]) {
      return { base: c, arti: glossCache[c], bab: null, source: "cache" };
    }
  }
  // 3. Check built-in curated fallback glossary
  for (const c of candidates) {
    if (_JEMAH_FALLBACK_GLOSS[c]) {
      return { base: c, arti: _JEMAH_FALLBACK_GLOSS[c], bab: null, source: "fallback" };
    }
  }

  const fallbackBase = (aux && /^(아요|어요|해요|았어요|었어요|했어요|습니다|ㅂ니다|는다|한다|았다|었다|했다|고|면|기|하기|세요|으세요)$/.test(aux))
    ? (clean.endsWith("하") ? clean + "다" : (aux.startsWith("하") || aux.startsWith("해") ? clean + "하다" : clean + "다"))
    : clean;
  return { base: fallbackBase, arti: glossCache[fallbackBase] || "", bab: null, source: glossCache[fallbackBase] ? "cache" : "missing" };
}

function _isNeutralKoreanToken(pt) {
  if (pt.type === "subj" || pt.type === "obj") return true;
  if (pt.type === "aux" && TL_NEUTRAL_AUX_SET.has(pt.text)) return true;
  return false;
}

function alignJemahWordColors(krSentence, idSentence, rawOverrides = null) {
  const ov = _normalizeOverrides(rawOverrides);
  const krGroups = tokenizeKoreanSentence(krSentence);
  const sentenceStr = String(krSentence || "");

  // Assign distinct colors ONLY to concept/semantic tokens; pure particles & politeness endings -> "neutral"
  const krTokens = [];
  let conceptColorSeq = 0;

  krGroups.forEach((parts, gIdx) => {
    const auxPart = parts.find(p => p.type === "aux" || p.type === "conj-verb");
    const auxText = auxPart ? auxPart.text : "";
    parts.forEach((pt, pIdx) => {
      if (pt.type === "punct") {
        pt.tokIdx = -1;
        pt.colorKey = "punct";
        return;
      }
      const tokIdx = krTokens.length;
      const isAutoNeutral = _isNeutralKoreanToken(pt);
      const manual = ov.kr[String(tokIdx)];
      let colorKey;
      if (manual === "neutral") {
        colorKey = "neutral";
      } else if (typeof manual === "number" && manual >= 0 && manual < TRANSLET_COLOR_COUNT) {
        colorKey = manual;
      } else if (isAutoNeutral) {
        colorKey = "neutral";
      } else {
        colorKey = conceptColorSeq % TRANSLET_COLOR_COUNT;
        conceptColorSeq++;
      }
      pt.tokIdx = tokIdx;
      pt.colorKey = colorKey;
      const vocabInfo = pt.type === "core" ? resolveKoreanVocabInfo(pt.text, auxText, sentenceStr) : null;
      krTokens.push({ text: pt.text, type: pt.type, tokIdx, colorKey, gIdx, pIdx, vocabInfo });
    });
  });

  const idWords = String(idSentence || "").trim() ? String(idSentence || "").trim().split(/\s+/).filter(Boolean) : [];
  if (!idWords.length) {
    return { krGroups, krTokens, idWords: [], idColors: [] };
  }

  const { vocabIdx } = _getJemahVocabIndex();
  const hasNounConj = krTokens.some(t => t.type === "conj-noun");

  // Build exact (raw) AND stemmed keyword sets for every non-neutral Korean token
  const krExactSets = [];
  const krStemSets = [];
  krTokens.forEach(tk => {
    const exact = new Set();
    const stem = new Set();
    if (tk.colorKey !== "neutral") {
      const keysToCheck = [tk.text];
      if (tk.vocabInfo && tk.vocabInfo.base) {
        keysToCheck.push(tk.vocabInfo.base);
        if (tk.vocabInfo.base.endsWith("다")) keysToCheck.push(tk.vocabInfo.base.slice(0, -1));
      }
      // Only strip trailing 하 from compound verb stems (e.g. 공부하 -> 공부), NEVER slice 2-char nouns like 베개!
      if (tk.text.length >= 3 && tk.text.endsWith("하")) {
        keysToCheck.push(tk.text.slice(0, -1));
      }
      keysToCheck.forEach(k => {
        if (_JEMAH_CORE_MAP[k]) {
          _JEMAH_CORE_MAP[k].forEach(w => {
            exact.add(w);
            indonesianStemVariants(w).forEach(v => stem.add(v));
          });
        }
        const hit = vocabIdx.get(k);
        if (hit) hit.forEach(w => stem.add(w));
      });
      if (tk.vocabInfo && tk.vocabInfo.arti) {
        tk.vocabInfo.arti.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(w => w.length >= 2).forEach(w => {
          exact.add(w);
          indonesianStemVariants(w).forEach(v => stem.add(v));
        });
      }
      // Strictly separate 와/과 ("dan" for nouns) from -고 ("lalu/sambil" for verbs)
      if (tk.type === "conj-verb" && hasNounConj) {
        exact.delete("dan");
        stem.delete("dan");
      }
    }
    krExactSets.push(exact);
    krStemSets.push(stem);
  });

  // Match Indonesian words strictly via dictionary/gloss/stem (ZERO index-order guessing!)
  const idColors = idWords.map((rawId, iIdx) => {
    const manual = ov.id[String(iIdx)];
    if (manual === "neutral") return "neutral";
    if (typeof manual === "number" && manual >= 0 && manual < TRANSLET_COLOR_COUNT) return manual;

    const clean = rawId.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (!clean) return "neutral";
    const variants = indonesianStemVariants(clean);

    // Special rule: "dan" -> prefer conj-noun (와/과/하고) first; else conj-verb (-고)
    if (clean === "dan") {
      const nounConjTok = krTokens.find(t => t.type === "conj-noun" && t.colorKey !== "neutral");
      if (nounConjTok) return nounConjTok.colorKey;
      const verbConjTok = krTokens.find(t => t.type === "conj-verb" && t.colorKey !== "neutral");
      if (verbConjTok) return verbConjTok.colorKey;
      return "neutral";
    }
    // Special rule: "lalu" / "kemudian" / "sambil" -> conj-verb (-고 / -면서)
    if (clean === "lalu" || clean === "kemudian" || clean === "sambil") {
      const verbConjTok = krTokens.find(t => t.type === "conj-verb" && t.colorKey !== "neutral");
      if (verbConjTok) return verbConjTok.colorKey;
    }

    // Pass 1A: Exact raw-word match on CORE content tokens (prevents "makan" matching "makanan" on 밥 before 먹다!)
    for (let tIdx = 0; tIdx < krTokens.length; tIdx++) {
      if (krTokens[tIdx].type !== "core" || krTokens[tIdx].colorKey === "neutral") continue;
      if (krExactSets[tIdx].has(clean)) return krTokens[tIdx].colorKey;
    }
    // Pass 1B: Morphological stem match on CORE content tokens (memakai -> pakai, berselimut -> selimut, menidurkan -> tidur)
    for (let tIdx = 0; tIdx < krTokens.length; tIdx++) {
      if (krTokens[tIdx].type !== "core" || krTokens[tIdx].colorKey === "neutral") continue;
      for (const v of variants) {
        if (krStemSets[tIdx].has(v)) return krTokens[tIdx].colorKey;
      }
    }
    // Pass 2: Exact/stem match on semantic particles/auxiliaries (에, 에서, 부터, 까지, 싶어요, 수, 안, 못)
    for (let tIdx = 0; tIdx < krTokens.length; tIdx++) {
      const tp = krTokens[tIdx].type;
      if (tp === "core" || krTokens[tIdx].colorKey === "neutral") continue;
      if (krExactSets[tIdx].has(clean)) return krTokens[tIdx].colorKey;
      for (const v of variants) {
        if (krStemSets[tIdx].has(v)) return krTokens[tIdx].colorKey;
      }
    }
    // Pass 3: Safe partial root match (>= 4 chars) on CORE tokens
    for (let tIdx = 0; tIdx < krTokens.length; tIdx++) {
      if (krTokens[tIdx].type !== "core" || krTokens[tIdx].colorKey === "neutral") continue;
      for (const v of variants) {
        if (v.length < 4) continue;
        for (const kw of krStemSets[tIdx]) {
          if (kw.length >= 4 && (v.includes(kw) || kw.includes(v))) {
            return krTokens[tIdx].colorKey;
          }
        }
      }
    }

    // Pass 4: Unmapped or implied Indonesian words ("saya", "sedang", "itu", "hari") -> NEUTRAL (zero index guessing!)
    return "neutral";
  });

  // Conservation of Meaning (Zero Silent Token Drop): detect Korean content tokens absent from Indonesian row
  const idVariantLists = idWords.map((w, iIdx) => {
    const clean = w.toLowerCase().replace(/[^a-z0-9]/g, "");
    return { clean, variants: indonesianStemVariants(w), colorKey: idColors[iIdx] };
  });
  const droppedCoreTokens = [];
  for (let tIdx = 0; tIdx < krTokens.length; tIdx++) {
    const tk = krTokens[tIdx];
    if (tk.type !== "core") continue;
    const exactSet = krExactSets[tIdx];
    const stemSet = krStemSets[tIdx];
    let covered = false;
    for (const idv of idVariantLists) {
      if (!idv.clean) continue;
      const isDirectColorOwner = (idv.colorKey !== "neutral" && idv.colorKey === tk.colorKey);
      if (exactSet.has(idv.clean) && (isDirectColorOwner || idv.clean.length >= 7)) { covered = true; break; }
      if (isDirectColorOwner || idv.clean.length >= 7) {
        for (const v of idv.variants) {
          if (stemSet.has(v)) { covered = true; break; }
          if (v.length >= 4) {
            for (const kw of stemSet) {
              if (kw.length >= 4 && (v.includes(kw) || kw.includes(v))) {
                covered = true;
                break;
              }
            }
          }
          if (covered) break;
        }
      }
      if (covered) break;
    }
    if (!covered) {
      const artiRaw = (tk.vocabInfo && tk.vocabInfo.arti) ? String(tk.vocabInfo.arti).trim() : "";
      const primaryGloss = artiRaw
        ? artiRaw.split(/[\/,;]/)[0].replace(/\([^)]*\)/g, "").trim().toLowerCase()
        : "";
      droppedCoreTokens.push({
        tokIdx: tIdx,
        text: tk.text,
        lemma: (tk.vocabInfo && tk.vocabInfo.base) ? tk.vocabInfo.base : tk.text,
        gloss: primaryGloss,
        colorKey: tk.colorKey
      });
    }
  }

  return { krGroups, krTokens, idWords, idColors, droppedCoreTokens };
}

function detokenizeKoreanEojeol(krSentence) {
  const groups = tokenizeKoreanSentence(krSentence);
  return groups.map(parts => parts.map(p => p.text).join("")).join(" ").trim();
}

function normalizeIndonesianRegisterFromKorean(krSentence, idSentence, rawOverrides = null) {
  const idStr = String(idSentence || "").trim();
  if (!idStr) return "";
  if (rawOverrides && rawOverrides.keepInformalRegister) return idStr;
  const kr = String(krSentence || "").trim();
  const hasPoliteJeo = /(?:^|\s)저(?:는|가|를|도|의|에게|한테)?(?:\s|$|[.,?!])|제가/.test(kr);
  const hasInformalNa = /(?:^|\s)(?:나는|내가|나를|나도|나)(?:\s|$|[.,?!])/.test(kr);
  if (hasPoliteJeo && !hasInformalNa) {
    return idStr.replace(/\b(Aku|aku)\b/g, (m) => (m[0] === "A" ? "Saya" : "saya"));
  }
  return idStr;
}

function enforceJemahIdTranslationIntegrity(krSentence, idSentence) {
  let out = normalizeIndonesianRegisterFromKorean(krSentence, idSentence);
  const { droppedCoreTokens } = alignJemahWordColors(krSentence, out, null);
  if (droppedCoreTokens && droppedCoreTokens.length > 0) {
    const additions = droppedCoreTokens
      .map(d => d.gloss || `[unmapped: ${d.text}]`)
      .filter(Boolean);
    if (additions.length) {
      out = `${out} (${additions.join(", ")})`.trim();
    }
  }
  return out;
}

function getMissingJemahLemmas(krSentence) {
  const { krTokens } = alignJemahWordColors(krSentence, "", null);
  const missing = [];
  const seen = new Set();
  for (const tk of krTokens) {
    if (tk.type !== "core" || !tk.vocabInfo) continue;
    const base = tk.vocabInfo.base;
    if (!base || seen.has(base)) continue;
    seen.add(base);
    if (!tk.vocabInfo.arti) missing.push(base);
  }
  return missing;
}

async function resolveMissingJemahGlosses(krSentence, translatorFn = translateJemahText) {
  const missing = getMissingJemahLemmas(krSentence);
  if (!missing.length) return { resolved: {}, failed: [] };
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    return { resolved: {}, failed: missing };
  }

  const resolved = {};
  const failed = [];
  // Resilient per-item resolution: failure/timeout on one item NEVER cancels others
  const settled = await Promise.allSettled(
    missing.map(async (lemma) => {
      const tr = await translatorFn(lemma, "ko", "id");
      const cleaned = String(tr || "").trim();
      if (!cleaned) throw new Error("EMPTY_GLOSS");
      return { lemma, arti: cleaned };
    })
  );

  settled.forEach((res, idx) => {
    if (res.status === "fulfilled" && res.value && res.value.arti) {
      resolved[res.value.lemma] = res.value.arti;
    } else {
      failed.push(missing[idx]);
    }
  });

  if (Object.keys(resolved).length > 0) {
    mergeJemahGlossCache(resolved, true);
  }
  return { resolved, failed };
}

function buildJemahVocabBreakdownHtml(krSentence, idSentence, rawOverrides = null, cardId = "") {
  const { krTokens } = alignJemahWordColors(krSentence, idSentence, rawOverrides);
  const seen = new Set();
  const rows = [];

  for (const tk of krTokens) {
    if (tk.type !== "core" || !tk.vocabInfo) continue;
    const base = tk.vocabInfo.base || tk.text;
    if (!base || seen.has(base)) continue;
    seen.add(base);
    const arti = tk.vocabInfo.arti || "";
    const bab = tk.vocabInfo.bab;
    const colorCls = tk.colorKey === "neutral" ? "wc-neutral" : `wc-${tk.colorKey}`;
    const babHtml = bab
      ? `<span class="tl-vocab-bab is-bab">Bab ${bab}</span>`
      : `<span class="tl-vocab-bab">Kosakata Umum</span>`;
    const safeBase = escapeHtml(base);
    const artiHtml = arti
      ? `<span class="tl-vocab-arti">${escapeHtml(arti)}</span> <button type="button" class="tl-vocab-edit-btn" data-edit-gloss="${safeBase}" data-card-id="${escapeHtml(cardId)}" title="Ubah arti kosakata ini">Edit</button>`
      : `<button type="button" class="tl-vocab-edit-btn is-missing" data-edit-gloss="${safeBase}" data-card-id="${escapeHtml(cardId)}">Isi arti...</button>`;
    rows.push(`<div class="tl-vocab-row" data-gloss-row="${safeBase}">
      <div class="tl-vocab-left">
        <span class="tl-vocab-base ${colorCls}">${safeBase}</span>
        ${artiHtml}
      </div>
      ${babHtml}
    </div>`);
  }

  if (!rows.length) return "";
  return `<div class="tl-vocab-title">Kosakata Baku (Bentuk Kamus)</div><div class="tl-vocab-list">${rows.join("")}</div>`;
}

// Normalize plain/diary Korean machine-translation output into polite EPS-TOPIK style (해요체)
function normalizeToEpsPoliteKorean(krText) {
  let s = String(krText || "").trim();
  if (!s) return s;

  s = s.replace(/(^|\s)나는(?=\s|$|[.,?!])/g, "$1저는");
  s = s.replace(/(^|\s)내가(?=\s|$|[.,?!])/g, "$1제가");
  s = s.replace(/(^|\s)나를(?=\s|$|[.,?!])/g, "$1저를");
  s = s.replace(/(^|\s)나도(?=\s|$|[.,?!])/g, "$1저도");
  s = s.replace(/(^|\s)나에게(?=\s|$|[.,?!])/g, "$1저에게");
  s = s.replace(/(^|\s)나한테(?=\s|$|[.,?!])/g, "$1저한테");
  s = s.replace(/(^|\s)나의(?=\s|$|[.,?!])/g, "$1제");
  s = s.replace(/(^|\s)나(?=\s)/g, "$1저");

  const exactMap = [
    [/먹는다([.,?!]?)$/, "먹어요$1"],
    [/마신다([.,?!]?)$/, "마셔요$1"],
    [/간다([.,?!]?)$/, "가요$1"],
    [/온다([.,?!]?)$/, "와요$1"],
    [/잔다([.,?!]?)$/, "자요$1"],
    [/본다([.,?!]?)$/, "봐요$1"],
    [/산다([.,?!]?)$/, "살아요$1"],
    [/읽는다([.,?!]?)$/, "읽어요$1"],
    [/쓴다([.,?!]?)$/, "써요$1"],
    [/듣는다([.,?!]?)$/, "들어요$1"],
    [/만난다([.,?!]?)$/, "만나요$1"],
    [/일어난다([.,?!]?)$/, "일어나요$1"],
    [/앉는다([.,?!]?)$/, "앉아요$1"],
    [/쉰다([.,?!]?)$/, "쉬어요$1"],
    [/배운다([.,?!]?)$/, "배워요$1"],
    [/한다([.,?!]?)$/, "해요$1"],
    [/했다([.,?!]?)$/, "했어요$1"],
    [/았다([.,?!]?)$/, "았어요$1"],
    [/었다([.,?!]?)$/, "었어요$1"],
    [/있다([.,?!]?)$/, "있어요$1"],
    [/없다([.,?!]?)$/, "없어요$1"],
    [/싶다([.,?!]?)$/, "싶어요$1"],
    [/는다([.,?!]?)$/, "어요$1"]
  ];
  for (const [rx, rep] of exactMap) {
    if (rx.test(s)) {
      s = s.replace(rx, rep);
      break;
    }
  }
  return s;
}

// Auto-detect official EPS-TOPIK 2024 Grammar Chapter(s) (Bab 1-60)
const JEMAH_GRAMMAR_RULES = [
  { bab: 60, label: "-는 바람에", rx: /는\s*바람에/ },
  { bab: 59, label: "-더라도", rx: /더라도/ },
  { bab: 58, label: "-(으)면 좋겠", rx: /(?:으)?면\s*좋겠/ },
  { bab: 56, label: "-자마자", rx: /[가-힣]자마자/ },
  { bab: 56, label: "-(으)ㄹ 뻔하", rx: /[가-힣]\s*뻔했|[가-힣]\s*뻔하/ },
  { bab: 54, label: "-기 위해(서)", rx: /기\s*위해|을\s*위해|를\s*위해/ },
  { bab: 52, label: "-았/었어야 했", rx: /(?:았|었|했)어야\s*했/ },
  { bab: 49, label: "-느라고", rx: /[가-힣]느라고/ },
  { bab: 48, label: "덕분에", rx: /덕분에/ },
  { bab: 47, label: "-기로 하", rx: /기로\s*(?:했|해|합|하)/ },
  { bab: 47, label: "동안(에)", rx: /동안/ },
  { bab: 45, label: "-지 말고", rx: /지\s*말고/ },
  { bab: 44, label: "-도록", rx: /[가-힣]도록/ },
  { bab: 40, label: "대신에", rx: /대신에?/ },
  { bab: 38, label: "중이다", rx: /중이에요|중입니다|중이다/ },
  { bab: 37, label: "-아/어도", rx: /(?:아도|어도|해도)/ },
  { bab: 35, label: "-(으)ㅂ시다", rx: /(?:읍시다|ㅂ시다)/ },
  { bab: 33, label: "-(이)거든요", rx: /거든요/ },
  { bab: 30, label: "-잖아요", rx: /잖아요/ },
  { bab: 28, label: "뿐만 아니라", rx: /뿐만\s*아니라/ },
  { bab: 28, label: "-게 되", rx: /게\s*(?:됐|돼|됩|되)/ },
  { bab: 26, label: "보다", rx: /[가-힣]보다/ },
  { bab: 25, label: "-(으)면서", rx: /(?:으면서|면서)/ },
  { bab: 25, label: "-거나", rx: /[가-힣]거나/ },
  { bab: 24, label: "-(으)려면", rx: /(?:으려면|려면)/ },
  { bab: 23, label: "적이 있다/없다", rx: /적이\s*(?:있|없)/ },
  { bab: 23, label: "줄 알다/모르다", rx: /줄\s*(?:알|몰|모르)/ },
  { bab: 22, label: "-(으)면 안 되", rx: /(?:으)?면\s*안\s*(?:돼|됩|되)/ },
  { bab: 22, label: "-지 마세요", rx: /지\s*마세요|지\s*마십시오|지\s*마/ },
  { bab: 21, label: "-아/어야 되/하", rx: /(?:아야|어야|해야)\s*(?:돼|됩|되|해|합|하)/ },
  { bab: 21, label: "-(으)니까", rx: /(?:으니까|니까)/ },
  { bab: 20, label: "-(으)려고", rx: /(?:으려고|려고)/ },
  { bab: 20, label: "-기 전에", rx: /기\s*전에|\s전에/ },
  { bab: 19, label: "-(으)ㄴ 후에", rx: /후에/ },
  { bab: 19, label: "-아/어서", rx: /(?:아서|어서|해서)/ },
  { bab: 18, label: "-는데/-(으)ㄴ데", rx: /(?:는데|은데|인데)/ },
  { bab: 17, label: "-(으)ㄹ 거예요", rx: /거예요|겁니다/ },
  { bab: 17, label: "-(으)ㄹ 때", rx: /[가-힣]\s*때/ },
  { bab: 16, label: "-(으)ㄹ 수 있다/없다", rx: /수\s*(?:있|없)/ },
  { bab: 16, label: "때문에", rx: /때문에|때문이에요/ },
  { bab: 15, label: "-고 있다", rx: /고\s*(?:있어요|있습니다|있다)/ },
  { bab: 15, label: "-아/어 보다", rx: /(?:아|어|해)\s*(?:봐요|봤어요|보세요|봅시다|보다)/ },
  { bab: 14, label: "-(으)면", rx: /(?:으면|면)(?:\s|$|[.,?!])/ },
  { bab: 13, label: "-았/었어요", rx: /(?:았어요|었어요|했어요|았습니다|었습니다|했습니다)/ },
  { bab: 13, label: "-(으)러 가/오", rx: /(?:으러|러)\s*(?:가|오|다녀|다니)/ },
  { bab: 12, label: "에서~까지", rx: /에서.+까지/ },
  { bab: 12, label: "-(으)로", rx: /[가-힣](?:으로|로)(?:\s|$|[.,?!])/ },
  { bab: 11, label: "-(으)ㄹ게요", rx: /(?:을게요|ㄹ게요)/ },
  { bab: 11, label: "-(으)ㄹ까요?", rx: /(?:을까요|ㄹ까요)/ },
  { bab: 10, label: "-아/어 주세요", rx: /(?:아|어|해)\s*(?:주세요|주십시오|줘요)/ },
  { bab: 9,  label: "-고 싶다", rx: /고\s*(?:싶어요|싶습니다|싶다|싶었)/ },
  { bab: 9,  label: "-(으)세요", rx: /(?:으세요|세요|주세요)/ },
  { bab: 8,  label: "와/과 · 하고", check: (s, toks) => toks.some(t => t.type === "conj-noun") },
  { bab: 7,  label: "안 (Negasi)", rx: /(?:^|\s)안\s+[가-힣]/ },
  { bab: 7,  label: "-고", check: (s, toks) => toks.some(t => t.type === "conj-verb") },
  { bab: 6,  label: "-아요/어요/해요", rx: /(?:아요|어요|해요|자요|가요|와요|봐요)/ },
  { bab: 5,  label: "Waktu + 에", rx: /(?:아침|점심|저녁|오전|오후|주말|월|일|시|분)에(?:\s|$)/ },
  { bab: 4,  label: "에서", rx: /[가-힣]에서(?:\s|$)/ },
  { bab: 4,  label: "을/를", rx: /[가-힣][을를](?:\s|$)/ },
  { bab: 3,  label: "에 있다/없다", rx: /에\s*(?:있어요|없어요|있습니다|없습니다|있다|없다)/ },
  { bab: 2,  label: "이에요/예요", rx: /(?:이에요|예요)/ },
  { bab: 2,  label: "이/가", rx: /[가-힣][이가](?:\s|$)/ },
  { bab: 1,  label: "입니다/입니까", rx: /(?:입니다|입니까)/ },
  { bab: 1,  label: "은/는", rx: /[가-힣][은는](?:\s|$)/ }
];

function detectJemahGrammarBabs(krSentence) {
  const s = String(krSentence || "").trim();
  if (!s) return [];
  const toks = tokenizeKoreanSentence(s).flat();
  const found = [];
  const seenBabs = new Set();
  for (const rule of JEMAH_GRAMMAR_RULES) {
    if (seenBabs.has(rule.bab)) continue;
    const matched = typeof rule.check === "function" ? rule.check(s, toks) : rule.rx.test(s);
    if (matched) {
      seenBabs.add(rule.bab);
      found.push({ bab: rule.bab, label: rule.label });
      if (found.length >= 3) break;
    }
  }
  return found;
}

function _getTokenGlossMeta(tk) {
  if (tk.type === "core" && tk.vocabInfo) {
    return {
      lemma: tk.vocabInfo.base || tk.text,
      meaning: tk.vocabInfo.arti || "Belum ada arti (klik 'Isi arti...' di Kosakata Baku)",
      babLabel: tk.vocabInfo.bab ? `Kosakata Bab ${tk.vocabInfo.bab}` : "Kosakata Umum"
    };
  }
  const fn = TL_PARTICLE_FUNCTIONS[tk.text] || (tk.type === "aux" ? "Akhiran / kata bantu predikat" : "Partikel bahasa Korea");
  return {
    lemma: tk.text,
    meaning: fn,
    babLabel: tk.colorKey === "neutral" ? "Elemen Gramatikal (Netral)" : "Partikel / Penghubung"
  };
}

function buildJemahAlignedHtml(krSentence, idSentence, rawOverrides = null, interactive = false) {
  const displayIdSentence = normalizeIndonesianRegisterFromKorean(krSentence, idSentence, rawOverrides);
  const { krGroups, krTokens, idWords, idColors, droppedCoreTokens } = alignJemahWordColors(krSentence, displayIdSentence, rawOverrides);

  const krHtml = krGroups.map((parts) => {
    const chips = parts.map(pt => {
      const safe = escapeHtml(pt.text);
      if (pt.type === "punct") {
        return `<span class="tl-tok tok-punct">${safe}</span>`;
      }
      const isPart = pt.type !== "core";
      const partCls = isPart ? " is-part" : "";
      const cKey = pt.colorKey;
      const cCls = cKey === "neutral" ? "wc-neutral" : `wc-${cKey}`;
      const tIdx = pt.tokIdx;
      const tk = krTokens[tIdx];
      const meta = _getTokenGlossMeta(tk);
      const dataAttrs = `data-side="kr" data-widx="${tIdx}" data-ckey="${cKey}" data-tok="${safe}" data-lemma="${escapeHtml(meta.lemma)}" data-meaning="${escapeHtml(meta.meaning)}" data-bab="${escapeHtml(meta.babLabel)}"`;
      if (interactive) {
        return `<button type="button" class="tl-wchip tl-wchip-btn ${cCls}${partCls}" ${dataAttrs} title="Klik untuk ganti warna / set Netral">${safe}</button>`;
      }
      return `<button type="button" class="tl-wchip tl-wchip-btn is-clickable-gloss ${cCls}${partCls}" ${dataAttrs} title="Klik untuk lihat arti & sorot padanan">${safe}</button>`;
    }).join("");
    return `<span class="tl-eojeol-group">${chips}</span>`;
  }).join(" ");

  const idHtml = idWords.map((w, iIdx) => {
    const cKey = idColors[iIdx];
    const cCls = cKey === "neutral" ? "wc-neutral" : `wc-${cKey}`;
    const safe = escapeHtml(w);
    const dataAttrs = `data-side="id" data-widx="${iIdx}" data-ckey="${cKey}" data-tok="${safe}"`;
    if (interactive) {
      return `<button type="button" class="tl-wchip id-chip tl-wchip-btn ${cCls}" ${dataAttrs} title="Klik untuk samakan warna atau set Netral">${safe}</button>`;
    }
    return `<button type="button" class="tl-wchip id-chip tl-wchip-btn is-clickable-gloss ${cCls}" ${dataAttrs} title="Klik untuk sorot pasangan kata">${safe}</button>`;
  }).join(" ");

  let missingHtml = "";
  if (droppedCoreTokens && droppedCoreTokens.length > 0 && idWords.length > 0) {
    missingHtml = " " + droppedCoreTokens.map((d) => {
      const hasGloss = Boolean(d.gloss);
      const label = hasGloss ? `+ ${d.gloss}` : `[unmapped: ${d.text}]`;
      const cKey = hasGloss ? d.colorKey : "neutral";
      const cCls = cKey === "neutral" ? "wc-neutral" : `wc-${cKey}`;
      const safeLabel = escapeHtml(label);
      const safeKr = escapeHtml(d.text);
      const safeLemma = escapeHtml(d.lemma);
      const safeMeaning = escapeHtml(d.gloss || "Belum terpetakan di terjemahan baris");
      const titleText = hasGloss
        ? `Padanan "${safeKr}" ditambahkan otomatis dari Kosakata Baku agar tidak hilang`
        : `Kata "${safeKr}" belum terpetakan di terjemahan baris`;
      return `<button type="button" class="tl-wchip id-chip tl-wchip-btn tl-missing-gloss-chip is-clickable-gloss ${cCls}" data-side="id-missing" data-ckey="${cKey}" data-tok="${safeLabel}" data-lemma="${safeLemma}" data-meaning="${safeMeaning}" data-bab="Padanan Terjaga" data-unmapped="true" title="${titleText}">${safeLabel}</button>`;
    }).join(" ");
  }

  return { krHtml, idHtml: (idHtml + missingHtml).trim(), droppedCoreTokens };
}

function buildGrammarBadgesHtml(krSentence) {
  const detected = detectJemahGrammarBabs(krSentence);
  if (!detected.length) return "";
  return detected.map(g =>
    `<button type="button" class="tl-gbab-badge" data-open-gbab="${g.bab}" data-open-glabel="${escapeHtml(g.label)}" title="Lihat ringkasan rumus Tata Bahasa Bab ${g.bab}">Tata Bahasa Bab ${g.bab} · ${escapeHtml(g.label)}</button>`
  ).join("");
}

function showJemahGlossPopover(btnEl) {
  const pop = document.getElementById("jemahGlossPopover");
  if (!pop || !btnEl) return;
  const tokEl = document.getElementById("jemahPopToken");
  const lemEl = document.getElementById("jemahPopLemma");
  const meaEl = document.getElementById("jemahPopMeaning");
  const babEl = document.getElementById("jemahPopBab");
  const babRow = document.getElementById("jemahPopBabRow");

  // XSS-safe: strictly textContent
  if (tokEl) tokEl.textContent = btnEl.dataset.tok || "";
  if (lemEl) lemEl.textContent = btnEl.dataset.lemma || btnEl.dataset.tok || "";
  if (meaEl) meaEl.textContent = btnEl.dataset.meaning || (btnEl.dataset.ckey === "neutral" ? "Kata tersirat / elemen netral" : "Padanan terjemahan");
  if (babEl) babEl.textContent = btnEl.dataset.bab || "Terjemahan Indonesia";
  if (babRow) babRow.style.display = btnEl.dataset.bab ? "flex" : "none";

  pop.hidden = false;
  const rect = btnEl.getBoundingClientRect();
  const popW = pop.offsetWidth || 260;
  const popH = pop.offsetHeight || 120;
  const left = Math.max(12, Math.min(window.innerWidth - popW - 12, rect.left));
  const top = (rect.bottom + popH + 12 < window.innerHeight) ? (rect.bottom + 8) : Math.max(12, rect.top - popH - 8);
  pop.style.left = left + "px";
  pop.style.top = top + "px";
}

function hideJemahGlossPopover() {
  const pop = document.getElementById("jemahGlossPopover");
  if (pop) pop.hidden = true;
}

function highlightJemahPair(containerEl, colorKey) {
  if (!containerEl) return;
  containerEl.querySelectorAll(".tl-wchip.is-pair-active").forEach(el => el.classList.remove("is-pair-active"));
  if (colorKey === "neutral" || colorKey === "" || colorKey == null) return;
  containerEl.querySelectorAll(`.tl-wchip[data-ckey="${CSS.escape(String(colorKey))}"]`).forEach(el => {
    el.classList.add("is-pair-active");
  });
}

function openJemahGrammarModal(babNum, patternLabel = "") {
  const modal = document.getElementById("jemahGrammarModal");
  const titleEl = document.getElementById("jemahGrammarModalTitle");
  const bodyEl = document.getElementById("jemahGrammarModalBody");
  const goBtn = document.getElementById("jemahGrammarGoBabBtn");
  if (!modal || !bodyEl) return;

  _jemahActiveGrammarBab = babNum;
  const gBab = (typeof GRAMMAR !== "undefined" && GRAMMAR) ? GRAMMAR[babNum] : null;
  if (titleEl) {
    titleEl.textContent = gBab
      ? `Tata Bahasa Bab ${babNum}: ${gBab.krTitle || ""}${patternLabel ? " (" + patternLabel + ")" : ""}`
      : `Tata Bahasa Bab ${babNum}`;
  }
  if (goBtn) goBtn.textContent = `Buka Tab Tata Bahasa Bab ${babNum}`;

  // Build DOM safely using textContent (XSS-proof)
  bodyEl.innerHTML = "";
  if (gBab && Array.isArray(gBab.items) && gBab.items.length) {
    gBab.items.forEach(item => {
      const box = document.createElement("div");
      box.className = "jemah-gm-item";

      const t = document.createElement("div");
      t.className = "jemah-gm-title";
      t.textContent = item.title || "";
      box.appendChild(t);

      if (item.fungsi) {
        const fn = document.createElement("div");
        fn.className = "jemah-gm-fn";
        fn.textContent = item.fungsi;
        box.appendChild(fn);
      }
      if (Array.isArray(item.examples) && item.examples.length) {
        const ex0 = item.examples[0];
        const exDiv = document.createElement("div");
        exDiv.className = "jemah-gm-ex";
        exDiv.textContent = typeof ex0 === "string" ? ex0 : `${ex0.kr || ""} — ${ex0.id || ex0.arti || ""}`;
        box.appendChild(exDiv);
      }
      bodyEl.appendChild(box);
    });
  } else {
    const p = document.createElement("p");
    p.textContent = `Ringkasan Tata Bahasa Bab ${babNum} tersedia di tab Tata Bahasa.`;
    bodyEl.appendChild(p);
  }
  modal.classList.add("open");
}


function _serializeOverridesForCompare(ov) {
  const norm = _normalizeOverrides(ov);
  const sortObj = (o) => Object.keys(o).sort().reduce((acc, k) => { acc[k] = o[k]; return acc; }, {});
  return JSON.stringify({ kr: sortObj(norm.kr), id: sortObj(norm.id) });
}

function computeTransletActionState({ kr = "", idText = "", tag = "", overrides = null, editingId = null, snapshot = null } = {}) {
  const krTrim = String(kr || "").trim();
  const idTrim = String(idText || "").trim();
  const tagTrim = String(tag || "").trim();
  const ov = _normalizeOverrides(overrides);
  const hasOverrides = Object.keys(ov.kr).length > 0 || Object.keys(ov.id).length > 0;
  const hasAnyDraft = Boolean(krTrim || idTrim || tagTrim || hasOverrides);
  const isValidPair = Boolean(krTrim && idTrim);
  const isEditing = editingId !== null && editingId !== undefined && editingId !== "";

  if (isEditing) {
    const snap = snapshot || { kr: "", idText: "", tag: "", overridesJson: '{"kr":{},"id":{}}' };
    const currOvJson = _serializeOverridesForCompare(ov);
    const isDirty = (
      krTrim !== snap.kr ||
      idTrim !== snap.idText ||
      tagTrim !== snap.tag ||
      currOvJson !== snap.overridesJson
    );
    const canSave = isValidPair && isDirty;
    return {
      showContainer: true,
      showSave: canSave,
      saveDisabled: !canSave,
      saveLabel: "Simpan Perubahan",
      showCancel: true,
      cancelLabel: "Batal Edit",
      isDirty
    };
  }

  const showSave = isValidPair;
  const showCancel = hasAnyDraft;
  return {
    showContainer: showSave || showCancel,
    showSave,
    saveDisabled: !showSave,
    saveLabel: "Simpan Kalimat",
    showCancel,
    cancelLabel: "Batal",
    isDirty: hasAnyDraft
  };
}

function syncTransletFormActions() {
  const krInput = document.getElementById("transletKrInput");
  const idInput = document.getElementById("transletIdInput");
  const tagInput = document.getElementById("transletTagInput");
  const actionsWrap = document.getElementById("transletFormActions") || document.querySelector(".translet-form-actions");
  const saveBtn = document.getElementById("transletSaveBtn");
  const cancelBtn = document.getElementById("transletCancelEditBtn");

  const st = computeTransletActionState({
    kr: krInput ? krInput.value : "",
    idText: idInput ? idInput.value : "",
    tag: tagInput ? tagInput.value : "",
    overrides: transletDraftOverrides,
    editingId: transletEditingId,
    snapshot: transletEditingSnapshot
  });

  if (actionsWrap) actionsWrap.hidden = !st.showContainer;
  if (saveBtn) {
    saveBtn.hidden = !st.showSave;
    saveBtn.disabled = st.saveDisabled;
    saveBtn.textContent = st.saveLabel;
  }
  if (cancelBtn) {
    cancelBtn.hidden = !st.showCancel;
    cancelBtn.textContent = st.cancelLabel;
  }
  return st;
}

function renderTransletLivePreview() {
  const stage = document.getElementById("transletLivePreview");
  const idStage = document.getElementById("transletLiveIdPreview");
  const gStage = document.getElementById("transletLiveGrammarBadges");
  const vBox = document.getElementById("transletLiveVocabBox");
  const krInput = document.getElementById("transletKrInput");
  const idInput = document.getElementById("transletIdInput");
  const resetBtn = document.getElementById("transletResetTokensBtn");
  if (!stage || !krInput) return;

  const krVal = krInput.value.trim();
  const idVal = idInput ? idInput.value.trim() : "";
  const ov = _normalizeOverrides(transletDraftOverrides);
  const hasOverrides = Object.keys(ov.kr).length > 0 || Object.keys(ov.id).length > 0;
  if (resetBtn) resetBtn.hidden = !hasOverrides;

  if (!krVal && !idVal) {
    stage.innerHTML = `<span class="translet-preview-placeholder">Ketik atau terjemahkan kalimat untuk melihat warna setiap kata &amp; terjemahannya...</span>`;
    if (idStage) idStage.innerHTML = "";
    if (gStage) gStage.innerHTML = "";
    if (vBox) { vBox.innerHTML = ""; vBox.hidden = true; }
    syncTransletFormActions();
    return;
  }

  const { krHtml, idHtml } = buildJemahAlignedHtml(krVal, idVal, ov, true);
  stage.innerHTML = krHtml || `<span class="translet-preview-placeholder">Klik "Terjemahkan ke Korea" atau ketik Hangul...</span>`;
  if (idStage) idStage.innerHTML = idHtml;
  if (gStage) gStage.innerHTML = buildGrammarBadgesHtml(krVal);
  if (vBox) {
    const vHtml = krVal ? buildJemahVocabBreakdownHtml(krVal, idVal, ov, "draft") : "";
    vBox.innerHTML = vHtml;
    vBox.hidden = !vHtml;
  }
  syncTransletFormActions();
}

function resetTransletForm() {
  transletEditingId = null;
  transletEditingSnapshot = null;
  transletDraftOverrides = { kr: {}, id: {} };
  const krInput = document.getElementById("transletKrInput");
  const idInput = document.getElementById("transletIdInput");
  const tagInput = document.getElementById("transletTagInput");
  const heading = document.getElementById("transletFormHeading");
  const saveBtn = document.getElementById("transletSaveBtn");
  const cancelBtn = document.getElementById("transletCancelEditBtn");
  if (krInput) krInput.value = "";
  if (idInput) idInput.value = "";
  if (tagInput) tagInput.value = "";
  if (heading) heading.textContent = "Buat Kalimat Baru";
  if (saveBtn) saveBtn.textContent = "Simpan Kalimat";
  if (cancelBtn) cancelBtn.hidden = true;
  _jemahActiveDraftAi = null;
  renderJemahAiInfoBanner(null);
  hideJemahGlossPopover();
  renderTransletLivePreview();
}

function formatTransletDate(iso) {
  if (!iso) return "";
  try {
    const d = new Date(iso);
    return d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
  } catch (e) {
    return "";
  }
}

function renderTransletList() {
  const listEl = document.getElementById("transletList");
  const totalEl = document.getElementById("transletTotalPill");
  const searchEl = document.getElementById("transletSearchInput");
  if (!listEl) return;

  const allItems = loadTransletItems();
  const q = (searchEl ? searchEl.value : "").trim().toLowerCase();
  const filtered = q
    ? allItems.filter(it =>
        (it.kr || "").toLowerCase().includes(q) ||
        (it.idText || "").toLowerCase().includes(q) ||
        (it.tag || "").toLowerCase().includes(q)
      )
    : allItems;

  if (totalEl) {
    totalEl.textContent = q
      ? `${filtered.length} / ${allItems.length} kalimat`
      : `${allItems.length} kalimat`;
  }

  if (!allItems.length) {
    listEl.innerHTML = `<div class="translet-empty"><strong>Belum ada kalimat tersimpan</strong>Tulis kalimat Bahasa Indonesia atau Korea di atas, lihat warna kata &amp; terjemahannya, lalu tekan <em>Simpan Kalimat</em>.</div>`;
    return;
  }

  if (!filtered.length) {
    listEl.innerHTML = `<div class="translet-empty"><strong>Tidak ada hasil untuk "${escapeHtml(q)}"</strong>Coba kata kunci Hangul, terjemahan Indonesia, atau tag lain.</div>`;
    return;
  }

  listEl.innerHTML = filtered.map(it => {
    const { krHtml, idHtml } = buildJemahAlignedHtml(it.kr, it.idText, it.overrides || null, false);
    const grammarBadges = buildGrammarBadgesHtml(it.kr);
    const vocabHtml = buildJemahVocabBreakdownHtml(it.kr, it.idText, it.overrides || null, it.id);
    const tagHtml = it.tag ? `<span class="translet-tag-badge">${escapeHtml(it.tag)}</span>` : "";
    const dateHtml = it.updatedAt || it.createdAt ? `<span class="translet-date">${formatTransletDate(it.updatedAt || it.createdAt)}</span>` : "";
    const meaningBlock = transletHideMeaning
      ? `<div class="translet-card-id is-masked" data-tl-meaning="1" data-tid="${escapeHtml(it.id)}">Klik untuk intip terjemahan...</div>`
      : `<div class="translet-card-id"><div class="translet-card-id-words">${idHtml}</div></div>`;
    return `<article class="translet-card" data-tid="${escapeHtml(it.id)}">
      <div class="translet-card-top">
        <div class="translet-card-meta">${tagHtml}${dateHtml}</div>
        <div class="translet-card-actions">
          <button type="button" class="tl-act-btn" data-tl-action="audio" data-tid="${escapeHtml(it.id)}" title="Dengar pelafalan Korea">
            <svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
            <span>Audio</span>
          </button>
          <button type="button" class="tl-act-btn" data-tl-action="edit" data-tid="${escapeHtml(it.id)}" title="Edit kalimat">Edit</button>
          <button type="button" class="tl-act-btn danger" data-tl-action="delete" data-tid="${escapeHtml(it.id)}" title="Hapus kalimat">Hapus</button>
        </div>
      </div>
      <div class="translet-card-body">
        <div class="translet-card-main">
          <div class="translet-card-kr">${krHtml}</div>
          ${meaningBlock}
        </div>
        <div class="translet-grammar-side">${grammarBadges}</div>
      </div>
      ${vocabHtml ? `<div class="translet-vocab-box">${vocabHtml}</div>` : ""}
    </article>`;
  }).join("");
}

function openInlineGlossEditor(btnEl) {
  const lemma = btnEl.dataset.editGloss;
  if (!lemma) return;
  const row = btnEl.closest(".tl-vocab-row");
  if (!row || row.querySelector(".tl-vocab-inline-form")) return;
  const cache = loadJemahGlossCache();
  const currentArti = cache[lemma] || (row.querySelector(".tl-vocab-arti") ? row.querySelector(".tl-vocab-arti").textContent : "");

  const form = document.createElement("form");
  form.className = "tl-vocab-inline-form";

  const inp = document.createElement("input");
  inp.type = "text";
  inp.className = "tl-vocab-inline-input";
  inp.placeholder = "Ketik arti Indonesia...";
  inp.value = currentArti;
  inp.setAttribute("aria-label", `Arti untuk ${lemma}`);

  const saveB = document.createElement("button");
  saveB.type = "submit";
  saveB.className = "tl-vocab-inline-save";
  saveB.textContent = "Simpan";

  const cancelB = document.createElement("button");
  cancelB.type = "button";
  cancelB.className = "tl-vocab-inline-cancel";
  cancelB.textContent = "Batal";

  form.appendChild(inp);
  form.appendChild(saveB);
  form.appendChild(cancelB);

  btnEl.replaceWith(form);
  inp.focus();

  cancelB.addEventListener("click", () => {
    renderTransletLivePreview();
    renderTransletList();
  });

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const val = inp.value.trim();
    if (!val) {
      showToast("Arti kosakata tidak boleh kosong.");
      inp.focus();
      return;
    }
    mergeJemahGlossCache({ [lemma]: val }, true);
    renderTransletLivePreview();
    renderTransletList();
    showToast(`Arti "${lemma}" disimpan.`);
  });
}

function renderTransletView() {
  updateTransletBadge();
  renderTransletLivePreview();
  renderTransletList();
}


/* ==================== JEMAH V30: GEMINI API VIA GAS PROXY + STRICT SCHEMA + FALLBACK ==================== */
const JEMAH_AI_CONFIG_KEY = "eps_topik_jemah_ai_config_v1";
const JEMAH_AI_CACHE_KEY = "eps_topik_jemah_ai_cache_v1";
const JEMAH_GAS_TIMEOUT_MS = 15000;
const JEMAH_MAX_INPUT_LEN = 300;

let _jemahMemoryAiConfig = { gasUrl: "", secret: "", politeness: "haeyo" };
let _jemahMemoryAiCache = {};
let _jemahActiveDraftAi = null;
let _jemahTranslateInFlight = false;

function loadJemahAiConfig() {
  let ls = {};
  try {
    const raw = localStorage.getItem(JEMAH_AI_CONFIG_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") ls = parsed;
    }
  } catch (e) {}
  return Object.assign({ gasUrl: "", secret: "", politeness: "haeyo" }, _jemahMemoryAiConfig, ls);
}

function saveJemahAiConfig(cfg) {
  const safe = {
    gasUrl: String((cfg && cfg.gasUrl) || "").trim(),
    secret: String((cfg && cfg.secret) || "").trim(),
    politeness: (cfg && cfg.politeness === "hapsyo") ? "hapsyo" : "haeyo"
  };
  _jemahMemoryAiConfig = safe;
  try {
    localStorage.setItem(JEMAH_AI_CONFIG_KEY, JSON.stringify(safe));
  } catch (e) {}
  return safe;
}

function getEffectiveJemahGasUrl() {
  const cfg = loadJemahAiConfig();
  if (cfg.gasUrl) return cfg.gasUrl;
  if (typeof state !== "undefined" && state && state.cloudUrl) return String(state.cloudUrl).trim();
  return "";
}

function _aiCacheKey(direction, politeness, text) {
  return `${direction}|${politeness}|${String(text || "").trim().toLowerCase()}`;
}

function loadJemahAiCache() {
  let ls = {};
  try {
    const raw = localStorage.getItem(JEMAH_AI_CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) ls = parsed;
    }
  } catch (e) {}
  return Object.assign({}, _jemahMemoryAiCache, ls);
}

function saveJemahAiCacheEntry(key, dataObj) {
  const all = loadJemahAiCache();
  all[key] = { data: dataObj, savedAt: Date.now() };
  // Cap cache at 120 entries (FIFO prune)
  const keys = Object.keys(all);
  if (keys.length > 120) {
    keys.sort((a, b) => ((all[a] && all[a].savedAt) || 0) - ((all[b] && all[b].savedAt) || 0));
    keys.slice(0, keys.length - 120).forEach(k => delete all[k]);
  }
  _jemahMemoryAiCache = all;
  try {
    localStorage.setItem(JEMAH_AI_CACHE_KEY, JSON.stringify(all));
  } catch (e) {}
}

function validateJemahGeminiPayload(raw) {
  if (!raw || typeof raw !== "object") return null;
  const hangul = typeof raw.hangul === "string" ? raw.hangul.trim() : "";
  if (!hangul) return null;

  const correctedInput = (typeof raw.correctedInput === "string" && raw.correctedInput.trim())
    ? raw.correctedInput.trim()
    : null;
  const collocationNote = (typeof raw.collocationNote === "string" && raw.collocationNote.trim())
    ? raw.collocationNote.trim()
    : null;

  const tokens = Array.isArray(raw.tokens)
    ? raw.tokens
        .filter(t => t && typeof t.text === "string" && t.text.trim())
        .map(t => ({
          text: String(t.text).trim(),
          groupId: Number.isInteger(t.groupId) ? t.groupId : 0,
          isNeutral: Boolean(t.isNeutral),
          lemma: String(t.lemma || t.text).trim(),
          meaning: String(t.meaning || "").trim(),
          role: String(t.role || "core").trim(),
          spaceAfter: Boolean(t.spaceAfter)
        }))
    : [];

  const translations = Array.isArray(raw.translations)
    ? raw.translations
        .filter(t => t && typeof t.text === "string" && t.text.trim())
        .map(t => ({
          text: String(t.text).trim(),
          groupId: Number.isInteger(t.groupId) ? t.groupId : 0,
          isNeutral: Boolean(t.isNeutral)
        }))
    : [];

  const vocab = Array.isArray(raw.vocab)
    ? raw.vocab
        .filter(v => v && typeof v.lemma === "string" && v.lemma.trim() && typeof v.meaning === "string" && v.meaning.trim())
        .map(v => ({
          lemma: String(v.lemma).trim(),
          meaning: String(v.meaning).trim(),
          note: String(v.note || "").trim()
        }))
    : [];

  const grammar = Array.isArray(raw.grammar)
    ? raw.grammar
        .filter(g => g && typeof g.pattern === "string" && g.pattern.trim())
        .map(g => ({
          bab: Number.isInteger(g.bab) ? g.bab : null,
          pattern: String(g.pattern).trim(),
          formula: String(g.formula || "").trim(),
          explanation: String(g.explanation || "").trim()
        }))
    : [];

  return { hangul, correctedInput, collocationNote, tokens, translations, vocab, grammar };
}

async function callJemahGasTranslate({ text, direction = "id2kr", politeness = "haeyo", fetchImpl = null } = {}) {
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    const err = new Error("OFFLINE");
    err.code = "OFFLINE";
    throw err;
  }
  const gasUrl = getEffectiveJemahGasUrl();
  if (!gasUrl) {
    const err = new Error("NO_GAS_URL");
    err.code = "NO_GAS_URL";
    throw err;
  }
  const cleanText = String(text || "").trim();
  if (!cleanText) {
    const err = new Error("EMPTY_TEXT");
    err.code = "EMPTY_TEXT";
    throw err;
  }
  if (cleanText.length > JEMAH_MAX_INPUT_LEN) {
    const err = new Error("INPUT_TOO_LONG");
    err.code = "INPUT_TOO_LONG";
    throw err;
  }

  const cfg = loadJemahAiConfig();
  const payload = {
    action: "jemah_translate",
    text: cleanText,
    direction: direction === "kr2id" ? "kr2id" : "id2kr",
    politeness: politeness === "hapsyo" ? "hapsyo" : "haeyo",
    secret: cfg.secret || ""
  };

  const doFetch = fetchImpl || fetch;
  const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), JEMAH_GAS_TIMEOUT_MS) : null;

  try {
    const resp = await doFetch(gasUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      signal: controller ? controller.signal : undefined
    });
    if (resp.status === 429) {
      const err = new Error("RATE_LIMIT");
      err.code = "RATE_LIMIT";
      throw err;
    }
    if (!resp.ok) {
      const err = new Error("HTTP_" + resp.status);
      err.code = resp.status >= 500 ? "UPSTREAM_ERROR" : "HTTP_ERROR";
      throw err;
    }
    const json = await resp.json();
    if (!json || !json.ok) {
      const err = new Error((json && json.error) || "GAS_ERROR");
      err.code = (json && json.code) || "GAS_ERROR";
      throw err;
    }
    const validated = validateJemahGeminiPayload(json.data);
    if (!validated) {
      const err = new Error("INVALID_SCHEMA");
      err.code = "INVALID_SCHEMA";
      throw err;
    }
    return { data: validated, model: json.model || "gemini" };
  } catch (err) {
    if (err && err.name === "AbortError") {
      const te = new Error("TIMEOUT");
      te.code = "TIMEOUT";
      throw te;
    }
    throw err;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

function renderJemahAiInfoBanner(aiData) {
  const box = document.getElementById("transletAiInfoBox");
  const corrEl = document.getElementById("transletAiCorrectedText");
  const noteEl = document.getElementById("transletAiCollocationNote");
  if (!box) return;
  const hasCorr = Boolean(aiData && aiData.correctedInput);
  const hasNote = Boolean(aiData && aiData.collocationNote);
  if (!hasCorr && !hasNote) {
    box.hidden = true;
    if (corrEl) { corrEl.textContent = ""; corrEl.hidden = true; }
    if (noteEl) { noteEl.textContent = ""; noteEl.hidden = true; }
    return;
  }
  // XSS-safe: strictly textContent
  if (corrEl) {
    corrEl.textContent = hasCorr ? ("Dipahami sebagai: " + aiData.correctedInput) : "";
    corrEl.hidden = !hasCorr;
  }
  if (noteEl) {
    noteEl.textContent = hasNote ? ("Catatan AI: " + aiData.collocationNote) : "";
    noteEl.hidden = !hasNote;
  }
  box.hidden = false;
}

async function translateJemahText(rawText, sourceLang, targetLang) {
  const text = String(rawText || "").trim();
  if (!text) return "";
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    throw new Error("OFFLINE");
  }

  const fetchWithTimeout = async (url, ms = 8000) => {
    const ctrl = typeof AbortController === "function" ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), ms) : null;
    try {
      const res = await fetch(url, ctrl ? { signal: ctrl.signal } : undefined);
      if (!res.ok) throw new Error("HTTP_" + res.status);
      return await res.json();
    } finally {
      if (timer) clearTimeout(timer);
    }
  };

  try {
    const gUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(sourceLang)}&tl=${encodeURIComponent(targetLang)}&dt=t&q=${encodeURIComponent(text)}`;
    const data = await fetchWithTimeout(gUrl, 7000);
    if (Array.isArray(data) && Array.isArray(data[0])) {
      const joined = data[0].map(seg => (Array.isArray(seg) && seg[0] ? seg[0] : "")).join("").trim();
      if (joined) return joined;
    }
  } catch (e) {}

  const mUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${encodeURIComponent(sourceLang)}|${encodeURIComponent(targetLang)}`;
  const mData = await fetchWithTimeout(mUrl, 8000);
  const translated = mData && mData.responseData && mData.responseData.translatedText ? String(mData.responseData.translatedText).trim() : "";
  if (translated) return translated;
  throw new Error("TRANSLATE_FAILED");
}

(function initTransletFeature() {
  const pill = document.getElementById("transletPill");
  const backBtn = document.getElementById("transletBackBtn");
  const krInput = document.getElementById("transletKrInput");
  const idInput = document.getElementById("transletIdInput");
  const tagInput = document.getElementById("transletTagInput");
  const saveBtn = document.getElementById("transletSaveBtn");
  const cancelBtn = document.getElementById("transletCancelEditBtn");
  const resetTokBtn = document.getElementById("transletResetTokensBtn");
  const previewAudioBtn = document.getElementById("transletPreviewAudioBtn");
  const autoIdToKrBtn = document.getElementById("transletAutoIdToKrBtn");
  const autoKrToIdBtn = document.getElementById("transletAutoKrToIdBtn");
  const previewBox = document.querySelector(".translet-preview-box");
  const searchInput = document.getElementById("transletSearchInput");
  const hideBtn = document.getElementById("transletHideMeaningBtn");
  const listEl = document.getElementById("transletList");
  const popClose = document.getElementById("jemahPopClose");
  const gModal = document.getElementById("jemahGrammarModal");
  const gModalClose = document.getElementById("closeJemahGrammarModal");
  const gModalCloseFoot = document.getElementById("jemahGrammarCloseFootBtn");
  const gModalGoBab = document.getElementById("jemahGrammarGoBabBtn");

  if (!pill) return;
  updateTransletBadge();
  syncTransletFormActions();
  if (typeof syncAppModeState === "function") syncAppModeState(state.mode || "flashcard");

  if (popClose) popClose.addEventListener("click", hideJemahGlossPopover);
  document.addEventListener("click", (e) => {
    const pop = document.getElementById("jemahGlossPopover");
    if (!pop || pop.hidden) return;
    if (pop.contains(e.target) || e.target.closest(".is-clickable-gloss")) return;
    hideJemahGlossPopover();
  });

  const closeGModal = () => { if (gModal) gModal.classList.remove("open"); };
  if (gModalClose) gModalClose.addEventListener("click", closeGModal);
  if (gModalCloseFoot) gModalCloseFoot.addEventListener("click", closeGModal);
  if (gModalGoBab) {
    gModalGoBab.addEventListener("click", () => {
      const babNum = _jemahActiveGrammarBab;
      closeGModal();
      if (!babNum) return;
      if (typeof openGrammarForBab === "function") {
        openGrammarForBab(babNum);
      } else {
        switchMode("grammar");
        const sel = document.getElementById("grammarBabSelect");
        if (sel) {
          sel.value = String(babNum);
          if (typeof renderGrammar === "function") renderGrammar();
        }
      }
    });
  }

  let _draftGlossDebounce = null;
  function triggerBackgroundGlossResolve(krText) {
    clearTimeout(_draftGlossDebounce);
    const missing = getMissingJemahLemmas(krText);
    if (!missing.length || (typeof navigator !== "undefined" && navigator.onLine === false)) return;
    const seq = ++_jemahResolveSeq;
    _draftGlossDebounce = setTimeout(async () => {
      const res = await resolveMissingJemahGlosses(krText);
      if (seq === _jemahResolveSeq && Object.keys(res.resolved).length > 0) {
        renderTransletLivePreview();
        renderTransletList();
      }
    }, 650);
  }

  const politeSel = document.getElementById("transletPolitenessSelect");
  const aiSettingsBtn = document.getElementById("jemahAiSettingsBtn");
  const aiConfigPanel = document.getElementById("jemahAiConfigPanel");
  const gasUrlInput = document.getElementById("jemahGasUrlInput");
  const gasSecretInput = document.getElementById("jemahGasSecretInput");
  const gasSaveBtn = document.getElementById("jemahGasSaveBtn");
  const aiStatusNote = document.getElementById("jemahAiStatusNote");

  const initAiCfg = loadJemahAiConfig();
  if (politeSel) {
    politeSel.value = initAiCfg.politeness || "haeyo";
    politeSel.addEventListener("change", () => {
      const curr = loadJemahAiConfig();
      curr.politeness = politeSel.value === "hapsyo" ? "hapsyo" : "haeyo";
      saveJemahAiConfig(curr);
    });
  }
  if (gasUrlInput) gasUrlInput.value = initAiCfg.gasUrl || "";
  if (gasSecretInput) gasSecretInput.value = initAiCfg.secret || "";
  if (aiSettingsBtn && aiConfigPanel) {
    aiSettingsBtn.addEventListener("click", () => {
      const willOpen = aiConfigPanel.hidden;
      aiConfigPanel.hidden = !willOpen;
      aiSettingsBtn.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });
  }
  if (gasSaveBtn) {
    gasSaveBtn.addEventListener("click", () => {
      const saved = saveJemahAiConfig({
        gasUrl: gasUrlInput ? gasUrlInput.value : "",
        secret: gasSecretInput ? gasSecretInput.value : "",
        politeness: politeSel ? politeSel.value : "haeyo"
      });
      if (aiStatusNote) {
        aiStatusNote.textContent = saved.gasUrl
          ? "Pengaturan Proxy GAS Jemah tersimpan di perangkat ini."
          : "URL dikosongkan — otomatis memakai URL Cloud Sync bila aktif.";
      }
      showToast("Pengaturan Proxy AI Jemah tersimpan.");
    });
  }

  function applyStructuredGeminiResult(aiData, isIdToKr) {
    _jemahActiveDraftAi = aiData;
    if (aiData.vocab && aiData.vocab.length) {
      const entries = {};
      aiData.vocab.forEach(v => {
        if (v.lemma && v.meaning) entries[v.lemma] = v.meaning;
      });
      mergeJemahGlossCache(entries, true);
    }
    if (isIdToKr) {
      if (krInput) krInput.value = aiData.hangul;
      if (idInput && aiData.correctedInput) {
        // Keep user draft intact; show "Dipahami sebagai: ..." non-destructively in info box
      }
    } else {
      const idJoined = (aiData.translations && aiData.translations.length)
        ? aiData.translations.map(t => t.text).join(" ")
        : "";
      if (idInput && idJoined) idInput.value = normalizeIndonesianRegisterFromKorean(aiData.hangul, idJoined);
    }
    transletDraftOverrides = { kr: {}, id: {} };
    renderJemahAiInfoBanner(aiData);
    renderTransletLivePreview();
  }

  async function runAutoTranslate(direction) {
    if (_jemahTranslateInFlight) return;
    const isIdToKr = direction === "id2kr";
    const srcInput = isIdToKr ? idInput : krInput;
    const dstInput = isIdToKr ? krInput : idInput;
    const btn = isIdToKr ? autoIdToKrBtn : autoKrToIdBtn;
    const srcText = (srcInput ? srcInput.value : "").trim();
    if (!srcText) {
      showToast(isIdToKr ? "Tulis kalimat Bahasa Indonesia dulu." : "Tulis kalimat Bahasa Korea dulu.");
      if (srcInput) srcInput.focus();
      return;
    }
    if (srcText.length > JEMAH_MAX_INPUT_LEN) {
      showToast("Maksimal " + JEMAH_MAX_INPUT_LEN + " karakter per kalimat.");
      return;
    }

    const politeness = politeSel ? politeSel.value : (loadJemahAiConfig().politeness || "haeyo");
    const cacheKey = _aiCacheKey(direction, politeness, srcText);
    const aiCache = loadJemahAiCache();
    if (aiCache[cacheKey] && aiCache[cacheKey].data) {
      applyStructuredGeminiResult(aiCache[cacheKey].data, isIdToKr);
      showToast("Dimuat instan dari cache AI lokal (siap offline).");
      return;
    }

    _jemahTranslateInFlight = true;
    const labelSpan = btn ? btn.querySelector("span") : null;
    const origLabel = labelSpan ? labelSpan.textContent : "";
    const loadingBar = document.getElementById("transletLoadingBar");
    const loadingTxt = document.getElementById("transletLoadingText");
    if (btn) btn.disabled = true;
    if (labelSpan) labelSpan.textContent = "Memproses...";
    if (loadingTxt) {
      loadingTxt.textContent = getEffectiveJemahGasUrl()
        ? "Memproses via Gemini AI (Proxy GAS) & melengkapi kosakata baku..."
        : (isIdToKr
          ? "Menerjemahkan ke Bahasa Korea sopan (EPS-TOPIK) & melengkapi kosakata baku..."
          : "Menerjemahkan ke Bahasa Indonesia & menyelaraskan warna kata...");
    }
    if (loadingBar) loadingBar.hidden = false;

    try {
      // 1. Primary path: Gemini API via GAS Proxy (zero exposed API key)
      let gasFallbackNotice = "";
      if (getEffectiveJemahGasUrl()) {
        try {
          const gasRes = await callJemahGasTranslate({ text: srcText, direction, politeness });
          saveJemahAiCacheEntry(cacheKey, gasRes.data);
          applyStructuredGeminiResult(gasRes.data, isIdToKr);
          showToast("Terjemahan Gemini AI & Kosakata Baku siap!");
          return;
        } catch (gasErr) {
          const code = (gasErr && gasErr.code) || "";
          const rawMsg = (gasErr && gasErr.message) ? String(gasErr.message).trim() : "";
          try { console.warn("[Jemah AI Proxy]", code, rawMsg); } catch (e) {}
          if (code === "RATE_LIMIT") {
            gasFallbackNotice = "Mode cadangan aktif — Limit Gemini API (429) tercapai sementara.";
          } else if (code === "TIMEOUT") {
            gasFallbackNotice = "Mode cadangan aktif — Proxy GAS timeout (>15 detik).";
          } else if (code === "OFFLINE") {
            showToast("Offline — tidak bisa menghubungi Proxy AI.");
            throw gasErr;
          } else if (code === "UNAUTHORIZED") {
            gasFallbackNotice = "Mode cadangan aktif — App Secret tidak cocok dengan APP_SECRET di GAS.";
          } else if (code === "NO_API_KEY") {
            gasFallbackNotice = "Mode cadangan aktif — GEMINI_API_KEY belum terisi di Script Properties GAS.";
          } else {
            const detail = rawMsg ? (code ? (code + ": " + rawMsg) : rawMsg) : (code || "Proxy tidak merespons");
            gasFallbackNotice = "Mode cadangan aktif — " + detail.slice(0, 180);
          }
        }
      } else {
        gasFallbackNotice = "Mode cadangan aktif — URL Web App GAS belum diisi & Cloud Sync belum aktif.";
      }

      // 2. Resilient fallback: browser translator + Extra-Content Guard (preserves user draft)
      _jemahActiveDraftAi = null;
      renderJemahAiInfoBanner(gasFallbackNotice ? { collocationNote: gasFallbackNotice } : null);
      let result = await translateJemahText(srcText, isIdToKr ? "id" : "ko", isIdToKr ? "ko" : "id");
      if (isIdToKr) {
        result = normalizeToEpsPoliteKorean(result);
      } else {
        await resolveMissingJemahGlosses(srcText);
        result = enforceJemahIdTranslationIntegrity(srcText, result);
      }
      if (dstInput) dstInput.value = result;
      transletDraftOverrides = { kr: {}, id: {} };
      const krNow = (krInput ? krInput.value : "").trim();
      if (krNow) await resolveMissingJemahGlosses(krNow);
      renderTransletLivePreview();
      showToast(isIdToKr ? "Terjemahan mode cadangan & kosakata baku siap." : "Terjemahan Indonesia (mode cadangan) siap.");
    } catch (err) {
      if (err && (err.message === "OFFLINE" || err.code === "OFFLINE")) {
        showToast("Sedang offline — isi manual atau gunakan kalimat yang sudah di-cache.");
      } else {
        showToast("Gagal menerjemahkan saat ini. Draft Anda tetap aman; coba lagi nanti.");
      }
    } finally {
      _jemahTranslateInFlight = false;
      if (btn) btn.disabled = false;
      if (labelSpan) labelSpan.textContent = origLabel;
      if (loadingBar) loadingBar.hidden = true;
    }
  }

  if (autoIdToKrBtn) autoIdToKrBtn.addEventListener("click", () => runAutoTranslate("id2kr"));
  if (autoKrToIdBtn) autoKrToIdBtn.addEventListener("click", () => runAutoTranslate("kr2id"));
  if (tagInput) {
    tagInput.addEventListener("input", syncTransletFormActions);
  }
  if (idInput) {
    idInput.addEventListener("input", renderTransletLivePreview);
    idInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey && krInput && !krInput.value.trim()) {
        e.preventDefault();
        runAutoTranslate("id2kr");
      }
    });
  }

  pill.addEventListener("click", () => {
    hideJemahGlossPopover();
    if (state.mode === "translet") {
      switchMode(window._lastStudyMode || "flashcard");
    } else {
      switchMode("translet");
    }
  });

  if (backBtn) {
    backBtn.addEventListener("click", () => {
      hideJemahGlossPopover();
      switchMode(window._lastStudyMode || "flashcard");
    });
  }

  if (krInput) {
    krInput.addEventListener("input", () => {
      renderTransletLivePreview();
      triggerBackgroundGlossResolve(krInput.value.trim());
    });
  }

  if (previewBox) {
    previewBox.addEventListener("click", (e) => {
      const editGlossBtn = e.target.closest("[data-edit-gloss]");
      if (editGlossBtn) {
        openInlineGlossEditor(editGlossBtn);
        return;
      }
      const gBtn = e.target.closest("[data-open-gbab]");
      if (gBtn) {
        openJemahGrammarModal(parseInt(gBtn.dataset.openGbab, 10), gBtn.dataset.openGlabel || "");
        return;
      }
      const wBtn = e.target.closest(".tl-wchip-btn");
      if (!wBtn) return;
      const side = wBtn.dataset.side === "id" ? "id" : "kr";
      const wIdx = wBtn.dataset.widx;
      const currRaw = wBtn.dataset.ckey;
      let nextVal;
      if (currRaw === "neutral") {
        nextVal = 0;
      } else {
        const num = parseInt(currRaw, 10);
        nextVal = (isNaN(num) || num >= TRANSLET_COLOR_COUNT - 1) ? "neutral" : (num + 1);
      }
      const ov = _normalizeOverrides(transletDraftOverrides);
      ov[side][String(wIdx)] = nextVal;
      transletDraftOverrides = ov;
      renderTransletLivePreview();
    });
  }

  if (resetTokBtn) {
    resetTokBtn.addEventListener("click", () => {
      transletDraftOverrides = { kr: {}, id: {} };
      renderTransletLivePreview();
    });
  }

  if (previewAudioBtn) {
    previewAudioBtn.addEventListener("click", () => {
      const txt = (krInput ? krInput.value : "").trim();
      if (!txt) {
        showToast("Tulis kalimat Bahasa Korea dulu untuk mendengar audio.");
        return;
      }
      speakKorean(txt, 1.0, previewAudioBtn);
    });
  }

  if (saveBtn) {
    saveBtn.addEventListener("click", async () => {
      const kr = (krInput ? krInput.value : "").trim();
      const idText = (idInput ? idInput.value : "").trim();
      const tag = (tagInput ? tagInput.value : "").trim();
      if (!kr) {
        showToast("Kalimat Bahasa Korea wajib diisi.");
        if (krInput) krInput.focus();
        return;
      }
      if (!idText) {
        showToast("Terjemahan Bahasa Indonesia wajib diisi.");
        if (idInput) idInput.focus();
        return;
      }
      const actState = syncTransletFormActions();
      if (actState.saveDisabled) {
        showToast("Belum ada perubahan untuk disimpan.");
        return;
      }

      if (typeof navigator === "undefined" || navigator.onLine !== false) {
        await resolveMissingJemahGlosses(kr);
      }

      const items = loadTransletItems();
      const now = new Date().toISOString();
      const ov = _normalizeOverrides(transletDraftOverrides);
      const hasOv = Object.keys(ov.kr).length > 0 || Object.keys(ov.id).length > 0;
      const overridesCopy = hasOv ? ov : null;

      if (transletEditingId) {
        const idx = items.findIndex(x => x.id === transletEditingId);
        if (idx >= 0) {
          items[idx] = { ...items[idx], kr, idText, tag, overrides: overridesCopy, updatedAt: now };
        }
        showToast("Kalimat berhasil diperbarui.");
      } else {
        items.unshift({
          id: "tl_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
          kr,
          idText,
          tag,
          overrides: overridesCopy,
          createdAt: now,
          updatedAt: now
        });
        showToast("Kalimat berhasil disimpan ke Jemah.");
      }

      saveTransletItems(items, true);
      resetTransletForm();
      updateTransletBadge();
      renderTransletList();
    });
  }

  if (cancelBtn) {
    cancelBtn.addEventListener("click", resetTransletForm);
  }

  if (searchInput) {
    searchInput.addEventListener("input", renderTransletList);
  }

  if (hideBtn) {
    hideBtn.addEventListener("click", () => {
      transletHideMeaning = !transletHideMeaning;
      hideBtn.classList.toggle("on", transletHideMeaning);
      hideBtn.innerHTML = `<span>Sembunyikan Arti: ${transletHideMeaning ? "ON" : "OFF"}</span>`;
      hideJemahGlossPopover();
      renderTransletList();
    });
  }

  if (listEl) {
    listEl.addEventListener("click", async (e) => {
      const editGlossBtn = e.target.closest("[data-edit-gloss]");
      if (editGlossBtn) {
        openInlineGlossEditor(editGlossBtn);
        return;
      }

      const gBtn = e.target.closest("[data-open-gbab]");
      if (gBtn) {
        openJemahGrammarModal(parseInt(gBtn.dataset.openGbab, 10), gBtn.dataset.openGlabel || "");
        return;
      }

      const chipBtn = e.target.closest(".is-clickable-gloss");
      if (chipBtn) {
        const card = chipBtn.closest(".translet-card");
        highlightJemahPair(card, chipBtn.dataset.ckey);
        showJemahGlossPopover(chipBtn);
        return;
      }

      const meaningBox = e.target.closest("[data-tl-meaning]");
      if (meaningBox && meaningBox.classList.contains("is-masked")) {
        const tid = meaningBox.dataset.tid;
        const item = loadTransletItems().find(x => x.id === tid);
        if (item) {
          const { idHtml } = buildJemahAlignedHtml(item.kr, item.idText, item.overrides || null, false);
          meaningBox.innerHTML = `<div class="translet-card-id-words">${idHtml}</div>`;
          meaningBox.classList.remove("is-masked");
        }
        return;
      }

      const actBtn = e.target.closest("[data-tl-action]");
      if (!actBtn) return;
      const action = actBtn.dataset.tlAction;
      const tid = actBtn.dataset.tid;
      const items = loadTransletItems();
      const item = items.find(x => x.id === tid);
      if (!item) return;

      if (action === "audio") {
        speakKorean(item.kr, 1.0, actBtn);
      } else if (action === "edit") {
        hideJemahGlossPopover();
        transletEditingId = item.id;
        transletDraftOverrides = _normalizeOverrides(item.overrides);
        transletEditingSnapshot = {
          kr: String(item.kr || "").trim(),
          idText: String(item.idText || "").trim(),
          tag: String(item.tag || "").trim(),
          overridesJson: _serializeOverridesForCompare(transletDraftOverrides)
        };
        if (krInput) krInput.value = item.kr || "";
        if (idInput) idInput.value = item.idText || "";
        if (tagInput) tagInput.value = item.tag || "";
        const heading = document.getElementById("transletFormHeading");
        if (heading) heading.textContent = "Edit Kalimat Tersimpan";
        renderTransletLivePreview();
        if (krInput) {
          krInput.scrollIntoView({ behavior: "smooth", block: "center" });
          krInput.focus();
        }
      } else if (action === "delete") {
        const ok = await askConfirm("Hapus kalimat ini dari daftar Jemah?", "Hapus Kalimat", "Hapus", true);
        if (!ok) return;
        const next = items.filter(x => x.id !== tid);
        saveTransletItems(next, true);
        if (transletEditingId === tid) resetTransletForm();
        updateTransletBadge();
        renderTransletList();
        showToast("Kalimat dihapus.");
      }
    });
  }
})();
