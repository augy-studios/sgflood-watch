// What is liquid glass here: the tray, the dialogs, the toasts, and the popups
// and zoom buttons over the map. The banner, legend and alert cards stay plain.

import { startGlass } from "./glass-page.js";

startGlass({
  lens: [
    ".glass-btn",
    ".tray-tab",
    ".modal",
    ".location-card",
    ".danger-card",
    ".toast",
    "#map .leaflet-bar",
    "#map .leaflet-popup-content-wrapper",
  ],
});
