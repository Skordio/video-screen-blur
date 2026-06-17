// Runs in every page and every frame (including embedded players).
// It reads the saved state and toggles a class on <html>; the CSS file
// does the actual work. New videos added later are covered automatically
// because the CSS matches all current and future <video> elements.

const ROOT = document.documentElement;

// 5 independent profiles. Each stores its own blur (px) and dim (0-100%,
// where 0 = fully visible blur and 100 = fully black). `dim` is converted
// to a CSS brightness() multiplier (1 - dim/100).
const DEFAULT_PROFILES = [
  { blur: 45, dim: 0 },
  { blur: 60, dim: 30 },
  { blur: 90, dim: 60 },
  { blur: 30, dim: 0 },
  { blur: 120, dim: 80 },
];
const DEFAULTS = { mode: "off", activeProfile: 0, profiles: DEFAULT_PROFILES };

function apply(state) {
  const profiles = state.profiles ?? DEFAULT_PROFILES;
  const p = profiles[state.activeProfile ?? 0] ?? DEFAULT_PROFILES[0];
  ROOT.style.setProperty("--vbx-blur", (p.blur ?? 45) + "px");
  ROOT.style.setProperty("--vbx-bright", String(1 - (p.dim ?? 0) / 100));
  // Blur is the only effect; `mode` is just an on/off flag now.
  ROOT.classList.toggle("vbx-blur", state.mode === "blur");
}

chrome.storage.local.get(DEFAULTS, apply);

// Keep every frame in sync when the popup or shortcut changes the state.
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "local") chrome.storage.local.get(DEFAULTS, apply);
});
