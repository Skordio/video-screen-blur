const buttons = document.querySelectorAll("button[data-mode]");
const slider = document.getElementById("blur");
const val = document.getElementById("val");
const DEFAULTS = { mode: "off", blur: 45 };

function render(state) {
  buttons.forEach((b) =>
    b.classList.toggle("active", b.dataset.mode === state.mode)
  );
  slider.value = state.blur;
  val.textContent = state.blur + "px";
}

chrome.storage.local.get(DEFAULTS, render);

buttons.forEach((b) =>
  b.addEventListener("click", () =>
    chrome.storage.local.set({ mode: b.dataset.mode })
  )
);

slider.addEventListener("input", () => {
  val.textContent = slider.value + "px";
  chrome.storage.local.set({ blur: Number(slider.value) });
});

chrome.storage.onChanged.addListener(() =>
  chrome.storage.local.get(DEFAULTS, render)
);
