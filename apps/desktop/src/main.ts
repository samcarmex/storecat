import { mount, tick } from "svelte";
import "./app.css";
import App from "./App.svelte";
import { isPaletteWindow, isTauri, ops, showMainWindow } from "./lib/api";

const app = mount(App, { target: document.getElementById("app")! });

// Reveal the main window after pending DOM updates.
// Do not depend on requestAnimationFrame, which may be
// suspended while the window is hidden.
if (isTauri()) {
  void (async () => {
    await tick();

    if (!isPaletteWindow() && (await ops.shouldShowMain())) {
      await showMainWindow();
    }
  })().catch((error) => {
    console.error("Failed to show main window:", error);
  });
}

export default app;

