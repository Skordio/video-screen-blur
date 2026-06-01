// Runs in every page and every frame (including embedded players).
// It reads the saved state and toggles a class on <html>; the CSS file
// does the actual work. New videos added later are covered automatically
// because the CSS matches all current and future <video> elements.

const ROOT = document.documentElement;
const DEFAULTS = { mode: "off", blur: 45 };

function apply(state) {
  ROOT.style.setProperty("--vbx-blur", (state.blur ?? 45) + "px");
  ROOT.classList.remove("vbx-blur", "vbx-black");
  if (state.mode === "blur") ROOT.classList.add("vbx-blur");
  else if (state.mode === "black") ROOT.classList.add("vbx-black");
}

chrome.storage.local.get(DEFAULTS, apply);

// Keep every frame in sync when the popup or shortcut changes the state.
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "local") chrome.storage.local.get(DEFAULTS, apply);
});
