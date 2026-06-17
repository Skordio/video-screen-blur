// Handles the keyboard shortcut (Alt+Shift+B) to toggle blur on/off.
chrome.commands.onCommand.addListener((command) => {
  if (command !== "cycle-mode") return;
  chrome.storage.local.get({ mode: "off" }, ({ mode }) => {
    chrome.storage.local.set({ mode: mode === "blur" ? "off" : "blur" });
  });
});
