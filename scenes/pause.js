import { createArcadeButton } from "../ui/arcadeButton.js";

export function createPauseScene(k, onResume, onQuit) {
  const elements = [];
  elements.push(k.add([
    k.rect(480, 854), k.pos(0, 0), k.color(8, 17, 29),
    k.opacity(0.92), k.fixed(), k.z(99),
  ]));
  elements.push(k.add([
    k.text("PAUSED", { size: 38 }), k.pos(240, 280), k.anchor("center"),
    k.color(50, 220, 235), k.fixed(), k.z(201),
  ]));
  const resume = createArcadeButton(k, "RESUME", 105, 390, 270, onResume, "green");
  const menu = createArcadeButton(k, "MAIN MENU", 105, 475, 270, onQuit, "amber");
  return {
    destroy() {
      elements.forEach((e) => e.destroy());
      resume.destroy();
      menu.destroy();
    },
  };
}
