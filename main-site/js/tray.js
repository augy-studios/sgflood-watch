// Edge tray (edge-tray-spec.md): the column of global actions pinned top
// right. Its tab slides the column off the right edge, leaving only the tab.
// Remembered per browser; open unless this browser last left it collapsed.

// Same key as the pre-paint script in index.html's head. Change both together.
const TRAY_KEY = "sgfw.trayOpen";

let tray;
let trayTab;
let trayButtons;

function setTray(open, { save = true } = {}) {
  tray.classList.toggle("collapsed", !open);
  trayTab.setAttribute("aria-expanded", String(open));
  trayTab.setAttribute("aria-label", open ? "Hide menu" : "Show menu");
  // Off-screen buttons must not take focus or clicks.
  trayButtons.inert = !open;
  document.body.classList.toggle("tray-open", open);
  if (save) {
    try {
      localStorage.setItem(TRAY_KEY, open ? "1" : "0");
    } catch {
      // Remembered for this page view only.
    }
  }
}

export function initTray() {
  tray = document.getElementById("tray");
  trayTab = document.getElementById("trayTab");
  trayButtons = document.getElementById("trayButtons");

  let open = true;
  try {
    open = localStorage.getItem(TRAY_KEY) !== "0";
  } catch {
    // Open, the default.
  }
  setTray(open, { save: false });

  // The head script painted a stored collapse without transitions. Hand back
  // to the real state a frame later, so later toggles animate.
  requestAnimationFrame(() => {
    document.documentElement.classList.remove("tray-start-collapsed");
  });

  trayTab.addEventListener("click", () => setTray(tray.classList.contains("collapsed")));
}
