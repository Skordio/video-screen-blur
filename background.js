// Handles the keyboard shortcut (Alt+Shift+B) to cycle modes.
chrome.commands.onCommand.addListener((command) => {
  if (command !== "cycle-mode") return;
  chrome.storage.local.get({ mode: "off" }, ({ mode }) => {
    const next = mode === "off" ? "blur" : mode === "blur" ? "black" : "off";
    chrome.storage.local.set({ mode: next });
  });
});
