const toggle = document.getElementById("toggle");
const profileButtons = document.querySelectorAll("button[data-profile]");
const blurSlider = document.getElementById("blur");
const dimSlider = document.getElementById("dim");
const blurVal = document.getElementById("blurVal");
const dimVal = document.getElementById("dimVal");

const DEFAULT_PROFILES = [
  { blur: 45, dim: 0 },
  { blur: 60, dim: 30 },
  { blur: 90, dim: 60 },
  { blur: 30, dim: 0 },
  { blur: 120, dim: 80 },
];
const DEFAULTS = { mode: "off", activeProfile: 0, profiles: DEFAULT_PROFILES };

// Local mirror of stored state so slider edits can write back the whole
// profiles array. Kept in sync via the storage change listener below.
let state = DEFAULTS;

function render(s) {
  state = s;
  const idx = s.activeProfile ?? 0;
  const p = (s.profiles ?? DEFAULT_PROFILES)[idx] ?? DEFAULT_PROFILES[0];
  const on = s.mode === "blur";

  toggle.classList.toggle("on", on);
  toggle.textContent = on ? "On" : "Off";

  profileButtons.forEach((b) =>
    b.classList.toggle("active", Number(b.dataset.profile) === idx)
  );

  blurSlider.value = p.blur;
  dimSlider.value = p.dim;
  blurVal.textContent = p.blur + "px";
  dimVal.textContent = p.dim + "%";
}

chrome.storage.local.get(DEFAULTS, render);

toggle.addEventListener("click", () =>
  chrome.storage.local.set({ mode: state.mode === "blur" ? "off" : "blur" })
);

profileButtons.forEach((b) =>
  b.addEventListener("click", () =>
    chrome.storage.local.set({ activeProfile: Number(b.dataset.profile) })
  )
);

// Write a slider value into the currently active profile and persist.
function updateActiveProfile(key, value) {
  const idx = state.activeProfile ?? 0;
  const profiles = (state.profiles ?? DEFAULT_PROFILES).map((p) => ({ ...p }));
  profiles[idx] = { ...profiles[idx], [key]: value };
  chrome.storage.local.set({ profiles });
}

blurSlider.addEventListener("input", () => {
  blurVal.textContent = blurSlider.value + "px";
  updateActiveProfile("blur", Number(blurSlider.value));
});

dimSlider.addEventListener("input", () => {
  dimVal.textContent = dimSlider.value + "%";
  updateActiveProfile("dim", Number(dimSlider.value));
});

chrome.storage.onChanged.addListener(() =>
  chrome.storage.local.get(DEFAULTS, render)
);
